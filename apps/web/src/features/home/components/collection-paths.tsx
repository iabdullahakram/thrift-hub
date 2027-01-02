"use client";
import { Localized } from "@/features/locale/localized";

import Image from "next/image";
import { ArrowUpRight, Sparkle, ClockCounterClockwise } from "@phosphor-icons/react";
import type { ProductCondition } from "@/features/marketplace/data/sample-products";

export function CollectionPaths({ onSelect }: { onSelect: (condition: ProductCondition) => void }) {
  return (
    <section id="marketplace" className="collection-section" aria-labelledby="collection-title">
      <div className="section-heading">
        <div><p className="eyebrow"><span className="eyebrow-line" /> <Localized en="TWO WAYS TO SHOP" ur="خریداری کے دو طریقے"/></p><h2 id="collection-title"><Localized en="Find your kind of good." ur="اپنی پسند کی اشیا تلاش کریں۔"/></h2></div>
        <p><Localized en="One marketplace. Two equally good ways to discover something you love." ur="ایک مارکیٹ، پسندیدہ اشیا تلاش کرنے کے دو بہترین طریقے۔"/></p>
      </div>
      <div className="collection-grid">
        <button type="button" className="collection-tile collection-new" onClick={() => onSelect("new")}>
          <span className="collection-copy"><Sparkle size={24} weight="duotone" aria-hidden="true" /><strong><Localized en="Brand new." ur="بالکل نئی۔"/></strong><span><Localized en="Fresh finds, ready for you." ur="تازہ اشیا آپ کے لیے۔"/></span><span className="collection-action"><Localized en="Shop new" ur="نئی اشیا دیکھیں"/> <ArrowUpRight size={18} aria-hidden="true" /></span></span>
          <span className="collection-image"><Image src="/marketplace/sneakers.jpg" alt="" fill sizes="(max-width: 640px) 42vw, 260px" className="editorial-image" /></span>
        </button>
        <button type="button" className="collection-tile collection-preloved" onClick={() => onSelect("pre-loved")}>
          <span className="collection-copy"><ClockCounterClockwise size={24} weight="duotone" aria-hidden="true" /><strong><Localized en="Pre-loved." ur="استعمال شدہ۔"/></strong><span><Localized en="More stories, more possibilities." ur="مزید کہانیاں، مزید امکانات۔"/></span><span className="collection-action"><Localized en="Shop pre-loved" ur="استعمال شدہ اشیا دیکھیں"/> <ArrowUpRight size={18} aria-hidden="true" /></span></span>
          <span className="collection-image"><Image src="/marketplace/shoulder-bag.jpg" alt="" fill sizes="(max-width: 640px) 42vw, 260px" className="editorial-image" /></span>
        </button>
      </div>
    </section>
  );
}
