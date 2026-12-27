import type { ModuleContent } from "@/lib/types";
import type { Trend } from "@/lib/trends";
import styles from "./Guide.module.css";
import { Practice, type PracticeChoice } from "./Practice";
import { CoachOnly, Say, ScriptLine } from "./Script";
import { TrendChart } from "./TrendChart";

/** The first five stages. Wrap-up is separate because it saves the record. */
type StageProps = { content: ModuleContent };

export function CheckInStage({ content }: StageProps) {
  return (
    <>
      <Say prompts={content.checkIn.say} />
      <CoachOnly notes={content.checkIn.coach} />
    </>
  );
}

export function MonitoringStage({
  content,
  trend,
  studyId,
}: StageProps & { trend: Trend | null; studyId?: string }) {
  return (
    <>
      <CoachOnly notes={content.monitoring.coach} />
      <ScriptLine label="Look together">
        {trend ? (
          <TrendChart trend={trend} studyId={studyId} />
        ) : (
          <p>This project has no monitoring data. Use the Veteran’s account.</p>
        )}
      </ScriptLine>
      <Say prompts={content.monitoring.say} />
    </>
  );
}

export function SkillStage({
  content,
  choice,
  onChoose,
}: StageProps & {
  choice: PracticeChoice;
  onChoose: (choice: PracticeChoice) => void;
}) {
  return (
    <>
      <Say prompts={content.skill.say} />
      <ScriptLine label="Talking points">
        <dl className={styles.points}>
          {content.talkingPoints.map((point) => (
            <div key={point.heading}>
              <dt>{point.heading}</dt>
              <dd>{point.text}</dd>
            </div>
          ))}
        </dl>
      </ScriptLine>
      <CoachOnly notes={content.skill.coach} />
      <ScriptLine label="Practice">
        <Practice
          practice={content.practice}
          choice={choice}
          onChoose={onChoose}
        />
      </ScriptLine>
    </>
  );
}

export function DebriefStage({
  content,
  choice,
}: StageProps & { choice: PracticeChoice }) {
  const prompts =
    choice === "skip"
      ? [
          "What, if anything, would you like to take away from what we talked about?",
        ]
      : content.debrief.say;
  return (
    <>
      <Say prompts={prompts} />
      <CoachOnly notes={content.debrief.coach} />
    </>
  );
}

export type GoalNotes = { goal: string; barrier: string; confidence: string };

const confidenceLevels = Array.from({ length: 11 }, (_, level) =>
  String(level),
);

export function GoalStage({
  content,
  notes,
  onChange,
}: StageProps & { notes: GoalNotes; onChange: (notes: GoalNotes) => void }) {
  return (
    <>
      <Say prompts={content.goal.say} />
      <CoachOnly notes={content.goal.coach} />
      <ScriptLine label="Plan together">
        <div className="stack">
          <p>
            Example: <em>{content.exampleGoal}</em>
          </p>
          <label className="field">
            <span>The Veteran’s next step (optional)</span>
            <textarea
              className="input"
              rows={2}
              maxLength={300}
              value={notes.goal}
              onChange={(event) =>
                onChange({ ...notes, goal: event.target.value })
              }
            />
          </label>
          <label className="field">
            <span>What might get in the way, and a backup (optional)</span>
            <input
              className="input"
              maxLength={300}
              value={notes.barrier}
              onChange={(event) =>
                onChange({ ...notes, barrier: event.target.value })
              }
            />
          </label>
          <fieldset>
            <legend className="field-label">
              Confidence from 0 to 10 (optional)
            </legend>
            <div className={styles.scale}>
              {confidenceLevels.map((level) => (
                <label key={level}>
                  <input
                    type="radio"
                    name="confidence"
                    value={level}
                    checked={notes.confidence === level}
                    onChange={() => onChange({ ...notes, confidence: level })}
                  />
                  <span>{level}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p className="small muted">
            These answers stay on this screen. They are not saved, and they
            clear when you leave the module.
          </p>
        </div>
      </ScriptLine>
    </>
  );
}
