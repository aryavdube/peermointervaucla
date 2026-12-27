import "./helpers";
import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, today } from "../lib/dates";
import { RequestError } from "../lib/errors";
import { listModules } from "../lib/modules";
import {
  applyFilters,
  groupTallies,
  listProjectRecords,
  readFilters,
  sessionsByWeek,
  tally,
  toCsv,
} from "../lib/reports";
import {
  buildCaseload,
  discardDraft,
  findOwnRecord,
  listOwnRecords,
  logSession,
  saveStep,
  startSession,
  updateDraft,
} from "../lib/sessions";
import { accessFor, moduleId, people } from "./helpers";

const coach = () => accessFor(people.jordan);
const investigator = () => accessFor(people.avery);

test("a session is started, resumed, completed and shown in the report", () => {
  const before = tally(listProjectRecords(investigator()));
  const input = {
    studyId: "MM-1167",
    moduleId: moduleId("stress-management", 4),
    date: today(),
  };
  const id = startSession(coach(), input);
  assert.equal(findOwnRecord(coach(), id)?.status, "draft");

  // Starting again returns the open draft, even on another day.
  assert.equal(startSession(coach(), input), id);
  assert.equal(
    startSession(coach(), { ...input, date: addDays(today(), -1) }),
    id,
  );

  saveStep(coach(), id, 3);
  assert.equal(findOwnRecord(coach(), id)?.step, 3);
  updateDraft(coach(), id, { ...input, status: "completed" });
  assert.equal(findOwnRecord(coach(), id)?.status, "completed");
  assert.equal(findOwnRecord(coach(), id)?.step, null);

  const after = tally(listProjectRecords(investigator()));
  assert.equal(after.logged, before.logged + 1);
  assert.equal(after.completed, before.completed + 1);
});

test("a closed session cannot be changed or deleted", () => {
  const closed = listOwnRecords(coach()).find(
    (record) => record.status === "completed",
  )!;
  const input = {
    studyId: closed.studyId,
    moduleId: closed.moduleId,
    date: closed.date,
    status: "draft",
  };
  assert.throws(() => updateDraft(coach(), closed.id, input), /already closed/);
  assert.throws(() => discardDraft(coach(), closed.id), /already closed/);
  assert.throws(() => saveStep(coach(), closed.id, 2), /already closed/);
});

test("coaches cannot open or change each other's drafts", () => {
  const draft = listOwnRecords(coach()).find((r) => r.status === "draft")!;
  const other = accessFor(people.morgan);
  assert.equal(findOwnRecord(other, draft.id), null);
  assert.throws(() => saveStep(other, draft.id, 2), /not in your log/);
  assert.throws(() => discardDraft(other, draft.id), /not in your log/);
  assert.ok(listProjectRecords(investigator()).every((r) => r.step === null));
});

test("invalid and duplicate records are refused", () => {
  const input = {
    studyId: "MM-1155",
    moduleId: moduleId("sleep", 2),
    date: addDays(today(), -3),
    status: "completed",
  };
  logSession(coach(), input);
  assert.throws(() => logSession(coach(), input), /already have a record/);
  const invalid = [
    { ...input, studyId: "Jane Doe" },
    { ...input, studyId: "HP-2001" },
    { ...input, moduleId: 9999 },
    { ...input, date: "2026-02-30" },
    { ...input, date: addDays(today(), 1) },
    { ...input, date: addDays(today(), -4), status: "done" },
  ];
  for (const attempt of invalid) {
    assert.throws(() => logSession(coach(), attempt), RequestError);
  }
});

test("a draft can be deleted by the coach who owns it", () => {
  const id = startSession(coach(), {
    studyId: "MM-1106",
    moduleId: moduleId("physical-activity", 1),
    date: today(),
  });
  discardDraft(coach(), id);
  assert.equal(findOwnRecord(coach(), id), null);
});

test("the caseload suggests a sensible next module", () => {
  const access = accessFor(people.morgan);
  const caseload = buildCaseload(listOwnRecords(access), listModules(access));
  const find = (studyId: string) =>
    caseload.find((entry) => entry.studyId === studyId)!;
  assert.equal(caseload[0].studyId, "MM-1120", "open drafts come first");
  assert.equal(find("MM-1106").next?.number, 9);
  assert.equal(find("MM-1155").next?.number, 6, "not completed is repeated");

  logSession(access, {
    studyId: "MM-1167",
    moduleId: moduleId("sleep", 2),
    date: today(),
    status: "completed",
  });
  const updated = buildCaseload(listOwnRecords(access), listModules(access));
  const skipped = updated.find((entry) => entry.studyId === "MM-1167");
  assert.equal(skipped?.next?.number, 3, "a skipped module is not suggested");
});

test("report totals match the records under every filter", () => {
  const all = listProjectRecords(investigator());
  const byDomain = groupTallies(all, (record) => record.domainSlug);
  const sum = [...byDomain.values()].reduce((n, t) => n + t.logged, 0);
  assert.equal(sum, all.length);

  const weeks = sessionsByWeek(all);
  assert.equal(
    weeks.reduce((n, week) => n + week.completed + week.other, 0),
    all.length,
  );
  weeks.slice(1).forEach((week, index) => {
    assert.equal(
      week.week,
      addDays(weeks[index].week, 7),
      "no week is skipped",
    );
  });

  const filtered = applyFilters(
    all,
    readFilters({ study: "MM-1078", status: "completed" }),
  );
  assert.equal(filtered.length, 6);
  const from = filtered[2].date;
  const bounded = applyFilters(filtered, readFilters({ from, to: from }));
  assert.equal(bounded.length, 1, "date limits include the day itself");
  assert.equal(
    applyFilters(all, readFilters({ from: "nonsense" })).length,
    all.length,
  );
  assert.equal(applyFilters(all, readFilters({ coach: "999" })).length, 0);
});

test("the CSV has one row for each record and cannot run formulas", () => {
  const all = listProjectRecords(investigator());
  const rows = toCsv(all).split("\r\n");
  assert.equal(rows.length, all.length + 1);
  const unsafe = toCsv([{ ...all[0], moduleTitle: '=SUM("A1")' }]);
  assert.match(unsafe, /"'=SUM\(""A1""\)"/);
});
