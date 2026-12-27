"use client";

import { useEffect, useState } from "react";
import type { ModuleContent } from "@/lib/types";

/**
 * Keeps a copy of unsaved edits in this browser, so a closed tab or a crash
 * does not lose them. Only module text is stored, never activity records.
 */
type SavedCopy = { content: ModuleContent; savedAt: string };

function read(key: string): SavedCopy | null {
  try {
    const text = window.localStorage.getItem(key);
    return text ? (JSON.parse(text) as SavedCopy) : null;
  } catch {
    return null;
  }
}

export function useLocalRecovery(
  key: string,
  content: ModuleContent,
  hasChanges: boolean,
) {
  const [recovered, setRecovered] = useState<SavedCopy | null>(null);

  useEffect(() => {
    const copy = read(key);
    // Reading browser storage has to wait until the page is in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (copy) setRecovered(copy);
  }, [key]);

  useEffect(() => {
    if (!hasChanges) return;
    const timer = window.setTimeout(() => {
      const copy: SavedCopy = { content, savedAt: new Date().toISOString() };
      try {
        window.localStorage.setItem(key, JSON.stringify(copy));
      } catch {
        // Storage can be full or blocked. Saving to the site still works.
      }
    }, 600);
    return () => window.clearTimeout(timer);
  }, [key, content, hasChanges]);

  function clear() {
    setRecovered(null);
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Nothing to clear when storage is blocked.
    }
  }

  return { recovered, dismiss: () => setRecovered(null), clear };
}
