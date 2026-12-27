import assert from "node:assert/strict";
import { test } from "node:test";
import { PDFDocument } from "pdf-lib";
import { curriculum } from "../data/curriculum";
import outline from "../data/curriculum/outline.json";
import { cleanContent, findProblems } from "../lib/content";
import { createHandoutPdf } from "../lib/handout-pdf";

const modules = curriculum.flatMap((domain) =>
  domain.modules.map((item) => ({ ...item, domain: domain.name })),
);

function name(item: (typeof modules)[number]) {
  return `${item.domain} ${item.number}`;
}

test("there are 19 numbered modules in each of the three manuals", () => {
  assert.equal(curriculum.length, 3);
  for (const domain of curriculum) {
    assert.deepEqual(
      domain.modules.map((item) => item.number),
      Array.from({ length: 19 }, (_, index) => index + 1),
    );
  }
});

test("titles and descriptions follow the supplied outline", () => {
  modules.forEach((item, index) => {
    const [title, summary] = outline[index];
    // The coach guide writes this title with an ampersand.
    const expected = title.replace("Breathing and", "Breathing &");
    assert.equal(item.content.title, expected);
    assert.equal(item.content.summary, summary);
  });
});

test("every module is complete enough to publish", () => {
  for (const item of modules) {
    assert.deepEqual(findProblems(item.content), [], name(item));
    assert.deepEqual(cleanContent(item.content), item.content, name(item));
  }
});

test("session text is written for its own topic, not shared between modules", () => {
  const unique = (values: string[]) => new Set(values).size;
  assert.equal(unique(modules.map((m) => m.content.purpose)), 57);
  assert.equal(unique(modules.map((m) => m.content.checkIn.say[0])), 57);
  assert.equal(unique(modules.map((m) => m.content.skill.say[0])), 57);
  assert.equal(unique(modules.map((m) => m.content.handout.opening)), 57);
  assert.equal(unique(modules.map((m) => m.content.exampleGoal)), 57);
});

test("Module 4 keeps the wording and limits of the supplied guide", () => {
  const { content, provenance } = curriculum[0].modules[3];
  assert.equal(provenance, "source");
  assert.equal(content.practice.kind, "senses");
  assert.deepEqual(content.practice.columns, ["See", "Feel", "Hear"]);
  assert.match(content.practice.alternative, /do not need to breathe deeply/);
  assert.match(content.safety.join(" "), /do not diagnose/);
  assert.match(content.monitoring.coach.join(" "), /cannot diagnose stress/);
});

test("handouts contain no coach-only text or study IDs", () => {
  for (const item of modules) {
    const handout = JSON.stringify(item.content.handout);
    assert.doesNotMatch(handout, /[A-Z]{2}-\d{4}/, name(item));
    assert.doesNotMatch(handout, /escalation|the Veteran\b/i, name(item));
  }
});

test("every handout is a two-page PDF", async () => {
  for (const item of modules) {
    const bytes = await createHandoutPdf({
      handout: item.content.handout,
      context: `${item.domain}  /  ${item.content.title}`,
      practiceColumns: item.content.practice.columns,
    });
    const pdf = await PDFDocument.load(bytes);
    assert.equal(pdf.getPageCount(), 2, name(item));
  }
});
