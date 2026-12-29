"use client";

import { Globe, CaretDown } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { LOCALES } from "./data/locales";
import type { LocaleCode } from "./types/navigation";
import { useState } from "react";

export function LanguageSelector({ locale, setLocale }: { locale: LocaleCode; setLocale: (locale: LocaleCode) => void }) {
  const [langOpen, setLangOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setLangOpen((prev) => !prev)}
        aria-label="Change language"
        className="flex cursor-pointer items-center gap-1 rounded-lg border border-hairline bg-paper/60 px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-white"
      >
        <Globe size={15} weight="duotone" className="text-cobalt" />
        <span>{locale}</span>
        <CaretDown size={11} weight="bold" className="text-ink-muted" />
      </button>

      <AnimatePresence>
        {langOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14 }}
            className="absolute end-0 top-[calc(100%+6px)] z-50 w-36 overflow-hidden rounded-lg border border-hairline bg-linen p-1 shadow-lg"
          >
            {LOCALES.map((loc) => (
              <button
                key={loc.code}
                type="button"
                onClick={() => {
                  setLocale(loc.code);
                  setLangOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  locale === loc.code
                    ? "bg-paper text-cobalt"
                    : "text-ink hover:bg-paper/70"
                }`}
              >
                <span>{loc.label}</span>
                <span className="text-[10px] text-ink-muted">{loc.code}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
