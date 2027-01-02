"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion,useReducedMotion } from "framer-motion";
import { useLocale } from "@/features/locale/locale-provider";
export function PrimaryNav({authenticated=false}:{authenticated?:boolean}) {
 const path=usePathname(),reduced=useReducedMotion(),{t}=useLocale();
 const active=path==="/"?"discover":path.startsWith("/help")?"help":path==="/explore"||path.startsWith("/product/")||path.startsWith("/listing/")?"explore":"";
 return <nav className="primary-nav" aria-label="Main navigation">{[{id:"discover",label:"Discover",href:"/"},{id:"explore",label:"Explore",href:"/explore"},{id:"help",label:"Help",href:"/help"}].map(item=><Link id={item.id==="help"?"nav-help-target":item.id==="explore"&&!authenticated?"nav-category-target":undefined} key={item.id} href={item.href} aria-current={item.id===active?"page":undefined} className="primary-nav-link">{t(item.label)}{item.id===active&&<motion.span layoutId="primary-nav-marker" className="primary-nav-marker" transition={reduced?{duration:0}:{type:"spring",stiffness:390,damping:34}}/>}</Link>)}</nav>;
}
