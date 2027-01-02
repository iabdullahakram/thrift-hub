"use client";
import { useState,type ReactNode } from "react";
import { Camera,Cube } from "@phosphor-icons/react";
import { useLocale } from "@/features/locale/locale-provider";
import { ModelViewer } from "./model-viewer";
export function ModelMedia({children,src,title,provider}:{children:ReactNode;src:string;title:string;provider:string}){
 const [mode,setMode]=useState<"photo"|"model">("photo");
 const {t}=useLocale();
 return <section className="threed-media" id="product-3d"><div className="threed-switch" role="group" aria-label={t("Product view","شے کا منظر")}><button aria-pressed={mode==="photo"} onClick={()=>setMode("photo")}><Camera size={21}/>{t("Original photos","اصل تصاویر")}</button><button aria-pressed={mode==="model"} onClick={()=>setMode("model")}><Cube size={21} weight="duotone"/>{t("Explore 3D","سہ جہتی منظر")}</button></div>{mode==="photo"?children:<ModelViewer src={src} title={title}/>}<p className="threed-disclaimer"><Cube size={18}/>{t("AI-generated approximation","مصنوعی ذہانت کا اندازہ")} · {provider==="sf3d"?"Stable Fast 3D":"InstantMesh"}. {t("Original photos are the condition evidence.","حالت کا ثبوت اصل تصاویر ہیں۔")}</p></section>;
}
