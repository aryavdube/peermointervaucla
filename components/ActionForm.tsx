"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/lib/request";

type FormAction = (state: FormState, data: FormData) => Promise<FormState>;

type Props = {
  action: FormAction;
  children: React.ReactNode;
  className?: string;
  /** Clears the fields after a successful save. */
  resetOnSuccess?: boolean;
};

/** A form that shows the server's answer next to the fields. */
export function ActionForm({
  action,
  children,
  className,
  resetOnSuccess,
}: Props) {
  const [state, submit] = useActionState(action, {});
  const form = useRef<HTMLFormElement>(null);
  const mayReset = useRef(false);

  useEffect(() => {
    if (!state.message || !resetOnSuccess) return;
    mayReset.current = true;
    form.current?.reset();
    mayReset.current = false;
  }, [state, resetOnSuccess]);

  // React clears a form after every action, even when the server reports a
  // problem. Staff should not have to enter everything again.
  function keepValues(event: React.FormEvent) {
    if (!mayReset.current) event.preventDefault();
  }

  return (
    <form ref={form} action={submit} className={className} onReset={keepValues}>
      {children}
      <div aria-live="polite" className="form-status">
        {state.error && <p className="form-error">{state.error}</p>}
        {state.message && <p className="form-message">{state.message}</p>}
      </div>
    </form>
  );
}

type SubmitProps = {
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
  /** Sent with the form when this button is the one pressed. */
  name?: string;
  value?: string;
};

export function SubmitButton({
  children,
  pendingLabel = "Saving…",
  className = "button button-primary",
  name,
  value,
}: SubmitProps) {
  const { pending, data } = useFormStatus();
  const wasPressed = !name || data?.get(name) === value;
  return (
    <button className={className} disabled={pending} name={name} value={value}>
      {pending && wasPressed ? pendingLabel : children}
    </button>
  );
}
