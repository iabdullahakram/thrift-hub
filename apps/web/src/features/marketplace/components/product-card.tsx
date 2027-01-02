"use client";

import Image from "next/image";
import { useLocale } from "@/features/locale/locale-provider";
import Link from "next/link";
import { ArrowUpRight, Heart } from "@phosphor-icons/react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { IconButton } from "@/components/ui/icon-button";
import { useMarketplace } from "./marketplace-provider";
import type { Product } from "../data/sample-products";

export function ProductCard({ item }: { item: Product }) {
  const {t}=useLocale();
  const { savedIds, toggleSaved } = useMarketplace();
  const saved = savedIds.includes(item.id);
  return (
    <Card className="drop-card" id={`product-${item.id}`}>
      <div className="product-art">
        <Link className="product-photo-link" href={`/product/${item.id}`} aria-label={`View ${item.name}`}>
          <Image src={item.image} alt={item.alt} fill sizes="(max-width: 359px) 94vw, (max-width: 900px) 46vw, 310px" className="product-image" />
        </Link>
        <Badge className="product-tag" tone={item.condition === "new" ? "highlight" : "brand"}>{item.condition === "new" ? t("New") : t("Pre-loved")}</Badge>
        <IconButton className="save-item" aria-pressed={saved} aria-label={`Save ${item.name}`} onClick={() => toggleSaved(item.id)}>
          <Heart size={20} weight={saved ? "fill" : "regular"} aria-hidden="true" />
        </IconButton>
        {item.mode === "3D concept" && <Link href={`/product/${item.id}`} className="product-lab-link">{t("3D concept")} <ArrowUpRight size={14} aria-hidden="true" /></Link>}
      </div>
      <div className="product-details">
        <div className="product-kind">{t(item.kind)} · {t(item.detail)}</div>
        <h3><Link href={`/product/${item.id}`}>{t(item.name)}</Link></h3>
        <div className="product-title-row"><span className="product-price"><small>PKR</small> {item.price}</span><span className="seller-name">{item.seller}</span></div>
      </div>
    </Card>
  );
}
