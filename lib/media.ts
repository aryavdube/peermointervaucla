import { randomUUID } from "node:crypto";
import { PDFDict, PDFDocument } from "pdf-lib";
import sharp from "sharp";
import { assertCan, can, type ProjectAccess } from "./access";
import { database } from "./db";
import { RequestError } from "./errors";
import type { MediaItem, ModuleMedia } from "./types";

/**
 * Uploaded files live in the database, never in public/. A production version
 * can swap the two queries that read and write `bytes` for approved storage.
 */
export const maxUploadBytes = 4 * 1024 * 1024;
export const sampleVideoUrl = "/demo/grounding-sample.mp4";
const maxPdfPages = 12;
const maxImagePixels = 24_000_000;

/** PDF features that can run code, open files or hide attachments. */
const blockedPdfKeys = [
  "/JS",
  "/JavaScript",
  "/OpenAction",
  "/AA",
  "/EmbeddedFiles",
  "/Launch",
  "/XFA",
];

export function approvedVideoHosts() {
  return (process.env.APPROVED_VIDEO_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);
}

function isApprovedVideoUrl(value: string) {
  if (value === sampleVideoUrl) return true;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      approvedVideoHosts().includes(url.hostname.toLowerCase())
    );
  } catch {
    return false;
  }
}

async function checkPdf(bytes: Buffer) {
  if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") {
    throw new RequestError("This file is not a PDF.");
  }
  let document: PDFDocument;
  let pageCount: number;
  try {
    document = await PDFDocument.load(bytes);
    // Damaged files can load and then fail here.
    pageCount = document.getPageCount();
  } catch {
    throw new RequestError(
      "This PDF could not be read. Password-protected and damaged files are not accepted.",
    );
  }
  if (pageCount > maxPdfPages) {
    throw new RequestError(`Use a PDF with ${maxPdfPages} pages or fewer.`);
  }
  for (const [, object] of document.context.enumerateIndirectObjects()) {
    if (!(object instanceof PDFDict)) continue;
    const keys = object.keys().map((key) => key.toString());
    if (keys.some((key) => blockedPdfKeys.includes(key))) {
      throw new RequestError(
        "This PDF contains scripts, forms or attachments. Export a plain PDF and try again.",
      );
    }
  }
  return { bytes, mime: "application/pdf" };
}

/** Re-encodes the image, which also removes camera and location metadata. */
async function checkImage(bytes: Buffer) {
  try {
    const image = sharp(bytes, { limitInputPixels: maxImagePixels });
    const { format } = await image.metadata();
    if (format !== "png" && format !== "jpeg") throw new Error("format");
    const output = await image
      .rotate()
      .resize(1600, 1600, { fit: "inside", withoutEnlargement: true })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 86 })
      .toBuffer();
    return { bytes: output, mime: "image/jpeg" };
  } catch {
    throw new RequestError("Use a JPEG or PNG image.");
  }
}

function assertModule(access: ProjectAccess, moduleId: number) {
  const row = database()
    .prepare("SELECT id FROM modules WHERE id = ? AND project_id = ?")
    .get(moduleId, access.project.id);
  if (!row) throw new RequestError("This module is not in the project.");
}

