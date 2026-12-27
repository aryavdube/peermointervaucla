"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { ConfirmButton } from "@/components/ConfirmButton";
import { ConfirmDialog, Dialog } from "@/components/Dialog";
import { useLeaveGuard } from "@/components/useLeaveGuard";
import { PdfWindow } from "@/features/handout/PdfWindow";
import {
  changedSections,
  cleanContent,
  findProblems,
  sectionTitles,
  type SectionId,
} from "@/lib/content";
import { formatDateTime } from "@/lib/dates";
import { modulePath } from "@/lib/labels";
import type { EditableModule } from "@/lib/modules";
import type { ModuleContent } from "@/lib/types";
import type { Trend } from "@/lib/trends";
import {
  discardEditsAction,
  publishAction,
  readRevisionAction,
  returnToReviewAction,
  saveDraftAction,
} from "./actions";
import styles from "./Editor.module.css";
import { History } from "./History";
import { MediaFields } from "./MediaFields";
import { Preview } from "./Preview";
import { SectionFields } from "./SectionFields";
import { useLocalRecovery } from "./useLocalRecovery";

type Panel = SectionId | "history";
type Message = { kind: "saved" | "error"; text: string };

const navigation: { heading: string; sections: SectionId[] }[] = [
  {
    heading: "Coach guide",
    sections: [
      "overview",
      "prepare",
      "checkIn",
      "monitoring",
      "skill",
      "practice",
      "debrief",
      "goal",
      "wrapUp",
      "safety",
    ],
  },
  { heading: "Veteran handout", sections: ["handout", "plan"] },
  { heading: "Files", sections: ["media"] },
];

const veteranFacing: Panel[] = ["handout", "plan"];

type Props = {
  projectSlug: string;
  userId: number;
  editable: EditableModule;
  trend: Trend | null;
  approvedVideoHosts: string[];
  sampleVideoUrl: string;
};

