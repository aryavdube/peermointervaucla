import { databasePath, openDatabase, resetDatabase } from "../lib/db";

const path = databasePath();
if (!path.endsWith(".sqlite")) {
  throw new Error(
    `DEMO_DB is "${path}". Reset only runs on a file that ends in .sqlite.`,
  );
}
const db = openDatabase(path);
resetDatabase(db);
db.close();
console.log(`${path} was rebuilt with the original fictional records.`);
console.log(
  "Demo changes and sign-ins were removed. Sign in again to continue.",
);
