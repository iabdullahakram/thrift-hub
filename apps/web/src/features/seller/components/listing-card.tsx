import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight,ImageSquare } from "@phosphor-icons/react/dist/ssr";
import { Localized } from "@/features/locale/localized";
import { categories,type Listing } from "../lib/listings";
export function ListingCard({listing,photo,owner=false}:{listing:Listing;photo?:string;owner?:boolean}){
 const url=owner?"/seller/listings/"+listing.id:"/listing/"+listing.id;
 return <article className="studio-listing-card"><Link className="studio-card-image" href={url} aria-label={listing.title}>{photo?<Image src={photo} alt={listing.title} fill unoptimized sizes="(max-width: 640px) 90vw, 310px"/>:<ImageSquare size={42} weight="duotone"/>}<span className="studio-status" data-status={owner?listing.status:listing.condition}>{owner?<Localized en={listing.status==="published"?"Published":listing.status==="archived"?"Archived":"Draft"}/>:<Localized en={listing.condition==="new"?"New":"Pre-loved"}/>}</span></Link><div className="studio-card-copy"><p><Localized en={categories.find(c=>c.id===listing.category)?.label??listing.category}/> · <Localized en={listing.condition==="new"?"New":"Pre-loved"}/></p><h3><Link href={url}>{listing.title}</Link></h3><strong>PKR {listing.price_pkr.toLocaleString("en-PK")}</strong><span className="studio-stock">{listing.stock} <Localized en="in stock" ur="دستیاب"/></span><Link href={url} className="catalog-text-link"><Localized en={owner?"Manage listing":"View listing"} ur={owner?"اشیا سنبھالیں":"اشیا دیکھیں"}/> <ArrowUpRight size={16}/></Link></div></article>
}
