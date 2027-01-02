import { Suspense } from "react";
import { StudioDashboard } from "@/features/seller/components/studio-dashboard";
import { Localized } from "@/features/locale/localized";
export const metadata={title:"Seller studio",robots:{index:false,follow:false}};
export default function SellerPage(){return <Suspense fallback={<div className="market-page account-page"><p role="status"><Localized en="Loading seller studio…" ur="فروخت کنندہ اسٹوڈیو لوڈ ہو رہا ہے…"/></p></div>}><StudioDashboard/></Suspense>}
