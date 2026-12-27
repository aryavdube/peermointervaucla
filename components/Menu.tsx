"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./Menu.module.css";

type Props = {
  label: React.ReactNode;
  align?: "left" | "right";
  children: React.ReactNode;
};

export function Menu({ label, align = "left", children }: Props) {
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function closeOutside(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function closeAfterLink(event: React.MouseEvent) {
    if ((event.target as Element).closest("a")) setOpen(false);
  }

  return (
    <div className={styles.menu} ref={container}>
      <button
        type="button"
        ref={trigger}
        className={styles.trigger}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && (
        <div
          className={`${styles.panel} ${styles[align]}`}
          onClick={closeAfterLink}
        >
          {children}
        </div>
      )}
    </div>
  );
}
