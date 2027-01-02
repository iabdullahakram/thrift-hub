"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkle, ClockCounterClockwise } from "@phosphor-icons/react";
import type { ProductCondition } from "@/features/marketplace/data/sample-products";

export function CollectionPaths({ onSelect }: { onSelect: (condition: ProductCondition) => void }) {
  return (
    <section id="marketplace" className="collection-section" aria-labelledby="collection-title">
      <div className="section-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" /> TWO WAYS TO SHOP</p><h2 id="collection-title">Find your kind of good.</h2></div>
        <p>One marketplace. Two equally good ways to discover something you love.</p>
      </div>
      <div className="collection-grid">
        <button type="button" className="collection-tile collection-new" onClick={() => onSelect("new")}>
          <span className="collection-copy"><Sparkle size={24} weight="duotone" aria-hidden="true" /><strong>Brand new.</strong><span>Fresh finds, ready for you.</span><span className="collection-action">Shop new <ArrowUpRight size={18} aria-hidden="true" /></span></span>
          <span className="collection-image"><Image src="/marketplace/sneakers.jpg" alt="" fill sizes="(max-width: 640px) 42vw, 260px" className="editorial-image" /></span>
        </button>
        <button type="button" className="collection-tile collection-preloved" onClick={() => onSelect("pre-loved")}>
          <span className="collection-copy"><ClockCounterClockwise size={24} weight="duotone" aria-hidden="true" /><strong>Pre-loved.</strong><span>More stories, more possibilities.</span><span className="collection-action">Shop pre-loved <ArrowUpRight size={18} aria-hidden="true" /></span></span>
          <span className="collection-image"><Image src="/marketplace/shoulder-bag.jpg" alt="" fill sizes="(max-width: 640px) 42vw, 260px" className="editorial-image" /></span>
        </button>
      </div>
    </section>
  );
}
