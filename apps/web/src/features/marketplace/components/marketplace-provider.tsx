"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { getProduct } from "../data/sample-products";

type MarketplaceContextValue = {
  savedIds: string[];
  bagIds: string[];
  toggleSaved: (id: string) => void;
  toggleBag: (id: string) => void;
};
const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [bagIds, setBagIds] = useState<string[]>([]);
  const toggle = (set: (updater: (current: string[]) => string[]) => void, id: string) => {
    if (getProduct(id)) set((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  };
  return <MarketplaceContext.Provider value={{ savedIds, bagIds, toggleSaved: (id) => toggle(setSavedIds, id), toggleBag: (id) => toggle(setBagIds, id) }}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) throw new Error("MarketplaceProvider is required.");
  return context;
}
