"use client";

import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  MagnifyingGlass,
  X,
  Sparkle,
  Question,
  Tag,
  Camera,
} from "@phosphor-icons/react";
import { SEARCH_SUGGESTIONS } from "./data/search-suggestions";
import { SearchResultItem } from "./search-result-item";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusMessage } from "@/components/ui/status-message";

const PAGE_SIZE = 4;

export function GlobalSearch({ onNavigate }: { onNavigate?: () => void } = {}) {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const resultsId = useId();
  const [open, setOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isFiltering = open && query.trim() !== deferredQuery.trim();

  // Keyboard shortcuts: Cmd/Ctrl+K to open, Escape to close
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!inputRef.current?.getClientRects().length) return;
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

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    if (!q) return SEARCH_SUGGESTIONS;
    return SEARCH_SUGGESTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.price.toLowerCase().includes(q)
    );
  }, [deferredQuery]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div ref={containerRef} className="global-search">
      {/* Search Input Bar */}
      <form
        onSubmit={(event) => { event.preventDefault(); const term = query.trim().slice(0, 100); setOpen(false); onNavigate?.(); router.push(term ? `/explore?q=${encodeURIComponent(term)}` : "/explore"); }}
        className={`ui-input-shell nav-search-form ${
          open
            ? "border-ink bg-white shadow-sm"
            : "border-border hover:border-ink/40"
        }`}
      >
        <MagnifyingGlass size={17} weight="regular" className="shrink-0 text-brand" />
        <Input
          appearance="embedded"
          aria-controls={open ? resultsId : undefined}
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => {
            setOpen(true);
            setVisibleCount(PAGE_SIZE);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="Find something good..."
          aria-label="Global search"
          className="text-sm"
        />

        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Clear search"
            className="inline-grid size-7 shrink-0 cursor-pointer place-items-center rounded text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <X size={15} weight="bold" />
          </button>
        ) : (
          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button" disabled
              title="Visual search is planned"
              aria-label="Visual search is planned"
              className="cursor-not-allowed rounded p-1 text-muted opacity-60"
            >
              <Camera size={16} weight="duotone" />
            </button>
            <kbd className="rounded border border-border bg-canvas px-1.5 py-0.5 text-[10px] font-medium text-muted">
              ⌘K
            </kbd>
          </div>
        )}
        <button type="submit" className="nav-search-submit" aria-label="Search marketplace"><MagnifyingGlass size={20} weight="bold" aria-hidden="true" /></button>
      </form>

      {/* Animated Results Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            id={resultsId}
            initial={{ opacity: 0, y: reduced ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : 4 }}
            transition={{ duration: reduced ? 0 : 0.18, ease: "easeOut" }}
            className="nav-search-results"
          >
            {/* Quick Icon Filter Chips */}
            <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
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
                  className="flex cursor-pointer items-center gap-1 rounded-md border border-border bg-surface/60 px-2 py-1 text-xs font-medium text-ink transition-colors duration-150 hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <Icon size={13} weight="duotone" className="text-brand" />
                  {label}
                </button>
              ))}
            </div>

            {/* Results Area */}
            <div className="max-h-72 overflow-y-auto p-1.5" aria-busy={isFiltering}>
              {isFiltering ? (
                <div className="space-y-1.5 p-2">
                  {[1, 2, 3].map((n) => (
                    <Skeleton key={n} className="h-11" />
                  ))}
                </div>
              ) : visibleItems.length > 0 ? (
                <ul className="space-y-0.5">
                  {visibleItems.map((item) => (
                    <SearchResultItem key={item.id} item={item} onSelect={() => { setOpen(false); onNavigate?.(); }} />
                  ))}
                </ul>
              ) : (
                <StatusMessage className="px-3 py-6 text-center text-sm">
                  No matches for &ldquo;{query}&rdquo;.
                </StatusMessage>
              )}
            </div>

            {/* Pagination Footer */}
            {hasMore && !isFiltering && (
              <div className="border-t border-border bg-surface/40 px-3 py-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="w-full cursor-pointer rounded-md py-1 text-center text-xs font-semibold text-brand transition-colors hover:bg-surface"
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
