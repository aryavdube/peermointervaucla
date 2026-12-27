import { database, hasCurrentSchema, replaceDatabase } from "@/lib/db";
import { navigate, RedirectError, refresh } from "../router";
import { takeStale } from "./cache";
import { startFrom, type DatabaseSync } from "./sqlite";

/**
 * Replaces lib/shared-copy.ts. The database file lives in this browser, in
 * IndexedDB. A version in localStorage tells other tabs to read it again.
 */
const databaseName = "peer-coaching-demo";
const versionKey = "peer-coaching:version";
let loadedVersion: string | null | undefined;
let queue: Promise<unknown> = Promise.resolve();

function inTurn<Result>(work: () => Promise<Result>): Promise<Result> {
  const result = queue.then(work);
  queue = result.catch(() => undefined);
  return result;
}

function finished<Result>(request: IDBRequest<Result>) {
  return new Promise<Result>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function files(mode: IDBTransactionMode) {
  const opening = indexedDB.open(databaseName, 1);
  opening.onupgradeneeded = () => opening.result.createObjectStore("files");
  const db = await finished(opening);
  const transaction = db.transaction("files", mode);
  transaction.oncomplete = () => db.close();
  return transaction.objectStore("files");
}

const open = () => database() as unknown as DatabaseSync;
const changes = () =>
  Number(open().prepare("SELECT total_changes() AS total").get()!.total);

async function readLatest() {
  const version = window.localStorage.getItem(versionKey);
  if (version === loadedVersion) return;
  const saved = version
    ? await finished<Uint8Array | undefined>(
        (await files("readonly")).get("db"),
      )
    : undefined;
  startFrom(saved);
  replaceDatabase(undefined);
  try {
    if (!hasCurrentSchema(database())) throw new Error("Old demo data");
  } catch {
    // Saved by an earlier release of the demo, so start again.
    startFrom(undefined);
    replaceDatabase(undefined);
    database();
  }
  loadedVersion = version;
}

async function save() {
  await finished((await files("readwrite")).put(open().export(), "db"));
  loadedVersion = crypto.randomUUID();
  window.localStorage.setItem(versionKey, loadedVersion);
}

export const prepareData = () => inTurn(readLatest);
export async function refreshCopy() {}

export async function changeCopy<Result>(
  work: () => Promise<Result>,
): Promise<Result> {
  const outcome = await inTurn(async () => {
    await readLatest();
    const before = changes();
    const result = await work().then(
      (value) => ({ value }),
      (error: unknown) => ({ error }),
    );
    if (changes() !== before) {
      try {
        await save();
      } catch (error) {
        loadedVersion = undefined;
        throw error;
      }
    }
    return result;
  });
  const isStale = takeStale();
  if ("error" in outcome) {
    if (!(outcome.error instanceof RedirectError)) throw outcome.error;
    await navigate(outcome.error.path);
    return {} as Result;
  }
  if (isStale) await refresh();
  return outcome.value;
}

export async function resetData() {
  await finished((await files("readwrite")).delete("db"));
  for (const key of Object.keys(window.localStorage)) {
    if (key.startsWith("peer-coaching:")) window.localStorage.removeItem(key);
  }
  loadedVersion = undefined;
  await navigate("/login");
}
