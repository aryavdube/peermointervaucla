import type { SQLOutputValue } from "node:sqlite";
import { blankModule } from "../data/demo";
import { assertCan, can, type ProjectAccess } from "./access";
import { cleanContent, findProblems } from "./content";
import { database, transaction } from "./db";
import { RequestError } from "./errors";
import { assertUsableMedia } from "./media";
import type {
  ModuleContent,
  ModuleDetail,
  ModuleKind,
  ModuleSummary,
  Revision,
} from "./types";

type Row = Record<string, SQLOutputValue>;

export type ModuleFilters = {
  search?: string;
  domain?: string;
  status?: "published" | "review" | "edits";
  sort?: "sequence" | "title" | "edited";
};

/**
 * Editors see working titles and modules that have never been released.
 * Everyone else sees only the released revision.
 */
const selectModules = `
  SELECT modules.*, live.content AS live_content, live.version AS live_version,
    draft.content AS draft_content,
    latest.created_at AS edited_at, editor.name AS edited_by,
    domains.slug AS domain_slug, domains.name AS domain_name,
    domains.summary AS domain_summary, domains.position AS domain_position
  FROM modules
  JOIN domains ON domains.id = modules.domain_id
  LEFT JOIN revisions live ON live.id = modules.live_revision_id
  LEFT JOIN revisions draft ON draft.id = modules.draft_revision_id
  LEFT JOIN revisions latest ON latest.id = (
    SELECT id FROM revisions
    WHERE module_id = modules.id AND state != 'original'
    ORDER BY version DESC LIMIT 1)
  LEFT JOIN users editor ON editor.id = latest.editor_id
  WHERE modules.project_id = ?`;

function toSummary(row: Row, content: ModuleContent): ModuleSummary {
  return {
    id: Number(row.id),
    number: Number(row.number),
    kind: row.kind as ModuleKind,
    title: content.title,
    summary: content.summary,
    published: row.published === 1,
    hasUnpublishedEdits: row.draft_revision_id !== null,
    isLive: row.live_revision_id !== null,
    liveVersion: row.live_version === null ? null : Number(row.live_version),
    lastEditedAt: row.edited_at === null ? null : String(row.edited_at),
    lastEditedBy: row.edited_by === null ? null : String(row.edited_by),
    handoutSource: content.media.pdfId ? "uploaded" : "generated",
    domain: {
      id: Number(row.domain_id),
      slug: String(row.domain_slug),
      name: String(row.domain_name),
      summary: String(row.domain_summary),
      position: Number(row.domain_position),
    },
  };
}

function parseContent(value: SQLOutputValue): ModuleContent | null {
  return value === null ? null : JSON.parse(String(value));
}

/** Modules as coaches and investigators see them. */
export function listModules(access: ProjectAccess): ModuleSummary[] {
  assertCan(access, "view");
  return database()
    .prepare(
      `${selectModules} AND modules.live_revision_id IS NOT NULL
       ORDER BY domains.position, modules.number`,
    )
    .all(access.project.id)
    .map((row) => toSummary(row, parseContent(row.live_content)!));
}

export function matchesSearch(item: ModuleSummary, search: string) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const text =
    `${item.number} ${item.title} ${item.summary} ${item.domain.name}`.toLowerCase();
  return words.every((word) => text.includes(word));
}

/** Modules as editors see them, with working titles and publication state. */
export function listModulesForEditing(
  access: ProjectAccess,
  filters: ModuleFilters = {},
): ModuleSummary[] {
  assertCan(access, "editContent");
  const items = database()
    .prepare(`${selectModules} ORDER BY domains.position, modules.number`)
    .all(access.project.id)
    .map((row) =>
      toSummary(
        row,
        parseContent(row.draft_content) ?? parseContent(row.live_content)!,
      ),
    )
    .filter(
      (item) =>
        (!filters.domain || item.domain.slug === filters.domain) &&
        (!filters.search || matchesSearch(item, filters.search)) &&
        (filters.status !== "published" || item.published) &&
        (filters.status !== "review" || !item.published) &&
        (filters.status !== "edits" || item.hasUnpublishedEdits),
    );
  if (filters.sort === "title") {
    items.sort((a, b) => a.title.localeCompare(b.title));
  }
  if (filters.sort === "edited") {
    items.sort((a, b) =>
      (b.lastEditedAt ?? "").localeCompare(a.lastEditedAt ?? ""),
    );
  }
  return items;
}

