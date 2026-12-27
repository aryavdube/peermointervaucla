import { assertCan, type ProjectAccess } from "./access";
import { database } from "./db";
import { AccessError, RequestError } from "./errors";
import type { Domain, Project, Role, User } from "./types";

export type AssignableRole = Exclude<Role, "admin">;
export const assignableRoles: AssignableRole[] = [
  "coach",
  "editor",
  "investigator",
];

export type ProjectListItem = Project & {
  role: Role;
  memberCount: number;
  moduleCount: number;
};

export type Member = { user: User; role: Role | null };

const studyIdPattern = /^[A-Z]{2,4}-\d{3,5}$/;

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function requiredText(value: string, label: string, maxLength: number) {
  const text = value.trim();
  if (!text) throw new RequestError(`Enter a ${label}.`);
  if (text.length > maxLength) {
    throw new RequestError(
      `Keep the ${label} to ${maxLength} characters or fewer.`,
    );
  }
  return text;
}

function requireAdmin(user: User) {
  if (!user.isAdmin) {
    throw new AccessError("Only a site administrator can do this.");
  }
}

export function listProjects(user: User): ProjectListItem[] {
  return database()
    .prepare(
      `SELECT projects.*, memberships.role,
         (SELECT COUNT(*) FROM memberships m WHERE m.project_id = projects.id) AS member_count,
         (SELECT COUNT(*) FROM modules WHERE modules.project_id = projects.id) AS module_count
       FROM projects
       LEFT JOIN memberships
         ON memberships.project_id = projects.id AND memberships.user_id = ?
       WHERE ? OR memberships.role IS NOT NULL
       ORDER BY projects.id`,
    )
    .all(user.id, user.isAdmin ? 1 : 0)
    .map((row) => ({
      id: Number(row.id),
      slug: String(row.slug),
      name: String(row.name),
      description: String(row.description),
      role: user.isAdmin ? "admin" : (row.role as Role),
      memberCount: Number(row.member_count),
      moduleCount: Number(row.module_count),
    }));
}

export function createProject(
  user: User,
  input: { name: string; description: string },
) {
  requireAdmin(user);
  const name = requiredText(input.name, "project name", 60);
  const description = requiredText(input.description, "description", 240);
  const slug = slugify(name);
  if (!slug) throw new RequestError("Use letters or numbers in the name.");
  const db = database();
  const existing = db
    .prepare("SELECT id FROM projects WHERE slug = ? OR lower(name) = lower(?)")
    .get(slug, name);
  if (existing) {
    throw new RequestError("A project with this name already exists.");
  }
  db.prepare(
    "INSERT INTO projects (slug, name, description) VALUES (?, ?, ?)",
  ).run(slug, name, description);
  return slug;
}

export function listStaff(): User[] {
  return database()
    .prepare("SELECT id, name, is_admin FROM users ORDER BY id")
    .all()
    .map((row) => ({
      id: Number(row.id),
      name: String(row.name),
      isAdmin: row.is_admin === 1,
    }));
}

export function listMembers(access: ProjectAccess): Member[] {
  assertCan(access, "manageProject");
  return database()
    .prepare(
      `SELECT users.id, users.name, users.is_admin, memberships.role
       FROM users
       LEFT JOIN memberships
         ON memberships.user_id = users.id AND memberships.project_id = ?
       ORDER BY users.id`,
    )
    .all(access.project.id)
    .map((row) => ({
      user: {
        id: Number(row.id),
        name: String(row.name),
        isAdmin: row.is_admin === 1,
      },
      role: row.is_admin === 1 ? "admin" : (row.role as Role | null),
    }));
}

/** Pass null to remove the person from the project. Their records are kept. */
export function setMemberRole(
  access: ProjectAccess,
  userId: number,
  role: AssignableRole | null,
) {
  assertCan(access, "manageProject");
  const db = database();
  const person = db
    .prepare("SELECT is_admin FROM users WHERE id = ?")
    .get(userId);
  if (!person) throw new RequestError("Choose a staff account.");
  if (person.is_admin === 1) {
    throw new RequestError("Site administrators already have full access.");
  }
  if (role === null) {
    db.prepare(
      "DELETE FROM memberships WHERE project_id = ? AND user_id = ?",
    ).run(access.project.id, userId);
    return;
  }
  if (!assignableRoles.includes(role)) {
    throw new RequestError("Choose a role from the list.");
  }
  db.prepare(
    `INSERT INTO memberships (project_id, user_id, role) VALUES (?, ?, ?)
     ON CONFLICT (project_id, user_id) DO UPDATE SET role = excluded.role`,
  ).run(access.project.id, userId, role);
}

export function addStaffAccount(access: ProjectAccess, name: string) {
  assertCan(access, "manageProject");
  const cleanName = requiredText(name, "name", 60);
  const db = database();
  const existing = db
    .prepare("SELECT id FROM users WHERE lower(name) = lower(?)")
    .get(cleanName);
  if (existing) throw new RequestError("That demo account already exists.");
  db.prepare("INSERT INTO users (name) VALUES (?)").run(cleanName);
}

export function listStudyIds(access: ProjectAccess): string[] {
  assertCan(access, "view");
  return database()
    .prepare(
      "SELECT study_id FROM participants WHERE project_id = ? ORDER BY study_id",
    )
    .all(access.project.id)
    .map((row) => String(row.study_id));
}

export function addStudyId(access: ProjectAccess, value: string) {
  assertCan(access, "manageProject");
  const studyId = value.trim().toUpperCase();
  if (!studyIdPattern.test(studyId)) {
    throw new RequestError(
      "Use a code such as MM-1201: two to four letters, a hyphen, then three to five digits.",
    );
  }
  const result = database()
    .prepare(
      "INSERT OR IGNORE INTO participants (project_id, study_id) VALUES (?, ?)",
    )
    .run(access.project.id, studyId);
  if (!result.changes) throw new RequestError(`${studyId} already exists.`);
}

export function listDomains(access: ProjectAccess): Domain[] {
  assertCan(access, "view");
  return database()
    .prepare("SELECT * FROM domains WHERE project_id = ? ORDER BY position")
    .all(access.project.id)
    .map((row) => ({
      id: Number(row.id),
      slug: String(row.slug),
      name: String(row.name),
      summary: String(row.summary),
      position: Number(row.position),
    }));
}

export function createDomain(
  access: ProjectAccess,
  input: { name: string; summary: string },
) {
  assertCan(access, "editContent");
  const name = requiredText(input.name, "manual name", 60);
  const summary = requiredText(input.summary, "description", 240);
  const slug = slugify(name);
  if (!slug) throw new RequestError("Use letters or numbers in the name.");
  const db = database();
  const next = db
    .prepare(
      "SELECT COALESCE(MAX(position), 0) + 1 AS position FROM domains WHERE project_id = ?",
    )
    .get(access.project.id)!;
  const result = db
    .prepare(
      "INSERT OR IGNORE INTO domains (project_id, slug, name, summary, position) VALUES (?, ?, ?, ?, ?)",
    )
    .run(access.project.id, slug, name, summary, next.position);
  if (!result.changes) {
    throw new RequestError("This project already has a manual with that name.");
  }
}
