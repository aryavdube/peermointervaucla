"use client";

import { useState } from "react";
import { ActionForm, SubmitButton } from "@/components/ActionForm";
import { Dialog } from "@/components/Dialog";
import type { Domain } from "@/lib/types";
import { createDomainAction, createModuleAction } from "./actions";

type Props = { projectSlug: string; domains: Domain[] };

export function AddContent({ projectSlug, domains }: Props) {
  const [open, setOpen] = useState<"module" | "manual" | null>(null);
  const close = () => setOpen(null);
  return (
    <div className="row">
      <button
        type="button"
        className="button"
        onClick={() => setOpen("manual")}
      >
        Add manual
      </button>
      {domains.length > 0 && (
        <button
          type="button"
          className="button button-primary"
          onClick={() => setOpen("module")}
        >
          Add module
        </button>
      )}

      {open === "module" && (
        <Dialog title="Add a module" onClose={close}>
          <p className="muted">
            It is added at the end of the manual with starter text. Members will
            not see it until you publish.
          </p>
          <ActionForm
            action={createModuleAction.bind(null, projectSlug)}
            className="stack"
          >
            <label className="field" style={{ marginTop: 14 }}>
              <span>Title</span>
              <input className="input" name="title" required maxLength={120} />
            </label>
            <label className="field">
              <span>Manual</span>
              <select className="input" name="domainId">
                {domains.map((domain) => (
                  <option key={domain.id} value={domain.id}>
                    {domain.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="row">
              <SubmitButton pendingLabel="Adding…">Add and edit</SubmitButton>
              <button type="button" className="button" onClick={close}>
                Cancel
              </button>
            </div>
          </ActionForm>
        </Dialog>
      )}
      {open === "manual" && (
        <Dialog title="Add a manual" onClose={close}>
          <ActionForm
            action={createDomainAction.bind(null, projectSlug)}
            className="stack"
            resetOnSuccess
          >
            <label className="field">
              <span>Name</span>
              <input className="input" name="name" required maxLength={60} />
            </label>
            <label className="field">
              <span>Short description</span>
              <textarea
                className="input"
                name="summary"
                required
                maxLength={240}
                rows={3}
              />
            </label>
            <div className="row">
              <SubmitButton pendingLabel="Adding…">Add manual</SubmitButton>
              <button type="button" className="button" onClick={close}>
                Close
              </button>
            </div>
          </ActionForm>
        </Dialog>
      )}
    </div>
  );
}
