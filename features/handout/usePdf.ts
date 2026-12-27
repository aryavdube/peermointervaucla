"use client";

import type { PDFDocumentProxy } from "pdfjs-dist";
import { useEffect, useRef, useState } from "react";

type State = "loading" | "ready" | "failed";

const sidePadding = 26;

async function openPdf(bytes: ArrayBuffer) {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();
  return pdfjs.getDocument({ data: bytes, isEvalSupported: false }).promise;
}

/** Text of the whole file, for people using a screen reader. */
async function readText(pdf: PDFDocumentProxy) {
  const pages: string[] = [];
  for (let number = 1; number <= pdf.numPages; number++) {
    const content = await (await pdf.getPage(number)).getTextContent();
    const text = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ");
    pages.push(`Page ${number}. ${text}`);
  }
  return pages.join(" ");
}

/** Loads a PDF and draws every page into the container at the chosen zoom. */
export function usePdf(
  path: string,
  container: React.RefObject<HTMLDivElement | null>,
  zoom: number,
) {
  const [state, setState] = useState<State>("loading");
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [text, setText] = useState("");
  const [availableWidth, setAvailableWidth] = useState(0);
  const file = useRef<Blob | null>(null);

  useEffect(() => {
    let isCurrent = true;
    let opened: PDFDocumentProxy | null = null;

    async function load() {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Status ${response.status}`);
      const bytes = await response.arrayBuffer();
      file.current = new Blob([bytes.slice(0)], { type: "application/pdf" });
      opened = await openPdf(bytes);
      if (!isCurrent) return;
      setPdf(opened);
      setText(await readText(opened));
    }

    load().catch((error) => {
      console.error(error);
      if (isCurrent) setState("failed");
    });
    return () => {
      isCurrent = false;
      opened?.loadingTask.destroy();
    };
  }, [path]);

  // Redraw when the window is resized, but not on every pixel of a drag.
  useEffect(() => {
    const scroller = container.current?.parentElement;
    if (!scroller) return;
    let timer = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(
        () => setAvailableWidth(scroller.clientWidth - sidePadding),
        120,
      );
    });
    observer.observe(scroller);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [container]);

  useEffect(() => {
    if (!pdf || availableWidth <= 0) return;
    let isCurrent = true;

    async function draw(document: PDFDocumentProxy) {
      const canvases: HTMLCanvasElement[] = [];
      for (let number = 1; number <= document.numPages; number++) {
        const pdfPage = await document.getPage(number);
        const naturalWidth = pdfPage.getViewport({ scale: 1 }).width;
        const scale = (availableWidth / naturalWidth) * zoom;
        const sharpness = Math.max(window.devicePixelRatio, 1.5);
        const viewport = pdfPage.getViewport({ scale: scale * sharpness });
        const canvas = window.document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = `${viewport.width / sharpness}px`;
        canvas.setAttribute("aria-hidden", "true");
        await pdfPage.render({ canvas, viewport }).promise;
        canvases.push(canvas);
      }
      if (!isCurrent) return;
      container.current?.replaceChildren(...canvases);
      setState("ready");
    }

    draw(pdf).catch((error) => {
      // Closing the window stops the drawing, which is not a failure.
      if (!isCurrent) return;
      console.error(error);
      setState("failed");
    });
    return () => {
      isCurrent = false;
    };
  }, [pdf, availableWidth, zoom, container]);

  function trackPage() {
    const scroller = container.current?.parentElement;
    if (!scroller) return;
    const middle = scroller.scrollTop + scroller.clientHeight / 2;
    const canvases = [...container.current!.children] as HTMLElement[];
    const index = canvases.findIndex(
      (canvas) =>
        canvas.offsetTop - scroller.offsetTop + canvas.offsetHeight > middle,
    );
    setPage(index === -1 ? canvases.length || 1 : index + 1);
  }

  function goToPage(number: number) {
    container.current?.children[number - 1]?.scrollIntoView({
      block: "start",
    });
    setPage(number);
  }

  /** Prints the PDF itself through a hidden frame. */
  function print() {
    if (!file.current) return;
    const url = URL.createObjectURL(file.current);
    const frame = document.createElement("iframe");
    frame.style.display = "none";
    frame.src = url;
    frame.onload = () => frame.contentWindow?.print();
    document.body.append(frame);
    window.setTimeout(() => {
      frame.remove();
      URL.revokeObjectURL(url);
    }, 60_000);
  }

  return {
    state,
    page,
    pageCount: pdf?.numPages ?? 0,
    text,
    trackPage,
    goToPage,
    print,
  };
}
