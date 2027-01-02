"use client";

import { useEffect, useState } from "react";
import { LOCALES } from "./data/locales";
import type { LocaleCode } from "./types/navigation";
import { GlobalSearch } from "./global-search";
import { MegaMenu } from "./mega-menu";
import { BrandLink } from "./brand-link";
import { PrimaryNav } from "./primary-nav";
import { LanguageSelector } from "./language-selector";
import { CartLink } from "./cart-link";
import { SavedLink } from "./saved-link";
import { SellLink } from "./sell-link";
import { MobileMenuButton } from "./mobile-menu-button";
import { MobileDrawer } from "./mobile-drawer";

export function Navbar() {
  const [locale, setLocale] = useState<LocaleCode>("EN");
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const selected = LOCALES.find((item) => item.code === locale) ?? LOCALES[0];
    document.documentElement.dir = selected.dir;
    document.documentElement.lang = selected.code.toLowerCase();
  }, [locale]);
  return (
    <header id="market-navigation" className="market-header">
      <div className="nav-main">
        <BrandLink />
        <PrimaryNav />
        <div className="nav-search"><GlobalSearch /></div>
        <div className="nav-actions"><LanguageSelector locale={locale} setLocale={setLocale} /><SavedLink /><CartLink /><SellLink /><MobileMenuButton mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} /></div>
      </div>
      <MegaMenu />
      <MobileDrawer mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
    </header>
  );
}
