"use client";
import { useActionState } from "react";
import { CircleNotch, Check, Heart, ShoppingBag, ArrowRight } from "@phosphor-icons/react";
import { useLocale } from "@/features/locale/locale-provider";
import { changeItem, checkout, advanceOrder, type CommerceState } from "../lib/actions";
import { Button } from "@/components/ui/button";
const initial: CommerceState = { status:"idle" };
const labels: Record<string,[string,string]> = {
 save:["Save find","محفوظ کریں"], unsave:["Remove saved item","محفوظ شے ہٹائیں"], cart:["Add to bag","بیگ میں شامل کریں"],
 remove:["Remove","ہٹائیں"], quantity:["Update quantity","تعداد تبدیل کریں"], checkout:["Place demo order","نمونہ آرڈر دیں"],
 processing:["Accept order","آرڈر قبول کریں"], shipped:["Mark shipped","روانہ کریں"], completed:["Confirm receipt","وصولی کی تصدیق کریں"]
};
export function CommerceAction({intent,id,quantity,max,request,status}:{intent:string;id?:string;quantity?:number;max?:number;request?:string;status?:string}) {
 const {t}=useLocale();
 const [state,action,pending]=useActionState(intent==="checkout"?checkout:intent==="advance"?advanceOrder:changeItem,initial);
 const label=labels[status??intent]??labels.remove;
 return <form action={action} className="commerce-action">
  <input type="hidden" name="intent" value={intent}/>{id&&<input type="hidden" name="id" value={id}/>}
  {request&&<input type="hidden" name="request" value={request}/>}
  {status&&<input type="hidden" name="status" value={status}/>}
  {intent==="quantity"&&<label className="commerce-quantity"><span>{t("Quantity","تعداد")}</span><input type="number" name="quantity" min={1} max={max} defaultValue={quantity} required/></label>}
  <Button type="submit" disabled={pending}>{pending?<CircleNotch size={18} className="auth-spinner"/>:state.status==="ok"?<Check size={18}/>:intent==="save"?<Heart size={18}/>:intent==="cart"?<ShoppingBag size={18}/>:<ArrowRight size={18}/>} {t(...label)}</Button>
  {state.status==="ok"&&<small role="status">{t("Updated","تبدیل ہو گیا")}</small>}
  {state.status==="error"&&<small role="alert" className="auth-feedback">{t("Unable to update. Check availability and try again.","تبدیلی نہیں ہوئی۔ دستیابی چیک کریں۔")}</small>}
 </form>
}
