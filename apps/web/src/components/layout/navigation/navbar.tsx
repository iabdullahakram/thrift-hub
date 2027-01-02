"use client";
import { Suspense, useState, type ReactNode } from "react";
import { useLocale } from "@/features/locale/locale-provider";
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
export function Navbar({account}:{account:ReactNode}) {
 const {locale,setLocale}=useLocale(),[mobileOpen,setMobileOpen]=useState(false);
 return <header id="market-navigation" className="market-header"><div className="nav-main"><BrandLink/><Suspense fallback={null}><PrimaryNav/></Suspense><div id="nav-search" className="nav-search"><GlobalSearch/></div><div className="nav-actions"><div id="nav-language"><LanguageSelector locale={locale} setLocale={setLocale}/></div><SavedLink/><CartLink/><div id="nav-account-target">{account}</div><SellLink/><div id="nav-menu-target"><MobileMenuButton mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/></div></div></div><MegaMenu/><MobileDrawer mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/></header>;
}
