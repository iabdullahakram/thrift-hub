"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ICON_MAP } from "./data/category-icons";
import type { MegaCategory } from "./types/navigation";
import { FeaturedProductCard } from "./featured-product-card";

export function MegaDropdown({ activeCategory, setActiveId }: { activeCategory: MegaCategory | undefined; setActiveId: (id: string | null) => void }) {
  const ActiveCategoryIcon = activeCategory ? ICON_MAP[activeCategory.iconName] : null;

  return (
    <AnimatePresence>
      {activeCategory && activeCategory.subLinks.length > 0 && (
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: "easeOut" }}
          className="absolute start-0 end-0 top-full z-40 max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain border-b border-hairline bg-linen shadow-lg"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-5 sm:px-6 md:grid-cols-12 lg:px-8">
            {/* Left: Sub-links Grid */}
            <div className="md:col-span-7">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Explore {activeCategory.label}
                </p>
                <Link
                  href={activeCategory.href}
                  onClick={() => setActiveId(null)}
                  className="flex cursor-pointer items-center gap-1 text-xs font-medium text-cobalt hover:underline"
                >
                  Shop all {activeCategory.label}
                  <ArrowUpRight size={13} />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {activeCategory.subLinks.map((sub) => {
                  const SubIcon = ICON_MAP[sub.iconName];

                  return (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setActiveId(null)}
                      className="group flex cursor-pointer items-center justify-between rounded-lg border border-transparent bg-paper/40 px-3.5 py-2.5 transition-all duration-200 ease-out hover:-translate-y-px hover:border-hairline hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className={`flex size-9 shrink-0 items-center justify-center rounded-md ${activeCategory.accentBg}`}>
                          <SubIcon
                            size={18}
                            weight="duotone"
                            className={activeCategory.accentColor}
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-ink group-hover:text-cobalt">
                            {sub.label}
                          </p>
                          <p className="truncate text-xs text-ink-muted">{sub.hint}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={14}
                        className="ms-2 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt rtl:group-hover:-translate-x-0.5"
                      />
                    </Link>
                  );
                })}
              </div>

            </div>

            {/* Right: Featured Preview Cards */}
            <div className="md:col-span-5 md:border-s md:border-hairline md:ps-6">
              {activeCategory.featured.length > 0 && (
                <>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Featured picks in {activeCategory.label}
                  </p>
                  <div
                    className={`grid max-h-[60vh] gap-3 overflow-y-auto overscroll-contain pe-1 ${
                      activeCategory.featured.length > 1
                        ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-2"
                        : "grid-cols-1"
                    }`}
                  >
                  {activeCategory.featured.map((item) => (
                    <FeaturedProductCard key={item.href} item={item} onSelect={() => setActiveId(null)} />
                  ))}
                </div>
                </>
              )}
              <aside className={`${activeCategory.featured.length > 0 ? "mt-4" : "flex h-full flex-col justify-center"} rounded-lg border border-hairline bg-paper/50 p-4`}>
                <div className="flex items-start gap-3">
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-md ${activeCategory.accentBg} ${activeCategory.accentColor}`}>
                    {ActiveCategoryIcon && (
                      <ActiveCategoryIcon size={19} weight="duotone" />
                    )}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-ink">
                      Buying tip for {activeCategory.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                      {activeCategory.buyerTip}
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
