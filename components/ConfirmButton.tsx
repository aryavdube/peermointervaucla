"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { FormState } from "@/lib/request";
import { ConfirmDialog } from "./Dialog";

type Props = {
  children: React.ReactNode;
  className?: string;
  title: string;
  body: string;
  confirmLabel: string;
  danger?: boolean;
  action: () => Promise<FormState>;
};

/** Asks before running an action that removes or replaces something. */
export function ConfirmButton({
  children,
  className = "text-button",
  title,
  body,
  confirmLabel,
  danger,
  action,
}: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function confirm() {
    startTransition(async () => {
      const result = await action();
      if (result.error) {
        setError(result.error);
        return;
      }
      setOpen(false);
      router.refresh();
    });
  }

  function close() {
    setOpen(false);
    setError("");
  }

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && (
        <ConfirmDialog
          title={title}
          confirmLabel={confirmLabel}
          danger={danger}
          pending={pending}
          onConfirm={confirm}
          onCancel={close}
        >
          <p>{body}</p>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
        </ConfirmDialog>
      )}
    </>
  );
}