export function ModuleEditor({
  projectSlug,
  userId,
  editable,
  trend,
  approvedVideoHosts,
  sampleVideoUrl,
}: Props) {
  const router = useRouter();
  const { module, live, revisions } = editable;
  const [content, setContent] = useState(module.content);
  const [savedContent, setSavedContent] = useState(module.content);
  const [version, setVersion] = useState(editable.latestVersion);
  const [panel, setPanel] = useState<Panel>("overview");
  const [mode, setMode] = useState<"edit" | "preview">("edit");
  const [message, setMessage] = useState<Message | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [loadingVersion, setLoadingVersion] = useState<number | null>(null);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [isSaving, startSaving] = useTransition();
  const head = useRef<HTMLElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const hasChanges = JSON.stringify(content) !== JSON.stringify(savedContent);
  const cleaned = cleanContent(content);
  const problems = findProblems(cleaned);
  const changed = live ? changedSections(live, cleaned) : [];
  const recovery = useLocalRecovery(
    `module-edits/${userId}/${module.id}`,
    content,
    hasChanges,
  );
  const leaveDialog = useLeaveGuard(
    hasChanges,
    "Your changes are not saved to the site. A copy stays in this browser, and you can restore it the next time you open this module.",
  );
  const viewPath = modulePath(projectSlug, module.domain.slug, module.number);

  // The section list and preview stick below the header, whose height varies.
  useEffect(() => {
    if (!head.current) return;
    const observer = new ResizeObserver(([entry]) => {
      root.current?.style.setProperty(
        "--editor-head",
        `${entry.target.clientHeight + 2}px`,
      );
    });
    observer.observe(head.current);
    return () => observer.disconnect();
  }, []);

  function change(next: ModuleContent) {
    setContent(next);
    setMessage(null);
  }

  function save(state: "draft" | "published") {
    const action = state === "draft" ? saveDraftAction : publishAction;
    startSaving(async () => {
      const result = await action(projectSlug, {
        moduleId: module.id,
        content: cleaned,
        basedOnVersion: version,
      });
      setIsPublishing(false);
      if ("error" in result) {
        setMessage({ kind: "error", text: result.error });
        return;
      }
      setVersion(result.version);
      setContent(cleaned);
      setSavedContent(cleaned);
      recovery.clear();
      setMessage({
        kind: "saved",
        text:
          state === "draft"
            ? `Draft saved as version ${result.version}. Members still see the live version.`
            : `Version ${result.version} is now live for project members.`,
      });
      router.refresh();
    });
  }

  async function loadVersion(wanted: number) {
    setLoadingVersion(wanted);
    const result = await readRevisionAction(projectSlug, module.id, wanted);
    setLoadingVersion(null);
    if ("error" in result) {
      setMessage({ kind: "error", text: result.error });
      return;
    }
    setContent(result.content);
    setPanel("overview");
    setMessage({
      kind: "saved",
      text: `Version ${wanted} is loaded in the editor. Save or publish to keep it.`,
    });
  }

  return (
    <div ref={root}>
      {leaveDialog}
      <header className={styles.head} ref={head}>
        <div className={styles.headInner}>
          <Link href={`/projects/${projectSlug}/admin/modules`}>Content</Link>
          <div className={styles.titles}>
            <h1>{content.title || "Untitled module"}</h1>
            <p>
              {module.domain.name}, module {module.number}.{" "}
              <VersionText editable={editable} />{" "}
              {hasChanges && (
                <span className={styles.unsaved}>Unsaved changes.</span>
              )}
            </p>
          </div>
          <div className="row">
            <button
              type="button"
              className={`button ${styles.modeSwitch}`}
              onClick={() => setMode(mode === "edit" ? "preview" : "edit")}
            >
              {mode === "edit" ? "Preview" : "Back to editing"}
            </button>
            {module.isLive && (
              <Link href={viewPath} className="small">
                View live
              </Link>
            )}
            <button
              type="button"
              className="button"
              disabled={!hasChanges || isSaving}
              onClick={() => save("draft")}
            >
              {isSaving && !isPublishing ? "Saving…" : "Save draft"}
            </button>
            <button
              type="button"
              className="button button-primary"
              disabled={isSaving}
              onClick={() => setIsPublishing(true)}
            >
              Publish…
            </button>
          </div>
        </div>
        <div aria-live="polite">
          {message && (
            <p className={styles.message} data-kind={message.kind}>
              {message.text}
            </p>
          )}
        </div>
        {recovery.recovered && !hasChanges && (
          <div className={styles.recovery}>
            <p>
              Unsaved changes from {formatDateTime(recovery.recovered.savedAt)}{" "}
              were found in this browser.
            </p>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setContent(recovery.recovered!.content);
                recovery.dismiss();
              }}
            >
              Restore them
            </button>
            <button
              type="button"
              className="text-button text-button-danger"
              onClick={recovery.clear}
            >
              Discard them
            </button>
          </div>
        )}
      </header>

      <main id="main" className={styles.workspace} data-mode={mode}>
        <SectionNavigator
          panel={panel}
          changed={changed}
          problemSections={problems.map((problem) => problem.section)}
          versionCount={revisions.length}
          onSelect={(next) => {
            setPanel(next);
            setMode("edit");
          }}
        />
        <div className={styles.form}>
          <h2>
            {panel === "history" ? "Version history" : sectionTitles[panel]}
          </h2>
          {veteranFacing.includes(panel) && (
            <p>
              Veterans read this. Keep it plain, and leave out staff guidance
              and anything about a participant.
            </p>
          )}
          {panel === "history" ? (
            <>
              <p>
                Loading a version only fills the editor. Members see it once you
                publish.
              </p>
              <div className={styles.fields}>
                <History
                  revisions={revisions}
                  liveVersion={module.liveVersion}
                  loadingVersion={loadingVersion}
                  onLoad={loadVersion}
                />
                <StatusActions projectSlug={projectSlug} editable={editable} />
              </div>
            </>
          ) : (
            <>
              <ProblemList
                messages={problems
                  .filter((problem) => problem.section === panel)
                  .map((problem) => problem.message)}
              />
              <div className={styles.fields} key={`${panel}-${version}`}>
                {panel === "media" ? (
                  <MediaFields
                    projectSlug={projectSlug}
                    moduleId={module.id}
                    media={content.media}
                    approvedVideoHosts={approvedVideoHosts}
                    sampleVideoUrl={sampleVideoUrl}
                    onChange={(media) => change({ ...content, media })}
                  />
                ) : (
                  <SectionFields
                    section={panel}
                    content={content}
                    onChange={change}
                  />
                )}
              </div>
            </>
          )}
        </div>
        <Preview
          content={cleaned}
          section={panel === "history" ? "overview" : panel}
          context={`${module.domain.name} / ${content.title}`}
          projectSlug={projectSlug}
          trend={trend}
          onOpenPdf={() => setPdfOpen(true)}
        />
      </main>

      {isPublishing && problems.length > 0 && (
        <Dialog
          title="Not ready to publish"
          onClose={() => setIsPublishing(false)}
        >
          <p>Finish these parts first. You can still save a draft.</p>
          <ul className="stack" style={{ margin: "12px 0 0 18px" }}>
            {problems.map((problem) => (
              <li key={problem.section + problem.message}>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setPanel(problem.section);
                    setIsPublishing(false);
                  }}
                >
                  {sectionTitles[problem.section]}
                </button>
                : {problem.message}
              </li>
            ))}
          </ul>
        </Dialog>
      )}
      {isPublishing && problems.length === 0 && (
        <ConfirmDialog
          title={`Publish “${cleaned.title}”?`}
          confirmLabel="Publish"
          pending={isSaving}
          onConfirm={() => save("published")}
          onCancel={() => setIsPublishing(false)}
        >
          <p>
            {live
              ? `Every project member will see this instead of version ${module.liveVersion}.`
              : "Every project member will be able to see this module."}
          </p>
          {live && (
            <p style={{ marginTop: 10 }}>
              <strong>Changed: </strong>
              {changed.length
                ? changed.map((id) => sectionTitles[id]).join(", ")
                : "no text changes. The status becomes Published."}
            </p>
          )}
          <p className="small muted" style={{ marginTop: 10 }}>
            Publishing applies to this demo only. It is not study or IRB
            approval.
          </p>
        </ConfirmDialog>
      )}
      {pdfOpen && (
        <PdfWindow
          title={content.handout.title}
          path={`${viewPath}/handout.pdf?draft=${version}`}
          onClose={() => setPdfOpen(false)}
        />
      )}
    </div>
  );
}

