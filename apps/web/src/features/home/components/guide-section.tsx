"use client";
import { Localized } from "@/features/locale/localized";

import { useEffect, useState } from "react";
import { ArrowUpRight, CaretDown, Compass, Camera, Handbag, MagnifyingGlass } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TOUR_EVENT } from "../data/tour-steps";

const guides = [
  { id: "buy", title: "Buy with confidence", icon: MagnifyingGlass, summary: "Compare the condition, check the size and ask for more product photos before deciding." },
  { id: "sell", title: "Sell with a little care", icon: Handbag, summary: "Photograph in natural light, describe any wear honestly, include dimensions and set a fair asking price." },
  { id: "condition", title: "Understand condition & 3D", icon: Camera, summary: "Always check the original photographs first. Future AI-generated 3D previews are optional visual aids, not proof of condition." },
] as const;

export function GuideSection() {
  const [expanded, setExpanded] = useState<string | null>("buy");
  const reduced = useReducedMotion();
  useEffect(() => {
    function openSellerGuide() { if (window.location.hash === "#guide-sell") setExpanded("sell"); }
    const frame = requestAnimationFrame(openSellerGuide);
    window.addEventListener("hashchange", openSellerGuide);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", openSellerGuide); };
  }, []);
  return (
    <section id="guides" className="guide-section" aria-labelledby="guide-title">
      <div className="guide-intro">
        <p className="eyebrow"><span className="eyebrow-line" /> <Localized en="THE GOOD GUIDE" ur="بہترین رہنمائی"/></p>
        <h2 id="guide-title"><Localized en="A little know-how." ur="تھوڑی سی معلومات۔"/><br /> <Localized en="A better find." ur="بہتر انتخاب۔"/></h2>
        <p><Localized en="New to Thrift Hub? Learn the small details that make buying and selling more confident." ur="تھرفٹ ہب پر نئے ہیں؟ اعتماد کے ساتھ خریدنے اور فروخت کرنے کے طریقے سیکھیں۔"/></p>
        <Button variant="highlight" onClick={() => window.dispatchEvent(new Event(TOUR_EVENT))}><Compass size={20} aria-hidden="true" /> <Localized en="Take the site tour" ur="ویب سائٹ کی رہنمائی دیکھیں"/> <ArrowUpRight data-motion="directional" size={16} aria-hidden="true" /></Button>
      </div>
      <div className="guide-list">
        {guides.map((guide) => {
          const open = expanded === guide.id;
          const Icon = guide.icon;
          return (
            <article id={`guide-${guide.id}`} className="guide-item" key={guide.id} data-open={open}>
              <h3><button type="button" aria-expanded={open} aria-controls={`guide-panel-${guide.id}`} onClick={() => setExpanded(open ? null : guide.id)}><span className="guide-icon"><Icon size={23} aria-hidden="true" weight="duotone" /></span><span><Localized en={guide.title}/></span><CaretDown className="guide-caret" aria-hidden="true" size={19} /></button></h3>
              <div id={`guide-panel-${guide.id}`}>
                <AnimatePresence initial={false}>
                  {open && <motion.div className="guide-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}><p><Localized en={guide.summary}/></p></motion.div>}
                </AnimatePresence>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
