"use client";

import { CaretDown } from "@phosphor-icons/react";
import Link from "next/link";
import { MEGA_CATEGORIES } from "./data/categories";
import { ICON_MAP } from "./data/category-icons";

export function DesktopCategoryStrip({ activeId, setActiveId }: { activeId: string | null; setActiveId: (id: string | null) => void }) {
  return (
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
  );
}
