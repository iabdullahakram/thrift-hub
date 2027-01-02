"use client";
import { Localized } from "@/features/locale/localized";

import Link from "next/link";
import { ArrowUpRight, Heart } from "@phosphor-icons/react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { drops, type ProductFilter } from "@/features/marketplace/data/sample-products";
import { ProductCard } from "@/features/marketplace/components/product-card";
import { useMarketplace } from "@/features/marketplace/components/marketplace-provider";

const filters = [{ value: "all", label: "All finds" }, { value: "new", label: "New" }, { value: "pre-loved", label: "Pre-loved" }] as const;

export function DropsSection({ filter, onFilter }: { filter: ProductFilter; onFilter: (value: ProductFilter) => void }) {
  const { savedIds } = useMarketplace();
  const reduceMotion = useReducedMotion();
  const visible = drops.filter((item) => filter === "all" || item.condition === filter);
  return (
    <section className="drops-section" id="drops" aria-labelledby="drops-title">
      <div className="section-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" /> <Localized en="THE MARKET EDIT" ur="مارکیٹ کا انتخاب"/></p><h2 id="drops-title" tabIndex={-1}><Localized en="Good finds, right here." ur="اچھی اشیا، یہیں۔"/></h2></div>
        <Link href="/explore" className="catalog-text-link"><Localized en="Explore all finds" ur="تمام اشیا دیکھیں"/> <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className="filter-row">
        <SegmentedControl<ProductFilter> options={filters} value={filter} onChange={onFilter} label="Filter sample products" />
        <p className="saved-count" aria-live="polite"><Heart size={18} weight={savedIds.length ? "fill" : "regular"} aria-hidden="true" /> {savedIds.length} <Localized en="saved in this visit" ur="اس دورے میں محفوظ"/> · {visible.length} <Localized en="finds" ur="اشیا"/></p>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={filter} className="drop-grid" initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.18 }}>
          {visible.map((item) => <ProductCard key={item.id} item={item} />)}
        </motion.div>
      </AnimatePresence>
      <p className="drops-footnote"><Localized en="Concept imagery and sample prices. Saved items stay for this visit only." ur="نمونہ تصاویر اور قیمتیں۔ محفوظ اشیا صرف موجودہ دورے کے لیے ہیں۔"/></p>
    </section>
  );
}
