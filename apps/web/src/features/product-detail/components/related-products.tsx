import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ProductCard } from "@/features/marketplace/components/product-card";
import { products, type Product } from "@/features/marketplace/data/sample-products";

export function RelatedProducts({ product }: { product: Product }) {
  const related = [...products.filter((item) => item.id !== product.id && item.categoryId === product.categoryId), ...products.filter((item) => item.id !== product.id && item.categoryId !== product.categoryId)].slice(0, 3);
  return <section className="related-section" aria-labelledby="related-title"><div className="related-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> KEEP DISCOVERING</p><h2 id="related-title">More good finds.</h2></div><Link href="/explore" className="catalog-text-link">View all <ArrowUpRight size={18} aria-hidden="true" /></Link></div><div className="related-grid">{related.map((item) => <ProductCard item={item} key={item.id} />)}</div></section>;
}
