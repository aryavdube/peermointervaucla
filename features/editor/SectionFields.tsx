"use client";

import type { SectionId } from "@/lib/content";
import type {
  HandoutLayout,
  HandoutSection,
  ModuleContent,
  PracticeKind,
} from "@/lib/types";
import styles from "./Editor.module.css";
import {
  ItemTools,
  ListField,
  NotesField,
  StageFields,
  TextField,
} from "./fields";

type Props = {
  section: SectionId;
  content: ModuleContent;
  onChange: (content: ModuleContent) => void;
};

/** The fields for one section of the module, chosen in the navigator. */
export function SectionFields({ section, content, onChange }: Props) {
  function set(changes: Partial<ModuleContent>) {
    onChange({ ...content, ...changes });
  }

  switch (section) {
    case "overview":
      return (
        <>
          <TextField
            label="Title"
            value={content.title}
            maxLength={120}
            onChange={(title) => set({ title })}
          />
          <TextField
            label="Description in the manual list"
            rows={3}
            value={content.summary}
            onChange={(summary) => set({ summary })}
          />
          <TextField
            label="Session purpose"
            rows={3}
            value={content.purpose}
            onChange={(purpose) => set({ purpose })}
          />
          <TextField
            label="Suggested session length"
            value={content.minutes}
            maxLength={40}
            onChange={(minutes) => set({ minutes })}
          />
          <ListField
            label="Learning objectives"
            itemName="objective"
            items={content.objectives}
            onChange={(objectives) => set({ objectives })}
          />
        </>
      );
    case "prepare":
      return (
        <>
          <ListField
            label="Preparation checklist"
            itemName="step"
            items={content.preparation}
            onChange={(preparation) => set({ preparation })}
          />
          <TextField
            label="Peer coaching approach"
            rows={4}
            value={content.approach}
            onChange={(approach) => set({ approach })}
          />
        </>
      );
    case "checkIn":
    case "monitoring":
    case "debrief":
      return (
        <StageFields
          stage={content[section]}
          onChange={(stage) => set({ [section]: stage })}
        />
      );
    case "skill":
      return (
        <>
          <StageFields
            stage={content.skill}
            onChange={(skill) => set({ skill })}
          />
          <NotesField
            label="Talking points"
            itemName="Point"
            headingLabel="Heading"
            textLabel="What to explain"
            notes={content.talkingPoints}
            onChange={(talkingPoints) => set({ talkingPoints })}
          />
        </>
      );
    case "practice":
      return <PracticeFields content={content} set={set} />;
    case "goal":
      return (
        <>
          <StageFields
            stage={content.goal}
            onChange={(goal) => set({ goal })}
          />
          <TextField
            label="Example next step"
            rows={2}
            value={content.exampleGoal}
            onChange={(exampleGoal) => set({ exampleGoal })}
          />
          <NotesField
            label="Common barriers"
            itemName="Barrier"
            headingLabel="Barrier"
            textLabel="Possible strategy"
            notes={content.barriers}
            onChange={(barriers) => set({ barriers })}
          />
        </>
      );
    case "wrapUp":
      return (
        <>
          <StageFields
            stage={content.wrapUp}
            onChange={(wrapUp) => set({ wrapUp })}
          />
          <ListField
            label="Checklist before hanging up"
            itemName="item"
            items={content.closingChecklist}
            onChange={(closingChecklist) => set({ closingChecklist })}
          />
        </>
      );
    case "safety":
      return (
        <ListField
          label="Safety and role boundaries"
          hint="Shown beside every step. Refer to the study-approved procedure. Do not write new escalation steps here."
          itemName="statement"
          items={content.safety}
          onChange={(safety) => set({ safety })}
        />
      );
    case "handout":
      return <HandoutFields content={content} set={set} />;
    case "plan":
      return <PlanFields content={content} set={set} />;
    case "media":
      // Uploads need the project and module, so ModuleEditor renders MediaFields.
      return null;
  }
}

type PartProps = {
  content: ModuleContent;
  set: (changes: Partial<ModuleContent>) => void;
};

const practiceLayouts: Record<PracticeKind, [name: string, items: string]> = {
  senses: ["3-2-1 senses", "example"],
  steps: ["Guided steps, one at a time", "step"],
  sort: ["Sort cards into columns", "card"],
  worksheet: ["Questions to answer together", "question"],
};

