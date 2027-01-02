import { Suspense } from "react";
import { LiveDetail } from "@/features/seller/components/live-detail";
import { Localized } from "@/features/locale/localized";
export const metadata={title:"Seller listing",robots:{index:false,follow:false}};
async function Detail({params}:{params:Promise<{id:string}>}){return <LiveDetail id={(await params).id}/>}
export default function ListingPage({params}:{params:Promise<{id:string}>}){return <Suspense fallback={<div className="market-page"><Localized en="Loading listing…" ur="اشیا لوڈ ہو رہی ہیں…"/></div>}><Detail params={params}/></Suspense>}
