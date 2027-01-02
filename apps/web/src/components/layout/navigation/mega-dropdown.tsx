"use client";
import { Localized } from "@/features/locale/localized";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { products } from "@/features/marketplace/data/sample-products";
import type { MegaCategory } from "./types/navigation";

export function MegaDropdown({ activeCategory, setActiveId }: { activeCategory: MegaCategory | undefined; setActiveId: (id: string | null) => void }) {
  const reduced = useReducedMotion();
  const visible = products.filter((product) => activeCategory?.id === "drops" || product.categoryId === activeCategory?.id).slice(0, 2);
  const filterHref = (condition: "new" | "pre-loved") => `${activeCategory?.href ?? "/explore"}${activeCategory?.href.includes("?") ? "&" : "?"}condition=${condition}`;
  return (
    <AnimatePresence initial={false}>
      {activeCategory && <motion.div id="desktop-category-preview" key="category-panel" className="mega-panel" initial={{ opacity: .2, y: reduced ? 0 : -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .18 }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div className="mega-inner" key={activeCategory.id} initial={{ opacity: .35, x: reduced ? 0 : 5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .15 }}>
            <div className="mega-feature"><span className="mega-feature-icon"><Compass size={28} weight="duotone" aria-hidden="true" /></span><p className="mega-kicker">EXPLORE THE MARKET</p><h2><Localized en={activeCategory.label}/></h2><p>{activeCategory.buyerTip}</p><Link href={activeCategory.href} onClick={() => setActiveId(null)} className="ui-button" data-variant="highlight"><Localized en="Browse category"/> <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
            <div className="mega-collections"><h3><Localized en="Choose your collection"/></h3><Link href={filterHref("new")} onClick={() => setActiveId(null)}><span><strong>Brand new.</strong><small>Fresh finds for you</small></span><ArrowUpRight size={19} aria-hidden="true" /></Link><Link href={filterHref("pre-loved")} onClick={() => setActiveId(null)}><span><strong>Pre-loved.</strong><small>Ready for another story</small></span><ArrowUpRight size={19} aria-hidden="true" /></Link><Link href="/#guides" className="mega-guide" onClick={() => setActiveId(null)}>Buying &amp; selling guides <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
            <div className="mega-products"><h3><Localized en="Sample finds"/></h3>{visible.length ? <div className="mega-product-grid">{visible.map((item) => <Link key={item.id} href={`/product/${item.id}`} onClick={() => setActiveId(null)} className="mega-product"><span className="mega-product-image"><Image src={item.image} alt={item.alt} fill sizes="220px" /></span><strong>{item.name}</strong><small>PKR {item.price}</small></Link>)}</div> : <div className="mega-empty">No sample listings in this category yet.</div>}</div>
            <button type="button" className="mega-close" aria-label="Close category preview" onClick={() => setActiveId(null)}><X size={18} aria-hidden="true" /></button>
          </motion.div>
        </AnimatePresence>
      </motion.div>}
    </AnimatePresence>
  );
}
