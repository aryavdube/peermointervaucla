import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

const folder = mkdtempSync(join(tmpdir(), "coaching-"));
const path = join(folder, "demo.sqlite");
after(() => rmSync(folder, { recursive: true, force: true }));

function reset(databasePath: string) {
  return execFileSync(
    process.execPath,
    ["--import", "tsx", "scripts/reset.ts"],
    { env: { ...process.env, DEMO_DB: databasePath }, stdio: "pipe" },
  ).toString();
}

function countRecords(db: DatabaseSync) {
  return db.prepare("SELECT COUNT(*) AS total FROM session_records").get()!
    .total;
}

test("reset replaces a database from an older version", () => {
  const old = new DatabaseSync(path);
  old.exec("CREATE TABLE records (id INTEGER); INSERT INTO records VALUES (1)");
  old.close();
  reset(path);
  const db = new DatabaseSync(path);
  assert.equal(countRecords(db), 34);
  assert.throws(() => db.prepare("SELECT * FROM records"));
  db.close();
});

test("reset undoes demo changes while another connection stays open", () => {
  const running = new DatabaseSync(path);
  running.exec("DELETE FROM draft_steps; DELETE FROM session_records");
  assert.equal(countRecords(running), 0);
  reset(path);
  assert.equal(countRecords(running), 34);
  running.close();
});

test("reset refuses a file that is not a demo database", () => {
  assert.throws(() => reset(join(folder, "important.db")), /\.sqlite/);
});
