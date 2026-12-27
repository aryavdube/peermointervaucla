"use client";

import {
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Printer,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePdf } from "./usePdf";
import styles from "./PdfWindow.module.css";

type Props = { title: string; path: string; onClose: () => void };

const zoomSteps = [0.75, 1, 1.25, 1.5, 2, 2.5];
const keyboardMove = 24;

const arrowMoves: Record<string, [number, number]> = {
  ArrowLeft: [-keyboardMove, 0],
  ArrowRight: [keyboardMove, 0],
  ArrowUp: [0, -keyboardMove],
  ArrowDown: [0, keyboardMove],
};

/**
 * Shows the handout PDF in a small window that floats over the page. It is not
 * modal, so the coach can read the guide or change steps while it is open.
 */
export function PdfWindow({ title, path, onClose }: Props) {
  const [zoomIndex, setZoomIndex] = useState(1);
  const [enlarged, setEnlarged] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);
  const pagesArea = useRef<HTMLDivElement>(null);
  const pdf = usePdf(path, pagesArea, zoomSteps[zoomIndex]);

  useEffect(() => {
    opener.current = document.activeElement;
    closeButton.current?.focus();
    return () => {
      if (opener.current instanceof HTMLElement) opener.current.focus();
    };
  }, []);

  function startDrag(event: React.PointerEvent<HTMLButtonElement>) {
    if (enlarged || event.button !== 0) return;
    const handle = event.currentTarget;
    const start = { x: event.clientX - offset.x, y: event.clientY - offset.y };
    handle.setPointerCapture(event.pointerId);

    function move(moveEvent: PointerEvent) {
      setOffset({
        x: moveEvent.clientX - start.x,
        y: moveEvent.clientY - start.y,
      });
    }

    function stop() {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", stop);
      handle.removeEventListener("pointercancel", stop);
    }

    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", stop);
    handle.addEventListener("pointercancel", stop);
  }

  function moveWithKeys(event: React.KeyboardEvent) {
    const change = arrowMoves[event.key];
    if (!change || enlarged) return;
    event.preventDefault();
    setOffset({ x: offset.x + change[0], y: offset.y + change[1] });
  }

  return (
    <section
      role="dialog"
      aria-label={`Handout PDF: ${title}`}
      className={`${styles.window} ${enlarged ? styles.enlarged : ""}`}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <div className={styles.titleBar}>
        <button
          type="button"
          className={styles.handle}
          aria-label={`${title}. Drag or use the arrow keys to move this window.`}
          onPointerDown={startDrag}
          onKeyDown={moveWithKeys}
        >
          {title}
        </button>
        <button
          type="button"
          className={styles.resizeButton}
          aria-label={enlarged ? "Make smaller" : "Enlarge"}
          title={enlarged ? "Make smaller" : "Enlarge"}
          onClick={() => setEnlarged(!enlarged)}
        >
          {enlarged ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        </button>
        <button
          type="button"
          ref={closeButton}
          aria-label="Close PDF"
          title="Close"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>

      <div className={styles.tools}>
        <button
          type="button"
          aria-label="Previous page"
          title="Previous page"
          disabled={pdf.page <= 1}
          onClick={() => pdf.goToPage(pdf.page - 1)}
        >
          <ChevronUp size={18} />
        </button>
        <button
          type="button"
          aria-label="Next page"
          title="Next page"
          disabled={pdf.page >= pdf.pageCount}
          onClick={() => pdf.goToPage(pdf.page + 1)}
        >
          <ChevronDown size={18} />
        </button>
        <span className={styles.position} aria-live="polite">
          {pdf.pageCount ? `Page ${pdf.page} of ${pdf.pageCount}` : ""}
        </span>
        <span className={styles.gap} />
        <button
          type="button"
          aria-label="Zoom out"
          title="Zoom out"
          disabled={zoomIndex === 0}
          onClick={() => setZoomIndex(zoomIndex - 1)}
        >
          <Minus size={18} />
        </button>
        <button
          type="button"
          title="Fit to width"
          aria-label={`Zoom ${zoomSteps[zoomIndex] * 100} percent. Fit to width.`}
          onClick={() => setZoomIndex(1)}
        >
          {zoomSteps[zoomIndex] * 100}%
        </button>
        <button
          type="button"
          aria-label="Zoom in"
          title="Zoom in"
          disabled={zoomIndex === zoomSteps.length - 1}
          onClick={() => setZoomIndex(zoomIndex + 1)}
        >
          <Plus size={18} />
        </button>
        <span className={styles.gap} />
        <button
          type="button"
          aria-label="Print"
          title="Print"
          disabled={!pdf.pageCount}
          onClick={pdf.print}
        >
          <Printer size={18} />
        </button>
        <a
          href={`${path}${path.includes("?") ? "&" : "?"}download=1`}
          download
          aria-label="Download"
          title="Download"
        >
          <Download size={18} />
        </a>
        <a
          href={path}
          target="_blank"
          rel="noreferrer"
          aria-label="Open in a new tab"
          title="Open in a new tab"
        >
          <ExternalLink size={17} />
        </a>
      </div>

      <div
        className={styles.pages}
        tabIndex={0}
        aria-label="PDF pages"
        onScroll={pdf.trackPage}
      >
        <div ref={pagesArea} />
        {pdf.state === "loading" && (
          <p className={styles.message} role="status">
            Opening the PDF…
          </p>
        )}
        {pdf.state === "failed" && (
          <div className={styles.message} role="alert">
            <p>
              <strong>The PDF could not be opened here.</strong>
            </p>
            <p>
              Try{" "}
              <a href={path} target="_blank" rel="noreferrer">
                a new tab
              </a>
              , or use the Handout view, which has the same text.
            </p>
          </div>
        )}
        <div className="visually-hidden">{pdf.text}</div>
      </div>
    </section>
  );
}
