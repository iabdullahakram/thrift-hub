"use client";

import { List, X } from "@phosphor-icons/react";


export function MobileMenuButton({ mobileOpen, setMobileOpen }: { mobileOpen: boolean; setMobileOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  return (
    <button
      type="button"
      onClick={() => setMobileOpen((prev) => !prev)}
      aria-label={mobileOpen ? "Close menu" : "Open menu"}
      aria-expanded={mobileOpen}
      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-hairline bg-paper/60 text-ink md:hidden"
    >
      {mobileOpen ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
    </button>
  );
}