function findRow(access: ProjectAccess, domainSlug: string, number: number) {
  return database()
    .prepare(`${selectModules} AND domains.slug = ? AND modules.number = ?`)
    .get(access.project.id, domainSlug, number);
}

export function findModule(
  access: ProjectAccess,
  domainSlug: string,
  number: number,
): ModuleDetail | null {
  assertCan(access, "view");
  const row = findRow(access, domainSlug, number);
  const content = row && parseContent(row.live_content);
  if (!row || !content) return null;
  return {
    ...toSummary(row, content),
    content,
    provenance: row.provenance as ModuleDetail["provenance"],
  };
}

export type EditableModule = {
  module: ModuleDetail;
  /** What members see now. Null until the module is first published. */
  live: ModuleContent | null;
  revisions: Revision[];
  latestVersion: number;
};

export function findModuleForEditing(
  access: ProjectAccess,
  domainSlug: string,
  number: number,
): EditableModule | null {
  assertCan(access, "editContent");
  const row = findRow(access, domainSlug, number);
  if (!row) return null;
  const live = parseContent(row.live_content);
  const content = parseContent(row.draft_content) ?? live!;
  const revisions = listRevisions(Number(row.id));
  return {
    module: {
      ...toSummary(row, content),
      content,
      provenance: row.provenance as ModuleDetail["provenance"],
    },
    live,
    revisions,
    latestVersion: revisions[0].version,
  };
}

function listRevisions(moduleId: number): Revision[] {
  return database()
    .prepare(
      `SELECT revisions.id, version, state, created_at, users.name AS editor
       FROM revisions LEFT JOIN users ON users.id = revisions.editor_id
       WHERE module_id = ? ORDER BY version DESC`,
    )
    .all(moduleId)
    .map((row) => ({
      id: Number(row.id),
      version: Number(row.version),
      state: row.state as Revision["state"],
      editor: row.editor === null ? null : String(row.editor),
      createdAt: String(row.created_at),
    }));
}

/** Confirms the module belongs to the project before anything is changed. */
function ownedModule(access: ProjectAccess, moduleId: number) {
  const row = database()
    .prepare("SELECT * FROM modules WHERE id = ? AND project_id = ?")
    .get(moduleId, access.project.id);
  if (!row) throw new RequestError("This module is not in the project.");
  return row;
}

export function readRevision(
  access: ProjectAccess,
  moduleId: number,
  version: number,
): ModuleContent {
  assertCan(access, "editContent");
  ownedModule(access, moduleId);
  const row = database()
    .prepare(
      "SELECT content FROM revisions WHERE module_id = ? AND version = ?",
    )
    .get(moduleId, version);
  if (!row) throw new RequestError("That version no longer exists.");
  return parseContent(row.content)!;
}

type SaveInput = {
  moduleId: number;
  content: unknown;
  /** The newest version the editor had seen. Stops one editor overwriting another. */
  basedOnVersion: number;
};

