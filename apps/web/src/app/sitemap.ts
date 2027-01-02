import type { MetadataRoute } from "next";
import { products } from "@/features/marketplace/data/sample-products";

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://thrift-hub.vercel.app",
);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: new URL("/", siteUrl).toString(),
      changeFrequency: "weekly",
      priority: 1,
    },
    { url: new URL("/explore", siteUrl).toString(), changeFrequency: "weekly", priority: 0.8 },
    ...products.map((product) => ({ url: new URL(`/product/${product.id}`, siteUrl).toString(), changeFrequency: "weekly" as const, priority: 0.6 })),
  ];
}
