import { findAccess, findUser, signIn } from "../lib/access";
import { listModules } from "../lib/modules";

/**
 * Every test file gets its own database in memory, so tests never touch the
 * demo file. This runs before the first query because lib/db.ts reads the
 * settings only when the database is opened.
 */
process.env.DEMO_DB = ":memory:";
process.env.DEMO_ENABLED = "1";

export const people = { jordan: 1, morgan: 2, avery: 3, casey: 4, taylor: 5 };
export const primary = "mobile-monitoring";

export function accessFor(userId: number, project = primary) {
  const user = findUser(signIn(userId));
  const access = user && findAccess(user, project);
  if (!access) throw new Error(`Account ${userId} cannot open ${project}`);
  return access;
}

export function moduleId(domainSlug: string, number: number) {
  const found = listModules(accessFor(people.jordan)).find(
    (item) => item.domain.slug === domainSlug && item.number === number,
  );
  if (!found) throw new Error(`No module ${domainSlug} ${number}`);
  return found.id;
}
