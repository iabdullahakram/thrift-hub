"use client";
import { Suspense, useState, type ReactNode } from "react";
import Link from "next/link";
import { Heart, ShoppingBag } from "@phosphor-icons/react";
import { useLocale } from "@/features/locale/locale-provider";
import { MegaMenu } from "./mega-menu";
import { GlobalSearch } from "./global-search";
import { BrandLink } from "./brand-link";
import { PrimaryNav } from "./primary-nav";
import { LanguageSelector } from "./language-selector";
import { CartLink } from "./cart-link";
import { SavedLink } from "./saved-link";
import { SellLink } from "./sell-link";
import { MobileMenuButton } from "./mobile-menu-button";
import { MobileDrawer } from "./mobile-drawer";

export function Navbar({account,authenticated=false}:{account:ReactNode;authenticated?:boolean}) {
 const {locale,setLocale,t}=useLocale(),[mobileOpen,setMobileOpen]=useState(false);
 return <header id="market-navigation" className="market-header" data-authenticated={authenticated}>
  <div className="nav-main">
   <BrandLink/>
   <Suspense fallback={null}><PrimaryNav authenticated={authenticated}/></Suspense>
   <div id="nav-search" className="nav-search"><GlobalSearch/></div>
   <div className="nav-actions">
    <div id="nav-language"><LanguageSelector locale={locale} setLocale={setLocale}/></div>
    {authenticated?<><Link className="nav-action nav-saved" href="/wishlist" aria-label={t("Saved finds")} title={t("Saved finds")}><Heart size={22}/></Link><Link className="nav-action nav-bag" href="/cart" aria-label={t("Shopping bag","خریداری کا بیگ")} title={t("Shopping bag","خریداری کا بیگ")}><ShoppingBag size={22}/></Link></>:<><SavedLink/><CartLink/></>}
    <div id="nav-account-target">{account}</div>
    <SellLink/>
    <div id="nav-menu-target"><MobileMenuButton mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/></div>
   </div>
  </div>
  {authenticated && <MegaMenu/>}
  <MobileDrawer mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} authenticated={authenticated}/>
 </header>;
}