function saveRevision(
  access: ProjectAccess,
  input: SaveInput,
  state: "draft" | "published",
) {
  assertCan(access, "editContent");
  const content = cleanContent(input.content);
  if (!content.title) throw new RequestError("Add a title before saving.");
  if (state === "published") {
    const [problem] = findProblems(content);
    if (problem) throw new RequestError(problem.message);
  }
  assertUsableMedia(access, input.moduleId, content.media);

  const db = database();
  return transaction(db, () => {
    ownedModule(access, input.moduleId);
    const newest = Number(
      db
        .prepare(
          "SELECT MAX(version) AS version FROM revisions WHERE module_id = ?",
        )
        .get(input.moduleId)!.version,
    );
    if (newest !== input.basedOnVersion) {
      throw new RequestError(
        "Someone else saved this module after you opened it. Copy anything you need, then reload to see their version.",
      );
    }
    const version = newest + 1;
    const revisionId = db
      .prepare(
        "INSERT INTO revisions (module_id, version, state, content, editor_id, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      )
      .run(
        input.moduleId,
        version,
        state,
        JSON.stringify(content),
        access.user.id,
        new Date().toISOString(),
      ).lastInsertRowid;
    if (state === "published") {
      db.prepare(
        "UPDATE modules SET live_revision_id = ?, draft_revision_id = NULL, published = 1 WHERE id = ?",
      ).run(revisionId, input.moduleId);
    } else {
      db.prepare("UPDATE modules SET draft_revision_id = ? WHERE id = ?").run(
        revisionId,
        input.moduleId,
      );
    }
    return version;
  });
}

export function saveDraft(access: ProjectAccess, input: SaveInput) {
  return saveRevision(access, input, "draft");
}

export function publishModule(access: ProjectAccess, input: SaveInput) {
  return saveRevision(access, input, "published");
}

/** Drops unpublished edits. The draft stays in the history. */
export function discardEdits(access: ProjectAccess, moduleId: number) {
  assertCan(access, "editContent");
  const row = ownedModule(access, moduleId);
  if (row.live_revision_id === null) {
    throw new RequestError(
      "This module has never been published, so there is no live version to return to.",
    );
  }
  database()
    .prepare("UPDATE modules SET draft_revision_id = NULL WHERE id = ?")
    .run(moduleId);
}

/** Moves a published module back to "in review". Members can still read it. */
export function returnToReview(access: ProjectAccess, moduleId: number) {
  assertCan(access, "editContent");
  ownedModule(access, moduleId);
  database()
    .prepare("UPDATE modules SET published = 0 WHERE id = ?")
    .run(moduleId);
}

export function createModule(
  access: ProjectAccess,
  input: { domainId: number; title: string },
) {
  assertCan(access, "editContent");
  const title = input.title.trim();
  if (!title || title.length > 120) {
    throw new RequestError("Enter a title of 120 characters or fewer.");
  }
  const db = database();
  const domain = db
    .prepare("SELECT id, slug FROM domains WHERE id = ? AND project_id = ?")
    .get(input.domainId, access.project.id);
  if (!domain) throw new RequestError("Choose a manual for this module.");
  return transaction(db, () => {
    const number = Number(
      db
        .prepare(
          "SELECT COALESCE(MAX(number), 0) + 1 AS next FROM modules WHERE domain_id = ?",
        )
        .get(domain.id)!.next,
    );
    const moduleId = db
      .prepare(
        "INSERT INTO modules (project_id, domain_id, number, kind, provenance) VALUES (?, ?, ?, 'session', 'drafted')",
      )
      .run(access.project.id, domain.id, number).lastInsertRowid;
    const revisionId = db
      .prepare(
        "INSERT INTO revisions (module_id, version, state, content, editor_id, created_at) VALUES (?, 1, 'draft', ?, ?, ?)",
      )
      .run(
        moduleId,
        JSON.stringify(blankModule(title)),
        access.user.id,
        new Date().toISOString(),
      ).lastInsertRowid;
    db.prepare("UPDATE modules SET draft_revision_id = ? WHERE id = ?").run(
      revisionId,
      moduleId,
    );
    return { domainSlug: String(domain.slug), number };
  });
}

/** Content for the handout PDF. Editors may ask for their unpublished draft. */
export function findHandout(
  access: ProjectAccess,
  domainSlug: string,
  number: number,
  wantsDraft: boolean,
) {
  if (wantsDraft && can(access.role, "editContent")) {
    return findModuleForEditing(access, domainSlug, number)?.module ?? null;
  }
  return findModule(access, domainSlug, number);
}