function VersionText({ editable }: { editable: EditableModule }) {
  const { module, latestVersion } = editable;
  if (!module.isLive)
    return <>Not published yet, draft version {latestVersion}.</>;
  return (
    <>
      {module.published ? "Published" : "Draft for review"}, live version{" "}
      {module.liveVersion}.
      {module.hasUnpublishedEdits &&
        ` Unpublished edits in version ${latestVersion}.`}
    </>
  );
}

function ProblemList({ messages }: { messages: string[] }) {
  if (!messages.length) return null;
  return (
    <ul className={styles.problems}>
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );
}

type NavigatorProps = {
  panel: Panel;
  changed: SectionId[];
  problemSections: SectionId[];
  versionCount: number;
  onSelect: (panel: Panel) => void;
};

function SectionNavigator({
  panel,
  changed,
  problemSections,
  versionCount,
  onSelect,
}: NavigatorProps) {
  return (
    <nav className={styles.sections} aria-label="Module sections">
      <label className={styles.sectionSelect}>
        <span className="field-label">Section</span>
        <select
          className="input"
          value={panel}
          onChange={(event) => onSelect(event.target.value as Panel)}
        >
          {navigation.flatMap((group) =>
            group.sections.map((id) => (
              <option key={id} value={id}>
                {sectionTitles[id]}
              </option>
            )),
          )}
          <option value="history">Version history</option>
        </select>
      </label>
      {navigation.map((group) => (
        <div key={group.heading}>
          <h2>{group.heading}</h2>
          <ul style={{ listStyle: "none" }}>
            {group.sections.map((id) => (
              <li key={id}>
                <button
                  type="button"
                  aria-current={panel === id ? "true" : undefined}
                  onClick={() => onSelect(id)}
                >
                  {sectionTitles[id]}
                  {problemSections.includes(id) ? (
                    <small className={styles.attention}>Needs text</small>
                  ) : (
                    changed.includes(id) && <small>Differs from live</small>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <h2>Versions</h2>
      <ul style={{ listStyle: "none" }}>
        <li>
          <button
            type="button"
            aria-current={panel === "history" ? "true" : undefined}
            onClick={() => onSelect("history")}
          >
            Version history
            <small>
              {versionCount} {versionCount === 1 ? "version" : "versions"}
            </small>
          </button>
        </li>
      </ul>
    </nav>
  );
}

/** Less common actions, kept away from Save and Publish. */
function StatusActions({
  projectSlug,
  editable,
}: {
  projectSlug: string;
  editable: EditableModule;
}) {
  const { module } = editable;
  if (!module.isLive) return null;
  return (
    <div className="row">
      {module.hasUnpublishedEdits && (
        <ConfirmButton
          className="button button-danger"
          title="Discard unpublished edits?"
          body="The editor will return to the live version. The discarded draft stays in the version history."
          confirmLabel="Discard edits"
          danger
          action={async () => {
            const result = await discardEditsAction(projectSlug, module.id);
            if (!result.error) window.location.reload();
            return result;
          }}
        >
          Discard unpublished edits
        </ConfirmButton>
      )}
      {module.published && (
        <ConfirmButton
          className="button"
          title="Mark as a draft for review?"
          body="Members can still read this module, but it will be labeled as a draft for review until someone publishes it again."
          confirmLabel="Mark as draft"
          action={returnToReviewAction.bind(null, projectSlug, module.id)}
        >
          Mark as a draft for review
        </ConfirmButton>
      )}
    </div>
  );
}
