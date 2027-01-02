import type { Metadata } from "next";
import { LiveListings } from "@/features/seller/components/live-listings";
import { Suspense } from "react";
import Link from "next/link";
import { CatalogHero } from "@/features/catalog/components/catalog-hero";
import { CatalogContent } from "@/features/catalog/components/catalog-content";
import { CatalogSkeleton } from "@/features/catalog/components/catalog-skeleton";

export const metadata: Metadata = { title: "Explore the marketplace", description: "Browse sample new and pre-loved finds, filter by condition, category and price." };

export default function ExplorePage({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}) {
  return (
    <div className="market-page">
      <nav className="market-breadcrumb" aria-label="Breadcrumb"><Link href="/">Discover</Link><span aria-hidden="true">/</span><span aria-current="page">Explore</span></nav>
      <CatalogHero />
      <Suspense fallback={null}><LiveListings searchParams={searchParams}/></Suspense>
      <Suspense fallback={<CatalogSkeleton />}><CatalogContent /></Suspense>
    </div>
  );
}
