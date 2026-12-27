import Link from "next/link";
import { PublicationMark } from "@/components/Status";
import { formatDateTime } from "@/lib/dates";
import { editorPath, kindLabels, moduleCode, modulePath } from "@/lib/labels";
import type { ModuleSummary } from "@/lib/types";

type Props = {
  projectSlug: string;
  modules: ModuleSummary[];
};

export function ModuleTable({ projectSlug, modules }: Props) {
  return (
    <table className="table table-stack">
      <thead>
        <tr>
          <th>No.</th>
          <th>Title</th>
          <th>Manual</th>
          <th>Status</th>
          <th>Live</th>
          <th>Last edited</th>
          <th>
            <span className="visually-hidden">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {modules.map((item) => (
          <tr key={item.id}>
            <td data-label="Number">{moduleCode(item.number)}</td>
            <td data-label="Title">
              <span>
                <Link
                  className="table-title"
                  href={editorPath(projectSlug, item.domain.slug, item.number)}
                >
                  {item.title}
                </Link>
                <ModuleNotes item={item} />
              </span>
            </td>
            <td data-label="Manual" className="nowrap">
              {item.domain.name}
            </td>
            <td data-label="Status">
              <PublicationMark published={item.published} />
            </td>
            <td data-label="Live" className="nowrap">
              {item.liveVersion ? `Version ${item.liveVersion}` : "Not live"}
            </td>
            <td data-label="Last edited" className="small">
              <span>
                {item.lastEditedAt ? (
                  <>
                    {formatDateTime(item.lastEditedAt)}
                    <span className="muted" style={{ display: "block" }}>
                      {item.lastEditedBy}
                    </span>
                  </>
                ) : (
                  <span className="muted">Original copy</span>
                )}
              </span>
            </td>
            <td className="actions">
              <Link
                href={editorPath(projectSlug, item.domain.slug, item.number)}
              >
                Edit<span className="visually-hidden"> {item.title}</span>
              </Link>
              {item.isLive && (
                <Link
                  href={modulePath(projectSlug, item.domain.slug, item.number)}
                >
                  View<span className="visually-hidden"> {item.title}</span>
                </Link>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ModuleNotes({ item }: { item: ModuleSummary }) {
  const notes = [
    kindLabels[item.kind],
    item.hasUnpublishedEdits && "Unpublished edits",
    item.handoutSource === "uploaded" && "Uploaded PDF",
  ].filter(Boolean);
  if (!notes.length) return null;
  return (
    <span className="small muted" style={{ display: "block" }}>
      {notes.join(", ")}
    </span>
  );
}