export async function addMedia(
  access: ProjectAccess,
  input: {
    moduleId: number;
    kind: "pdf" | "image";
    name: string;
    bytes: Buffer;
  },
) {
  assertCan(access, "editContent");
  assertModule(access, input.moduleId);
  if (!input.bytes.length) throw new RequestError("This file is empty.");
  if (input.bytes.length > maxUploadBytes) {
    throw new RequestError("Choose a file of 4 MB or less.");
  }
  const checked =
    input.kind === "pdf"
      ? await checkPdf(input.bytes)
      : await checkImage(input.bytes);
  const id = randomUUID();
  const name = input.name.replace(/[^\w .()-]/g, "_").slice(0, 120) || "file";
  database()
    .prepare(
      `INSERT INTO media (id, project_id, module_id, kind, name, mime, size, bytes, uploaded_by, uploaded_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      id,
      access.project.id,
      input.moduleId,
      input.kind,
      name,
      checked.mime,
      checked.bytes.length,
      checked.bytes,
      access.user.id,
      new Date().toISOString(),
    );
  return { id, name, size: checked.bytes.length };
}

/** Called before a revision is saved, so content never points at another project's file. */
export function assertUsableMedia(
  access: ProjectAccess,
  moduleId: number,
  media: ModuleMedia,
) {
  const find = database().prepare(
    "SELECT id FROM media WHERE id = ? AND project_id = ? AND module_id = ? AND kind = ?",
  );
  const files = [
    ["pdf", media.pdfId],
    ["image", media.imageId],
  ] as const;
  for (const [kind, id] of files) {
    if (id && !find.get(id, access.project.id, moduleId, kind)) {
      throw new RequestError(
        `The attached ${kind === "pdf" ? "PDF" : "image"} is no longer available. Remove it or upload it again.`,
      );
    }
  }
  if (media.videoUrl && !isApprovedVideoUrl(media.videoUrl)) {
    throw new RequestError(
      "Use the sample video or an https link on the approved video host list.",
    );
  }
}

const usage = `
  EXISTS (SELECT 1 FROM modules JOIN revisions ON revisions.id = modules.live_revision_id
    WHERE modules.id = media.module_id AND instr(revisions.content, media.id) > 0) AS in_live,
  EXISTS (SELECT 1 FROM modules JOIN revisions ON revisions.id = modules.draft_revision_id
    WHERE modules.id = media.module_id AND instr(revisions.content, media.id) > 0) AS in_draft`;

/** Editors can open any file in the project. Others only files that are live. */
export function readMedia(access: ProjectAccess, id: string) {
  assertCan(access, "view");
  const row = database()
    .prepare(
      `SELECT media.name, media.mime, media.bytes, ${usage}
       FROM media WHERE media.id = ? AND media.project_id = ?`,
    )
    .get(id, access.project.id);
  if (!row) return null;
  if (row.in_live !== 1 && !can(access.role, "editContent")) return null;
  return {
    name: String(row.name),
    mime: String(row.mime),
    bytes: row.bytes as Uint8Array,
  };
}

export function listMedia(access: ProjectAccess): MediaItem[] {
  assertCan(access, "editContent");
  return database()
    .prepare(
      `SELECT media.id, media.kind, media.name, media.size, media.uploaded_at,
         media.module_id, modules.number, users.name AS uploader,
         domains.slug AS domain_slug, domains.name AS domain_name,
         json_extract(current.content, '$.title') AS title, ${usage}
       FROM media
       JOIN modules ON modules.id = media.module_id
       JOIN domains ON domains.id = modules.domain_id
       JOIN users ON users.id = media.uploaded_by
       JOIN revisions current
         ON current.id = COALESCE(modules.live_revision_id, modules.draft_revision_id)
       WHERE media.project_id = ?
       ORDER BY media.uploaded_at DESC`,
    )
    .all(access.project.id)
    .map((row) => ({
      id: String(row.id),
      kind: row.kind as MediaItem["kind"],
      name: String(row.name),
      size: Number(row.size),
      moduleId: Number(row.module_id),
      moduleTitle: String(row.title),
      moduleNumber: Number(row.number),
      domainSlug: String(row.domain_slug),
      domainName: String(row.domain_name),
      uploadedBy: String(row.uploader),
      uploadedAt: String(row.uploaded_at),
      usedInLive: row.in_live === 1,
      usedInDraft: row.in_draft === 1,
    }));
}

export function deleteMedia(access: ProjectAccess, id: string) {
  assertCan(access, "editContent");
  const item = listMedia(access).find((entry) => entry.id === id);
  if (!item) throw new RequestError("This file was already removed.");
  if (item.usedInLive || item.usedInDraft) {
    throw new RequestError(
      "This file is attached to a module. Detach it there first.",
    );
  }
  database().prepare("DELETE FROM media WHERE id = ?").run(id);
}
