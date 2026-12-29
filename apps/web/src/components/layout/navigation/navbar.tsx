"use client";

import { useEffect, useState } from "react";
import { LOCALES } from "./data/locales";
import type { LocaleCode } from "./types/navigation";
import { GlobalSearch } from "./global-search";
import { MegaMenu } from "./mega-menu";
import { BrandLink } from "./brand-link";
import { ModeSwitch } from "./mode-switch";
import { LanguageSelector } from "./language-selector";
import { HelpLink } from "./help-link";
import { CartLink } from "./cart-link";
import { SellLink } from "./sell-link";
import { MobileMenuButton } from "./mobile-menu-button";
import { MobileDrawer } from "./mobile-drawer";

export function Navbar() {
  const [mode, setMode] = useState<"buy" | "sell">("buy");
  const [locale, setLocale] = useState<LocaleCode>("EN");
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
        <BrandLink />

        {/* Center: Dedicated Global Search */}
        <div className="hidden flex-1 justify-center px-2 md:flex">
          <GlobalSearch />
        </div>

        {/* Right: Actions & Controls */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Buy / Sell Preview Toggle */}
        <ModeSwitch mode={mode} setMode={setMode} />

          {/* Language / RTL Selector */}
        <LanguageSelector locale={locale} setLocale={setLocale} />

        <HelpLink />

        <CartLink />

        <SellLink />

          {/* Mobile Menu Button */}
        <MobileMenuButton mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        </div>
      </div>

      {/* Mobile Search & Drawer */}
        <MobileDrawer mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      {/* Mega Navbar Category Strip */}
      <MegaMenu />
    </header>
  );
}
