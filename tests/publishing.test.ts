import "./helpers";
import assert from "node:assert/strict";
import { test } from "node:test";
import { PDFDocument, PDFName, PDFString } from "pdf-lib";
import sharp from "sharp";
import { changedSections } from "../lib/content";
import { RequestError } from "../lib/errors";
import { addMedia, deleteMedia, listMedia, readMedia } from "../lib/media";
import {
  createModule,
  discardEdits,
  findHandout,
  findModule,
  findModuleForEditing,
  listModules,
  listModulesForEditing,
  publishModule,
  readRevision,
  returnToReview,
  saveDraft,
} from "../lib/modules";
import { listDomains } from "../lib/projects";
import type { ModuleContent } from "../lib/types";
import { accessFor, people } from "./helpers";

const editor = () => accessFor(people.casey);
const coach = () => accessFor(people.jordan);

function open(domain: string, number: number) {
  return findModuleForEditing(editor(), domain, number)!;
}

function withTitle(content: ModuleContent, title: string): ModuleContent {
  return { ...content, title };
}

test("a draft stays private until it is published", () => {
  const { module, latestVersion } = open("sleep", 5);
  const original = module.content.title;
  const content = withTitle(module.content, "A Better Place to Sleep");
  const input = { moduleId: module.id, content, basedOnVersion: latestVersion };

  const draftVersion = saveDraft(editor(), input);
  assert.equal(findModule(coach(), "sleep", 5)?.title, original);
  assert.equal(open("sleep", 5).module.title, "A Better Place to Sleep");
  assert.equal(findHandout(coach(), "sleep", 5, true)?.title, original);

  const liveVersion = publishModule(editor(), {
    ...input,
    basedOnVersion: draftVersion,
  });
  const live = findModule(coach(), "sleep", 5)!;
  assert.equal(live.title, "A Better Place to Sleep");
  assert.equal(live.published, true);
  assert.equal(live.liveVersion, liveVersion);
  assert.equal(readRevision(editor(), module.id, 1).title, original);

  returnToReview(editor(), module.id);
  assert.equal(findModule(coach(), "sleep", 5)?.published, false);
});

test("an editor cannot overwrite a newer version", () => {
  const { module, latestVersion } = open("sleep", 6);
  const input = {
    moduleId: module.id,
    content: module.content,
    basedOnVersion: latestVersion,
  };
  saveDraft(editor(), input);
  assert.throws(() => saveDraft(editor(), input), /Someone else saved/);
});

test("discarding edits returns to the live version and keeps the history", () => {
  const { module, latestVersion } = open("sleep", 7);
  saveDraft(editor(), {
    moduleId: module.id,
    content: withTitle(module.content, "Temporary"),
    basedOnVersion: latestVersion,
  });
  discardEdits(editor(), module.id);
  const after = open("sleep", 7);
  assert.equal(after.module.title, module.title);
  assert.equal(after.module.hasUnpublishedEdits, false);
  assert.equal(after.revisions.length, 2);
});

test("incomplete content can be saved as a draft but not published", () => {
  const { module, latestVersion } = open("sleep", 8);
  const content = { ...module.content, safety: [] };
  const input = { moduleId: module.id, content, basedOnVersion: latestVersion };
  assert.throws(() => publishModule(editor(), input), /safety/i);
  saveDraft(editor(), input);
  assert.throws(
    () => saveDraft(editor(), { ...input, content: withTitle(content, " ") }),
    /title/i,
  );
});

test("changed sections are named", () => {
  const { content } = open("sleep", 9).module;
  assert.deepEqual(changedSections(content, content), []);
  assert.deepEqual(
    changedSections(content, {
      ...content,
      safety: ["New"],
      handout: { ...content.handout, reminder: "New" },
    }),
    ["safety", "plan"],
  );
});

test("a new module is hidden from coaches until it is published", () => {
  const [stress] = listDomains(editor());
  const created = createModule(editor(), {
    domainId: stress.id,
    title: "Extra Session",
  });
  assert.equal(created.number, 20);
  assert.equal(listModules(coach()).length, 57);
  assert.equal(findModule(coach(), stress.slug, 20), null);
  assert.equal(listModulesForEditing(editor()).length, 58);
});

