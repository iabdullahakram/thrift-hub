"use client";
import { useActionState,useState } from "react";
import { ArrowUpRight,CheckCircle,FloppyDisk,Info } from "@phosphor-icons/react";
import { useLocale } from "@/features/locale/locale-provider";
import { Button } from "@/components/ui/button";
import { categories,emptyState,type Listing } from "../lib/listings";
import { createListing,updateListing } from "../lib/actions";
export function ListingForm({listing}:{listing?:Listing}){
 const {t}=useLocale(),[condition,setCondition]=useState(listing?.condition??"new");
 const [state,action,pending]=useActionState(listing?updateListing.bind(null,listing.id):createListing,emptyState);
 return <form action={action} className="studio-form studio-panel" id="studio-details"><div className="studio-panel-heading"><span className="studio-icon"><FloppyDisk size={23} weight="duotone"/></span><div><h2>{t("Listing details","اشیا کی تفصیلات")}</h2><p>{t("Help buyers understand exactly what you are offering.","خریدار کو اپنی پیش کردہ چیز کی درست معلومات دیں۔")}</p></div></div>
 <label className="auth-field"><span>{t("Product title","مصنوع کا نام")}</span><input name="title" defaultValue={listing?.title} required minLength={3} maxLength={100} placeholder={t("e.g. Vintage leather jacket","مثلاً ونٹیج چمڑے کی جیکٹ")}/></label>
 <div className="studio-fields"><label className="auth-field"><span>{t("Category")}</span><select name="category" defaultValue={listing?.category??"apparel"}>{categories.map(c=><option key={c.id} value={c.id}>{t(c.label)}</option>)}</select></label><label className="auth-field"><span>{t("Condition","حالت")}</span><select name="condition" value={condition} onChange={e=>setCondition(e.target.value as "new"|"pre-loved")}><option value="new">{t("Brand new")}</option><option value="pre-loved">{t("Pre-loved")}</option></select></label></div>
 <label className="auth-field"><span>{t("Description","تفصیل")}</span><textarea name="description" defaultValue={listing?.description} rows={4} maxLength={2000} placeholder={t("Materials, measurements and useful details…","مواد، پیمائش اور مفید تفصیلات…")}/></label>
 <label className="auth-field"><span>{t("Condition report","حالت کی رپورٹ")}</span><textarea name="condition_notes" defaultValue={listing?.condition_notes} rows={3} maxLength={1000} placeholder={t("Describe wear, defects or unused condition honestly.","استعمال، نقص یا غیر استعمال شدہ حالت سچائی سے بتائیں۔")}/></label>
 <div className="studio-fields" id="studio-price"><label className="auth-field"><span>{t("Price (PKR)","قیمت (پاکستانی روپے)")}</span><input type="number" name="price_pkr" min={1} max={100000000} step={1} defaultValue={listing?.price_pkr} required placeholder="5000"/></label><label className="auth-field"><span>{t("Quantity","تعداد")}</span><input key={condition} type="number" name="stock" min={1} max={condition==="pre-loved"?1:1000} step={1} defaultValue={condition==="pre-loved"?1:listing?.stock??1} readOnly={condition==="pre-loved"} required/></label></div>
 <p className="studio-hint"><Info size={18}/>{t("Pre-loved finds are unique; new products can have multiple units. Prices are in PKR.","استعمال شدہ اشیا منفرد ہیں؛ نئی اشیا کی تعداد زیادہ ہو سکتی ہے۔ قیمت پاکستانی روپے میں ہے۔")}</p>
 {state.message&&<p className="auth-feedback" data-success={!!state.success} role={state.success?"status":"alert"}>{state.success&&<CheckCircle size={18}/>} {t(state.message)}</p>}
 <Button disabled={pending||listing?.status==="archived"} type="submit">{pending?t("Saving…","محفوظ ہو رہا ہے…"):listing?t("Save changes","تبدیلیاں محفوظ کریں"):t("Create private draft","نجی مسودہ بنائیں")} <ArrowUpRight size={18}/></Button></form>
}
