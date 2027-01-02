import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct, products } from "@/features/marketplace/data/sample-products";
import { ProductGallery } from "@/features/product-detail/components/product-gallery";
import { ProductPurchasePanel } from "@/features/product-detail/components/product-purchase-panel";
import { ProductConditionReport } from "@/features/product-detail/components/product-condition-report";
import { RelatedProducts } from "@/features/product-detail/components/related-products";

export function generateStaticParams() { return products.map((product) => ({ id: product.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return product ? { title: product.name, description: `Sample ${product.condition} listing on Thrift Hub. ${product.description}` } : { title: "Find unavailable" };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <div className="market-page product-page">
      <nav className="market-breadcrumb" aria-label="Breadcrumb"><Link href="/">Discover</Link><span aria-hidden="true">/</span><Link href="/explore">Explore</Link><span aria-hidden="true">/</span><Link href={`/explore?category=${product.categoryId}`}>{product.kind}</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span></nav>
      <div className="product-detail-grid"><ProductGallery key={product.id} product={product} /><ProductPurchasePanel key={product.id} product={product} /></div>
      <ProductConditionReport product={product} />
      <RelatedProducts product={product} />
    </div>
  );
}
