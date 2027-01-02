import Link from "next/link";
import { ArrowUpRight,Storefront } from "@phosphor-icons/react/dist/ssr";
import { createClient } from "@/lib/supabase/server";
import { Localized } from "@/features/locale/localized";
import { readCatalogFilters } from "@/features/catalog/types/catalog-filters";
import { signPhotos } from "../lib/server";
import type { Listing } from "../lib/listings";
import { ListingCard } from "./listing-card";
export async function LiveListings({home=false,searchParams}:{home?:boolean;searchParams?:Promise<Record<string,string|string[]|undefined>>}){
 const params=searchParams?await searchParams:{};
 const queryParams=new URLSearchParams();Object.entries(params).forEach(([key,value])=>{if(typeof value==="string")queryParams.set(key,value)});
 const filters=readCatalogFilters(queryParams);if(filters.saved)return null;
 const client=await createClient();if(!client)return null;
 let query=client.from("listings").select("*").eq("status","published");
 if(filters.condition!=="all")query=query.eq("condition",filters.condition);
 if(filters.category)query=query.eq("category",filters.category);
 if(filters.maxPrice)query=query.lte("price_pkr",Number(filters.maxPrice));
 if(filters.q)query=query.ilike("title","%"+filters.q.replace(/[\\%_]/g,"\\$&")+"%");
 query=filters.sort==="price-low"?query.order("price_pkr",{ascending:true}):filters.sort==="price-high"?query.order("price_pkr",{ascending:false}):filters.sort==="name"?query.order("title",{ascending:true}):query.order("created_at",{ascending:false});
 const {data,error}=await query.limit(home?4:24);
 const listings=(data??[]) as Listing[];
 const photos=await signPhotos(client,listings.flatMap(l=>l.photo_paths.slice(0,1)));let i=0;
 return <section className="live-listings" id="live-listings"><div className="studio-section-heading"><div><p className="eyebrow"><span className="eyebrow-line"/> <Localized en="FROM OUR SELLERS" ur="ہمارے فروخت کنندگان سے"/></p><h2><Localized en="Latest seller finds" ur="فروخت کنندگان کی تازہ اشیا"/></h2></div><Link href={home?"/explore":"/seller"} className="catalog-text-link"><Localized en={home?"Explore all finds":"Sell an item"}/> <ArrowUpRight size={18}/></Link></div>{error?<p className="catalog-note"><Localized en="Seller listings are temporarily unavailable." ur="فروخت کنندگان کی اشیا عارضی طور پر دستیاب نہیں۔"/></p>:listings.length?<div className="studio-listing-grid">{listings.map(l=><ListingCard key={l.id} listing={l} photo={l.photo_paths.length?photos[i++]:undefined}/>)}</div>:<div className="live-empty"><Storefront size={32} weight="duotone"/><p><Localized en="No published seller items match yet. Explore our sample collection below." ur="ابھی کوئی شائع شدہ چیز نہیں ملی۔ نیچے نمونہ مجموعہ دیکھیں۔"/></p></div>}<p className="catalog-note"><Localized en="Real seller listings; pilot marketplace. No live orders, checkout or verified seller claims." ur="فروخت کنندگان کی اصل درج کردہ اشیا؛ آزمائشی مارکیٹ، ابھی حقیقی آرڈر یا ادائیگی نہیں۔"/></p></section>
}
