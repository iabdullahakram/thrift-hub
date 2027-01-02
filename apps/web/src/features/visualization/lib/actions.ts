"use server";
import { revalidatePath } from "next/cache";
import { sellerSession,ownListing } from "@/features/seller/lib/server";
import { isListingId } from "@/features/seller/lib/listings";
import type { ModelState } from "./types";
const denied={message:"Sign in with a verified seller account.",messageUr:"تصدیق شدہ فروخت کنندہ اکاؤنٹ سے سائن اِن کریں۔"};
const failed={message:"Could not update the model. Refresh and try again.",messageUr:"ماڈل اپ ڈیٹ نہیں ہو سکا۔ تازہ کر کے کوشش کریں۔"};
function refresh(id:string){revalidatePath("/seller/listings/"+id);revalidatePath("/listing/"+id);}
export async function requestModel(id:string,_state:ModelState,form:FormData):Promise<ModelState>{
 const session=await sellerSession();if(!session?.allowed)return denied;
 const listing=await ownListing(session.client,session.user.id,id),source=String(form.get("source")??"");
 if(!listing||listing.status==="archived"||!listing.photo_paths.includes(source)||form.get("consent")!=="yes")return {message:"Choose an original photo and confirm consent first.",messageUr:"اصل تصویر منتخب کر کے رضامندی دیں۔"};
 const {error}=await session.client.from("listing_3d_jobs").insert({listing_id:id,source_path:source,consent:true});
 if(error)return {message:"This photo already has a request, or another job is active.",messageUr:"اس تصویر کی درخواست موجود ہے یا دوسری درخواست جاری ہے۔"};
 refresh(id);return {message:"Added to the free generation queue.",messageUr:"مفت ماڈل کی قطار میں شامل ہو گیا۔",success:true};
}
export async function reviewModel(id:string,_state:ModelState,form:FormData):Promise<ModelState>{
 const session=await sellerSession();if(!session?.allowed)return denied;
 const listing=await ownListing(session.client,session.user.id,id),job=String(form.get("job")??""),approved=form.get("approved")==="yes";
 if(!listing||!isListingId(job))return failed;
 const {data,error}=await session.client.from("listing_3d_jobs").update({approved}).eq("id",job).eq("listing_id",id).eq("seller_id",session.user.id).eq("status","ready").select("id").maybeSingle();
 if(error||!data)return failed;
 refresh(id);return {message:approved?"Model approved. It becomes public only with a published listing.":"Model hidden from buyers.",messageUr:approved?"ماڈل منظور ہو گیا۔ شائع شدہ شے کے ساتھ عوامی ہوگا۔":"ماڈل خریداروں سے چھپا دیا گیا۔",success:true};
}
