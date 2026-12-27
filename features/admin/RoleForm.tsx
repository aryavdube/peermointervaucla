"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ConfirmDialog } from "@/components/Dialog";
import { setRoleAction } from "@/features/projects/actions";
import { roleLabels } from "@/lib/labels";
import type { Role } from "@/lib/types";

type Props = {
  projectSlug: string;
  projectName: string;
  userId: number;
  name: string;
  role: Role | null;
};

const choices = ["coach", "editor", "investigator"] as const;

/** Changes one person's role. Losing access is confirmed first. */
export function RoleForm({
  projectSlug,
  projectName,
  userId,
  name,
  role,
}: Props) {
  const router = useRouter();
  const [selected, setSelected] = useState<string>(role ?? "none");
  const [asking, setAsking] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const hasChanged = selected !== (role ?? "none");

  function save() {
    startTransition(async () => {
      const result = await setRoleAction(projectSlug, userId, selected);
      setAsking(false);
      setError(result.error ?? "");
      setMessage(result.message ?? "");
      router.refresh();
    });
  }

  return (
    <div className="row">
      <select
        className="input"
        style={{ width: 190 }}
        aria-label={`Role for ${name}`}
        value={selected}
        onChange={(event) => {
          setSelected(event.target.value);
          setMessage("");
        }}
      >
        <option value="none">Not in this project</option>
        {choices.map((choice) => (
          <option key={choice} value={choice}>
            {roleLabels[choice]}
          </option>
        ))}
      </select>
      <button
        type="button"
        className="button"
        disabled={!hasChanged || pending}
        onClick={() => (role ? setAsking(true) : save())}
      >
        {pending ? "Saving…" : "Save"}
      </button>
      <span aria-live="polite" className="small">
        {message && !hasChanged && (
          <span className="form-message">{message}</span>
        )}
        {error && <span className="form-error">{error}</span>}
      </span>
      {asking && role && (
        <ConfirmDialog
          title={
            selected === "none"
              ? `Remove ${name} from this project?`
              : `Change ${name}’s role?`
          }
          confirmLabel={selected === "none" ? "Remove access" : "Change role"}
          danger={selected === "none"}
          pending={pending}
          onConfirm={save}
          onCancel={() => setAsking(false)}
        >
          <p>
            {selected === "none"
              ? `${name} will lose access to ${projectName} right away. Sessions they recorded stay in the report.`
              : `${name} changes from ${roleLabels[role].toLowerCase()} to ${roleLabels[selected as Role].toLowerCase()} right away.`}
          </p>
        </ConfirmDialog>
      )}
    </div>
  );
}
