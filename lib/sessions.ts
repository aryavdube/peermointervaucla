import type { SQLOutputValue } from "node:sqlite";
import { assertCan, type ProjectAccess } from "./access";
import { isCalendarDate, today } from "./dates";
import { database, transaction } from "./db";
import { RequestError } from "./errors";
import { sessionStatuses } from "./labels";
import type { ModuleSummary, SessionRecord, SessionStatus } from "./types";

/** Step 0 is "Before the call". Steps 1 to 6 are the conversation stages. */
const lastStep = 6;

export const selectRecords = `
  SELECT session_records.*, draft_steps.step,
    modules.number AS module_number, users.name AS coach_name,
    domains.slug AS domain_slug, domains.name AS domain_name,
    json_extract(revisions.content, '$.title') AS module_title
  FROM session_records
  JOIN modules ON modules.id = session_records.module_id
  JOIN domains ON domains.id = modules.domain_id
  JOIN users ON users.id = session_records.coach_id
  JOIN revisions ON revisions.id = modules.live_revision_id
  LEFT JOIN draft_steps ON draft_steps.record_id = session_records.id
  WHERE session_records.project_id = ?`;

export const newestFirst =
  "ORDER BY session_records.session_date DESC, session_records.id DESC";

export function toRecord(row: Record<string, SQLOutputValue>): SessionRecord {
  return {
    id: Number(row.id),
    studyId: String(row.study_id),
    moduleId: Number(row.module_id),
    moduleNumber: Number(row.module_number),
    moduleTitle: String(row.module_title),
    domainSlug: String(row.domain_slug),
    domainName: String(row.domain_name),
    coachId: Number(row.coach_id),
    coachName: String(row.coach_name),
    date: String(row.session_date),
    status: row.status as SessionStatus,
    step: row.step === null ? null : Number(row.step),
  };
}

export function listOwnRecords(access: ProjectAccess): SessionRecord[] {
  assertCan(access, "logSessions");
  return database()
    .prepare(`${selectRecords} AND session_records.coach_id = ? ${newestFirst}`)
    .all(access.project.id, access.user.id)
    .map(toRecord);
}

export function findOwnRecord(access: ProjectAccess, id: number) {
  return listOwnRecords(access).find((record) => record.id === id) ?? null;
}

type SessionInput = { studyId: string; moduleId: number; date: string };

function checkInput(access: ProjectAccess, input: SessionInput) {
  const db = database();
  const participant = db
    .prepare(
      "SELECT study_id FROM participants WHERE project_id = ? AND study_id = ?",
    )
    .get(access.project.id, input.studyId);
  if (!participant) throw new RequestError("Choose a study ID from the list.");
  const liveModule = db
    .prepare(
      "SELECT id FROM modules WHERE id = ? AND project_id = ? AND live_revision_id IS NOT NULL",
    )
    .get(input.moduleId, access.project.id);
  if (!liveModule) throw new RequestError("Choose a module from this project.");
  if (!isCalendarDate(input.date)) {
    throw new RequestError("Enter the session date.");
  }
  if (input.date > today()) {
    throw new RequestError("The session date cannot be in the future.");
  }
}

function isDuplicate(error: unknown) {
  return error instanceof Error && error.message.includes("UNIQUE constraint");
}

const duplicateMessage =
  "You already have a record for this study ID, module and date. Open it from your session log.";

function insertRecord(
  access: ProjectAccess,
  input: SessionInput,
  status: SessionStatus,
) {
  try {
    const result = database()
      .prepare(
        "INSERT INTO session_records (project_id, study_id, module_id, coach_id, session_date, status) VALUES (?, ?, ?, ?, ?, ?)",
      )
      .run(
        access.project.id,
        input.studyId,
        input.moduleId,
        access.user.id,
        input.date,
        status,
      );
    return Number(result.lastInsertRowid);
  } catch (error) {
    if (isDuplicate(error)) throw new RequestError(duplicateMessage);
    throw error;
  }
}

/**
 * Opens a coaching session. If this coach already has an open draft for the
 * same participant and module, that draft is returned instead of a second one.
 */
export function startSession(access: ProjectAccess, input: SessionInput) {
  assertCan(access, "logSessions");
  checkInput(access, input);
  const db = database();
  return transaction(db, () => {
    const open = db
      .prepare(
        "SELECT id FROM session_records WHERE project_id = ? AND study_id = ? AND module_id = ? AND coach_id = ? AND status = 'draft'",
      )
      .get(access.project.id, input.studyId, input.moduleId, access.user.id);
    if (open) return Number(open.id);
    const id = insertRecord(access, input, "draft");
    db.prepare("INSERT INTO draft_steps (record_id, step) VALUES (?, 1)").run(
      id,
    );
    return id;
  });
}

