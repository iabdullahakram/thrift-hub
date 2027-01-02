"use client";
import { createElement,useEffect,useRef,useState } from "react";
import { ArrowsClockwise,Cube,WarningCircle,HandSwipeLeft } from "@phosphor-icons/react";
import { useLocale } from "@/features/locale/locale-provider";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
type ViewerElement=HTMLElement&{cameraOrbit:string;jumpCameraToGoal?:()=>void};
export function ModelViewer({src,title,onLoaded}:{src:string;title:string;onLoaded?:()=>void}){
 const {t}=useLocale(),reduced=useReducedMotion();
 const viewer=useRef<ViewerElement>(null);
 const loadedCallback=useRef(onLoaded);
 useEffect(()=>{loadedCallback.current=onLoaded;},[onLoaded]);
 const [status,setStatus]=useState<"loading"|"ready"|"error">("loading");
 const [progress,setProgress]=useState(0);
 const [rotate,setRotate]=useState(false);
 useEffect(()=>{
  const el=viewer.current;if(!el)return;
  let active=true;
  const load=()=>{if(active){setStatus("ready");loadedCallback.current?.();}};
  const error=()=>{if(active)setStatus("error");};
  const report=(event:Event)=>{const value=(event as CustomEvent<{totalProgress:number}>).detail?.totalProgress;if(active&&typeof value==="number")setProgress(Math.max(0,Math.min(100,Math.round(value*100))));};
  el.addEventListener("load",load);el.addEventListener("error",error);el.addEventListener("progress",report);
  const timeout=window.setTimeout(()=>{if(active)setStatus(value=>value==="loading"?"error":value)},45000);
  import("@google/model-viewer").then(()=>{if(active)el.setAttribute("src",src);}).catch(error);
  return()=>{active=false;clearTimeout(timeout);el.removeEventListener("load",load);el.removeEventListener("error",error);el.removeEventListener("progress",report);el.removeAttribute("src");};
 },[src]);
 useEffect(()=>{const el=viewer.current;if(!el)return;if(!reduced&&rotate)el.setAttribute("auto-rotate","");else el.removeAttribute("auto-rotate");},[rotate,reduced,status]);
 function reset(){const el=viewer.current;if(el){el.cameraOrbit="0deg 75deg auto";el.jumpCameraToGoal?.();}setRotate(false);}
 return <div className="threed-workbench" data-view-state={status}>
   <div className="threed-stage" aria-busy={status==="loading"}>
     {createElement("model-viewer",{ref:viewer,alt:t("AI-generated approximation of","مصنوعی ذہانت سے بنایا گیا اندازہ:")+" "+title,"camera-controls":"","touch-action":"pan-y","interaction-prompt":"none","shadow-intensity":"0.7","exposure":"1","camera-orbit":"0deg 75deg auto",tabIndex:0})}
     {status==="loading"&&<div className="threed-loading" role="status"><Cube size={38} weight="duotone"/><span>{t("Preparing interactive model…","انٹرایکٹو ماڈل تیار ہو رہا ہے…")}</span><div className="threed-progress" role="progressbar" aria-label={t("Model download","ماڈل ڈاؤن لوڈ")} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div style={{width:progress+"%"}}/></div></div>}
     {status==="error"&&<div className="threed-loading" role="alert"><WarningCircle size={36}/><strong>{t("3D preview unavailable","سہ جہتی منظر دستیاب نہیں")}</strong><span>{t("Return to the original photos or refresh to try again.","اصل تصاویر پر واپس جائیں یا دوبارہ کوشش کریں۔")}</span></div>}
   </div>
   <div className="threed-controls"><span><HandSwipeLeft size={19}/> {t("Drag to orbit · pinch to zoom","گھمانے کے لیے کھینچیں · زوم کریں")}</span><div><Button variant="toggle" size="compact" disabled={status!=="ready"} onClick={reset}><ArrowsClockwise size={17}/>{t("Reset","ری سیٹ")}</Button>{!reduced&&<Button variant="toggle" size="compact" disabled={status!=="ready"} aria-pressed={rotate} onClick={()=>setRotate(!rotate)}>{rotate?t("Pause","روکیں"):t("Auto rotate","خود گھمائیں")}</Button>}</div></div>
 </div>;
}
