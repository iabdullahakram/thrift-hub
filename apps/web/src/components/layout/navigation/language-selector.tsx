"use client";

import { Globe, CaretDown } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { LOCALES } from "./data/locales";
import type { LocaleCode } from "./types/navigation";
import { useEffect, useRef, useState } from "react";

export function LanguageSelector({ locale, setLocale }: { locale: LocaleCode; setLocale: (locale: "EN" | "UR") => void }) {
  const [langOpen, setLangOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!langOpen) return;
    function outside(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setLangOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") { setLangOpen(false); triggerRef.current?.focus(); }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [langOpen]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setLangOpen((prev) => !prev)}
        aria-label="Change language"
        aria-expanded={langOpen}
        aria-controls={langOpen ? "language-options" : undefined}
        className="flex min-h-11 sm:min-h-0 cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface/60 px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-white"
      >
        <Globe size={15} weight="duotone" className="text-brand" />
        <span>{locale}</span>
        <CaretDown size={11} weight="bold" className={`text-muted transition-transform motion-reduce:transition-none ${langOpen ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {langOpen && (
          <motion.div
            id="language-options"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14 }}
            className="absolute end-0 top-[calc(100%+6px)] z-50 w-48 overflow-hidden rounded-lg border border-border bg-canvas p-1 shadow-lg"
          >
            {LOCALES.map((loc) => (
              <button
                key={loc.code}
                aria-pressed={locale === loc.code}
                disabled={loc.code !== "EN" && loc.code !== "UR"}
                type="button"
                onClick={() => {
                  if (loc.code !== "EN" && loc.code !== "UR") return;
                  setLocale(loc.code);
                  setLangOpen(false);
                  triggerRef.current?.focus();
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  locale === loc.code
                    ? "bg-surface text-brand"
                    : "text-ink hover:bg-surface/70"
                }`}
              >
                <span>{loc.label}</span>
                <span className="text-[10px] text-muted">{loc.code === "EN" || loc.code === "UR" ? loc.code : "Coming soon ✨"}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
