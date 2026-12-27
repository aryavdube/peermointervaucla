import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmButton } from "@/components/ConfirmButton";
import { deleteMediaAction } from "@/features/editor/actions";
import { formatDateTime } from "@/lib/dates";
import { editorPath } from "@/lib/labels";
import { listMedia } from "@/lib/media";
import { requireAccess } from "@/lib/request";
import type { MediaItem } from "@/lib/types";

export const metadata: Metadata = { title: "Media" };

function formatSize(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.ceil(bytes / 1024)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function describeUse(item: MediaItem) {
  if (item.usedInLive) return "Live";
  if (item.usedInDraft) return "In a draft";
  return "Not used";
}

export default async function MediaPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const access = await requireAccess((await params).project, "editContent");
  const { slug } = access.project;
  const items = listMedia(access);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Media</h1>
          <p>
            PDFs and images uploaded to this project. Upload from a module,
            under “PDF, image and video”. Files are kept with the project and
            are only sent to members who may see them.
          </p>
        </div>
      </div>
      {items.length ? (
        <table className="table table-stack">
          <thead>
            <tr>
              <th>File</th>
              <th>Module</th>
              <th>Used</th>
              <th className="number">Size</th>
              <th>Uploaded</th>
              <th>
                <span className="visually-hidden">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td data-label="File">
                  <span>
                    <a
                      className="table-title"
                      href={`/projects/${slug}/media/${item.id}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {item.name}
                    </a>
                    <span className="small muted" style={{ display: "block" }}>
                      {item.kind === "pdf" ? "PDF" : "Image"}
                    </span>
                  </span>
                </td>
                <td data-label="Module">
                  <Link
                    href={editorPath(slug, item.domainSlug, item.moduleNumber)}
                  >
                    {item.domainName}, {item.moduleNumber}. {item.moduleTitle}
                  </Link>
                </td>
                <td data-label="Used" className="nowrap">
                  {describeUse(item)}
                </td>
                <td data-label="Size" className="number nowrap">
                  {formatSize(item.size)}
                </td>
                <td data-label="Uploaded" className="small">
                  {formatDateTime(item.uploadedAt)}, {item.uploadedBy}
                </td>
                <td className="actions">
                  {!item.usedInLive && !item.usedInDraft ? (
                    <ConfirmButton
                      className="text-button text-button-danger"
                      title="Delete this file?"
                      body={`${item.name} will be removed from the project. Older versions of the module that used it will lose the file. This cannot be undone.`}
                      confirmLabel="Delete file"
                      danger
                      action={deleteMediaAction.bind(null, slug, item.id)}
                    >
                      Delete
                    </ConfirmButton>
                  ) : (
                    <span className="small muted">Detach to delete</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="empty">
          <strong>No uploaded files</strong>
          Every handout currently uses the PDF that the site makes from its
          text.{" "}
          <Link href={`/projects/${slug}/admin/modules`}>
            Choose a module
          </Link>{" "}
          to upload a replacement or an image.
        </div>
      )}
    </>
  );
}
