"use client";

import { useLocale } from "@/features/locale/locale-provider";
import { Heart } from "@phosphor-icons/react";
import { catalogCategories } from "@/features/marketplace/data/sample-products";
import type { CatalogFilters } from "../types/catalog-filters";

type Props = { filters: CatalogFilters; savedCount: number; onChange: (patch: Partial<CatalogFilters>) => void; onReset: () => void };
const priceOptions = [{ value: "", label: "Any price" }, { value: "7500", label: "Up to PKR 7,500" }, { value: "15000", label: "Up to PKR 15,000" }, { value: "30000", label: "Up to PKR 30,000" }];

export function CatalogFilterPanel({ filters, savedCount, onChange, onReset }: Props) {
  const {t}=useLocale();
  return (
    <div className="catalog-filter-panel">
      <div className="catalog-filter-heading"><h2>{t("Filters")}</h2><button type="button" onClick={onReset}>{t("Clear all")}</button></div>
      <fieldset><legend>{t("Collection")}</legend><div className="catalog-filter-options">
        {([{ value: "all", label: "All conditions" }, { value: "new", label: "Brand new" }, { value: "pre-loved", label: "Pre-loved" }] as const).map((item) => <button type="button" key={item.value} aria-pressed={filters.condition === item.value} onClick={() => onChange({ condition: item.value })}><span className="filter-dot" />{t(item.label)}</button>)}
      </div></fieldset>
      <fieldset><legend>{t("Category")}</legend><div className="catalog-filter-options">
        <button type="button" aria-pressed={!filters.category} onClick={() => onChange({ category: "" })}><span className="filter-dot" />{t("All categories")}</button>
        {catalogCategories.map((item) => <button type="button" key={item.id} aria-pressed={filters.category === item.id} onClick={() => onChange({ category: item.id })}><span className="filter-dot" />{t(item.label)}</button>)}
      </div></fieldset>
      <fieldset><legend>{t("Maximum price")}</legend><div className="catalog-filter-options">
        {priceOptions.map((option) => <button type="button" key={option.value} aria-pressed={filters.maxPrice === option.value} onClick={() => onChange({ maxPrice: option.value })}><span className="filter-dot" />{t(option.label)}</button>)}
      </div></fieldset>
      <button type="button" className="catalog-saved-filter" aria-pressed={filters.saved} onClick={() => onChange({ saved: !filters.saved })}><Heart size={20} weight={filters.saved ? "fill" : "regular"} aria-hidden="true" /> {t("Saved finds")} <span>{savedCount}</span></button>
    </div>
  );
}
