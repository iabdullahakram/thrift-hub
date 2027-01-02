"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";
import { ArrowUpRight, Compass, Heart, House, Question, Storefront, X, ShoppingBag, Package } from "@phosphor-icons/react";
import Link from "next/link";
import { useLocale } from "@/features/locale/locale-provider";
import { Dialog } from "@/components/ui/dialog";
import { IconButton } from "@/components/ui/icon-button";
import { MEGA_CATEGORIES } from "./data/categories";
import { ICON_MAP } from "./data/category-icons";

export function MobileDrawer({ mobileOpen, setMobileOpen, authenticated }: { mobileOpen: boolean; setMobileOpen: Dispatch<SetStateAction<boolean>>; authenticated: boolean }) {
  const {t}=useLocale();
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1150px)");
    const closeOnDesktop = () => { if (desktop.matches) setMobileOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [setMobileOpen]);
  const close = () => setMobileOpen(false);
  return (
    <Dialog id="mobile-menu" open={mobileOpen} onOpenChange={setMobileOpen} placement="drawer" labelledBy="mobile-menu-title">
      <div className="catalog-drawer-top"><h2 id="mobile-menu-title">{t("Explore Thrift Hub")}</h2><IconButton aria-label="Close menu" onClick={close}><X size={20} aria-hidden="true" /></IconButton></div>
      <div className="drawer-main-links">
        {[{href:"/",label:"Discover",icon:House},{href:"/explore",label:"Explore all finds",icon:Compass},...(authenticated?[{href:"/wishlist",label:"Account saved finds",icon:Heart},{href:"/cart",label:"Account shopping bag",icon:ShoppingBag},{href:"/orders",label:"Orders",icon:Package},{href:"/account",label:"Account",icon:House}]:[{href:"/explore?saved=1",label:"Saved finds",icon:Heart},{href:"/login",label:"Sign in",icon:House},{href:"/register",label:"Create an account",icon:House}]),{href:"/help",label:"Help & rules",icon:Question},{href:"/seller",label:"Start selling",icon:Storefront}].map(({href,label,icon:Icon}) => <Link href={href} key={href} onClick={close}><Icon size={23} weight="duotone" aria-hidden="true" />{t(label, ({ "Account saved finds":"اکاؤنٹ کی محفوظ اشیاء", "Account shopping bag":"اکاؤنٹ کا خریداری بیگ", "Orders":"آرڈرز" } as Record<string,string>)[label])}<ArrowUpRight size={17} aria-hidden="true" /></Link>)}
      </div>
      <h3 className="drawer-category-title">{t("Shop by category")}</h3>
      <div className="drawer-category-grid">{MEGA_CATEGORIES.slice(1).map((category) => { const Icon = ICON_MAP[category.iconName]; return <Link href={category.href} key={category.id} onClick={close}><Icon size={22} weight="duotone" aria-hidden="true" />{t(category.label)}</Link>; })}</div>
    </Dialog>
  );
}
