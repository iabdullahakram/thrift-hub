import { Suspense } from "react";
import { CommercePage } from "@/features/commerce/components/commerce-page";
export const metadata = { title: "wishlist", robots: { index: false, follow: false } };
export default function Page() { return <Suspense fallback={<div className="market-page commerce-page" aria-busy="true"><div className="commerce-skeleton"/></div>}><CommercePage kind="wishlist"/></Suspense>; }
