"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./Dialog";

/**
 * Warns before unsaved work is lost. Links inside the app open our dialog.
 * Closing or reloading the tab uses the browser's own warning.
 */
export function useLeaveGuard(active: boolean, message: string) {
  const router = useRouter();
  const [destination, setDestination] = useState("");

  useEffect(() => {
    if (!active) return;

    function warnBeforeUnload(event: BeforeUnloadEvent) {
      event.preventDefault();
    }

    function catchLink(event: MouseEvent) {
      const opensElsewhere =
        event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0;
      if (opensElsewhere || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download")) return;
      if (link.getAttribute("href")!.startsWith("#")) return;
      event.preventDefault();
      event.stopPropagation();
      setDestination(link.pathname + link.search);
    }

    window.addEventListener("beforeunload", warnBeforeUnload);
    document.addEventListener("click", catchLink, true);
    return () => {
      window.removeEventListener("beforeunload", warnBeforeUnload);
      document.removeEventListener("click", catchLink, true);
    };
  }, [active]);

  if (!destination) return null;
  return (
    <ConfirmDialog
      title="Leave this page?"
      confirmLabel="Leave page"
      cancelLabel="Stay here"
      onCancel={() => setDestination("")}
      onConfirm={() => router.push(destination)}
    >
      <p>{message}</p>
    </ConfirmDialog>
  );
}
