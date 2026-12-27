"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import type { Practice as PracticeContent } from "@/lib/types";
import styles from "./Practice.module.css";

export type PracticeChoice = "" | "together" | "alternative" | "skip";

export function describeChoice(
  choice: PracticeChoice,
  practice: PracticeContent,
) {
  if (choice === "together") return practice.title;
  if (choice === "alternative") return practice.alternativeTitle;
  if (choice === "skip") return "Skipped";
  return "Not chosen";
}

type Props = {
  practice: PracticeContent;
  choice: PracticeChoice;
  onChoose: (choice: PracticeChoice) => void;
};

/**
 * The practice exercise. Answers live in this component only. They are never
 * sent to the server and disappear when the coach leaves the page.
 */
export function Practice({ practice, choice, onChoose }: Props) {
  const options: [PracticeChoice, string][] = [
    ["together", "Try it together"],
    ["alternative", practice.alternativeTitle],
    ["skip", "Skip practice"],
  ];
  const shown = choice || "together";

  return (
    <div>
      <div
        className={styles.options}
        role="group"
        aria-label="How the Veteran would like to practice"
      >
        {options.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={choice === value}
            onClick={() => onChoose(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.area} hidden={shown !== "together"}>
        <h3>{practice.title}</h3>
        <p className={styles.intro}>{practice.intro}</p>
        <Exercise practice={practice} />
      </div>
      <div className={styles.area} hidden={shown !== "alternative"}>
        <p className={styles.alternative}>{practice.alternative}</p>
      </div>
      <div className={styles.area} hidden={shown !== "skip"}>
        <p className={styles.alternative}>
          That is fine. Thank the Veteran and move on. There is no need to ask
          for a reason.
        </p>
      </div>
    </div>
  );
}

function Exercise({ practice }: { practice: PracticeContent }) {
  switch (practice.kind) {
    case "senses":
      return <Senses senses={practice.columns} examples={practice.items} />;
    case "steps":
      return <GuidedSteps steps={practice.items} />;
    case "sort":
      return <SortTable columns={practice.columns} items={practice.items} />;
    case "worksheet":
      return <Worksheet questions={practice.items} />;
  }
}

const countWords = ["First", "Second", "Third"];

/** 3 to see, 2 to feel, 1 to hear. The coach taps a box as each one is named. */
function Senses({
  senses,
  examples,
}: {
  senses: string[];
  examples: string[];
}) {
  const [named, setNamed] = useState([0, 0, 0]);
  const targets = [3, 2, 1];
  const current = named.findIndex((count, index) => count < targets[index]);
  const isFinished = current === -1;

  function toggle(sense: number, box: number) {
    // Tapping the last filled box clears it, any other box fills up to it.
    const count = named[sense] === box + 1 ? box : box + 1;
    setNamed(named.map((value, index) => (index === sense ? count : value)));
  }

  return (
    <>
      <div className={styles.senses}>
        {senses.slice(0, 3).map((sense, index) => (
          <div
            key={sense}
            className={styles.sense}
            data-current={index === current}
            data-finished={named[index] === targets[index]}
          >
            <div className={styles.senseHead}>
              <span className={styles.numeral}>{targets[index]}</span>
              <span className={styles.senseName}>{sense}</span>
            </div>
            <p className={styles.example}>{examples[index]}</p>
            <div className={styles.taps}>
              {Array.from({ length: targets[index] }, (_, box) => (
                <button
                  key={box}
                  type="button"
                  aria-pressed={box < named[index]}
                  aria-label={`${countWords[box]} thing to ${sense.toLowerCase()} was named`}
                  onClick={() => toggle(index, box)}
                >
                  <Check size={20} strokeWidth={3} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.pause} aria-live="polite">
        <p>
          {isFinished
            ? "Take a moment. What do you notice now?"
            : `Name ${targets[current]} ${targets[current] === 1 ? "thing" : "things"} you can ${senses[current]?.toLowerCase()}.`}
        </p>
        {named.some(Boolean) && (
          <button
            type="button"
            className="text-button"
            onClick={() => setNamed([0, 0, 0])}
          >
            Start again
          </button>
        )}
      </div>
    </>
  );
}

function GuidedSteps({ steps }: { steps: string[] }) {
  const [current, setCurrent] = useState(0);
  const isLast = current === steps.length - 1;
  return (
    <>
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step} aria-current={index === current ? "step" : undefined}>
            {step}
          </li>
        ))}
      </ol>
      <div className={styles.stepControls}>
        <button
          type="button"
          className="button"
          disabled={current === 0}
          onClick={() => setCurrent(current - 1)}
        >
          Back
        </button>
        <button
          type="button"
          className="button"
          onClick={() => setCurrent(isLast ? 0 : current + 1)}
        >
          {isLast ? "Start again" : "Next prompt"}
        </button>
      </div>
    </>
  );
}

function SortTable({ columns, items }: { columns: string[]; items: string[] }) {
  const [added, setAdded] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const rows = [...items, ...added];

  function addRow() {
    const text = draft.trim();
    if (!text || rows.includes(text)) return;
    setAdded([...added, text]);
    setDraft("");
  }

  return (
    <>
      <div className="table-wrap">
        <table className={styles.sort}>
          <thead>
            <tr>
              <th>
                <span className="visually-hidden">Card</span>
              </th>
              {columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row}>
                <td>{row}</td>
                {columns.map((column) => (
                  <td key={column}>
                    <label>
                      <input
                        type="radio"
                        name={`sort-${row}`}
                        aria-label={`${row}: ${column}`}
                      />
                    </label>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.add}>
        <input
          className="input"
          value={draft}
          maxLength={80}
          aria-label="Add a card in the Veteran’s own words"
          placeholder="Add one in the Veteran’s own words"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            addRow();
          }}
        />
        <button type="button" className="button" onClick={addRow}>
          Add
        </button>
      </div>
    </>
  );
}

function Worksheet({ questions }: { questions: string[] }) {
  return (
    <div className={styles.worksheet}>
      {questions.map((question) => (
        <label key={question}>
          <span>{question}</span>
          <textarea className="input" rows={1} maxLength={300} />
        </label>
      ))}
    </div>
  );
}
