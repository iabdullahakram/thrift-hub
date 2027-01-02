import Image from "next/image";
import { CommerceAction } from "@/features/commerce/components/commerce-action";
import { CommerceLinks } from "@/features/commerce/components/commerce-links";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft,ImageSquare,ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";
import { Localized } from "@/features/locale/localized";
import { ModelMedia } from "@/features/visualization/components/model-media";
import { modelJobs,signedModel } from "@/features/visualization/lib/server";
import { signPhotos } from "../lib/server";
import { isListingId,categories,type Listing } from "../lib/listings";
export async function LiveDetail({id}:{id:string}){
 if(!isListingId(id))notFound();
 const client=await createClient();if(!client)notFound();
 const {data,error}=await client.from("listings").select("*").eq("id",id).maybeSingle();if(error||!data)notFound();
 const listing=data as Listing;const urls=await signPhotos(client,listing.photo_paths);
 const {jobs}=await modelJobs(client,id);const model=jobs.find(j=>j.approved&&j.status==="ready"&&listing.photo_paths.includes(j.source_path));const modelUrl=model?await signedModel(client,model):null;
 return <div className="market-page studio-page"><nav className="market-breadcrumb"><Link href="/explore"><ArrowLeft size={18}/> <Localized en="Explore"/></Link><span>/</span><span>{listing.title}</span></nav>{listing.status!=="published"&&<p className="auth-feedback" data-success="true"><Localized en="Private owner preview — not visible in the public marketplace." ur="نجی پیش نظارہ — عوامی مارکیٹ میں نظر نہیں آتا۔"/></p>}<div className="live-detail-grid">{modelUrl&&model?<ModelMedia src={modelUrl} title={listing.title} provider={model.provider}><section className="live-detail-photos" id="live-detail-photos">{urls.some(Boolean)?urls.map((url,i)=>url?<div key={i} className="live-detail-photo"><Image src={url} alt={listing.title} fill unoptimized sizes="(max-width: 800px) 95vw, 650px"/></div>:null):<div className="live-detail-photo"><ImageSquare size={60}/></div>}</section></ModelMedia>:<section className="live-detail-photos" id="live-detail-photos">{urls.some(Boolean)?urls.map((url,i)=>url?<div key={i} className="live-detail-photo"><Image src={url} alt={listing.title} fill unoptimized sizes="(max-width: 800px) 95vw, 650px"/></div>:null):<div className="live-detail-photo"><ImageSquare size={60}/></div>}</section>}<section className="studio-panel" id="live-detail-info"><span className="studio-status" data-status={listing.condition}><Localized en={listing.condition==="new"?"New":"Pre-loved"}/></span><p className="catalog-note"><Localized en={categories.find(c=>c.id===listing.category)?.label??listing.category}/></p><h1>{listing.title}</h1><strong className="live-detail-price">PKR {listing.price_pkr.toLocaleString("en-PK")}</strong><p>{listing.stock} <Localized en="in stock" ur="دستیاب"/></p>{listing.status==="published"&&listing.stock>0&&<><div className="commerce-controls"><CommerceAction intent="cart" id={listing.id}/><CommerceAction intent="save" id={listing.id}/></div><CommerceLinks/></>}<h2><Localized en="Description" ur="تفصیل"/></h2><p className="listing-user-text">{listing.description||"—"}</p><h2><Localized en="Condition report" ur="حالت کی رپورٹ"/></h2><p className="listing-user-text">{listing.condition_notes||"—"}</p><div className="studio-hint"><ShieldCheck size={25}/><Localized en="Seller-provided information; not independently verified. Orders are sandbox only; no real payments." ur="فروخت کنندہ کی فراہم کردہ غیر تصدیق شدہ معلومات؛ آرڈر صرف نمونہ ہیں؛ حقیقی ادائیگی نہیں۔"/></div></section></div></div>
}
