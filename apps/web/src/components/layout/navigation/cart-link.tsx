"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, X, Minus } from "@phosphor-icons/react";
import { useLocale } from "@/features/locale/locale-provider";
import { useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { IconButton } from "@/components/ui/icon-button";
import { Button } from "@/components/ui/button";
import { useMarketplace } from "@/features/marketplace/components/marketplace-provider";
import { products } from "@/features/marketplace/data/sample-products";

export function CartLink() {
  const [open, setOpen] = useState(false);
  const {t}=useLocale();
  const { bagIds, toggleBag } = useMarketplace();
  const items = products.filter((product) => bagIds.includes(product.id));
  const total = items.reduce((sum, product) => sum + product.priceAmount, 0);
  return (
    <>
      <button type="button" title="Demo shopping bag" aria-label="Shopping Bag" aria-haspopup="dialog" onClick={() => setOpen(true)} className="nav-action">
        <ShoppingBag size={22} weight="regular" aria-hidden="true" /><span className="nav-count">{items.length}</span>
      </button>
      <Dialog id="shopping-bag" open={open} onOpenChange={setOpen} labelledBy="shopping-bag-title" placement="drawer">
        <div className="catalog-drawer-top"><h2 id="shopping-bag-title">Your demo bag</h2><IconButton aria-label="Close shopping bag" onClick={() => setOpen(false)}><X size={20} aria-hidden="true" /></IconButton></div>
        {items.length ? <><ul className="bag-list">{items.map((product) => <li key={product.id}><Link href={`/product/${product.id}`} onClick={() => setOpen(false)} className="bag-item-link"><span className="bag-item-photo"><Image src={product.image} alt="" fill sizes="70px" /></span><span><strong>{product.name}</strong><small>PKR {product.price}</small></span></Link><IconButton aria-label={`Remove ${product.name} from bag`} onClick={() => toggleBag(product.id)}><Minus size={18} aria-hidden="true" /></IconButton></li>)}</ul><div className="bag-total"><span>Sample subtotal</span><strong>PKR {total.toLocaleString("en-PK")}</strong></div></> : <div className="bag-empty"><ShoppingBag size={50} weight="duotone" aria-hidden="true" /><h3>Nothing in your bag yet.</h3><p>Explore sample finds and add them to your visit-only demo bag.</p></div>}
        <p className="catalog-note">{t("Sample items are visit-only. Real seller listings use your account bag.","نمونہ اشیاء عارضی ہیں۔ فروخت کنندگان کی اشیاء اکاؤنٹ کے بیگ میں ہیں۔")}</p><Link className="auth-small-link" href="/cart" onClick={() => setOpen(false)}>{t("Open account shopping bag","اکاؤنٹ کا خریداری بیگ")} ↗</Link><Link className="auth-small-link" href="/wishlist" onClick={() => setOpen(false)}>{t("Open account saved finds","اکاؤنٹ کی محفوظ اشیاء")} ↗</Link>
        <Button onClick={() => setOpen(false)} className="w-full">Continue exploring</Button>
      </Dialog>
    </>
  );
}
