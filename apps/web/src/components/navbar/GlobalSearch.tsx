"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  MagnifyingGlass,
  X,
  ArrowUpRight,
  Sparkle,
  Question,
  Tag,
  Camera,
} from "@phosphor-icons/react";
import { SEARCH_SUGGESTIONS } from "./navbar.data";

const PAGE_SIZE = 4;

export function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isFiltering = open && query.trim() !== debouncedQuery.trim();

  // Keyboard shortcuts: Cmd/Ctrl+K to open, Escape to close
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
        setVisibleCount(PAGE_SIZE);
        inputRef.current?.focus();
      } else if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keep the result list responsive while briefly showing its loading state.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 120);
    return () => clearTimeout(timer);
  }, [query]);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return SEARCH_SUGGESTIONS;
    return SEARCH_SUGGESTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.price.toLowerCase().includes(q)
    );
  }, [debouncedQuery]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      {/* Search Input Bar */}
      <div
        className={`flex items-center gap-2 rounded-lg border bg-paper/70 px-3 py-2 transition-all duration-200 ${
          open
            ? "border-ink bg-white shadow-sm"
            : "border-hairline hover:border-ink/40"
        }`}
      >
        <MagnifyingGlass size={17} weight="regular" className="shrink-0 text-ink-muted" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => {
            setOpen(true);
            setVisibleCount(PAGE_SIZE);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Search products, brands, or help..."
          aria-label="Global search"
          className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />

        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Clear search"
            className="cursor-pointer rounded p-0.5 text-ink-muted transition-colors hover:bg-paper hover:text-ink"
          >
            <X size={15} weight="bold" />
          </button>
        ) : (
          <div className="hidden items-center gap-1 sm:flex">
            <Link
              href="/explore?visualSearch=true"
              title="Search by image"
              aria-label="Search by image"
              className="cursor-pointer rounded p-1 text-ink-muted transition-colors hover:bg-paper hover:text-cobalt"
            >
              <Camera size={16} weight="duotone" />
            </Link>
            <kbd className="rounded border border-hairline bg-linen px-1.5 py-0.5 text-[10px] font-medium text-ink-muted">
              ⌘K
            </kbd>
          </div>
        )}
      </div>

      {/* Animated Results Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.99 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute start-0 end-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-xl border border-hairline bg-linen shadow-xl"
          >
            {/* Quick Icon Filter Chips */}
            <div className="flex items-center gap-1.5 border-b border-hairline px-3 py-2">
              {[
                { label: "AI guide", icon: Sparkle, q: "AI" },
                { label: "Listings", icon: Tag, q: "PKR" },
                { label: "Help", icon: Question, q: "Help" },
              ].map(({ label, icon: Icon, q }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setQuery(q);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="flex cursor-pointer items-center gap-1 rounded-md border border-hairline bg-paper/60 px-2 py-1 text-xs font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                >
                  <Icon size={13} weight="duotone" className="text-cobalt" />
                  {label}
                </button>
              ))}
            </div>

            {/* Results Area */}
            <div className="max-h-72 overflow-y-auto p-1.5">
              {isFiltering ? (
                <div className="space-y-1.5 p-2">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="h-11 animate-pulse rounded-lg bg-paper" />
                  ))}
                </div>
              ) : visibleItems.length > 0 ? (
                <ul className="space-y-0.5">
                  {visibleItems.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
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
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-6 text-center text-sm text-ink-muted">
                  No matches for &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>

            {/* Pagination Footer */}
            {hasMore && !isFiltering && (
              <div className="border-t border-hairline bg-paper/40 px-3 py-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="w-full cursor-pointer rounded-md py-1 text-center text-xs font-semibold text-cobalt transition-colors hover:bg-paper"
                >
                  Load more ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}