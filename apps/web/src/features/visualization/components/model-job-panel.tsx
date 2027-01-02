"use client";
import { useActionState,useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import { Cube,ArrowClockwise,CheckCircle,Hourglass,WarningCircle } from "@phosphor-icons/react";
import { useLocale } from "@/features/locale/locale-provider";
import { Button } from "@/components/ui/button";
import { modelInitial,type ModelJob } from "../lib/types";
import { requestModel,reviewModel } from "../lib/actions";
import { ModelViewer } from "./model-viewer";

type Job=ModelJob&{url:string|null};
export function ModelJobPanel({id,title,photos,jobs,archived,error}:{id:string;title:string;photos:string[];jobs:Job[];archived:boolean;error:boolean}){
 const {t,locale}=useLocale(),router=useRouter();
 const [preview,setPreview]=useState<string|null>(null);
 const [previewReady,setPreviewReady]=useState<string|null>(null);
 const [requestState,request,pending]=useActionState(requestModel.bind(null,id),modelInitial);
 const [reviewState,review,reviewing]=useActionState(reviewModel.bind(null,id),modelInitial);
 const active=jobs.some(job=>job.status==="queued"||job.status==="running");
 const sources=photos.filter(photo=>!jobs.some(job=>job.source_path===photo));
 useEffect(()=>{if(!active)return;let count=0;const timer=window.setInterval(()=>{if(document.visibilityState==="visible"&&count++<18)router.refresh();},10000);return()=>clearInterval(timer);},[active,router]);
 const labels={queued:t("Waiting for free worker","مفت ورکر کا انتظار"),running:t("Generating model","ماڈل بنایا جا رہا ہے"),ready:t("Ready for review","جائزے کے لیے تیار"),failed:t("Generation unavailable","ماڈل نہیں بن سکا")};
 return <section id="studio-3d" className="studio-panel threed-panel">
  <div className="studio-panel-heading"><span className="studio-icon"><Cube size={26} weight="duotone"/></span><div><h2>{t("3D reconstruction lab","سہ جہتی ماڈل کی تجربہ گاہ")}</h2><p>{t("Give shoppers a new angle, without replacing original photos.","اصل تصاویر کے ساتھ خریدار کو نیا زاویہ دکھائیں۔")}</p></div></div>
  <div className="threed-flow"><span><CameraDot/> {t("Photo","تصویر")}</span><span aria-hidden="true">→</span><span><Cube size={18}/> {t("Generate","تیار کریں")}</span><span aria-hidden="true">→</span><span><CheckCircle size={18}/> {t("Review","جائزہ")}</span></div>
  {error&&<p role="alert">{t("3D jobs unavailable right now.","سہ جہتی درخواستیں ابھی دستیاب نہیں۔")}</p>}
  {!archived&&!active&&sources.length>0&&!error&&<form action={request} className="threed-request">
    <label className="auth-field"><span>{t("Original photo","اصل تصویر")}</span><select name="source">{sources.map(photo=><option key={photo} value={photo}>{t("Photo","تصویر")} {photos.indexOf(photo)+1}</option>)}</select></label>
    <label className="threed-consent"><input type="checkbox" name="consent" value="yes" required/><span>{t("I own this photo and allow sending a metadata-stripped copy to the free Hugging Face research provider. No people, private documents or sensitive details.","یہ میری تصویر ہے اور میں مفت تحقیقی فراہم کنندہ کو تصویر کی نقل بھیجنے کی اجازت دیتا ہوں۔ افراد، نجی دستاویزات یا حساس تفصیلات شامل نہ ہوں۔")}</span></label>
    <Button disabled={pending} type="submit" variant="highlight"><Cube size={20}/>{pending?t("Requesting…","درخواست جاری…"):t("Request free 3D","مفت سہ جہتی ماڈل کی درخواست")}</Button>
  </form>}
  {!photos.length&&<p className="studio-hint">{t("Upload an original product photo to unlock reconstruction.","ماڈل بنانے کے لیے اصل تصویر اپ لوڈ کریں۔")}</p>}
  {requestState.message&&<p role="status" className="auth-feedback" data-success={requestState.success}>{locale==="UR"?requestState.messageUr:requestState.message}</p>}
  {jobs.map(job=><article key={job.id} className="threed-job"><div className="threed-job-heading"><span>{job.status==="ready"?<CheckCircle size={22} weight="fill"/>:job.status==="failed"?<WarningCircle size={22}/>:<Hourglass size={22}/>}</span><div><strong>{labels[job.status]}</strong><small>{job.provider==="sf3d"?"Stable Fast 3D":"InstantMesh"} · {job.approved?t("Approved","منظور شدہ"):t("Private","نجی")}</small></div></div>
    {job.status==="queued"||job.status==="running"?<><div className="threed-indeterminate" role="status" aria-label={labels[job.status]}><span/></div><p>{t("Free capacity is limited. You can keep editing and publish photos while waiting.","مفت گنجائش محدود ہے۔ انتظار میں تصاویر کے ساتھ شائع کر سکتے ہیں۔")}</p><Button variant="toggle" type="button" onClick={()=>router.refresh()}><ArrowClockwise size={18}/>{t("Check status","حالت دیکھیں")}</Button></>:null}
    {job.status==="failed"&&<p>{t("The free provider or model validation did not complete. Keep 2D or contact the project operator for a verified export.","مفت فراہم کنندہ یا جانچ مکمل نہیں ہوئی۔ اصل تصاویر رکھیں یا آپریٹر سے رابطہ کریں۔")}</p>}
    {job.status==="ready"&&<><p>{((job.model_bytes??0)/1048576).toFixed(2)} MB · {(job.triangles??0).toLocaleString()} {t("triangles","مثلث")}</p>{job.url&&<Button variant="toggle" type="button" onClick={()=>{setPreviewReady(null);setPreview(preview===job.id?null:job.id);}}>{preview===job.id?t("Close preview","منظر بند کریں"):t("Inspect model","ماڈل دیکھیں")}</Button>}{preview===job.id&&job.url&&<ModelViewer src={job.url} title={title} onLoaded={()=>setPreviewReady(job.id)}/>}<form action={review}><input type="hidden" name="job" value={job.id}/><input type="hidden" name="approved" value={job.approved?"no":"yes"}/><Button disabled={reviewing||(!job.approved&&(archived||!photos.includes(job.source_path)||!job.url||previewReady!==job.id))} variant={job.approved?"toggle":"primary"} type="submit">{job.approved?t("Hide 3D","ماڈل چھپائیں"):t("Approve for marketplace","مارکیٹ کے لیے منظور کریں")}</Button></form></>}
  </article>)}
  {reviewState.message&&<p role="status" className="auth-feedback" data-success={reviewState.success}>{locale==="UR"?reviewState.messageUr:reviewState.message}</p>}
  <p className="catalog-note">{t("AI surfaces are approximations, not verified defects or dimensions. Only approved models are visible on published listings.","مصنوعی ذہانت کا منظر اندازہ ہے، تصدیق شدہ حالت یا پیمائش نہیں۔ صرف منظور شدہ ماڈل شائع شدہ اشیا پر دکھتے ہیں۔")}</p>
 </section>;
}
function CameraDot(){return <span className="threed-photo-dot" aria-hidden="true"/>}
