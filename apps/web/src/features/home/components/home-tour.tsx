"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Compass, X } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/features/locale/locale-provider";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { TOUR_EVENT, TOUR_STORAGE_KEY, guideStepsForPath, type GuideStep } from "../data/tour-steps";

type TourMode = "closed" | "welcome" | "tour";
type Position = {left:number;top:number;arrow:number;side:"above"|"below"};

function resolve(step:GuideStep) {
  for(const target of [step.target,step.fallback]){
    if(!target)continue;
    const el=document.getElementById(target)??document.querySelector<HTMLElement>(target);
    if(el&&el.getClientRects().length&&el.getBoundingClientRect().width&&el.getBoundingClientRect().height)return el;
  }
  return null;
}

export function HomeTour() {
  const {t,locale}=useLocale();
  const path=usePathname();
  const [mode,setMode]=useState<TourMode>("closed");
  const [steps,setSteps]=useState<GuideStep[]>([]);
  const [step,setStep]=useState(0);
  const [position,setPosition]=useState<Position|null>(null);
  const reduced=useReducedMotion();
  const panel=useRef<HTMLDivElement>(null);
  const restoreFocus=useRef(false);
  const current=steps[step];
  const launcherRef=useCallback((node:HTMLButtonElement|null)=>{if(node&&restoreFocus.current){node.focus({preventScroll:true});restoreFocus.current=false;}},[]);
  const start=useCallback(()=>{
    const available=guideStepsForPath(path).filter(item=>resolve(item));
    if(!available.length)return;
    setSteps(available);setStep(0);setPosition(null);setMode("tour");
  },[path]);
  const dismiss=useCallback(()=>{
    try{localStorage.setItem(TOUR_STORAGE_KEY,"seen");}catch{}
    restoreFocus.current=true;setMode("closed");
  },[]);
  useEffect(()=>{
    const frame=requestAnimationFrame(()=>{let seen=false;try{seen=localStorage.getItem(TOUR_STORAGE_KEY)==="seen";}catch{}setMode(path==="/"&&!seen?"welcome":"closed");});
    window.addEventListener(TOUR_EVENT,start);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener(TOUR_EVENT,start);};
  },[path,start]);
  useEffect(()=>{
    if(mode!=="tour"||!current)return;
    const el=resolve(current);if(!el)return;
    el.dataset.tourHighlight="true";
    el.scrollIntoView({block:"center",behavior:reduced?"instant":"smooth"});
    let frame=0;
    function measure(){
      if(!el)return; if(!panel.current){frame=requestAnimationFrame(measure);return;}
      observer.observe(panel.current); const r=el.getBoundingClientRect(), box=panel.current.getBoundingClientRect();
      const w=window.innerWidth,h=window.innerHeight,gap=13;
      const center=Math.max(16,Math.min(w-16,r.left+r.width/2));
      const left=Math.max(10,Math.min(w-box.width-10,center-box.width/2));
      const below=h-r.bottom>=box.height+gap+10;
      const above=r.top>=box.height+gap+10;
      const side:Position["side"]=below||(!above&&h-r.bottom>=r.top)?"below":"above";
      const raw=side==="below"?r.bottom+gap:r.top-box.height-gap;
      const top=Math.max(10,Math.min(h-box.height-10,raw));
      setPosition(old=>old&&old.left===left&&old.top===top&&old.side===side&&old.arrow===center-left?old:{left,top,side,arrow:Math.max(18,Math.min(box.width-18,center-left))});
    }
    function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(measure);}
    const observer=new ResizeObserver(schedule);observer.observe(el);if(panel.current)observer.observe(panel.current);
    window.addEventListener("scroll",schedule,true);window.addEventListener("resize",schedule);
    schedule();
    return()=>{delete el.dataset.tourHighlight;cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener("scroll",schedule,true);window.removeEventListener("resize",schedule);};
  },[mode,current,reduced,locale]);
  useEffect(()=>{if(mode==="closed")return;const key=(event:KeyboardEvent)=>{if(event.key==="Escape")dismiss();};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key);},[mode,dismiss]);
  const anchored=mode==="tour"&&!!current;
  const style:CSSProperties|undefined=anchored?{left:position?.left??10,top:position?.top??10,visibility:position?"visible":"hidden",["--tour-arrow-x" as string]:position?position.arrow+"px":"50%"}:undefined;
  return <aside className="home-tour" data-anchored={anchored} data-side={position?.side} style={style} aria-label={t("Site tour")}>
    <AnimatePresence initial={false} mode="wait">
      {mode==="closed"?<motion.button key="launcher" ref={launcherRef} type="button" className="tour-launcher" onClick={start} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><Compass size={21} aria-hidden="true"/>{t("Site tour")}</motion.button>:
       <motion.div key="panel" ref={panel} className="tour-panel" initial={{opacity:0,y:reduced?0:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduced?0:.2}}>
        <div className="tour-topline"><span><Compass size={20} weight="duotone" aria-hidden="true"/>{mode==="welcome"?t("First time here?","پہلی بار یہاں آئے ہیں؟"):t("Site tour")+" · "+(step+1)+"/"+steps.length}</span><IconButton aria-label={t("Dismiss site tour","رہنمائی بند کریں")} onClick={dismiss}><X size={17}/></IconButton></div>
        {anchored&&<div role="progressbar" aria-label={t("Site tour progress","رہنمائی کی پیش رفت")} aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={step+1} className="tour-progress"><span style={{width:((step+1)/steps.length*100)+"%"}}/></div>}
        <div aria-live="polite"><AnimatePresence initial={false} mode="wait"><motion.div className="tour-copy" key={anchored?current.target:"welcome"} initial={{opacity:0,x:reduced?0:5}} animate={{opacity:1,x:0}} exit={{opacity:0}} transition={{duration:reduced?0:.15}}><h2>{anchored?t(current.title,current.titleUr):t("Welcome to Thrift Hub.","تھرفٹ ہب میں خوش آمدید۔")}</h2><p>{anchored?t(current.detail,current.detailUr):t("Take a quick tour to see where everything is — or explore at your own pace.","اہم اختیارات کی رہنمائی دیکھیں یا اپنی رفتار سے دریافت کریں۔")}</p></motion.div></AnimatePresence></div>
        <div className="tour-actions">{mode==="welcome"?<><button type="button" className="tour-text-button" onClick={dismiss}>{t("Not now")}</button><Button onClick={start}>{t("Start tour")} <ArrowRight size={16}/></Button></>:<><button type="button" className="tour-text-button" disabled={step===0} onClick={()=>setStep(value=>value-1)}><ArrowLeft size={16}/>{t("Back")}</button><Button onClick={()=>step===steps.length-1?dismiss():setStep(value=>value+1)}>{step===steps.length-1?t("Finish"):t("Next")} <ArrowRight size={16}/></Button></>}</div>
      </motion.div>}
    </AnimatePresence>
  </aside>;
}
