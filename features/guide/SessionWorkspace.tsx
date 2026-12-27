"use client";

import { FileText } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { useLeaveGuard } from "@/components/useLeaveGuard";
import { HandoutPage } from "@/features/handout/HandoutPage";
import { PdfWindow } from "@/features/handout/PdfWindow";
import { saveStepAction } from "@/features/sessions/actions";
import { formatDate } from "@/lib/dates";
import { modulePath, stageCount, stageTitles } from "@/lib/labels";
import type { Trend } from "@/lib/trends";
import styles from "./Guide.module.css";
import type { PracticeChoice } from "./Practice";
import { PreparePage, type PrepareProps } from "./PreparePage";
import {
  CheckInStage,
  DebriefStage,
  GoalStage,
  MonitoringStage,
  SkillStage,
  type GoalNotes,
} from "./Stages";
import { StepNavigator } from "./StepNavigator";
import { SupportingMaterial } from "./SupportingMaterial";
import { WrapUpStage } from "./WrapUpStage";

type View = "guide" | "handout";

type SaveState =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "saved"; at: string }
  | { kind: "failed"; message: string };

type Props = Omit<PrepareProps, "onRead"> & {
  trend: Trend | null;
  initialStep: number;
  initialView: View;
  exitPath: string;
};

const emptyNotes: GoalNotes = { goal: "", barrier: "", confidence: "" };

/**
 * The page a coach keeps open during a call. The step and the guide or handout
 * view live in the address, so refresh and shared links open the same place.
 */
export function SessionWorkspace({
  trend,
  initialStep,
  initialView,
  exitPath,
  ...prepare
}: Props) {
  const { module, projectSlug, recording } = prepare;
  const { content } = module;
  const record = recording?.record ?? null;

  const [step, setStep] = useState(initialStep);
  const [view, setView] = useState<View>(initialView);
  const [choice, setChoice] = useState<PracticeChoice>("");
  const [notes, setNotes] = useState(emptyNotes);
  const [saveState, setSaveState] = useState<SaveState>({ kind: "idle" });
  const [isFinishing, setIsFinishing] = useState(false);
  const [pdfOpen, setPdfOpen] = useState(false);
  const heading = useRef<HTMLDivElement>(null);

  const hasTemporaryAnswers = Boolean(
    choice || notes.goal || notes.barrier || notes.confidence,
  );
  const leaveDialog = useLeaveGuard(
    hasTemporaryAnswers && !isFinishing,
    record
      ? `Your place in the session is saved. The practice choice, next step and confidence on this screen are not saved and will be cleared.`
      : "The practice choice, next step and confidence on this screen are not saved and will be cleared.",
  );

  const path = modulePath(projectSlug, module.domain.slug, module.number);
  const pdfPath = `${path}/handout.pdf`;

  function updateAddress(nextStep: number, nextView: View) {
    const query = new URLSearchParams();
    if (record) query.set("session", String(record.id));
    if (nextStep > 0) query.set("step", String(nextStep));
    if (nextView === "handout") query.set("view", "handout");
    const text = query.toString();
    window.history.replaceState(null, "", text ? `${path}?${text}` : path);
  }

  async function savePlace(nextStep: number) {
    if (!record) return;
    setSaveState({ kind: "saving" });
    try {
      const result = await saveStepAction(projectSlug, record.id, nextStep);
      if (result.error) {
        setSaveState({ kind: "failed", message: result.error });
        return;
      }
      const at = new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      });
      setSaveState({ kind: "saved", at });
    } catch {
      setSaveState({ kind: "failed", message: "No connection. Not saved." });
    }
  }

  function goTo(nextStep: number) {
    setStep(nextStep);
    setView("guide");
    updateAddress(nextStep, "guide");
    savePlace(nextStep);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() =>
      heading.current?.focus({ preventScroll: true }),
    );
  }

  function show(nextView: View) {
    setView(nextView);
    updateAddress(step, nextView);
    window.scrollTo({ top: 0 });
  }

  const stages = [
    <CheckInStage key="checkIn" content={content} />,
    <MonitoringStage
      key="monitoring"
      content={content}
      trend={trend}
      studyId={record?.studyId}
    />,
    <SkillStage
      key="skill"
      content={content}
      choice={choice}
      onChoose={setChoice}
    />,
    <DebriefStage key="debrief" content={content} choice={choice} />,
    <GoalStage
      key="goal"
      content={content}
      notes={notes}
      onChange={setNotes}
    />,
    <WrapUpStage
      key="wrapUp"
      content={content}
      choice={choice}
      notes={notes}
      recording={recording}
      onSave={() => setIsFinishing(true)}
    />,
  ];
  const minutes = [
    content.checkIn,
    content.monitoring,
    content.skill,
    content.debrief,
    content.goal,
    content.wrapUp,
  ].map((stage) => stage.minutes);

  return (
    <div className={styles.paper}>
      {leaveDialog}
      <header className={`${styles.bar} no-print`}>
        <div className={styles.barInner}>
          <Link className={styles.exit} href={exitPath}>
            {record ? "Save and exit" : "Exit"}
          </Link>
          <div className={styles.barTitle}>
            <h1>{content.title}</h1>
            <p>
              {module.domain.name}, module {module.number}
              {content.minutes && `, ${content.minutes}`}
            </p>
          </div>
          <SessionStatusText
            recording={recording}
            saveState={saveState}
            onRetry={() => savePlace(step)}
          />
          <div className={styles.view} role="group" aria-label="View">
            <button
              type="button"
              aria-pressed={view === "guide"}
              onClick={() => show("guide")}
            >
              Coach guide
            </button>
            <button
              type="button"
              aria-pressed={view === "handout"}
              onClick={() => show("handout")}
            >
              Handout
            </button>
          </div>
          {view === "guide" && (
            <button
              type="button"
              className="button"
              onClick={() => setPdfOpen(true)}
            >
              <FileText size={17} aria-hidden="true" />
              Handout PDF
            </button>
          )}
        </div>
      </header>

      <main id="main">
        <div hidden={view !== "guide"}>
          <StepNavigator step={step} onSelect={goTo} />
          <div hidden={step !== 0}>
            <PreparePage {...prepare} onRead={() => goTo(1)} />
          </div>
          <div className={styles.layout} hidden={step === 0}>
            <div>
              {stages.map((stage, index) => (
                <section key={stageTitles[index]} hidden={step !== index + 1}>
                  <div
                    className={styles.stageHead}
                    tabIndex={-1}
                    ref={step === index + 1 ? heading : undefined}
                  >
                    <h2>
                      {index + 1}. {stageTitles[index]}
                    </h2>
                    {minutes[index] && <p>Suggested time: {minutes[index]}</p>}
                  </div>
                  {stage}
                </section>
              ))}
            </div>
            <SupportingMaterial content={content} />
          </div>
        </div>
        <div hidden={view !== "handout"}>
          <HandoutPage
            projectSlug={projectSlug}
            module={module}
            pdfPath={pdfPath}
            onOpenPdf={() => setPdfOpen(true)}
          />
        </div>
      </main>

      {view === "guide" ? (
        step > 0 && <StepFooter step={step} onSelect={goTo} />
      ) : (
        <nav
          className={`${styles.footer} no-print`}
          aria-label="Return to the guide"
        >
          <div className={styles.footerInner}>
            <button
              type="button"
              className="button button-primary"
              onClick={() => show("guide")}
            >
              Back to {step > 0 ? `step ${step}` : "the coach guide"}
            </button>
          </div>
        </nav>
      )}

      {pdfOpen && (
        <PdfWindow
          title={content.handout.title}
          path={pdfPath}
          onClose={() => setPdfOpen(false)}
        />
      )}
    </div>
  );
}

