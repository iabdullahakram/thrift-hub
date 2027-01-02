"use client";

import { useLocale } from "@/features/locale/locale-provider";
import { useState } from "react";
import { ArrowUpRight, Check, Heart, ShareNetwork, ShoppingBag, Storefront } from "@phosphor-icons/react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { useMarketplace } from "@/features/marketplace/components/marketplace-provider";
import type { Product } from "@/features/marketplace/data/sample-products";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const {t}=useLocale();
  const { savedIds, bagIds, toggleSaved, toggleBag } = useMarketplace();
  const [share, setShare] = useState("");
  const saved = savedIds.includes(product.id);
  const inBag = bagIds.includes(product.id);
  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.href); setShare("Product link copied."); }
    catch { setShare("Copy the product link from your address bar."); }
  }
  return (
    <section className="product-purchase" aria-labelledby="product-title">
      <div className="product-badges"><Badge tone={product.condition === "new" ? "highlight" : "brand"}>{product.condition === "new" ? t("New") : t("Pre-loved")}</Badge><Badge>{product.detail} · sample</Badge></div>
      <h1 id="product-title">{product.name}</h1>
      <p className="detail-price"><small>PKR</small> {product.price}</p>
      <p className="detail-description">{product.description}</p>
      <div className="seller-mini"><span className="seller-mini-icon"><Storefront size={26} weight="duotone" aria-hidden="true" /></span><div><span>Sample seller</span><strong>{product.seller}</strong></div><span className="seller-mini-label">Fictional profile</span></div>
      <div className="detail-actions">
        <Button className="detail-bag-button" variant={inBag ? "highlight" : "primary"} onClick={() => toggleBag(product.id)} aria-pressed={inBag}>{inBag ? <Check size={21} aria-hidden="true" /> : <ShoppingBag size={21} aria-hidden="true" />}{inBag ? t("In demo bag — remove") : t("Add to demo bag")}<ArrowUpRight data-motion="directional" size={18} aria-hidden="true" /></Button>
        <IconButton aria-label={`Save ${product.name}`} aria-pressed={saved} onClick={() => toggleSaved(product.id)}><Heart size={23} weight={saved ? "fill" : "regular"} aria-hidden="true" /></IconButton>
        <IconButton aria-label="Copy product link" onClick={copyLink}><ShareNetwork size={21} aria-hidden="true" /></IconButton>
      </div>
      <p className="detail-feedback" role="status">{inBag ? "Added to your visit-only demonstration bag. No checkout or payment." : "Sample listing · no real orders or payments."}{share && ` ${share}`}</p>
      <div className="detail-offer"><strong>Thinking about an offer?</strong><p>Smart bargaining and seller approval are planned. No offers are submitted in this prototype.</p><Link className="catalog-text-link" href="/#trust">How offers will work <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
    </section>
  );
}
