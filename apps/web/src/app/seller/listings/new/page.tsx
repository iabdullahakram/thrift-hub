import { Suspense } from "react";
import { StudioEditor } from "@/features/seller/components/studio-editor";
import { Localized } from "@/features/locale/localized";
export const metadata={title:"Create listing",robots:{index:false,follow:false}};
export default function NewListingPage(){return <Suspense fallback={<div className="market-page"><Localized en="Loading listing editor…" ur="اشیا کا ایڈیٹر لوڈ ہو رہا ہے…"/></div>}><StudioEditor/></Suspense>}