test("the content table can be searched and filtered", () => {
  const count = (filters: Parameters<typeof listModulesForEditing>[1]) =>
    listModulesForEditing(editor(), filters).length;
  assert.equal(count({ search: "breathing" }) > 0, true);
  assert.equal(count({ search: "zzz" }), 0);
  assert.equal(count({ domain: "physical-activity" }), 19);
  assert.equal(count({ status: "published" }), 1);
});

async function samplePdf(pages = 1) {
  const pdf = await PDFDocument.create();
  for (let page = 0; page < pages; page++) pdf.addPage();
  return pdf;
}

test("uploads are checked before they are stored", async () => {
  const { id } = open("sleep", 10).module;
  const upload = (kind: "pdf" | "image", bytes: Uint8Array) =>
    addMedia(editor(), {
      moduleId: id,
      kind,
      name: "file.pdf",
      bytes: Buffer.from(bytes),
    });

  await assert.rejects(upload("pdf", Buffer.from("hello")), /not a PDF/);
  await assert.rejects(
    upload("pdf", Buffer.from("%PDF-1.7 broken")),
    RequestError,
  );
  await assert.rejects(
    upload("pdf", await (await samplePdf(13)).save()),
    /12 pages/,
  );
  const scripted = await samplePdf();
  scripted.catalog.set(
    PDFName.of("OpenAction"),
    scripted.context.obj({ S: "JavaScript", JS: PDFString.of("app.alert(1)") }),
  );
  await assert.rejects(upload("pdf", await scripted.save()), /scripts/);
  await assert.rejects(upload("image", Buffer.from("<svg/>")), /JPEG or PNG/);
  await assert.rejects(
    upload("pdf", Buffer.alloc(5 * 1024 * 1024 + 1)),
    /4 MB/,
  );
  await assert.rejects(
    addMedia(coach(), {
      moduleId: id,
      kind: "pdf",
      name: "x.pdf",
      bytes: Buffer.from("%PDF-"),
    }),
  );
});

test("an uploaded file is private until the module that uses it is published", async () => {
  const { module, latestVersion } = open("sleep", 11);
  const bytes = Buffer.from(await (await samplePdf()).save());
  const file = await addMedia(editor(), {
    moduleId: module.id,
    kind: "pdf",
    name: "Handout v2.pdf",
    bytes,
  });
  assert.equal(readMedia(coach(), file.id), null);
  assert.ok(readMedia(editor(), file.id));

  const content = {
    ...module.content,
    media: { ...module.content.media, pdfId: file.id },
  };
  publishModule(editor(), {
    moduleId: module.id,
    content,
    basedOnVersion: latestVersion,
  });
  assert.equal(readMedia(coach(), file.id)?.mime, "application/pdf");
  assert.equal(readMedia(accessFor(people.morgan, "harbor"), file.id), null);
  assert.equal(listMedia(editor())[0].usedInLive, true);
  assert.throws(() => deleteMedia(editor(), file.id), /attached/);

  // A file belongs to one module and cannot be borrowed by another.
  const other = open("sleep", 12);
  assert.throws(
    () =>
      saveDraft(editor(), {
        moduleId: other.module.id,
        content: {
          ...other.module.content,
          media: { ...other.module.content.media, pdfId: file.id },
        },
        basedOnVersion: other.latestVersion,
      }),
    /no longer available/,
  );
});

test("images are re-encoded and unapproved video links are refused", async () => {
  const { module, latestVersion } = open("sleep", 13);
  const png = await sharp({
    create: { width: 40, height: 30, channels: 3, background: "teal" },
  })
    .png()
    .toBuffer();
  const file = await addMedia(editor(), {
    moduleId: module.id,
    kind: "image",
    name: "photo.png",
    bytes: png,
  });
  assert.equal(readMedia(editor(), file.id)?.mime, "image/jpeg");
  deleteMedia(editor(), file.id);
  assert.equal(readMedia(editor(), file.id), null);

  const withVideo = (videoUrl: string) => ({
    moduleId: module.id,
    basedOnVersion: latestVersion,
    content: {
      ...module.content,
      media: { ...module.content.media, videoUrl, videoTitle: "Clip" },
    },
  });
  for (const url of [
    "https://example.com/a",
    "javascript:alert(1)",
    "/etc/x",
  ]) {
    assert.throws(() => saveDraft(editor(), withVideo(url)), /approved video/);
  }
  saveDraft(editor(), withVideo("/demo/grounding-sample.mp4"));
});
