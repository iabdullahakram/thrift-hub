"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { sellerSession,ownListing,signPhotos } from "./server";
import { readListing, canPublish, bucket, type SellerState } from "./listings";
const denied:SellerState={message:"Sign in with a verified seller account to continue."};
const invalid:SellerState={message:"Check the listing details and try again."};
const failed:SellerState={message:"The listing could not be updated. Refresh and try again."};
function refresh(id:string){revalidatePath("/seller");revalidatePath("/seller/listings/"+id);revalidatePath("/listing/"+id);revalidatePath("/explore");revalidatePath("/")}
export async function createListing(_state:SellerState,data:FormData):Promise<SellerState>{
 const session=await sellerSession();if(!session?.allowed)return denied;
 const value=readListing(data);if(!value)return invalid;
 const {data:listing,error}=await session.client.from("listings").insert(value).select("id").single();
 if(error||!listing)return failed;
 refresh(listing.id);redirect("/seller/listings/"+listing.id);
}
export async function updateListing(id:string,_state:SellerState,data:FormData):Promise<SellerState>{
 const session=await sellerSession();if(!session?.allowed)return denied;
 const listing=await ownListing(session.client,session.user.id,id),value=readListing(data);if(!listing||!value)return invalid;
 if(listing.status==="archived")return {message:"Restore the archived listing to a draft before editing."};
 const {data:updated,error}=await session.client.from("listings").update(value).eq("id",id).eq("seller_id",session.user.id).eq("updated_at",listing.updated_at).select("id").maybeSingle();
 if(error||!updated)return failed;refresh(id);return {message:"Listing details saved.",success:true};
}
export async function changeStatus(id:string,_state:SellerState,data:FormData):Promise<SellerState>{
 const session=await sellerSession();if(!session?.allowed)return denied;
 const listing=await ownListing(session.client,session.user.id,id);if(!listing)return invalid;
 const status=data.get("status");
 if(status!=="draft"&&status!=="published"&&status!=="archived")return invalid;
 if(status==="published"){
  if(!canPublish(listing))return {message:"Add stock, a photo, meaningful description and condition report before publishing."};
  const urls=await signPhotos(session.client,listing.photo_paths);if(urls.length!==listing.photo_paths.length||urls.some(v=>!v))return {message:"One or more photos are unavailable. Upload the original photos again."};
 }
 const {data:updated,error}=await session.client.from("listings").update({status}).eq("id",id).eq("seller_id",session.user.id).eq("updated_at",listing.updated_at).select("id").maybeSingle();
 if(error||!updated)return failed;refresh(id);return {message:status==="published"?"Listing published to the marketplace.":status==="archived"?"Listing archived and hidden from the marketplace.":"Listing is now a private draft.",success:true};
}
async function imageFormat(file:File){
 if(file.size<12||file.size>3*1024*1024)return null;
 const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
 if(file.type==="image/jpeg"&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return "jpg";
 if(file.type==="image/png"&&[137,80,78,71,13,10,26,10].every((n,i)=>bytes[i]===n))return "png";
 if(file.type==="image/webp"&&String.fromCharCode(...bytes.slice(0,4))==="RIFF"&&String.fromCharCode(...bytes.slice(8,12))==="WEBP")return "webp";
 return null;
}
export async function uploadPhoto(id:string,_state:SellerState,data:FormData):Promise<SellerState>{
 const session=await sellerSession();if(!session?.allowed)return denied;
 const listing=await ownListing(session.client,session.user.id,id);if(!listing||listing.status==="archived"||listing.photo_paths.length>=3)return invalid;
 const file=data.get("photo");if(!(file instanceof File))return {message:"Choose a JPEG, PNG or WebP photo up to 3 MB."};
 const ext=await imageFormat(file);if(!ext)return {message:"Choose a valid JPEG, PNG or WebP photo up to 3 MB."};
 const path=session.user.id+"/"+id+"/"+randomUUID()+"."+ext;
 const {error}=await session.client.storage.from(bucket).upload(path,file,{contentType:file.type,upsert:false,cacheControl:"60"});
 if(error)return {message:"Photo upload failed. Try a smaller original photo."};
 const {data:updated,error:saveError}=await session.client.from("listings").update({photo_paths:[...listing.photo_paths,path]}).eq("id",id).eq("seller_id",session.user.id).eq("updated_at",listing.updated_at).select("id").maybeSingle();
 if(saveError||!updated){await session.client.storage.from(bucket).remove([path]);return failed}
 refresh(id);return {message:"Photo uploaded.",success:true};
}
export async function removePhoto(id:string,_state:SellerState,data:FormData):Promise<SellerState>{
 const session=await sellerSession();if(!session?.allowed)return denied;
 const listing=await ownListing(session.client,session.user.id,id),path=String(data.get("path")??"");
 if(!listing||listing.status==="archived"||!listing.photo_paths.includes(path))return invalid;
 if(listing.status==="published"&&listing.photo_paths.length===1)return {message:"Unpublish the listing before removing its last photo."};
 const {data:updated,error}=await session.client.from("listings").update({photo_paths:listing.photo_paths.filter(p=>p!==path)}).eq("id",id).eq("seller_id",session.user.id).eq("updated_at",listing.updated_at).select("id").maybeSingle();
 if(error||!updated)return failed;
 const {error:removeError}=await session.client.storage.from(bucket).remove([path]);
 refresh(id);return {message:removeError?"Photo removed from listing. Private storage cleanup is pending.":"Photo removed.",success:true};
}
