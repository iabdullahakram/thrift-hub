"use client";
import { useActionState } from "react";
import { CheckCircle,Archive,ArrowUpRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/features/locale/locale-provider";
import { changeStatus } from "../lib/actions";
import { canPublish,emptyState,type Listing } from "../lib/listings";
export function ListingStatus({listing}:{listing:Listing}){
 const {t}=useLocale(),[state,action,pending]=useActionState(changeStatus.bind(null,listing.id),emptyState);
 return <section className="studio-panel studio-publish" id="studio-publish"><div className="studio-panel-heading"><span className="studio-icon"><CheckCircle size={24} weight="duotone"/></span><div><h2>{t("Publication","اشاعت")}</h2><p>{t("Control who can discover your listing.","طے کریں کہ آپ کی چیز کون دیکھ سکتا ہے۔")}</p></div></div>
 <span className="studio-status" data-status={listing.status}>{t(listing.status==="published"?"Published":listing.status==="archived"?"Archived":"Draft")}</span>
 <ul className="studio-checklist">{[[listing.photo_paths.length>0,t("At least one original photo","کم از کم ایک اصل تصویر")],[listing.description.trim().length>=10,t("Meaningful description","مناسب تفصیل")],[listing.condition_notes.trim().length>=3,t("Condition report","حالت کی رپورٹ")]].map(([ok,label])=><li key={String(label)} data-done={!!ok}><CheckCircle size={19}/>{label}</li>)}</ul>
 <form action={action} className="studio-status-actions">{listing.status==="archived"?<Button type="submit" name="status" value="draft" disabled={pending}>{t("Restore draft","مسودہ بحال کریں")}</Button>:<><Button type="submit" name="status" value={listing.status==="published"?"draft":"published"} disabled={pending||(listing.status==="draft"&&!canPublish(listing))}>{listing.status==="published"?t("Unpublish","اشاعت واپس لیں"):t("Publish listing","اشیا شائع کریں")} <ArrowUpRight size={18}/></Button><Button variant="toggle" type="submit" name="status" value="archived" disabled={pending}><Archive size={19}/>{t("Archive listing","محفوظ کر کے چھپائیں")}</Button></>}</form>
 {state.message&&<p className="auth-feedback" data-success={!!state.success} role={state.success?"status":"alert"}>{t(state.message)}</p>}<p className="studio-hint">{t("Archiving hides a listing without permanently deleting it. No real orders or payments yet.","محفوظ کرنا اشیا کو حذف کیے بغیر چھپاتا ہے۔ ابھی حقیقی آرڈر یا ادائیگی نہیں۔")}</p></section>
}
