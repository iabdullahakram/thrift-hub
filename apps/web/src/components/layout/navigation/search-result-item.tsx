"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import type { SearchSuggestion } from "./types/navigation";

export function SearchResultItem({ item, onSelect }: { item: SearchSuggestion; onSelect: () => void }) {
  return (
    <li>
      <Link
        href={item.href}
        onClick={onSelect}
        className="group flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
      >
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink group-hover:text-cobalt">
            {item.label}
          </p>
          <p className="text-xs text-ink-muted">{item.category}</p>
        </div>
        <div className="ms-3 flex shrink-0 items-center gap-1.5">
          <span className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-ink">
            {item.price}
          </span>
          <ArrowUpRight
            size={14}
            className="text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt"
          />
        </div>
      </Link>
    </li>
  );
}
