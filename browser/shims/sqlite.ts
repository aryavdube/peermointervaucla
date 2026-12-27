import initSqlJs, { type Database, type SqlValue } from "sql.js";
import wasm from "sql.js/dist/sql-wasm.wasm?url";

const sql = await initSqlJs({ locateFile: () => wasm });
const foreignKeysOn = "PRAGMA foreign_keys = ON;";
let savedFile: Uint8Array | undefined;

/** The file that the next opened database starts from. */
export function startFrom(bytes: Uint8Array | undefined) {
  savedFile = bytes;
}

/** The parts of node:sqlite that lib/ uses, on SQLite compiled for browsers. */
export class DatabaseSync {
  private db: Database;

  constructor() {
    this.db = new sql.Database(savedFile);
  }
  exec(text: string) {
    this.db.exec(text);
  }
  close() {
    this.db.close();
  }
  export() {
    const bytes = this.db.export();
    // sql.js reopens the database after an export, which clears settings.
    this.db.exec(foreignKeysOn);
    return bytes;
  }
  prepare(text: string) {
    const read = (values: SqlValue[], limit: number) => {
      const statement = this.db.prepare(text);
      try {
        statement.bind(values);
        const rows: Record<string, SqlValue>[] = [];
        while (rows.length < limit && statement.step()) {
          rows.push(statement.getAsObject());
        }
        return rows;
      } finally {
        statement.free();
      }
    };
    return {
      get: (...values: SqlValue[]) => read(values, 1)[0],
      all: (...values: SqlValue[]) => read(values, Infinity),
      run: (...values: SqlValue[]) => {
        read(values, Infinity);
        const changes = this.db.getRowsModified();
        const [result] = this.db.exec("SELECT last_insert_rowid()");
        return { changes, lastInsertRowid: Number(result.values[0][0]) };
      },
    };
  }
}
