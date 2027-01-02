import type { SupabaseClient } from "@supabase/supabase-js";
import type { Listing } from "@/features/seller/lib/listings";
import { modelJobs,signedModel } from "../lib/server";
import { ModelJobPanel } from "./model-job-panel";
export async function StudioModels({client,listing}:{client:SupabaseClient;listing:Listing}){
 const {jobs,error}=await modelJobs(client,listing.id);
 const withUrls=await Promise.all(jobs.map(async job=>({...job,url:await signedModel(client,job)})));
 return <ModelJobPanel id={listing.id} title={listing.title} photos={listing.photo_paths} jobs={withUrls} archived={listing.status==="archived"} error={error}/>;
}
