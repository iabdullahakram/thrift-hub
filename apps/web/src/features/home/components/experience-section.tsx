"use client";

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
        <Badge tone="highlight">THE PRODUCT LAB</Badge>
        <h2 id="experience-title">Look closer.<br /><em>Buy with clarity.</em></h2>
        <p>Explore the photo-first experience and see how optional 3D visualization could help buyers understand a product before choosing it.</p>
        <PreviewModeToggle previewMode={previewMode} setPreviewMode={setPreviewMode} />
        <p className="experience-footnote">Research feature in development. This preview uses a photograph, not a working 3D model.</p>
      </div>
    </section>
  );
}
