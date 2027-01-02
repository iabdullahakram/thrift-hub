import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight,ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { Localized } from "@/features/locale/localized";
import { requireSeller,ownListing,signPhotos } from "../lib/server";
import { ListingForm } from "./listing-form";
import { PhotoManager } from "./photo-manager";
import { StudioModels } from "@/features/visualization/components/studio-models";
import { ListingStatus } from "./listing-status";
export async function StudioEditor({id}:{id?:string}){
 const {client,user}=await requireSeller();
 const listing=id?await ownListing(client,user.id,id):undefined;if(id&&!listing)notFound();
 const urls=listing?await signPhotos(client,listing.photo_paths):[];
 return <div className="market-page studio-page"><nav className="market-breadcrumb"><Link href="/seller"><ArrowLeft size={18}/> <Localized en="Seller studio"/></Link><span>/</span><span><Localized en={listing?"Manage listing":"Create listing"}/></span></nav><div className="studio-section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> <Localized en="LISTING WORKSPACE" ur="اشیا کی جگہ"/></p><h1>{listing?listing.title:<Localized en="Create a listing" ur="نئی چیز درج کریں"/>}</h1></div>{listing&&<Link href={"/listing/"+listing.id} className="ui-button" data-variant="toggle"><Localized en="Preview listing" ur="پیش نظارہ"/> <ArrowUpRight size={18}/></Link>}</div><div className="studio-editor-grid"><ListingForm listing={listing??undefined}/><div className="studio-editor-side">{listing?<><PhotoManager listing={listing} urls={urls}/><StudioModels client={client} listing={listing}/><ListingStatus listing={listing}/></>:<section className="studio-panel studio-next"><h2><Localized en="From draft to discovery." ur="مسودے سے اشاعت تک۔"/></h2><ol><li><Localized en="Save the listing details." ur="تفصیلات محفوظ کریں۔"/></li><li><Localized en="Upload original photos." ur="اصل تصاویر شامل کریں۔"/></li><li><Localized en="Review and publish when ready." ur="جائزہ لے کر شائع کریں۔"/></li></ol><p><Localized en="Your draft remains private until you publish." ur="اشاعت تک مسودہ نجی رہے گا۔"/></p></section>}</div></div></div>
}
