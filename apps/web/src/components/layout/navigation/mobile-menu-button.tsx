"use client";

import { List, X } from "@phosphor-icons/react";
import type { Dispatch, SetStateAction } from "react";

export function MobileMenuButton({ mobileOpen, setMobileOpen }: { mobileOpen: boolean; setMobileOpen: Dispatch<SetStateAction<boolean>> }) {
  return <button type="button" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-menu" className="nav-action nav-mobile-menu">{mobileOpen ? <X size={22} aria-hidden="true" /> : <List size={22} aria-hidden="true" />}</button>;
}
