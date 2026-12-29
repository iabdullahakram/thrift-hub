"use client";

import { Plus } from "@phosphor-icons/react";
import Link from "next/link";


export function SellLink() {
  return (
    <Link
      href="/sell"
      className="hidden cursor-pointer items-center gap-1 rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-linen transition-all hover:bg-cobalt active:scale-[0.98] lg:flex"
    >
      <Plus size={14} weight="bold" />
      <span>List an item</span>
    </Link>
  );
}
