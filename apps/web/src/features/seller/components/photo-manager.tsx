"use client";
import { useActionState,useRef,useState } from "react";
import Image from "next/image";
import { Camera,UploadSimple,Trash,ImageSquare } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/features/locale/locale-provider";
import { emptyState,type Listing } from "../lib/listings";
import { uploadPhoto,removePhoto } from "../lib/actions";
export function PhotoManager({listing,urls}:{listing:Listing;urls:string[]}){
 const {t}=useLocale(),[up,upload,pending]=useActionState(uploadPhoto.bind(null,listing.id),emptyState),[removed,remove,removing]=useActionState(removePhoto.bind(null,listing.id),emptyState);
 const input=useRef<HTMLInputElement>(null),[fileName,setFileName]=useState("");
 return <section className="studio-panel" id="studio-photos"><div className="studio-panel-heading"><span className="studio-icon"><Camera size={24} weight="duotone"/></span><div><h2>{t("Original photos","اصل تصاویر")}</h2><p>{t("Show what buyers will actually receive. First photo is the cover.","خریدار کو اصل چیز دکھائیں۔ پہلی تصویر سرورق ہے۔")}</p></div></div>
 <div className="studio-gallery">{[0,1,2].map(i=><div className="studio-photo-slot" key={i}>{listing.photo_paths[i]?<><div className="studio-photo-image">{urls[i]?<Image src={urls[i]} alt={t("Original listing photo","اصل تصویر")} fill unoptimized sizes="180px"/>:<ImageSquare size={32}/>}</div><div className="studio-photo-bottom"><span>{i===0?t("Cover","سرورق"):t("Photo","تصویر")+" "+(i+1)}</span>{listing.status!=="archived"&&<form action={remove}><input type="hidden" name="path" value={listing.photo_paths[i]}/><button type="submit" className="studio-remove" aria-label={t("Remove photo","تصویر ہٹائیں")} disabled={removing}><Trash size={18}/></button></form>}</div></>:<div className="studio-photo-empty"><ImageSquare size={29}/><span>{i===0?t("Cover","سرورق"):t("Photo","تصویر")+" "+(i+1)}</span></div>}</div>)}</div>
 {listing.photo_paths.length<3&&listing.status!=="archived"&&<form action={upload} className="studio-upload"><label className="studio-upload-label"><UploadSimple size={25}/><strong>{fileName||t("Choose an original photo","اصل تصویر منتخب کریں")}</strong><small>JPEG · PNG · WebP · 3 MB</small><input ref={input} type="file" name="photo" accept="image/jpeg,image/png,image/webp" required onChange={e=>setFileName(e.target.files?.[0]?.name??"")}/></label><Button type="submit" disabled={pending}>{pending?t("Uploading…","اپ لوڈ ہو رہا ہے…"):t("Upload photo","تصویر اپ لوڈ کریں")} <UploadSimple size={17}/></Button></form>}
 {[up,removed].filter(s=>s.message).map((s,i)=><p className="auth-feedback" key={i} role={s.success?"status":"alert"} data-success={!!s.success}>{t(s.message)}</p>)}
 <p className="studio-hint">{t("Draft photos are private. Published images may remain accessible through existing signed links for up to 15 minutes.","مسودے کی تصاویر نجی ہیں۔ شائع شدہ تصاویر پندرہ منٹ تک پہلے سے بنے لنکس پر دستیاب رہ سکتی ہیں۔")}</p></section>
}
