/* eslint-disable react/prop-types */
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { useModalBehavior } from "./useModalBehavior";

/**
 * Full-screen sheet for a section on mobile.
 *
 * Replaces the rect-anchored OverlayPanel, whose geometry is derived from the
 * desktop grid's bounding box and does not translate to a phone. Also pushes a
 * history entry so the Android / browser back button closes the sheet instead
 * of leaving the site.
 */
export default function MobileSheet({ open, title, onClose, children }) {
  const panelRef = useRef(null);
  const skipPopRef = useRef(false);

  useModalBehavior({ open, onClose, panelRef });

  // Held in a ref so the history effect below depends only on `open`. Callers
  // pass a fresh closure each render, which would otherwise tear the effect
  // down and re-run it continuously.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;

    window.history.pushState({ mobileSheet: true }, "");

    const onPopState = () => {
      // The entry is already gone; closing must not pop a second time.
      skipPopRef.current = true;
      onCloseRef.current();
    };

    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);

      if (skipPopRef.current) {
        skipPopRef.current = false;
        return;
      }

      // Closed from the UI rather than the back button: drop our entry so the
      // back button does not have to be pressed twice.
      if (window.history.state?.mobileSheet) {
        window.history.back();
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[75] flex flex-col bg-slate-950"
    >
      <div className="safe-top flex shrink-0 items-center justify-between border-b border-white/10 px-4 pb-3 pt-4">
        <p className="truncate pr-3 font-lora text-lg font-semibold text-white">{title}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors active:bg-white/10 active:text-white"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="safe-bottom overscroll-contain-y custom-scrollbar min-h-0 flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
