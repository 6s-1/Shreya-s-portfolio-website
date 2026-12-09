/* eslint-disable react/prop-types */
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { mobileNavItems } from "../data/sections";
import { useModalBehavior } from "./useModalBehavior";

/**
 * Mobile navigation: a fixed hamburger button that opens a drawer sliding in
 * from the right, over the content. Closes on link tap, backdrop tap or
 * Escape.
 */
export default function MobileNav({ onSelect, activePage, hideTrigger = false }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const buttonRef = useRef(null);

  const close = () => setOpen(false);

  useModalBehavior({ open, onClose: close, panelRef, returnFocusRef: buttonRef });

  const handleSelect = (key) => {
    close();
    onSelect(key);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        hidden={hideTrigger && !open}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        className="safe-inset-top fixed right-4 z-[80] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-white shadow-xl backdrop-blur-md transition-colors active:bg-slate-800/80"
        style={{ marginTop: "0.75rem" }}
      >
        <Menu size={22} aria-hidden="true" />
      </button>

      {/* Backdrop */}
      <div
        onClick={close}
        aria-hidden="true"
        className={`fixed inset-0 z-[85] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Drawer */}
      <div
        id="mobile-nav-drawer"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`safe-top safe-bottom overscroll-contain-y fixed right-0 top-0 z-[90] flex h-full w-[78%] max-w-xs flex-col overflow-y-auto border-l border-white/10 bg-slate-950/95 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 pb-2 pt-5">
          <p className="font-lora text-base font-semibold tracking-wide text-white">Menu</p>
          <button
            type="button"
            onClick={close}
            aria-label="Close navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-full text-white/70 transition-colors active:text-white"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex flex-col px-3 pb-6">
          {mobileNavItems.map((item) => {
            const isActive = activePage === item.key || (item.key === "home" && !activePage);

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelect(item.key)}
                aria-current={isActive ? "page" : undefined}
                className={`flex min-h-[48px] items-center rounded-xl px-4 text-left font-lora text-lg transition-colors ${
                  isActive
                    ? "bg-white/10 text-teal-300"
                    : "text-white/85 active:bg-white/5 active:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
