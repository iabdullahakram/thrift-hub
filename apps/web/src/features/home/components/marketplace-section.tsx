"use client";

import { useState } from "react";
import { CollectionPaths } from "./collection-paths";
import { DropsSection } from "./drops-section";
import type { ProductFilter } from "@/features/marketplace/data/sample-products";

export function MarketplaceSection() {
  const [filter, setFilter] = useState<ProductFilter>("all");
  function choose(value: ProductFilter) {
    setFilter(value);
    document.getElementById("drops-title")?.focus({ preventScroll: true });
    document.getElementById("drops")?.scrollIntoView({ block: "start" });
  }
  return <><CollectionPaths onSelect={choose} /><DropsSection filter={filter} onFilter={setFilter} /></>;
}
