"use client";

import { CaretDown } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { MEGA_CATEGORIES } from "./data/categories";
import { ICON_MAP } from "./data/category-icons";
import { useState } from "react";

export function MobileCategoryGrid() {
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const mobileCategories = mobileExpanded ? MEGA_CATEGORIES : [];

  return (
    <div className="border-t border-hairline/70 bg-white/60 px-4 py-2 md:hidden">
      <div className="mx-auto max-w-7xl">
        <button
          type="button"
          aria-expanded={mobileExpanded}
          aria-controls={mobileExpanded ? "mobile-category-grid" : undefined}
          onClick={() => setMobileExpanded((expanded) => !expanded)}
          className="flex w-full items-center justify-between rounded-sm border border-hairline/70 bg-linen px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-cobalt/30 hover:text-cobalt"
        >
          <span>{mobileExpanded ? "Close categories" : "Browse categories"}</span>
          <span className="flex items-center gap-1 text-[10px] font-medium text-ink-muted">
            {mobileExpanded ? "Close" : `${MEGA_CATEGORIES.length} categories`}
            <CaretDown
              size={12}
              weight="bold"
              className={`transition-transform ${mobileExpanded ? "rotate-180" : ""}`}
            />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {mobileExpanded && (
            <motion.div
              id="mobile-category-grid"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="mt-2 grid grid-cols-4 gap-1.5">
                {mobileCategories.map((category) => {
                  const Icon = ICON_MAP[category.iconName];

                  return (
                    <Link
                      key={category.id}
                      href={category.href}
                      className="flex min-w-0 flex-col items-center gap-1 rounded-md border border-hairline/70 bg-linen px-1 py-2 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-hairline hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                    >
                      <span className={`flex size-8 items-center justify-center rounded-md ${category.accentBg}`}>
                        <Icon size={18} weight="duotone" className={category.accentColor} />
                      </span>
                      <span className="max-w-full truncate text-[10px] font-medium text-ink">
                        {category.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
