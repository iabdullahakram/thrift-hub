"use client";
import { Localized } from "@/features/locale/localized";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Cube, Scan } from "@phosphor-icons/react";
import type { PreviewMode } from "../types/preview-mode";

export function ExperiencePreview({ previewMode }: { previewMode: PreviewMode }) {
  const interactive = previewMode === "interactive";
  const reduced = useReducedMotion();
  return (
    <div className="experience-preview" data-mode={previewMode}>
      <motion.div className="lab-photo" animate={{ rotateY: interactive && !reduced ? -10 : 0, rotateX: interactive && !reduced ? 3 : 0 }} transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}>
        <Image src="/marketplace/headphones.jpg" alt="Concept product photograph of green headphones" fill sizes="(max-width: 640px) 90vw, 530px" className="editorial-image" />
      </motion.div>
      <div className="lab-preview-label">{interactive ? <Cube size={17} aria-hidden="true" /> : <Scan size={17} aria-hidden="true" />} <Localized en={interactive ? "3D concept · photo simulation" : "2D product photograph"} ur={interactive ? "سہ جہتی تصور · تصویری نقل" : "دو جہتی تصویر"}/></div>
      {interactive && <span className="lab-pin lab-pin-one"><Localized en="Example condition detail" ur="حالت کی مثال"/></span>}
      <p className="lab-caption" role="status"><Localized en={interactive ? "Visual simulation, not a generated 3D mesh." : "Original concept photo · inspect details."} ur={interactive ? "تصویری نقل، حقیقی سہ جہتی ماڈل نہیں۔" : "اصل نمونہ تصویر · تفصیلات دیکھیں۔"}/></p>
    </div>
  );
}
