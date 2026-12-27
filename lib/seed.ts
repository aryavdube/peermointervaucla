import type { DatabaseSync } from "node:sqlite";
import { curriculum, type SeedDomain } from "../data/curriculum";
import {
  harborDomain,
  projects,
  seededSessions,
  staff,
  studyIds,
} from "../data/demo";
import { addDays, today } from "./dates";

/**
 * Fills an empty database with fictional records. Session dates are counted
 * back from the day the database is created, so the demo never looks stale.
 */
export function seedDatabase(db: DatabaseSync) {
  const insertUser = db.prepare(
    "INSERT INTO users (id, name, is_admin) VALUES (?, ?, ?)",
  );
  for (const person of staff) {
    insertUser.run(person.id, person.name, person.isAdmin ? 1 : 0);
  }

  const insertProject = db.prepare(
    "INSERT INTO projects (id, slug, name, description) VALUES (?, ?, ?, ?)",
  );
  const insertMember = db.prepare(
    "INSERT INTO memberships (project_id, user_id, role) VALUES (?, ?, ?)",
  );
  const insertParticipant = db.prepare(
    "INSERT INTO participants (project_id, study_id) VALUES (?, ?)",
  );
  for (const project of projects) {
    insertProject.run(
      project.id,
      project.slug,
      project.name,
      project.description,
    );
    for (const [userId, role] of project.members) {
      insertMember.run(project.id, userId, role);
    }
    for (const studyId of studyIds[project.slug]) {
      insertParticipant.run(project.id, studyId);
    }
  }

  seedDomains(db, 1, curriculum);
  seedDomains(db, 2, [harborDomain]);
  seedSessions(db);
}

function seedDomains(
  db: DatabaseSync,
  projectId: number,
  domains: SeedDomain[],
) {
  const insertDomain = db.prepare(
    "INSERT INTO domains (project_id, slug, name, summary, position) VALUES (?, ?, ?, ?, ?)",
  );
  const insertModule = db.prepare(
    "INSERT INTO modules (project_id, domain_id, number, kind, provenance, published) VALUES (?, ?, ?, ?, ?, ?)",
  );
  const insertRevision = db.prepare(
    "INSERT INTO revisions (module_id, version, state, content, created_at) VALUES (?, 1, 'original', ?, ?)",
  );
  const setLive = db.prepare(
    "UPDATE modules SET live_revision_id = ? WHERE id = ?",
  );
  const createdAt = new Date().toISOString();

  domains.forEach((domain, index) => {
    const domainId = insertDomain.run(
      projectId,
      domain.slug,
      domain.name,
      domain.summary,
      index + 1,
    ).lastInsertRowid;
    for (const item of domain.modules) {
      // Only the module that follows a supplied document starts as published.
      const published = item.provenance === "source" ? 1 : 0;
      const moduleId = insertModule.run(
        projectId,
        domainId,
        item.number,
        item.kind,
        item.provenance,
        published,
      ).lastInsertRowid;
      const revisionId = insertRevision.run(
        moduleId,
        JSON.stringify(item.content),
        createdAt,
      ).lastInsertRowid;
      setLive.run(revisionId, moduleId);
    }
  });
}

function seedSessions(db: DatabaseSync) {
  const findModule = db.prepare(
    `SELECT modules.id FROM modules JOIN domains ON domains.id = modules.domain_id
     WHERE modules.project_id = ? AND domains.slug = ? AND modules.number = ?`,
  );
  const insertRecord = db.prepare(
    "INSERT INTO session_records (project_id, study_id, module_id, coach_id, session_date, status) VALUES (?, ?, ?, ?, ?, ?)",
  );
  const insertStep = db.prepare(
    "INSERT INTO draft_steps (record_id, step) VALUES (?, ?)",
  );
  const seedDay = today();
  for (const session of seededSessions) {
    const moduleId = findModule.get(
      session.projectId,
      session.domain,
      session.module,
    )!.id;
    const recordId = insertRecord.run(
      session.projectId,
      session.studyId,
      moduleId,
      session.coachId,
      addDays(seedDay, -session.daysAgo),
      session.status,
    ).lastInsertRowid;
    if (session.step !== undefined) insertStep.run(recordId, session.step);
  }
}
