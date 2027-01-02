import type { SupabaseClient } from "@supabase/supabase-js";
import type { ModelJob } from "./types";
export async function modelJobs(client:SupabaseClient,id:string){
 const {data,error}=await client.from("listing_3d_jobs").select("id,listing_id,source_path,provider,status,approved,model_path,model_bytes,triangles,created_at,error_code").eq("listing_id",id).order("created_at",{ascending:false}).limit(12);
 return {jobs:(data??[]) as ModelJob[],error:!!error};
}
export async function signedModel(client:SupabaseClient,job:ModelJob){
 if(job.status!=="ready"||!job.model_path)return null;
 const {data,error}=await client.storage.from("listing-models").createSignedUrl(job.model_path,900);
 return error?null:data.signedUrl;
}
