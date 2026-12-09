import { useEffect } from "react";

/**
 * Shared behaviour for the mobile drawer and sheet: lock background scrolling
 * while open, close on Escape, and move focus into the panel so keyboard and
 * screen reader users are not left behind on the page underneath.
 */
export function useModalBehavior({ open, onClose, panelRef, returnFocusRef }) {
  // Lock scrolling on the page behind the panel.
  useEffect(() => {
    if (!open) return undefined;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    return () => {
      body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // Move focus in on open, and hand it back to the trigger on close.
  useEffect(() => {
    if (!open) return undefined;

    const trigger = returnFocusRef?.current;
    const panel = panelRef?.current;

    if (panel) {
      const target =
        panel.querySelector("button, a[href], input, textarea, [tabindex]:not([tabindex='-1'])") || panel;
      target.focus?.({ preventScroll: true });
    }

    return () => trigger?.focus?.({ preventScroll: true });
  }, [open, panelRef, returnFocusRef]);
}
