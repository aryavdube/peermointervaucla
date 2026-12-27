import { AsyncLocalStorage } from "node:async_hooks";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { get, put } from "@vercel/blob";
import {
  database,
  hasCurrentSchema,
  openDatabase,
  replaceDatabase,
} from "./db";

/**
 * For hosts such as Vercel that do not keep files. The SQLite file is copied
 * to private storage after every change and fetched when another server has
 * changed it. Used only when DEMO_SHARED_COPY=1. Suited to a small demo: every
 * change uploads the whole file. Use a real database for anything more.
 */
const blobName = "demo/monitoring.sqlite.gz";
const checkEveryMs = 15_000;
const maxAttempts = 4;

type Stored = { bytes: Buffer; etag: string };

/** The two storage calls, replaceable in tests. */
export const storage = {
  /** Returns null when nothing is stored, or "unchanged". */
  async read(etag?: string): Promise<Stored | "unchanged" | null> {
    const found = await get(blobName, {
      access: "private",
      useCache: false,
      ifNoneMatch: etag,
    });
    if (!found) return null;
    if (found.statusCode === 304) return "unchanged";
    const bytes = Buffer.from(await new Response(found.stream).arrayBuffer());
    return { bytes, etag: found.blob.etag };
  },
  /** Fails when the stored copy is no longer the one named by the etag. */
  async write(bytes: Buffer, etag?: string): Promise<string> {
    const saved = await put(blobName, bytes, {
      access: "private",
      addRandomSuffix: false,
      contentType: "application/gzip",
      allowOverwrite: etag !== undefined,
      ifMatch: etag,
    });
    return saved.etag;
  },
};

const insideChange = new AsyncLocalStorage<true>();
const local = { etag: undefined as string | undefined, checkedAt: 0, file: "" };
let queue: Promise<unknown> = Promise.resolve();
let fileCount = 0;

export function usesSharedCopy() {
  return process.env.DEMO_SHARED_COPY === "1";
}

function inTurn<Result>(work: () => Promise<Result>): Promise<Result> {
  const result = queue.then(work);
  queue = result.catch(() => undefined);
  return result;
}

function temporaryFile() {
  fileCount += 1;
  return join(tmpdir(), `demo-${process.pid}-${fileCount}.sqlite`);
}

/** Counts the changes made to the shared copy. */
function copyNumber() {
  return Number(
    database().prepare("PRAGMA application_id").get()?.application_id ?? 0,
  );
}

function changeCount() {
  return Number(
    database().prepare("SELECT total_changes() AS total").get()!.total,
  );
}

async function fetchCopy() {
  const found = await storage.read(local.etag);
  local.checkedAt = Date.now();
  if (found === "unchanged" || found === null) return;
  const file = temporaryFile();
  writeFileSync(file, gunzipSync(found.bytes));
  const db = openDatabase(file);
  local.etag = found.etag;
  if (!hasCurrentSchema(db)) {
    // An older version of the demo wrote it. The next change replaces it.
    db.close();
    rmSync(file, { force: true });
    return;
  }
  replaceDatabase(db);
  removeLocalFile();
  local.file = file;
}

function removeLocalFile() {
  for (const suffix of ["", "-wal", "-shm"]) {
    if (local.file) rmSync(local.file + suffix, { force: true });
  }
}

async function uploadCopy() {
  database().exec(`PRAGMA application_id = ${copyNumber() + 1}`);
  const file = temporaryFile();
  database().exec(`VACUUM INTO '${file.replaceAll("'", "''")}'`);
  try {
    local.etag = await storage.write(gzipSync(readFileSync(file)), local.etag);
    local.checkedAt = Date.now();
  } finally {
    rmSync(file, { force: true });
  }
}

/** Call before reading. `seen` is the newest copy this visitor has used. */
export async function refreshCopy(seen = 0) {
  if (!usesSharedCopy() || insideChange.getStore()) return;
  const isFresh = () =>
    Date.now() - local.checkedAt < checkEveryMs && copyNumber() >= seen;
  if (isFresh()) return;
  await inTurn(async () => {
    if (isFresh()) return;
    try {
      await fetchCopy();
    } catch (error) {
      // Reading can go on with the copy at hand. Saving will report a failure.
      console.error("The shared demo copy could not be read.", error);
      local.checkedAt = Date.now();
    }
  });
}

/**
 * Runs work that may change the database and stores the result. When another
 * server saved first, the work runs again on the newer copy, so `work` must be
 * safe to repeat. `onSaved` receives the number of the stored copy.
 */
export async function changeCopy<Result>(
  work: () => Promise<Result>,
  onSaved?: (copy: number) => Promise<void>,
): Promise<Result> {
  if (!usesSharedCopy() || insideChange.getStore()) return work();
  return inTurn(async () => {
    for (let attempt = 1; ; attempt += 1) {
      await fetchCopy();
      const before = changeCount();
      // Next.js redirects are thrown, so they are kept until after the upload.
      const outcome = await insideChange
        .run(true, work)
        .then((value) => ({ value }))
        .catch((error: unknown) => ({ error }));
      if (changeCount() !== before) {
        try {
          await uploadCopy();
        } catch (error) {
          replaceDatabase(undefined);
          removeLocalFile();
          local.file = "";
          local.etag = undefined;
          local.checkedAt = 0;
          resetLocalSeed();
          if (attempt === maxAttempts) throw error;
          continue;
        }
        await onSaved?.(copyNumber());
      }
      if ("error" in outcome) throw outcome.error;
      return outcome.value;
    }
  });
}

/** The first database file on this server may hold a change that was not stored. */
function resetLocalSeed() {
  const path = process.env.DEMO_DB;
  if (!path || path === ":memory:") return;
  for (const suffix of ["", "-wal", "-shm"]) {
    rmSync(path + suffix, { force: true });
  }
}
