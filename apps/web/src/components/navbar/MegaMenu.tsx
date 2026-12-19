"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sparkle,
  TShirt,
  Sneaker,
  DeviceMobile,
  Armchair,
  BookOpen,
  Tag,
  CoatHanger,
  Dress,
  Stack,
  PersonSimpleRun,
  SneakerMove,
  Boot,
  Headphones,
  Plug,
  Handbag,
  Backpack,
  Wallet,
  Basketball,
  Barbell,
  Mountains,
  Desk,
  Lamp,
  Books,
  BookOpenText,
  Camera,
  Percent,
  CaretDown,
  ArrowUpRight,
  type Icon,
} from "@phosphor-icons/react";
import { MEGA_CATEGORIES, type MegaCategory } from "./navbar.data";

const ICON_MAP = {
  Sparkle,
  TShirt,
  Sneaker,
  DeviceMobile,
  Armchair,
  BookOpen,
  Tag,
  CoatHanger,
  Dress,
  Stack,
  PersonSimpleRun,
  SneakerMove,
  Boot,
  Headphones,
  Plug,
  Handbag,
  Backpack,
  Wallet,
  Basketball,
  Barbell,
  Mountains,
  Desk,
  Lamp,
  Books,
  BookOpenText,
  Camera,
  Percent,
} satisfies Record<MegaCategory["iconName"], Icon>;

export function MegaMenu() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const activeCategory: MegaCategory | undefined = MEGA_CATEGORIES.find(
    (c) => c.id === activeId
  );
  const ActiveCategoryIcon = activeCategory
    ? ICON_MAP[activeCategory.iconName]
    : null;
  const mobileCategories = mobileExpanded ? MEGA_CATEGORIES : [];

  return (
    <nav
      aria-label="Product categories"
      onMouseLeave={() => setActiveId(null)}
      className="relative border-t border-hairline/80 bg-linen/95 backdrop-blur-md"
    >
      {/* Desktop category strip */}
      <div className="mx-auto hidden max-w-7xl flex-wrap items-center justify-center gap-1 px-4 py-1.5 sm:px-6 md:flex lg:px-8">
        {MEGA_CATEGORIES.map((category) => {
          const Icon = ICON_MAP[category.iconName];
          const isActive = activeId === category.id;

          return (
            <div
              key={category.id}
              onMouseEnter={() => setActiveId(category.id)}
              className="shrink-0"
            >
              <Link
                href={category.href}
                onClick={() => setActiveId(null)}
                onFocus={() => setActiveId(category.id)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt ${
                  isActive
                    ? `${category.accentBg} ${category.accentBorder} ${category.accentColor}`
                    : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                <Icon
                  size={15}
                  weight="duotone"
                  className={category.accentColor}
                />
                <span>{category.label}</span>
                {category.badge && (
                  <span
                    className={`inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 text-[10px] font-semibold leading-none ${category.accentBg} ${category.accentColor}`}
                  >
                    {category.isLive && (
                      <span className="relative flex size-1.5">
                        <span
                          className={`absolute inline-flex size-full animate-ping rounded-full opacity-75 ${category.dotColor}`}
                        />
                        <span
                          className={`relative inline-flex size-1.5 rounded-full ${category.dotColor}`}
                        />
                      </span>
                    )}
                    {category.badge}
                  </span>
                )}
                {category.subLinks.length > 0 && (
                  <CaretDown
                    size={11}
                    weight="bold"
                    className={`transition-transform duration-150 ${
                      isActive ? `rotate-180 ${category.accentColor}` : "text-ink-muted/70"
                    }`}
                  />
                )}
              </Link>
            </div>
          );
        })}
      </div>

      {/* Mobile category grid */}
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

      {/* Animated Mega Dropdown Panel */}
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
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setActiveId(null)}
                        className="group cursor-pointer overflow-hidden rounded-lg border border-hairline bg-white/80 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            loading="eager"
                            sizes="(max-width: 768px) 100vw, 320px"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <span className="absolute end-2 top-2 rounded-sm bg-white/90 px-2 py-1 text-[10px] font-semibold text-pine backdrop-blur-sm">
                            AI score {item.condition}
                          </span>
                          <span className="absolute bottom-2 end-2 rounded-sm bg-white/95 px-2 py-1 text-xs font-bold text-ink shadow-sm">
                            {item.price}
                          </span>
                        </div>
                        <div className="px-3 py-2">
                          <p className="truncate text-xs font-semibold text-ink group-hover:text-cobalt">
                            {item.title}
                          </p>
                        </div>
                      </Link>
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
    </nav>
  );
}