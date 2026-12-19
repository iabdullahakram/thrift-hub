"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Question,
  ShoppingBag,
  ShoppingCart,
  Storefront,
  Globe,
  List,
  X,
  Plus,
  CaretDown,
} from "@phosphor-icons/react";
import { GlobalSearch } from "./GlobalSearch";
import { MegaMenu } from "./MegaMenu";
import { LOCALES, type LocaleCode } from "./navbar.data";

export function Navbar() {
  const [mode, setMode] = useState<"buy" | "sell">("buy");
  const [locale, setLocale] = useState<LocaleCode>("EN");
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Apply RTL/LTR direction dynamically on locale change
  useEffect(() => {
    const selected = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
    document.documentElement.dir = selected.dir;
    document.documentElement.lang = selected.code.toLowerCase();
  }, [locale]);

  return (
    <header className="relative z-50 w-full border-b border-hairline bg-linen/95 backdrop-blur-md md:sticky md:top-0">
      {/* Main Top Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Logo Slot */}
        <Link
          href="/"
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 transition-opacity hover:opacity-85"
        >
          <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#0F5132]">
            <Image
              src="/WebLogo.jpeg"
              alt=""
              width={64}
              height={64}
              priority
              className="size-full scale-[1.65] object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-heading text-sm font-bold tracking-tight text-cobalt transition-colors group-hover:text-[#C85A32] sm:text-lg">
              Thrift Hub
            </span>
            <span className="hidden text-[10px] font-medium tracking-widest text-ink-muted uppercase sm:block">
              Lahore • Pakistan
            </span>
          </div>
        </Link>

        {/* Center: Dedicated Global Search */}
        <div className="hidden flex-1 justify-center px-2 md:flex">
          <GlobalSearch />
        </div>

        {/* Right: Actions & Controls */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Buy / Sell Preview Toggle */}
          <div className="hidden items-center rounded-lg border border-hairline bg-paper p-0.5 sm:flex">
            {(["buy", "sell"] as const).map((item) => {
              const active = mode === item;
              const ModeIcon = item === "buy" ? ShoppingCart : Storefront;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  className={`relative cursor-pointer rounded-md px-3 py-1 text-xs font-semibold capitalize transition-colors ${
                    active
                      ? "text-white"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-mode-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-md shadow-xs ${
                        item === "buy" ? "bg-cobalt" : "bg-[#C85A32]"
                      }`}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <ModeIcon size={14} weight="duotone" />
                    {item === "buy" ? "Buy" : "Sell"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Language / RTL Selector */}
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

          {/* Help Center */}
          <Link
            href="/help"
            title="Help Center"
            aria-label="Help Center"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-paper/60 text-ink transition-colors hover:border-ink/40 hover:bg-white hover:text-cobalt"
          >
            <Question size={17} weight="duotone" />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            title="Shopping Bag"
            aria-label="Shopping Bag"
            className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-paper/60 text-ink transition-colors hover:border-ink/40 hover:bg-white"
          >
            <ShoppingBag size={17} weight="duotone" />
            <span className="absolute -end-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-cobalt text-[9px] font-bold text-white">
              0
            </span>
          </Link>

          {/* Primary Sell CTA */}
          <Link
            href="/sell"
            className="hidden cursor-pointer items-center gap-1 rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-linen transition-all hover:bg-cobalt active:scale-[0.98] lg:flex"
          >
            <Plus size={14} weight="bold" />
            <span>List an item</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-paper/60 text-ink md:hidden"
          >
            {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Mobile Search & Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-hairline bg-linen px-4 py-3 md:hidden"
          >
            <GlobalSearch />
            <div className="mt-3 flex items-center gap-2">
              <Link
                href="/sell"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-ink py-2 text-xs font-semibold text-linen"
              >
                <Plus size={14} weight="bold" />
                List an Item
              </Link>
              <Link
                href="/help"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-hairline bg-paper py-2 text-xs font-semibold text-ink"
              >
                <Question size={14} weight="duotone" />
                Help Center
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mega Navbar Category Strip */}
      <MegaMenu />
    </header>
  );
}