function SessionStatusText({
  recording,
  saveState,
  onRetry,
}: {
  recording: Props["recording"];
  saveState: SaveState;
  onRetry: () => void;
}) {
  const record = recording?.record;
  if (!record) {
    return <div className={styles.saveState}>Reading only</div>;
  }
  return (
    <div className={styles.saveState} aria-live="polite">
      <strong>
        {record.studyId}, {formatDate(record.date, false)}
      </strong>
      {saveState.kind === "idle" && "Draft saved"}
      {saveState.kind === "saving" && "Saving your place…"}
      {saveState.kind === "saved" && `Draft saved at ${saveState.at}`}
      {saveState.kind === "failed" && (
        <span className={styles.failed}>
          {saveState.message}{" "}
          <button type="button" className="text-button" onClick={onRetry}>
            Try again
          </button>
        </span>
      )}
    </div>
  );
}

function StepFooter({
  step,
  onSelect,
}: {
  step: number;
  onSelect: (step: number) => void;
}) {
  const isLast = step === stageCount;
  return (
    <nav
      className={`${styles.footer} no-print`}
      aria-label="Previous and next step"
    >
      <div className={styles.footerInner}>
        <button
          type="button"
          className="button"
          onClick={() => onSelect(step - 1)}
        >
          Previous
        </button>
        <span className={`${styles.footerPosition} muted`}>
          Step {step} of {stageCount}
        </span>
        {isLast ? (
          <a className="button" href="#record">
            Go to the record form
          </a>
        ) : (
          <button
            type="button"
            className="button button-primary"
            onClick={() => onSelect(step + 1)}
          >
            Next: {stageTitles[step].toLowerCase()}
          </button>
        )}
      </div>
    </nav>
  );
}
