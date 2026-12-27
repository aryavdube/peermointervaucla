import { DatabaseSync } from "node:sqlite";
import { seedDatabase } from "./seed";

/**
 * The only file that knows the demo uses SQLite. To move to a managed
 * database, replace this module and keep the functions in modules.ts,
 * sessions.ts, reports.ts, media.ts and projects.ts as the boundary.
 */
const schemaVersion = 20;

const schema = `
CREATE TABLE projects (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL
);
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  is_admin INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE memberships (
  project_id INTEGER NOT NULL REFERENCES projects(id),
  user_id INTEGER NOT NULL REFERENCES users(id),
  role TEXT NOT NULL CHECK (role IN ('coach', 'editor', 'investigator')),
  PRIMARY KEY (project_id, user_id)
);
CREATE TABLE logins (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  expires_at INTEGER NOT NULL
);
CREATE TABLE domains (
  id INTEGER PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id),
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  summary TEXT NOT NULL,
  position INTEGER NOT NULL,
  UNIQUE (project_id, slug)
);
CREATE TABLE modules (
  id INTEGER PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id),
  domain_id INTEGER NOT NULL REFERENCES domains(id),
  number INTEGER NOT NULL,
  kind TEXT NOT NULL,
  provenance TEXT NOT NULL,
  published INTEGER NOT NULL DEFAULT 0,
  live_revision_id INTEGER,
  draft_revision_id INTEGER,
  UNIQUE (domain_id, number)
);
CREATE TABLE revisions (
  id INTEGER PRIMARY KEY,
  module_id INTEGER NOT NULL REFERENCES modules(id),
  version INTEGER NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('original', 'draft', 'published')),
  content TEXT NOT NULL,
  editor_id INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL,
  UNIQUE (module_id, version)
);
CREATE TABLE media (
  id TEXT PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id),
  module_id INTEGER NOT NULL REFERENCES modules(id),
  kind TEXT NOT NULL CHECK (kind IN ('pdf', 'image')),
  name TEXT NOT NULL,
  mime TEXT NOT NULL,
  size INTEGER NOT NULL,
  bytes BLOB NOT NULL,
  uploaded_by INTEGER NOT NULL REFERENCES users(id),
  uploaded_at TEXT NOT NULL
);
CREATE TABLE participants (
  project_id INTEGER NOT NULL REFERENCES projects(id),
  study_id TEXT NOT NULL,
  PRIMARY KEY (project_id, study_id)
);
-- Activity records hold only the fields listed in the IT intake.
CREATE TABLE session_records (
  id INTEGER PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id),
  study_id TEXT NOT NULL,
  module_id INTEGER NOT NULL REFERENCES modules(id),
  coach_id INTEGER NOT NULL REFERENCES users(id),
  session_date TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('draft', 'completed', 'not_completed')),
  FOREIGN KEY (project_id, study_id) REFERENCES participants(project_id, study_id),
  UNIQUE (project_id, study_id, module_id, coach_id, session_date)
);
-- Where to reopen a draft. Removed when the session is closed.
CREATE TABLE draft_steps (
  record_id INTEGER PRIMARY KEY REFERENCES session_records(id) ON DELETE CASCADE,
  step INTEGER NOT NULL
);
CREATE INDEX records_by_project ON session_records (project_id, session_date);
CREATE INDEX revisions_by_module ON revisions (module_id, version);
`;

// Next.js reloads modules during development. Keeping the connection on
// globalThis avoids opening a new one after every edit.
const store = globalThis as unknown as { demoDatabase?: DatabaseSync };

export function databasePath() {
  return process.env.DEMO_DB || "monitoring.sqlite";
}

export function openDatabase(path = databasePath()) {
  const db = new DatabaseSync(path);
  db.exec("PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;");
  if (path !== ":memory:") db.exec("PRAGMA journal_mode = WAL;");
  return db;
}

function readVersion(db: DatabaseSync) {
  return Number(db.prepare("PRAGMA user_version").get()?.user_version ?? 0);
}

function tableNames(db: DatabaseSync) {
  return db
    .prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'",
    )
    .all()
    .map((row) => String(row.name));
}

function createAndSeed(db: DatabaseSync) {
  db.exec(schema);
  seedDatabase(db);
  db.exec(`PRAGMA user_version = ${schemaVersion}`);
}

export function database() {
  if (store.demoDatabase) return store.demoDatabase;
  const db = openDatabase();
  if (readVersion(db) !== schemaVersion) {
    if (tableNames(db).length > 0) {
      db.close();
      throw new Error(
        `${databasePath()} was created by an earlier version of this demo. Run "npm run reset" to rebuild it. Resetting deletes changes made in the demo.`,
      );
    }
    transaction(db, () => createAndSeed(db));
  }
  store.demoDatabase = db;
  return db;
}

/** Swaps in a database that was opened from another file. */
export function replaceDatabase(db: DatabaseSync | undefined) {
  store.demoDatabase?.close();
  store.demoDatabase = db;
}

/** False for a copy written by a version of the demo with other tables. */
export function hasCurrentSchema(db: DatabaseSync) {
  return readVersion(db) === schemaVersion;
}

/** Drops every table and seeds again in one step, so a running server stays usable. */
export function resetDatabase(db: DatabaseSync) {
  db.exec("PRAGMA foreign_keys = OFF;");
  transaction(db, () => {
    for (const name of tableNames(db)) db.exec(`DROP TABLE "${name}"`);
    createAndSeed(db);
  });
  db.exec("PRAGMA foreign_keys = ON;");
}

export function transaction<Result>(db: DatabaseSync, work: () => Result) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = work();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}
