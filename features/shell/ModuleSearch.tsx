"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { moduleCode } from "@/lib/labels";
import styles from "./Shell.module.css";

export type SearchEntry = {
  href: string;
  number: number;
  title: string;
  domain: string;
};

const maxResults = 8;

/** Finds a module from any page. Press "/" to jump to the field. */
export function ModuleSearch({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      const isTyping = target.closest(
        "input, textarea, select, [contenteditable]",
      );
      if (event.key !== "/" || isTyping) return;
      event.preventDefault();
      input.current?.focus();
    }
    document.addEventListener("keydown", focusSearch);
    return () => document.removeEventListener("keydown", focusSearch);
  }, []);

  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const results = entries
    .filter((entry) => {
      const label =
        `${entry.number} ${entry.title} ${entry.domain}`.toLowerCase();
      return words.every((word) => label.includes(word));
    })
    .slice(0, maxResults);
  const isOpen = open && words.length > 0;

  function visit(entry: SearchEntry) {
    setText("");
    setOpen(false);
    input.current?.blur();
    router.push(entry.href);
  }

  function handleKey(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (!isOpen || !results.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((selected + 1) % results.length);
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((selected + results.length - 1) % results.length);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      visit(results[selected]);
    }
  }

  return (
    <div className={styles.search}>
      <Search size={16} className={styles.searchIcon} aria-hidden="true" />
      <input
        ref={input}
        className={styles.searchInput}
        role="combobox"
        aria-label="Find a module"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={
          isOpen && results.length ? `${listId}-${selected}` : undefined
        }
        autoComplete="off"
        placeholder="Find a module"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setSelected(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={handleKey}
      />
      {isOpen && (
        <ul id={listId} role="listbox" className={styles.results}>
          {results.map((entry, index) => (
            <li
              key={entry.href}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === selected}
              onPointerEnter={() => setSelected(index)}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => visit(entry)}
            >
              <span className="muted">{moduleCode(entry.number)}</span>
              <span>
                {entry.title}
                <small>{entry.domain}</small>
              </span>
            </li>
          ))}
          {!results.length && (
            <li className={styles.noResults}>
              No module matches “{text}”. Try a shorter word.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
