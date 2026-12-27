import "./helpers";
import assert from "node:assert/strict";
import { gunzipSync, gzipSync } from "node:zlib";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { database, openDatabase } from "../lib/db";
import { changeCopy, refreshCopy, storage } from "../lib/shared-copy";

process.env.DEMO_SHARED_COPY = "1";
const folder = mkdtempSync(join(tmpdir(), "shared-copy-"));
const stored: { bytes?: Buffer; version: number } = { version: 0 };

storage.read = async (etag) => {
  if (!stored.bytes) return null;
  if (etag === String(stored.version)) return "unchanged";
  return { bytes: stored.bytes, etag: String(stored.version) };
};
storage.write = async (bytes, etag) => {
  if (stored.bytes && etag !== String(stored.version)) throw new Error("Stale");
  stored.bytes = bytes;
  stored.version += 1;
  return String(stored.version);
};

const names = () =>
  database()
    .prepare("SELECT name FROM users")
    .all()
    .map((row) => row.name);
const addUser = (name: string) =>
  database().prepare("INSERT INTO users (name) VALUES (?)").run(name);

/** Changes the stored copy the way a second server would. */
function changeElsewhere(name: string) {
  const file = join(folder, `${name}.sqlite`);
  writeFileSync(file, gunzipSync(stored.bytes!));
  const db = openDatabase(file);
  db.prepare("INSERT INTO users (name) VALUES (?)").run(name);
  const next = Number(
    db.prepare("PRAGMA application_id").get()!.application_id,
  );
  db.exec(`PRAGMA application_id = ${next + 1}`);
  db.exec("PRAGMA journal_mode = DELETE");
  db.close();
  stored.bytes = gzipSync(readFileSync(file));
  stored.version += 1;
}

test("a change is stored, and a thrown redirect does not prevent it", async () => {
  await assert.rejects(
    changeCopy(async () => {
      addUser("First");
      throw new Error("redirect");
    }),
    /redirect/,
  );
  assert.equal(stored.version, 1);
});

test("work that changes nothing is not uploaded", async () => {
  await changeCopy(async () => names());
  assert.equal(stored.version, 1);
});

test("a visitor who saw a newer copy gets it at once", async () => {
  changeElsewhere("Second");
  await refreshCopy();
  assert.ok(!names().includes("Second"));
  await refreshCopy(2);
  assert.ok(names().includes("Second"));
});

test("when another server saves first, both changes are kept", async () => {
  let runs = 0;
  await changeCopy(async () => {
    runs += 1;
    if (runs === 1) changeElsewhere("Third");
    addUser("Fourth");
  });
  assert.equal(runs, 2);
  assert.equal(names().filter((name) => name === "Fourth").length, 1);
  assert.ok(names().includes("First") && names().includes("Third"));
});
