"use client";
import { useEffect,useId,useRef,useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MagnifyingGlass,ArrowUpRight,BookOpen,X,Sparkle,Camera } from "@phosphor-icons/react";
import { AnimatePresence,motion,useReducedMotion } from "framer-motion";
import { products } from "@/features/marketplace/data/sample-products";
import { useLocale } from "@/features/locale/locale-provider";

export function GlobalSearch() {
 const {t}=useLocale(),router=useRouter(),reduced=useReducedMotion(),id=useId();
 const [query,setQuery]=useState(""),[open,setOpen]=useState(false);
 const root=useRef<HTMLDivElement>(null),input=useRef<HTMLInputElement>(null);
 const term=query.trim().toLowerCase();
 const results=products.filter(p=>[p.name,p.kind,p.seller,p.condition,p.price].some(v=>v.toLowerCase().includes(term))).slice(0,4);
 const searchHref=term?"/explore?q="+encodeURIComponent(query.trim().slice(0,100)):"/explore";
 useEffect(()=>{function key(e:KeyboardEvent){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();input.current?.focus()}else if(e.key==="Escape"){setOpen(false);input.current?.blur()}}function outside(e:PointerEvent){if(!root.current?.contains(e.target as Node))setOpen(false)}window.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);return()=>{window.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside)}},[]);
 return <div className="global-search" ref={root} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
  <form className="ui-input-shell nav-search-form" action="/explore" onSubmit={e=>{e.preventDefault();setOpen(false);input.current?.blur();router.push(searchHref)}}>
   <MagnifyingGlass size={19} aria-hidden="true" className="text-brand"/><input ref={input} name="q" type="search" value={query} maxLength={100} placeholder={t("Find something good...")} aria-label="Global search" aria-controls={open?id:undefined} onFocus={()=>setOpen(true)} onChange={e=>{setQuery(e.target.value);setOpen(true)}}/>
   {query?<button type="button" className="search-clear" aria-label="Clear search" onClick={()=>{setQuery("");input.current?.focus()}}><X size={18}/></button>:<kbd className="search-key">Ctrl K</kbd>}
   <button type="submit" className="nav-search-submit" aria-label="Search marketplace"><ArrowUpRight size={22} weight="bold" aria-hidden="true"/></button>
  </form>
  <AnimatePresence>{open&&<motion.div id={id} className="nav-search-results search-discovery" initial={{opacity:0,y:reduced?0:6}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:4}} transition={{duration:reduced?0:.18}}>
    {!term&&<div className="search-paths"><p>{t("Start with a collection","مجموعے سے آغاز کریں")}</p><div><Link href="/explore?condition=new" onClick={()=>setOpen(false)}><Sparkle size={18}/>{t("Brand new")}</Link><Link href="/explore?condition=pre-loved" onClick={()=>setOpen(false)}>{t("Pre-loved")}</Link><Link href="/help" onClick={()=>setOpen(false)}><BookOpen size={18}/>{t("Help centre")}</Link></div></div>}
    <div className="search-results-heading"><strong>{term?t("Matching finds","ملتی جلتی اشیاء"):t("Explore sample finds","نمونہ اشیاء دیکھیں")}</strong><span>{results.length}</span></div>
    <ul className="search-photo-list">{results.map(p=><li key={p.id}><Link href={"/product/"+p.id} onClick={()=>setOpen(false)}><span className="search-thumb"><Image src={p.image} alt="" fill sizes="52px"/></span><span><strong>{p.name}</strong><small>{t(p.kind)} · {p.condition==="new"?t("New"):t("Pre-loved")}</small></span><span className="search-result-price">PKR {p.price}<ArrowUpRight size={16}/></span></Link></li>)}</ul>
    {!results.length&&<p className="search-no-results">{t("No matching sample listings. Try another search.","نمونہ اشیاء نہیں ملیں۔ دوبارہ تلاش کریں۔")}</p>}
    <Link className="search-all" href={searchHref} onClick={()=>setOpen(false)}>{t("View catalog results","تمام نتائج دیکھیں")}<ArrowUpRight size={19}/></Link>
    <div className="search-coming"><Camera size={18} aria-hidden="true"/>{t("Visual search · Coming soon","تصویر سے تلاش · جلد دستیاب")}</div>
  </motion.div>}</AnimatePresence>
 </div>;
}
