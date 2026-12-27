import { createHash, randomBytes } from "node:crypto";
import { database } from "./db";
import { AccessError, RequestError } from "./errors";
import type { Project, Role, User } from "./types";

/**
 * DEMO SIGN-IN. Choosing an account is the whole check. A production version
 * replaces signIn() and findUser() with the institution's identity provider.
 * Everything after that point works from the returned User.
 */
const loginLifetimeMs = 8 * 60 * 60 * 1000;

export type Capability =
  "view" | "logSessions" | "viewReports" | "editContent" | "manageProject";

const capabilitiesByRole: Record<Role, Capability[]> = {
  coach: ["view", "logSessions"],
  editor: ["view", "editContent"],
  investigator: ["view", "viewReports"],
  admin: ["view", "viewReports", "editContent", "manageProject"],
};

/** Proof that a person belongs to a project. Every data function takes one. */
export type ProjectAccess = { user: User; project: Project; role: Role };

export function can(role: Role, capability: Capability) {
  return capabilitiesByRole[role].includes(capability);
}

export function assertCan(access: ProjectAccess, capability: Capability) {
  if (!can(access.role, capability)) throw new AccessError();
}

function hash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function demoEnabled() {
  return process.env.DEMO_ENABLED === "1";
}

export function signIn(userId: number) {
  if (!demoEnabled()) {
    throw new AccessError("Demo accounts are turned off on this server.");
  }
  const db = database();
  if (!db.prepare("SELECT id FROM users WHERE id = ?").get(userId)) {
    throw new RequestError("Choose one of the demo accounts.");
  }
  const token = randomBytes(32).toString("base64url");
  db.prepare("DELETE FROM logins WHERE expires_at < ?").run(Date.now());
  db.prepare(
    "INSERT INTO logins (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
  ).run(hash(token), userId, Date.now() + loginLifetimeMs);
  return token;
}

export function signOut(token: string) {
  database()
    .prepare("DELETE FROM logins WHERE token_hash = ?")
    .run(hash(token));
}

export function findUser(token: string | undefined): User | null {
  if (!token || !demoEnabled()) return null;
  const row = database()
    .prepare(
      `SELECT users.id, users.name, users.is_admin
       FROM logins JOIN users ON users.id = logins.user_id
       WHERE logins.token_hash = ? AND logins.expires_at > ?`,
    )
    .get(hash(token), Date.now());
  if (!row) return null;
  return {
    id: Number(row.id),
    name: String(row.name),
    isAdmin: row.is_admin === 1,
  };
}

/** Returns null both when the project does not exist and when it is not assigned. */
export function findAccess(
  user: User,
  projectSlug: string,
): ProjectAccess | null {
  const row = database()
    .prepare(
      `SELECT projects.id, projects.slug, projects.name, projects.description, memberships.role
       FROM projects
       LEFT JOIN memberships
         ON memberships.project_id = projects.id AND memberships.user_id = ?
       WHERE projects.slug = ?`,
    )
    .get(user.id, projectSlug);
  if (!row) return null;
  const role = user.isAdmin ? "admin" : (row.role as Role | null);
  if (!role) return null;
  return {
    user,
    role,
    project: {
      id: Number(row.id),
      slug: String(row.slug),
      name: String(row.name),
      description: String(row.description),
    },
  };
}
