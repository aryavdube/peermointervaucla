"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/Dialog";
import { TrainingVideo } from "@/features/guide/SupportingMaterial";
import type { ModuleMedia } from "@/lib/types";
import styles from "./Editor.module.css";
import { TextField } from "./fields";

type UploadKind = "pdf" | "image";

const uploadRules = {
  pdf: {
    name: "PDF",
    withArticle: "a PDF",
    accept: "application/pdf",
    types: ["application/pdf"],
    hint: "PDF, up to 4 MB and 12 pages. No forms, scripts or passwords.",
    wrongType: "Choose a PDF file.",
  },
  image: {
    name: "image",
    withArticle: "an image",
    accept: "image/png,image/jpeg",
    types: ["image/png", "image/jpeg"],
    hint: "JPEG or PNG, up to 4 MB. Location and camera details are removed.",
    wrongType: "Choose a JPEG or PNG image.",
  },
};

const maxBytes = 4 * 1024 * 1024;

export type MediaFieldsProps = {
  projectSlug: string;
  moduleId: number;
  media: ModuleMedia;
  approvedVideoHosts: string[];
  sampleVideoUrl: string;
  onChange: (media: ModuleMedia) => void;
};

export function MediaFields({
  projectSlug,
  moduleId,
  media,
  approvedVideoHosts,
  sampleVideoUrl,
  onChange,
}: MediaFieldsProps) {
  function fileUrl(id: string) {
    return `/projects/${projectSlug}/media/${id}`;
  }

  return (
    <>
      <section className={styles.file}>
        <h3>Handout PDF</h3>
        <p className="small muted">
          The site makes a PDF from the handout text. Upload a file only to
          replace it. The web version of the handout keeps using the text, so
          check that both say the same thing.
        </p>
        <div className={styles.current}>
          <strong>
            {media.pdfId ? "Using an uploaded PDF" : "Using the generated PDF"}
          </strong>
          {media.pdfId && (
            <>
              <a href={fileUrl(media.pdfId)} target="_blank" rel="noreferrer">
                Open it
              </a>
              <button
                type="button"
                className="text-button text-button-danger"
                onClick={() => onChange({ ...media, pdfId: "" })}
              >
                Go back to the generated PDF
              </button>
            </>
          )}
        </div>
        <Upload
          kind="pdf"
          isReplacing={Boolean(media.pdfId)}
          projectSlug={projectSlug}
          moduleId={moduleId}
          onUploaded={(pdfId) => onChange({ ...media, pdfId })}
        />
      </section>

      <section className={styles.file}>
        <h3>Handout image</h3>
        {media.imageId && (
          <div className={styles.current}>
            {/* Served by an authorized route, so next/image cannot fetch it. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.thumbnail}
              src={fileUrl(media.imageId)}
              alt={media.imageAlt}
            />
            <button
              type="button"
              className="text-button text-button-danger"
              onClick={() => onChange({ ...media, imageId: "", imageAlt: "" })}
            >
              Remove image
            </button>
          </div>
        )}
        <Upload
          kind="image"
          isReplacing={Boolean(media.imageId)}
          projectSlug={projectSlug}
          moduleId={moduleId}
          onUploaded={(imageId) => onChange({ ...media, imageId })}
        />
        {media.imageId && (
          <div style={{ marginTop: 14 }}>
            <TextField
              label="Image description"
              hint="Read aloud to people who cannot see the image. Required to publish."
              value={media.imageAlt}
              maxLength={200}
              onChange={(imageAlt) => onChange({ ...media, imageAlt })}
            />
          </div>
        )}
      </section>

      <section className={styles.file}>
        <h3>Coach training video</h3>
        <p className="small muted">
          Shown to staff beside the guide, never in the handout.{" "}
          {approvedVideoHosts.length
            ? `Links are accepted from ${approvedVideoHosts.join(", ")}.`
            : "Only the sample clip can be used, because no video host has been approved on this server."}
        </p>
        <div className={styles.fields}>
          <TextField
            label="Video link"
            value={media.videoUrl}
            maxLength={500}
            onChange={(videoUrl) => onChange({ ...media, videoUrl })}
          />
          <TextField
            label="Video title"
            value={media.videoTitle}
            maxLength={120}
            onChange={(videoTitle) => onChange({ ...media, videoTitle })}
          />
          <div className="row">
            {media.videoUrl !== sampleVideoUrl && (
              <button
                type="button"
                className="text-button"
                onClick={() =>
                  onChange({
                    ...media,
                    videoUrl: sampleVideoUrl,
                    videoTitle: "Sample clip: leading 3-2-1 grounding",
                  })
                }
              >
                Use the sample clip
              </button>
            )}
            {media.videoUrl && (
              <button
                type="button"
                className="text-button text-button-danger"
                onClick={() =>
                  onChange({ ...media, videoUrl: "", videoTitle: "" })
                }
              >
                Remove video
              </button>
            )}
          </div>
          {media.videoUrl === sampleVideoUrl && (
            <div style={{ maxWidth: 360 }}>
              <TrainingVideo url={media.videoUrl} title={media.videoTitle} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}

type UploadState =
  | { kind: "idle" }
  | { kind: "uploading"; name: string; percent: number }
  | { kind: "done"; name: string }
  | { kind: "failed"; message: string };

type UploadProps = {
  kind: UploadKind;
  isReplacing: boolean;
  projectSlug: string;
  moduleId: number;
  onUploaded: (id: string) => void;
};

function Upload({
  kind,
  isReplacing,
  projectSlug,
  moduleId,
  onUploaded,
}: UploadProps) {
  const [state, setState] = useState<UploadState>({ kind: "idle" });
  const [waiting, setWaiting] = useState<File | null>(null);
  const rules = uploadRules[kind];
  const isUploading = state.kind === "uploading";

  function choose(file: File | undefined) {
    if (!file) return;
    if (!rules.types.includes(file.type)) {
      setState({ kind: "failed", message: rules.wrongType });
      return;
    }
    if (file.size > maxBytes) {
      setState({ kind: "failed", message: "This file is larger than 4 MB." });
      return;
    }
    if (isReplacing) setWaiting(file);
    else send(file);
  }

  // XMLHttpRequest is used because fetch cannot report upload progress.
  function send(file: File) {
    setWaiting(null);
    setState({ kind: "uploading", name: file.name, percent: 0 });
    const data = new FormData();
    data.set("kind", kind);
    data.set("moduleId", String(moduleId));
    data.set("file", file);

    const request = new XMLHttpRequest();
    request.open("POST", `/projects/${projectSlug}/media`);
    request.responseType = "json";
    request.upload.onprogress = (event) => {
      const percent = Math.round((event.loaded / event.total) * 100);
      setState({ kind: "uploading", name: file.name, percent });
    };
    request.onload = () => {
      if (request.status !== 200) {
        const message = request.response?.error ?? "The upload did not finish.";
        setState({ kind: "failed", message });
        return;
      }
      onUploaded(request.response.id);
      setState({ kind: "done", name: file.name });
    };
    request.onerror = () =>
      setState({ kind: "failed", message: "No connection. Try again." });
    request.send(data);
  }

  return (
    <>
      <label className={styles.upload}>
        <strong>
          {isReplacing ? "Replace the" : "Upload"}{" "}
          {isReplacing ? rules.name : rules.withArticle}
        </strong>
        <span className="field-hint">{rules.hint}</span>
        <input
          type="file"
          accept={rules.accept}
          disabled={isUploading}
          onChange={(event) => {
            choose(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        {isUploading && (
          <progress
            className={styles.progress}
            max={100}
            value={state.percent}
            aria-label="Upload progress"
          />
        )}
      </label>
      <p aria-live="polite" style={{ marginTop: 6 }}>
        {isUploading && (
          <span className="small">
            {state.percent < 100
              ? `Uploading ${state.name}, ${state.percent}%`
              : `Checking ${state.name}…`}
          </span>
        )}
        {state.kind === "done" && (
          <span className="form-message">
            {state.name} passed the checks. Save the draft to attach it.
          </span>
        )}
        {state.kind === "failed" && (
          <span className="form-error">{state.message}</span>
        )}
      </p>
      {waiting && (
        <ConfirmDialog
          title="Replace this file?"
          confirmLabel="Replace file"
          onConfirm={() => send(waiting)}
          onCancel={() => setWaiting(null)}
        >
          <p>
            {waiting.name} will take its place in your working copy. Members
            keep seeing the current file until you publish.
          </p>
        </ConfirmDialog>
      )}
    </>
  );
}
