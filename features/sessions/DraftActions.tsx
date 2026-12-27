"use client";

import Link from "next/link";
import { ConfirmButton } from "@/components/ConfirmButton";
import { modulePath } from "@/lib/labels";
import type { SessionRecord } from "@/lib/types";
import { discardDraftAction } from "./actions";

type Props = { projectSlug: string; record: SessionRecord };

/** Closed sessions can be viewed. Drafts can be resumed, corrected or deleted. */
export function DraftActions({ projectSlug, record }: Props) {
  const detailPath = `/projects/${projectSlug}/sessions/${record.id}`;
  if (record.status !== "draft") {
    return (
      <Link href={detailPath}>
        View<span className="visually-hidden"> record {record.id}</span>
      </Link>
    );
  }
  const guidePath = modulePath(
    projectSlug,
    record.domainSlug,
    record.moduleNumber,
  );
  return (
    <>
      <Link href={`${guidePath}?session=${record.id}`}>
        Resume<span className="visually-hidden"> {record.studyId}</span>
      </Link>
      <Link href={detailPath}>
        Edit<span className="visually-hidden"> details</span>
      </Link>
      <ConfirmButton
        className="text-button text-button-danger"
        title="Delete this draft?"
        body={`The draft for ${record.studyId}, ${record.moduleTitle}, will be removed. This cannot be undone.`}
        confirmLabel="Delete draft"
        danger
        action={discardDraftAction.bind(null, projectSlug, record.id)}
      >
        Delete
      </ConfirmButton>
    </>
  );
}
