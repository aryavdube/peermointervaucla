"use client";

import { useState } from "react";
import { PrepareContent } from "@/features/guide/PreparePage";
import type { PracticeChoice } from "@/features/guide/Practice";
import guide from "@/features/guide/Guide.module.css";
import {
  CheckInStage,
  DebriefStage,
  GoalStage,
  MonitoringStage,
  SkillStage,
} from "@/features/guide/Stages";
import { SupportingMaterial } from "@/features/guide/SupportingMaterial";
import { WrapUpStage } from "@/features/guide/WrapUpStage";
import { HandoutSheets } from "@/features/handout/HandoutPage";
import type { SectionId } from "@/lib/content";
import { stageTitles } from "@/lib/labels";
import type { ModuleContent } from "@/lib/types";
import type { Trend } from "@/lib/trends";
import styles from "./Editor.module.css";

type Props = {
  content: ModuleContent;
  section: SectionId;
  context: string;
  projectSlug: string;
  trend: Trend | null;
  onOpenPdf: () => void;
};

const handoutSections: SectionId[] = ["handout", "plan", "media"];
const emptyNotes = { goal: "", barrier: "", confidence: "" };

/** Shows the unsaved text in the same components that coaches and Veterans see. */
export function Preview({
  content,
  section,
  context,
  projectSlug,
  trend,
  onOpenPdf,
}: Props) {
  const isHandout = handoutSections.includes(section);
  // The preview follows the section being edited until a tab is chosen.
  const [chosen, setChosen] = useState<{
    section: SectionId;
    view: "guide" | "handout";
  } | null>(null);
  const followed = isHandout ? "handout" : "guide";
  const view = chosen?.section === section ? chosen.view : followed;
  const { imageId, imageAlt } = content.media;

  return (
    <aside className={styles.preview} aria-label="Preview">
      <div className={styles.previewBar}>
        <div
          className={styles.previewTabs}
          role="group"
          aria-label="Preview of"
        >
          <button
            type="button"
            aria-pressed={view === "guide"}
            onClick={() => setChosen({ section, view: "guide" })}
          >
            Coach guide
          </button>
          <button
            type="button"
            aria-pressed={view === "handout"}
            onClick={() => setChosen({ section, view: "handout" })}
          >
            Handout
          </button>
        </div>
        <button type="button" className="text-button" onClick={onOpenPdf}>
          PDF of the last save
        </button>
      </div>
      <div
        className={styles.previewPage}
        tabIndex={0}
        aria-label="Preview page"
      >
        <div className={styles.scaled}>
          {view === "handout" ? (
            <HandoutSheets
              handout={content.handout}
              context={context}
              senses={content.practice.columns}
              image={
                imageId
                  ? {
                      src: `/projects/${projectSlug}/media/${imageId}`,
                      alt: imageAlt,
                    }
                  : undefined
              }
            />
          ) : (
            <GuidePreview
              content={content}
              section={isHandout ? "overview" : section}
              trend={trend}
            />
          )}
        </div>
      </div>
    </aside>
  );
}

function GuidePreview({
  content,
  section,
  trend,
}: {
  content: ModuleContent;
  section: SectionId;
  trend: Trend | null;
}) {
  const [choice, setChoice] = useState<PracticeChoice>("");
  const [notes, setNotes] = useState(emptyNotes);

  switch (section) {
    case "checkIn":
      return (
        <StageFrame number={1} minutes={content.checkIn.minutes}>
          <CheckInStage content={content} />
        </StageFrame>
      );
    case "monitoring":
      return (
        <StageFrame number={2} minutes={content.monitoring.minutes}>
          <MonitoringStage content={content} trend={trend} />
        </StageFrame>
      );
    case "skill":
    case "practice":
      return (
        <StageFrame number={3} minutes={content.skill.minutes}>
          <SkillStage content={content} choice={choice} onChoose={setChoice} />
        </StageFrame>
      );
    case "debrief":
      return (
        <StageFrame number={4} minutes={content.debrief.minutes}>
          <DebriefStage content={content} choice="" />
        </StageFrame>
      );
    case "goal":
      return (
        <StageFrame number={5} minutes={content.goal.minutes}>
          <GoalStage content={content} notes={notes} onChange={setNotes} />
        </StageFrame>
      );
    case "wrapUp":
      return (
        <StageFrame number={6} minutes={content.wrapUp.minutes}>
          <WrapUpStage content={content} choice={choice} notes={notes} />
        </StageFrame>
      );
    case "safety":
      return <SupportingMaterial content={content} />;
    default:
      return (
        <>
          <h2 style={{ fontSize: "1.75rem", marginBottom: 12 }}>
            {content.title}
          </h2>
          <PrepareContent content={content} />
        </>
      );
  }
}

function StageFrame({
  number,
  minutes,
  children,
}: {
  number: number;
  minutes: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className={guide.stageHead}>
        <h2>
          {number}. {stageTitles[number - 1]}
        </h2>
        {minutes && <p>Suggested time: {minutes}</p>}
      </div>
      {children}
    </>
  );
}
