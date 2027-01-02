import Link from "next/link";
import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Localized } from "@/features/locale/localized";
import { CommerceAction } from "./commerce-action";
import { CommerceLinks } from "./commerce-links";
import { Package, ShoppingBag, Heart, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

type Listing = {id:string;title:string;price_pkr:number;stock:number;status:string};
type Order = {id:string;buyer_id:string;seller_id:string;title:string;quantity:number;price_pkr:number;status:string;created_at:string};
const money=(n:number)=>"PKR "+n.toLocaleString("en-PK");
const statuses:Record<string,string>={placed:"آرڈر دیا گیا",processing:"تیاری جاری",shipped:"روانہ",completed:"مکمل"};
export async function CommercePage({kind}:{kind:"wishlist"|"cart"|"orders"}) {
 const client=await createClient(); if(!client) redirect("/login");
 const {data:{user}}=await client.auth.getUser(); if(!user) redirect("/login");
 const [title,ur,Icon]=kind==="cart"?["Shopping bag","خریداری کا بیگ",ShoppingBag] as const:kind==="wishlist"?["Saved finds","محفوظ اشیاء",Heart] as const:["Order history","آرڈر کی تاریخ",Package] as const;
 let body;
 if(kind==="orders"){
  const {data,error}=await client.from("orders").select("*").order("created_at",{ascending:false});
  const orders=(data??[]) as Order[];
  body=error?<p role="alert"><Localized en="Orders could not be loaded." ur="آرڈرز لوڈ نہیں ہو سکے۔"/></p>:orders.length?orders.map(o=>{
    const isSeller=o.seller_id===user.id;
    const next=isSeller?(o.status==="placed"?"processing":o.status==="processing"?"shipped":null):o.status==="shipped"?"completed":null;
    return <article className="commerce-row" key={o.id}><div><span className="studio-status"><Localized en={o.status} ur={statuses[o.status]}/></span><h2>{o.title}</h2><small>{isSeller?<Localized en="Selling" ur="فروخت"/>:<Localized en="Buying" ur="خریداری"/>} · {o.quantity} × {money(o.price_pkr)}</small><p>{new Date(o.created_at).toLocaleDateString("en-PK")}</p></div>{next&&<CommerceAction intent="advance" id={o.id} status={next}/>}</article>
  }):<p><Localized en="No orders yet. Find something you love in the marketplace." ur="ابھی کوئی آرڈر نہیں۔ مارکیٹ سے پسندیدہ شے تلاش کریں۔"/></p>;
 } else {
  const table=kind==="cart"?"cart_items":"wishlist_items";
  const {data,error}=await client.from(table).select(kind==="cart"?"listing_id,quantity":"listing_id").eq("user_id",user.id);
  const rows=(data??[]) as unknown as {listing_id:string;quantity?:number}[];
  const ids=rows.map(x=>x.listing_id);
  const lookup=ids.length?await client.from("listings").select("id,title,price_pkr,stock,status").in("id",ids):{data:[],error:null};
  const map=new Map(((lookup.data??[]) as Listing[]).map(l=>[l.id,l]));
  let total=0,valid=rows.length>0;
  const cards=rows.map(row=>{
    const l=map.get(row.listing_id), q=row.quantity??1, available=!!l&&l.status==="published"&&q<=l.stock;
    if(!available)valid=false; else total+=l.price_pkr*q;
    return <article key={row.listing_id} className="commerce-row"><div>{l?<Link href={"/listing/"+l.id}><h2>{l.title}</h2></Link>:<h2><Localized en="Unavailable item" ur="غیر دستیاب شے"/></h2>}<p>{available?money(l.price_pkr):<Localized en="No longer available" ur="اب دستیاب نہیں"/>}</p></div><div className="commerce-controls">{available&&kind==="cart"&&<CommerceAction intent="quantity" id={row.listing_id} quantity={q} max={l.stock}/>} {available&&kind==="wishlist"&&<CommerceAction intent="cart" id={row.listing_id}/>}<CommerceAction intent={kind==="cart"?"remove":"unsave"} id={row.listing_id}/></div></article>;
  });
  body=error||lookup.error?<p role="alert"><Localized en="Unable to load your items." ur="اشیاء لوڈ نہیں ہو سکیں۔"/></p>:<>{rows.length?cards:<p><Localized en="Nothing here yet. Explore the marketplace to make your first find." ur="ابھی کوئی شے نہیں۔ مارکیٹ دیکھیں۔"/></p>}{kind==="cart"&&rows.length>0&&<section className="commerce-summary"><div><p><Localized en="Estimated total" ur="تخمینی مجموعہ"/></p><strong>{money(total)}</strong><p><Localized en="Sandbox only. No real payment, delivery or billing information." ur="صرف نمونہ۔ حقیقی ادائیگی یا ترسیل نہیں۔"/></p></div>{valid?<CommerceAction intent="checkout" request={randomUUID()}/>:<p role="status"><Localized en="Remove or update unavailable items first." ur="پہلے غیر دستیاب اشیاء ہٹائیں یا تبدیل کریں۔"/></p>}</section>}</>;
 }
 return <div className="market-page commerce-page"><header className="commerce-hero"><Icon size={42} weight="duotone"/><h1><Localized en={title} ur={ur}/></h1><Link href="/explore"><Localized en="Continue exploring" ur="مزید دیکھیں"/> ↗</Link></header><CommerceLinks/><div className="commerce-list">{body}</div><p className="commerce-safe"><ShieldCheck size={20}/><Localized en="Your shopping activity is private. Sandbox orders never charge money." ur="آپ کی خریداری نجی ہے۔ نمونہ آرڈر پر رقم نہیں لی جاتی۔"/></p></div>
}