function requireOwnDraft(access: ProjectAccess, id: number) {
  assertCan(access, "logSessions");
  const row = database()
    .prepare(
      "SELECT status FROM session_records WHERE id = ? AND project_id = ? AND coach_id = ?",
    )
    .get(id, access.project.id, access.user.id);
  if (!row) throw new RequestError("This session is not in your log.");
  if (row.status !== "draft") {
    throw new RequestError("This session is already closed.");
  }
}

export function saveStep(access: ProjectAccess, id: number, step: number) {
  requireOwnDraft(access, id);
  if (!Number.isInteger(step) || step < 0 || step > lastStep) {
    throw new RequestError("Unknown step.");
  }
  database()
    .prepare(
      `INSERT INTO draft_steps (record_id, step) VALUES (?, ?)
       ON CONFLICT (record_id) DO UPDATE SET step = excluded.step`,
    )
    .run(id, step);
}

function checkStatus(status: string): SessionStatus {
  const known = sessionStatuses.find((value) => value === status);
  if (!known) throw new RequestError("Choose a status.");
  return known;
}

/** Changes an open draft. Closing it removes the saved step. */
export function updateDraft(
  access: ProjectAccess,
  id: number,
  input: SessionInput & { status: string },
) {
  requireOwnDraft(access, id);
  checkInput(access, input);
  const status = checkStatus(input.status);
  const db = database();
  try {
    transaction(db, () => {
      db.prepare(
        "UPDATE session_records SET study_id = ?, module_id = ?, session_date = ?, status = ? WHERE id = ?",
      ).run(input.studyId, input.moduleId, input.date, status, id);
      if (status !== "draft") {
        db.prepare("DELETE FROM draft_steps WHERE record_id = ?").run(id);
      }
    });
  } catch (error) {
    if (isDuplicate(error)) throw new RequestError(duplicateMessage);
    throw error;
  }
}

/** Records a session without going through the guide. */
export function logSession(
  access: ProjectAccess,
  input: SessionInput & { status: string },
) {
  assertCan(access, "logSessions");
  checkInput(access, input);
  return insertRecord(access, input, checkStatus(input.status));
}

export function discardDraft(access: ProjectAccess, id: number) {
  requireOwnDraft(access, id);
  database().prepare("DELETE FROM session_records WHERE id = ?").run(id);
}

export type CaseloadEntry = {
  studyId: string;
  domainSlug: string;
  domainName: string;
  /** Best status recorded for each module number in this domain. */
  progress: Record<number, SessionStatus>;
  lastRecord: SessionRecord;
  openDraft: SessionRecord | null;
  next: ModuleSummary | null;
};

const statusRank: Record<SessionStatus, number> = {
  not_completed: 1,
  draft: 2,
  completed: 3,
};

export function progressByModule(records: SessionRecord[]) {
  const progress: Record<number, SessionStatus> = {};
  for (const record of records) {
    const current = progress[record.moduleNumber];
    if (!current || statusRank[record.status] > statusRank[current]) {
      progress[record.moduleNumber] = record.status;
    }
  }
  return progress;
}

/**
 * Suggests a module. A session that was not completed is offered again.
 * Otherwise it is the one after the furthest completed module, so modules the
 * coach chose to skip are not brought back.
 */
function suggestNext(records: SessionRecord[], modules: ModuleSummary[]) {
  const [latest] = records;
  if (latest.status !== "completed") {
    return modules.find((item) => item.id === latest.moduleId) ?? null;
  }
  const furthest = Math.max(
    ...records
      .filter((record) => record.status === "completed")
      .map((record) => record.moduleNumber),
  );
  return modules.find((item) => item.number > furthest) ?? null;
}

/** One row for each participant and manual in the coach's own log. */
export function buildCaseload(
  records: SessionRecord[],
  modules: ModuleSummary[],
): CaseloadEntry[] {
  const groups = new Map<string, SessionRecord[]>();
  for (const record of records) {
    const key = `${record.studyId}/${record.domainSlug}`;
    groups.set(key, [...(groups.get(key) ?? []), record]);
  }
  const entries = [...groups.values()].map((group): CaseloadEntry => {
    const [lastRecord] = group;
    const progress = progressByModule(group);
    const openDraft = group.find((record) => record.status === "draft") ?? null;
    const inDomain = modules.filter(
      (item) => item.domain.slug === lastRecord.domainSlug,
    );
    return {
      studyId: lastRecord.studyId,
      domainSlug: lastRecord.domainSlug,
      domainName: lastRecord.domainName,
      progress,
      lastRecord,
      openDraft,
      next: suggestNext(group, inDomain),
    };
  });
  // Open drafts first, then whoever has waited longest since the last session.
  return entries.sort((a, b) => {
    if (Boolean(a.openDraft) !== Boolean(b.openDraft)) {
      return a.openDraft ? -1 : 1;
    }
    return a.lastRecord.date.localeCompare(b.lastRecord.date);
  });
}
