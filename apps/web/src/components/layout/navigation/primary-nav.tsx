"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

export function PrimaryNav() {
  const path = usePathname();
  const reduced = useReducedMotion();
  const active = path === "/" ? "discover" : "explore";
  return <nav className="primary-nav" aria-label="Main navigation">
    {[{id:"discover",label:"Discover",href:"/"},{id:"explore",label:"Explore",href:"/explore"},{id:"guides",label:"Guides",href:"/#guides"}].map((item) => <Link key={item.id} href={item.href} aria-current={item.id === active ? "page" : undefined} className="primary-nav-link">{item.label}{item.id === active && <motion.span layoutId="primary-nav-marker" className="primary-nav-marker" transition={reduced ? {duration:0} : {type:"spring",stiffness:390,damping:34}} />}</Link>)}
  </nav>;
}
