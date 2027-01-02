"use client";

import { useLocale } from "@/features/locale/locale-provider";
import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MagnifyingGlass, SlidersHorizontal, X, ArrowUpRight } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Dialog } from "@/components/ui/dialog";
import { ProductCard } from "@/features/marketplace/components/product-card";
import { useMarketplace } from "@/features/marketplace/components/marketplace-provider";
import { products, catalogCategories, type ProductFilter } from "@/features/marketplace/data/sample-products";
import { applyCatalogFilters, catalogHref, readCatalogFilters, type CatalogFilters, type CatalogSort } from "../types/catalog-filters";
import { CatalogFilterPanel } from "./catalog-filter-panel";

const conditions = [{ value: "all", label: "All finds" }, { value: "new", label: "New" }, { value: "pre-loved", label: "Pre-loved" }] as const;

export function CatalogContent() {
  const {t}=useLocale();
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = readCatalogFilters(searchParams);
  const { savedIds } = useMarketplace();
  const [drawer, setDrawer] = useState(false);
  const [pending, startTransition] = useTransition();
  const reduced = useReducedMotion();
  const visible = applyCatalogFilters(products, filters, savedIds);
  const activeCount = Number(filters.condition !== "all") + Number(!!filters.category) + Number(!!filters.maxPrice) + Number(filters.saved) + Number(!!filters.q);
  const update = (patch: Partial<CatalogFilters>) => startTransition(() => router.replace(catalogHref({ ...filters, ...patch }), { scroll: false }));
  const reset = () => startTransition(() => router.replace("/explore", { scroll: false }));
  const panel = <CatalogFilterPanel filters={filters} savedCount={savedIds.length} onChange={update} onReset={reset} />;

  return (
    <div className="catalog-layout">
      <aside className="catalog-sidebar" aria-label="Catalog filters">{panel}</aside>
      <section className="catalog-results" aria-labelledby="catalog-results-heading" aria-busy={pending}>
        <div className="catalog-toolbar">
          <SegmentedControl<ProductFilter> value={filters.condition} onChange={(condition) => update({ condition })} options={conditions.map(o=>({...o,label:t(o.label)}))} label="Catalog condition" />
          <Button className="catalog-mobile-filter" variant="highlight" onClick={() => setDrawer(true)}><SlidersHorizontal size={18} aria-hidden="true" /> {t("Filters")}{activeCount ? ` (${activeCount})` : ""}</Button>
        </div>
        <form className="catalog-query" key={filters.q} onSubmit={(event) => { event.preventDefault(); const q = String(new FormData(event.currentTarget).get("q") ?? "").trim().slice(0, 100); update({ q }); }}>
          <div className="catalog-query-field"><MagnifyingGlass size={19} aria-hidden="true" /><Input appearance="embedded" name="q" type="search" aria-label="Search catalog" placeholder={t("Find a name, category or seller")} defaultValue={filters.q} maxLength={100} /></div>
          <Button type="submit">{t("Search")} <ArrowUpRight size={15} aria-hidden="true" /></Button>
        </form>
        <div className="catalog-result-meta">
          <h2 id="catalog-results-heading" role="status">{visible.length} {t(visible.length === 1 ? "find" : "finds")}{filters.q ? ` for “${filters.q}”` : ""}</h2>
          <label>{t("Sort")} <select aria-label="Sort products" value={filters.sort} onChange={(event) => update({ sort: event.target.value as CatalogSort })}><option value="featured">{t("Featured")}</option><option value="price-low">{t("Price: low to high")}</option><option value="price-high">{t("Price: high to low")}</option><option value="name">{t("Name: A–Z")}</option></select></label>
        </div>
        {activeCount > 0 && <div className="catalog-active-filters" aria-label="Active filters">
          {filters.q && <button onClick={() => update({ q: "" })} type="button">{filters.q}<X size={14} aria-hidden="true" /></button>}
          {filters.condition !== "all" && <button onClick={() => update({ condition: "all" })} type="button">{t(filters.condition === "new" ? "New" : "Pre-loved")}<X size={14} aria-hidden="true" /></button>}
          {filters.category && <button onClick={() => update({ category: "" })} type="button">{catalogCategories.find((category) => category.id === filters.category)?.label}<X size={14} aria-hidden="true" /></button>}
          {filters.maxPrice && <button onClick={() => update({ maxPrice: "" })} type="button">≤ PKR {Number(filters.maxPrice).toLocaleString("en-PK")}<X size={14} aria-hidden="true" /></button>}
          {filters.saved && <button onClick={() => update({ saved: false })} type="button">{t("Saved only")}<X size={14} aria-hidden="true" /></button>}
          <button className="clear-active" onClick={reset} type="button">{t("Clear all")}</button>
        </div>}
        {visible.length ? <motion.div className="catalog-grid" key={catalogHref(filters)} initial={reduced ? false : { opacity: .76, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .22 }}>{visible.map((product) => <ProductCard key={product.id} item={product} />)}</motion.div> :
          <div className="catalog-empty"><MagnifyingGlass size={44} weight="duotone" aria-hidden="true" /><h3>{t("No finds just yet.")}</h3><p>{t("Try another search or clear the filters. The current catalog contains only eight sample listings.")}</p><Button onClick={reset} variant="highlight">{t("Reset filters")}</Button></div>}
        <p className="catalog-note">{t("Illustrative product photographs, sample prices and fictional sellers. No live inventory or payments.")}</p>
      </section>
      <Dialog id="catalog-filter-drawer" open={drawer} onOpenChange={setDrawer} placement="drawer" labelledBy="catalog-filter-title">
        <div className="catalog-drawer-top"><h2 id="catalog-filter-title">{t("Refine your finds")}</h2><IconButton aria-label="Close filters" onClick={() => setDrawer(false)}><X size={20} aria-hidden="true" /></IconButton></div>
        {panel}<Button className="catalog-drawer-apply" onClick={() => setDrawer(false)}>{t("Show","دکھائیں")} {visible.length} {t("finds")}</Button>
      </Dialog>
    </div>
  );
}
