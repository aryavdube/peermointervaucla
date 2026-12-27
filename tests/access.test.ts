import "./helpers";
import assert from "node:assert/strict";
import { test } from "node:test";
import { findAccess, findUser, signIn, signOut } from "../lib/access";
import { AccessError, RequestError } from "../lib/errors";
import { listMedia } from "../lib/media";
import { findModuleForEditing, listModules, saveDraft } from "../lib/modules";
import { bestPathFor, safeNextPath } from "../lib/paths";
import {
  addStudyId,
  createProject,
  listMembers,
  listProjects,
  setMemberRole,
} from "../lib/projects";
import { listProjectRecords } from "../lib/reports";
import { listOwnRecords, startSession } from "../lib/sessions";
import { accessFor, moduleId, people, primary } from "./helpers";

test("sign-in needs a known account and ends when signed out", () => {
  assert.throws(() => signIn(99), RequestError);
  assert.equal(findUser(undefined), null);
  assert.equal(findUser("made-up-token"), null);
  const token = signIn(people.jordan);
  assert.equal(findUser(token)?.name, "Jordan Lee");
  signOut(token);
  assert.equal(findUser(token), null);
});

test("demo accounts stop working when the demo is turned off", () => {
  const token = signIn(people.taylor);
  process.env.DEMO_ENABLED = "0";
  try {
    assert.equal(findUser(token), null);
    assert.throws(() => signIn(people.taylor), AccessError);
  } finally {
    process.env.DEMO_ENABLED = "1";
  }
});

test("a coach cannot reach reports, content or members", () => {
  const coach = accessFor(people.jordan);
  assert.throws(() => listProjectRecords(coach), AccessError);
  assert.throws(
    () => findModuleForEditing(coach, "stress-management", 4),
    AccessError,
  );
  assert.throws(
    () =>
      saveDraft(coach, {
        moduleId: moduleId("stress-management", 4),
        content: {},
        basedOnVersion: 1,
      }),
    AccessError,
  );
  assert.throws(() => listMedia(coach), AccessError);
  assert.throws(() => listMembers(coach), AccessError);
  assert.throws(
    () => setMemberRole(coach, people.jordan, "editor"),
    AccessError,
  );
  assert.throws(() =>
    createProject(coach.user, { name: "X", description: "Y" }),
  );
});

test("editors, investigators and administrators cannot record sessions", () => {
  for (const person of [people.casey, people.avery, people.taylor]) {
    const access = accessFor(person);
    assert.throws(() => listOwnRecords(access), AccessError);
    assert.throws(
      () =>
        startSession(access, {
          studyId: "MM-1042",
          moduleId: moduleId("sleep", 1),
          date: "2026-01-05",
        }),
      AccessError,
    );
  }
  assert.throws(() => listProjectRecords(accessFor(people.casey)), AccessError);
});

test("projects are separate", () => {
  const jordan = findUser(signIn(people.jordan))!;
  assert.equal(findAccess(jordan, "harbor"), null);
  assert.equal(findAccess(jordan, "no-such-project"), null);
  assert.deepEqual(
    listProjects(jordan).map((project) => project.slug),
    [primary],
  );
  const harbor = accessFor(people.avery, "harbor");
  assert.equal(listModules(harbor).length, 1);
  assert.ok(
    listProjectRecords(harbor).every((record) =>
      record.studyId.startsWith("HP-"),
    ),
  );
  // Morgan coaches in both projects. A module ID from one is refused in the other.
  assert.throws(
    () =>
      startSession(accessFor(people.morgan, "harbor"), {
        studyId: "HP-2001",
        moduleId: moduleId("sleep", 1),
        date: "2026-01-05",
      }),
    RequestError,
  );
});

test("an administrator creates a project, assigns a role and removes it", () => {
  const admin = accessFor(people.taylor);
  const slug = createProject(admin.user, {
    name: "Sample Project",
    description: "Fictional.",
  });
  assert.equal(slug, "sample-project");
  assert.throws(
    () =>
      createProject(admin.user, {
        name: "sample project",
        description: "Again",
      }),
    /already exists/,
  );
  const project = accessFor(people.taylor, slug);
  setMemberRole(project, people.jordan, "investigator");
  assert.equal(accessFor(people.jordan, slug).role, "investigator");
  setMemberRole(project, people.jordan, null);
  assert.throws(() => accessFor(people.jordan, slug));
  assert.throws(() => setMemberRole(project, people.taylor, "coach"));
  addStudyId(project, "sp-3001");
  assert.throws(() => addStudyId(project, "SP-3001"), /already exists/);
  assert.throws(() => addStudyId(project, "John Smith"), RequestError);
});

test("return addresses stay inside the site", () => {
  const home = `/projects/${primary}`;
  assert.equal(safeNextPath("https://example.com"), home);
  assert.equal(safeNextPath("//example.com/projects"), home);
  assert.equal(safeNextPath("/projects\\..\\evil"), home);
  assert.equal(safeNextPath("/projectsevil"), home);
  assert.equal(
    safeNextPath(`${home}/reports?study=MM-1042`),
    `${home}/reports?study=MM-1042`,
  );
});

test("switching account keeps the page only when the new role can open it", () => {
  const home = `/projects/${primary}`;
  const user = (id: number) => findUser(signIn(id))!;
  assert.equal(bestPathFor(user(people.avery), `${home}/sessions`), home);
  assert.equal(
    bestPathFor(user(people.avery), `${home}/reports`),
    `${home}/reports`,
  );
  assert.equal(
    bestPathFor(user(people.jordan), "/projects/harbor"),
    "/projects",
  );
  assert.equal(
    bestPathFor(user(people.morgan), `${home}/manuals/sleep/03?session=9`),
    `${home}/manuals/sleep/03`,
  );
});
