"use client";

import { ArrowDown, ArrowUp, X } from "lucide-react";
import { useId } from "react";
import type { Note, Stage } from "@/lib/types";
import styles from "./Editor.module.css";

type TextProps = {
  label: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
  /** Leave out for a one-line field. */
  rows?: number;
  maxLength?: number;
};

export function TextField({
  label,
  hint,
  value,
  onChange,
  rows,
  maxLength = 2000,
}: TextProps) {
  const shared = {
    className: "input",
    value,
    maxLength,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => onChange(event.target.value),
  };
  return (
    <label className="field">
      <span>{label}</span>
      {rows ? <textarea rows={rows} {...shared} /> : <input {...shared} />}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

function replaceAt<Item>(items: Item[], index: number, item: Item) {
  return items.map((existing, position) =>
    position === index ? item : existing,
  );
}

function removeAt<Item>(items: Item[], index: number) {
  return items.filter((_, position) => position !== index);
}

function swap<Item>(items: Item[], first: number, second: number) {
  const result = [...items];
  [result[first], result[second]] = [result[second], result[first]];
  return result;
}

function rowsFor(text: string) {
  return Math.min(6, Math.max(1, Math.ceil(text.length / 58)));
}

type ItemToolsProps<Item> = {
  name: string;
  items: Item[];
  index: number;
  onChange: (items: Item[]) => void;
};

export function ItemTools<Item>({
  name,
  items,
  index,
  onChange,
}: ItemToolsProps<Item>) {
  return (
    <span className={styles.itemTools}>
      <button
        type="button"
        aria-label={`Move ${name} up`}
        title="Move up"
        disabled={index === 0}
        onClick={() => onChange(swap(items, index, index - 1))}
      >
        <ArrowUp size={16} />
      </button>
      <button
        type="button"
        aria-label={`Move ${name} down`}
        title="Move down"
        disabled={index === items.length - 1}
        onClick={() => onChange(swap(items, index, index + 1))}
      >
        <ArrowDown size={16} />
      </button>
      <button
        type="button"
        aria-label={`Remove ${name}`}
        title="Remove"
        onClick={() => onChange(removeAt(items, index))}
      >
        <X size={17} />
      </button>
    </span>
  );
}

type ListProps = {
  label: string;
  hint?: string;
  itemName: string;
  items: string[];
  onChange: (items: string[]) => void;
  /** Shows the text in the serif used for words said aloud. */
  spoken?: boolean;
};

export function ListField({
  label,
  hint,
  itemName,
  items,
  onChange,
  spoken,
}: ListProps) {
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId}>
      <span className="field-label" id={labelId}>
        {label}
      </span>
      {hint && (
        <p className="field-hint" style={{ margin: "0 0 8px" }}>
          {hint}
        </p>
      )}
      {items.map((item, index) => (
        <div key={index} className={styles.listItem}>
          <textarea
            className={`input ${spoken ? styles.spoken : ""}`}
            aria-label={`${itemName} ${index + 1}`}
            rows={rowsFor(item)}
            maxLength={2000}
            value={item}
            onChange={(event) =>
              onChange(replaceAt(items, index, event.target.value))
            }
          />
          <ItemTools
            name={`${itemName} ${index + 1}`}
            items={items}
            index={index}
            onChange={onChange}
          />
        </div>
      ))}
      <button
        type="button"
        className="text-button"
        onClick={() => onChange([...items, ""])}
      >
        Add {itemName}
      </button>
    </div>
  );
}

type NotesProps = {
  label: string;
  itemName: string;
  headingLabel: string;
  textLabel: string;
  notes: Note[];
  onChange: (notes: Note[]) => void;
};

/** A list of short entries that each have a heading and a text. */
export function NotesField({
  label,
  itemName,
  headingLabel,
  textLabel,
  notes,
  onChange,
}: NotesProps) {
  return (
    <div role="group" aria-label={label}>
      <span className="field-label">{label}</span>
      {notes.map((note, index) => (
        <div key={index} className={styles.group}>
          <div className={styles.groupHead}>
            <span className="small muted">
              {itemName} {index + 1}
            </span>
            <ItemTools
              name={`${itemName} ${index + 1}`}
              items={notes}
              index={index}
              onChange={onChange}
            />
          </div>
          <TextField
            label={headingLabel}
            value={note.heading}
            maxLength={160}
            onChange={(heading) =>
              onChange(replaceAt(notes, index, { ...note, heading }))
            }
          />
          <TextField
            label={textLabel}
            rows={3}
            value={note.text}
            onChange={(text) =>
              onChange(replaceAt(notes, index, { ...note, text }))
            }
          />
        </div>
      ))}
      <button
        type="button"
        className="text-button"
        onClick={() => onChange([...notes, { heading: "", text: "" }])}
      >
        Add {itemName.toLowerCase()}
      </button>
    </div>
  );
}

/** Fields shared by all six conversation stages. */
export function StageFields({
  stage,
  onChange,
}: {
  stage: Stage;
  onChange: (stage: Stage) => void;
}) {
  return (
    <>
      <TextField
        label="Suggested time"
        value={stage.minutes}
        maxLength={40}
        onChange={(minutes) => onChange({ ...stage, minutes })}
      />
      <ListField
        label="Say"
        hint="Words the coach can read aloud. The first one is shown largest. Quotation marks are not needed."
        itemName="prompt"
        spoken
        items={stage.say}
        onChange={(say) => onChange({ ...stage, say })}
      />
      <ListField
        label="Coach only"
        hint="Guidance for staff. It never appears in the handout."
        itemName="note"
        items={stage.coach}
        onChange={(coach) => onChange({ ...stage, coach })}
      />
    </>
  );
}
