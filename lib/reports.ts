import { assertCan, type ProjectAccess } from "./access";
import { isCalendarDate, weekStart, addDays } from "./dates";
import { database } from "./db";
import { moduleCode, statusLabels } from "./labels";
import { newestFirst, selectRecords, toRecord } from "./sessions";
import type { SessionRecord } from "./types";

export type ReportFilters = {
  from: string;
  to: string;
  domain: string;
  coach: string;
  study: string;
  status: string;
};

type SearchParams = Record<string, string | string[] | undefined>;

export function readFilters(params: SearchParams): ReportFilters {
  function read(name: string) {
    const value = params[name];
    return typeof value === "string" ? value : "";
  }
  return {
    from: isCalendarDate(read("from")) ? read("from") : "",
    to: isCalendarDate(read("to")) ? read("to") : "",
    domain: read("domain"),
    coach: read("coach"),
    study: read("study"),
    status: read("status"),
  };
}

export function countFilters(filters: ReportFilters) {
  return Object.values(filters).filter(Boolean).length;
}

/** All project records. Used to build filter options and participant history. */
export function listProjectRecords(access: ProjectAccess): SessionRecord[] {
  assertCan(access, "viewReports");
  return (
    database()
      .prepare(`${selectRecords} ${newestFirst}`)
      .all(access.project.id)
      .map(toRecord)
      // The saved step belongs to the coach who owns the draft.
      .map((record) => ({ ...record, step: null }))
  );
}

export function applyFilters(
  records: SessionRecord[],
  filters: ReportFilters,
): SessionRecord[] {
  return records.filter(
    (record) =>
      (!filters.from || record.date >= filters.from) &&
      (!filters.to || record.date <= filters.to) &&
      (!filters.domain || record.domainSlug === filters.domain) &&
      (!filters.coach || String(record.coachId) === filters.coach) &&
      (!filters.study || record.studyId === filters.study) &&
      (!filters.status || record.status === filters.status),
  );
}

export type Tally = {
  logged: number;
  completed: number;
  draft: number;
  notCompleted: number;
};

export function tally(records: SessionRecord[]): Tally {
  const count = (status: SessionRecord["status"]) =>
    records.filter((record) => record.status === status).length;
  return {
    logged: records.length,
    completed: count("completed"),
    draft: count("draft"),
    notCompleted: count("not_completed"),
  };
}

export function groupTallies(
  records: SessionRecord[],
  keyOf: (record: SessionRecord) => string,
) {
  const groups = new Map<string, SessionRecord[]>();
  for (const record of records) {
    const key = keyOf(record);
    groups.set(key, [...(groups.get(key) ?? []), record]);
  }
  return new Map([...groups].map(([key, group]) => [key, tally(group)]));
}

export type WeekTotal = { week: string; completed: number; other: number };

/** Sessions per calendar week, including the empty weeks in between. */
export function sessionsByWeek(records: SessionRecord[]): WeekTotal[] {
  if (!records.length) return [];
  const byWeek = groupTallies(records, (record) => weekStart(record.date));
  const weeks = [...byWeek.keys()].sort();
  const totals: WeekTotal[] = [];
  const last = weeks[weeks.length - 1];
  for (let week = weeks[0]; week <= last; week = addDays(week, 7)) {
    const entry = byWeek.get(week);
    totals.push({
      week,
      completed: entry?.completed ?? 0,
      other: entry ? entry.logged - entry.completed : 0,
    });
  }
  return totals;
}

function csvCell(value: string) {
  // A leading apostrophe stops spreadsheet programs from running formulas.
  const safe = /^[\s=+@-]/.test(value) ? `'${value}` : value;
  return `"${safe.replaceAll('"', '""')}"`;
}

export function toCsv(records: SessionRecord[]) {
  const header = [
    "Record",
    "Study ID",
    "Session date",
    "Domain",
    "Module",
    "Module title",
    "Coach",
    "Status",
  ];
  const rows = records.map((record) => [
    String(record.id),
    record.studyId,
    record.date,
    record.domainName,
    moduleCode(record.moduleNumber),
    record.moduleTitle,
    record.coachName,
    statusLabels[record.status],
  ]);
  return [header, ...rows]
    .map((row) => row.map(csvCell).join(","))
    .join("\r\n");
}
