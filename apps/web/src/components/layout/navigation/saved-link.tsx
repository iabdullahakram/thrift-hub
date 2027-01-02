"use client";

import Link from "next/link";
import { Heart } from "@phosphor-icons/react";
import { useMarketplace } from "@/features/marketplace/components/marketplace-provider";

export function SavedLink() {
  const { savedIds } = useMarketplace();
  return <Link className="nav-action nav-saved" href="/explore?saved=1" aria-label={`Saved finds (${savedIds.length})`} title="Saved finds"><Heart size={22} weight={savedIds.length ? "fill" : "regular"} aria-hidden="true" />{savedIds.length > 0 && <span className="nav-count">{savedIds.length}</span>}</Link>;
}
