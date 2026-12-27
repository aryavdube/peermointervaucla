"use client";

import { formatDateTime } from "@/lib/dates";
import type { Revision } from "@/lib/types";
import styles from "./Editor.module.css";

type Props = {
  revisions: Revision[];
  liveVersion: number | null;
  loadingVersion: number | null;
  onLoad: (version: number) => void;
};

const stateLabels: Record<Revision["state"], string> = {
  original: "Original review copy",
  draft: "Draft",
  published: "Published",
};

export function History({
  revisions,
  liveVersion,
  loadingVersion,
  onLoad,
}: Props) {
  return (
    <table className={`table table-stack ${styles.history}`}>
      <thead>
        <tr>
          <th>Version</th>
          <th>Saved</th>
          <th>
            <span className="visually-hidden">Action</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {revisions.map((revision) => (
          <tr
            key={revision.id}
            className={
              revision.version === liveVersion ? "selected" : undefined
            }
          >
            <td>
              <strong>Version {revision.version}</strong>
              <div className="small">
                {stateLabels[revision.state]}
                {revision.version === liveVersion && ", live now"}
              </div>
            </td>
            <td className="small">
              {revision.editor
                ? `${formatDateTime(revision.createdAt)}, ${revision.editor}`
                : "Came with the demo"}
            </td>
            <td className="actions">
              <button
                type="button"
                className="text-button"
                disabled={loadingVersion !== null}
                onClick={() => onLoad(revision.version)}
              >
                {loadingVersion === revision.version
                  ? "Loading…"
                  : "Load into editor"}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