function PracticeFields({ content, set }: PartProps) {
  const { practice } = content;
  function change(changes: Partial<ModuleContent["practice"]>) {
    set({ practice: { ...practice, ...changes } });
  }
  const usesColumns = practice.kind === "sort" || practice.kind === "senses";
  return (
    <>
      <label className="field">
        <span>Exercise layout</span>
        <select
          className="input"
          value={practice.kind}
          onChange={(event) =>
            change({ kind: event.target.value as PracticeKind })
          }
        >
          {Object.entries(practiceLayouts).map(([kind, [name]]) => (
            <option key={kind} value={kind}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <TextField
        label="Title"
        value={practice.title}
        maxLength={120}
        onChange={(title) => change({ title })}
      />
      <TextField
        label="Introduction"
        rows={3}
        value={practice.intro}
        onChange={(intro) => change({ intro })}
      />
      {usesColumns && (
        <ListField
          label={practice.kind === "senses" ? "Senses" : "Columns"}
          itemName={practice.kind === "senses" ? "sense" : "column"}
          items={practice.columns}
          onChange={(columns) => change({ columns })}
        />
      )}
      <ListField
        label="Exercise items"
        itemName={practiceLayouts[practice.kind][1]}
        spoken
        items={practice.items}
        onChange={(items) => change({ items })}
      />
      <TextField
        label="Name of the alternative"
        value={practice.alternativeTitle}
        maxLength={60}
        onChange={(alternativeTitle) => change({ alternativeTitle })}
      />
      <TextField
        label="Alternative"
        hint="Every exercise needs one, so the Veteran always has a choice."
        rows={4}
        value={practice.alternative}
        onChange={(alternative) => change({ alternative })}
      />
    </>
  );
}

const handoutLayouts: Record<HandoutLayout, string> = {
  steps: "Numbered steps",
  list: "List",
  blanks: "Prompts with space to write",
  senses: "3-2-1 panels",
};

const newSection: HandoutSection = {
  label: "",
  heading: "",
  text: "",
  steps: [],
  tip: "",
  layout: "steps",
};

function HandoutFields({ content, set }: PartProps) {
  const { handout } = content;
  function change(changes: Partial<ModuleContent["handout"]>) {
    set({ handout: { ...handout, ...changes } });
  }
  function changeSection(index: number, changes: Partial<HandoutSection>) {
    change({
      sections: handout.sections.map((section, position) =>
        position === index ? { ...section, ...changes } : section,
      ),
    });
  }
  return (
    <>
      <TextField
        label="Handout title"
        value={handout.title}
        maxLength={80}
        onChange={(title) => change({ title })}
      />
      <TextField
        label="Opening heading"
        value={handout.openingHeading}
        maxLength={80}
        onChange={(openingHeading) => change({ openingHeading })}
      />
      <TextField
        label="Opening message"
        rows={3}
        value={handout.opening}
        onChange={(opening) => change({ opening })}
      />
      <div role="group" aria-label="Sections">
        <span className="field-label">Sections</span>
        {handout.sections.map((section, index) => (
          <div key={index} className={styles.group}>
            <div className={styles.groupHead}>
              <span className="small muted">Section {index + 1}</span>
              <ItemTools
                name={`section ${index + 1}`}
                items={handout.sections}
                index={index}
                onChange={(sections) => change({ sections })}
              />
            </div>
            <TextField
              label="Small label (optional)"
              hint="For example “Option 1”."
              value={section.label}
              maxLength={40}
              onChange={(label) => changeSection(index, { label })}
            />
            <TextField
              label="Heading"
              value={section.heading}
              maxLength={80}
              onChange={(heading) => changeSection(index, { heading })}
            />
            <TextField
              label="Text (optional)"
              rows={3}
              value={section.text}
              onChange={(text) => changeSection(index, { text })}
            />
            <label className="field">
              <span>Layout of the items</span>
              <select
                className="input"
                value={section.layout}
                onChange={(event) =>
                  changeSection(index, {
                    layout: event.target.value as HandoutLayout,
                  })
                }
              >
                {Object.entries(handoutLayouts).map(([layout, name]) => (
                  <option key={layout} value={layout}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <ListField
              label="Items"
              itemName="item"
              items={section.steps}
              onChange={(steps) => changeSection(index, { steps })}
            />
            <TextField
              label="Tip in a shaded box (optional)"
              rows={2}
              value={section.tip}
              onChange={(tip) => changeSection(index, { tip })}
            />
          </div>
        ))}
        {handout.sections.length < 4 && (
          <button
            type="button"
            className="text-button"
            onClick={() =>
              change({ sections: [...handout.sections, newSection] })
            }
          >
            Add section
          </button>
        )}
      </div>
    </>
  );
}

function PlanFields({ content, set }: PartProps) {
  const { handout } = content;
  function change(changes: Partial<ModuleContent["handout"]>) {
    set({ handout: { ...handout, ...changes } });
  }
  return (
    <>
      <TextField
        label="Page title"
        value={handout.planTitle}
        maxLength={80}
        onChange={(planTitle) => change({ planTitle })}
      />
      <TextField
        label="Line under the title"
        value={handout.planIntro}
        maxLength={120}
        onChange={(planIntro) => change({ planIntro })}
      />
      <TextField
        label="Question above the check boxes"
        value={handout.choicesHeading}
        maxLength={120}
        onChange={(choicesHeading) => change({ choicesHeading })}
      />
      <ListField
        label="Check boxes"
        itemName="choice"
        items={handout.choices}
        onChange={(choices) => change({ choices })}
      />
      <ListField
        label="Questions with writing lines"
        hint="Three questions fit on one printed page."
        itemName="question"
        items={handout.questions}
        onChange={(questions) => change({ questions })}
      />
      <TextField
        label="Helpful reminder"
        rows={3}
        value={handout.reminder}
        onChange={(reminder) => change({ reminder })}
      />
    </>
  );
}
