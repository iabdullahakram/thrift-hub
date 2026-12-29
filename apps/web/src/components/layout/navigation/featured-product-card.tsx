"use client";

import Link from "next/link";
import Image from "next/image";
import type { MegaFeaturedItem } from "./types/navigation";

export function FeaturedProductCard({ item, onSelect }: { item: MegaFeaturedItem; onSelect: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onSelect}
      className="group cursor-pointer overflow-hidden rounded-lg border border-hairline bg-white/80 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-paper">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute end-2 top-2 rounded-sm bg-white/90 px-2 py-1 text-[10px] font-semibold text-pine backdrop-blur-sm">
          AI score {item.condition}
        </span>
        <span className="absolute bottom-2 end-2 rounded-sm bg-white/95 px-2 py-1 text-xs font-bold text-ink shadow-sm">
          {item.price}
        </span>
      </div>
      <div className="px-3 py-2">
        <p className="truncate text-xs font-semibold text-ink group-hover:text-cobalt">
          {item.title}
        </p>
      </div>
    </Link>
  );
}
