import { catalogCategories, type CategoryId, type ProductFilter, type Product } from "@/features/marketplace/data/sample-products";

export const sortOptions = ["featured", "price-low", "price-high", "name"] as const;
export type CatalogSort = (typeof sortOptions)[number];
export type CatalogFilters = { condition: ProductFilter; category: CategoryId | ""; q: string; maxPrice: string; sort: CatalogSort; saved: boolean };

export function readCatalogFilters(params: Pick<URLSearchParams, "get">): CatalogFilters {
  const condition = params.get("condition");
  const category = params.get("category");
  const sort = params.get("sort");
  const maxPrice = params.get("maxPrice") ?? "";
  return {
    condition: condition === "new" || condition === "pre-loved" ? condition : "all",
    category: catalogCategories.find((item) => item.id === category)?.id ?? "",
    q: (params.get("q") ?? "").trim().slice(0, 100),
    maxPrice: maxPrice && /^\d+$/.test(maxPrice) && Number(maxPrice) <= 100000000 ? maxPrice : "",
    sort: sortOptions.find((value) => value === sort) ?? "featured",
    saved: params.get("saved") === "1",
  };
}

export function catalogHref(filters: CatalogFilters): string {
  const params = new URLSearchParams();
  if (filters.condition !== "all") params.set("condition", filters.condition);
  if (filters.category) params.set("category", filters.category);
  if (filters.q) params.set("q", filters.q);
  if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  if (filters.saved) params.set("saved", "1");
  return `/explore${params.size ? `?${params.toString()}` : ""}`;
}

export function applyCatalogFilters(products: Product[], filters: CatalogFilters, savedIds: string[]): Product[] {
  const q = filters.q.toLowerCase();
  const result = products.filter((product) =>
    (filters.condition === "all" || product.condition === filters.condition) &&
    (!filters.category || product.categoryId === filters.category) &&
    (!filters.maxPrice || product.priceAmount <= Number(filters.maxPrice)) &&
    (!filters.saved || savedIds.includes(product.id)) &&
    (!q || [product.name, product.kind, product.seller, product.description, product.condition, product.detail].join(" ").toLowerCase().includes(q))
  );
  if (filters.sort === "price-low") result.sort((a, b) => a.priceAmount - b.priceAmount);
  if (filters.sort === "price-high") result.sort((a, b) => b.priceAmount - a.priceAmount);
  if (filters.sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));
  return result;
}
