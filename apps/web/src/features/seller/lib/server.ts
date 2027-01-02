import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { bucket, isListingId, type Listing } from "./listings";
import type { SupabaseClient } from "@supabase/supabase-js";
export async function sellerSession(){
 const client=await createClient();
 if(!client)return null;
 const {data:{user}}=await client.auth.getUser();
 if(!user||!user.email_confirmed_at)return null;
 const {data:profile}=await client.from("profiles").select("account_mode").eq("id",user.id).maybeSingle();
 return {client,user,allowed:profile?.account_mode==="seller"};
}
export async function requireSeller(){
 const session=await sellerSession();
 if(!session)redirect("/login");
 if(!session.allowed)redirect("/account");
 return session;
}
export async function ownListing(client:SupabaseClient,userId:string,id:string):Promise<Listing|null>{
 if(!isListingId(id))return null;
 const {data,error}=await client.from("listings").select("*").eq("id",id).eq("seller_id",userId).maybeSingle();
 return error?null:data as Listing|null;
}
export async function signPhotos(client:SupabaseClient,paths:string[]){
 if(!paths.length)return [];
 const {data,error}=await client.storage.from(bucket).createSignedUrls(paths,900);
 if(error||!data)return [];
 return data.map(row=>row.signedUrl||"");
}
