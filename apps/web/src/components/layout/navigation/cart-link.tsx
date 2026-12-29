"use client";

import { ShoppingBag } from "@phosphor-icons/react";
import Link from "next/link";


export function CartLink() {
  return (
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
  );
}
