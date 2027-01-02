"use client";
import { Localized } from "@/features/locale/localized";

import { useState } from "react";
import type { PreviewMode } from "../types/preview-mode";
import { PreviewModeToggle } from "./preview-mode-toggle";
import { ExperiencePreview } from "./experience-preview";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>("lite");
  return (
    <section className="experience-section" id="product-lab" aria-labelledby="experience-title">
      <ExperiencePreview previewMode={previewMode} />
      <div className="experience-copy">
        <Badge tone="highlight"><Localized en="THE PRODUCT LAB" ur="مصنوعات کی تجربہ گاہ"/></Badge>
        <h2 id="experience-title"><Localized en="Look closer." ur="قریب سے دیکھیں۔"/><br /><em><Localized en="Buy with clarity." ur="اطمینان سے خریدیں۔"/></em></h2>
        <p><Localized en="Explore the photo-first experience and see how optional 3D visualization could help buyers understand a product before choosing it." ur="تصاویر اور اختیاری سہ جہتی منظر سے شے کو سمجھیں۔"/></p>
        <PreviewModeToggle previewMode={previewMode} setPreviewMode={setPreviewMode} />
        <p className="experience-footnote"><Localized en="Research feature in development. This preview uses a photograph, not a working 3D model." ur="تحقیقی فیچر زیر تعمیر ہے۔ یہ تصویر ہے، فعال سہ جہتی ماڈل نہیں۔"/></p>
      </div>
    </section>
  );
}
