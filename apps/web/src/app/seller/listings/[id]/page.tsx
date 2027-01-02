import { Suspense } from "react";
import { StudioEditor } from "@/features/seller/components/studio-editor";
import { Localized } from "@/features/locale/localized";
export const metadata={title:"Manage listing",robots:{index:false,follow:false}};
async function Editor({params}:{params:Promise<{id:string}>}){return <StudioEditor id={(await params).id}/>}
export default function EditListingPage({params}:{params:Promise<{id:string}>}){return <Suspense fallback={<div className="market-page"><Localized en="Loading listing editor…" ur="اشیا کا ایڈیٹر لوڈ ہو رہا ہے…"/></div>}><Editor params={params}/></Suspense>}
