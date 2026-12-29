"use client";

import { useState } from "react";
import type { PreviewMode } from "../types/preview-mode";
import { PreviewModeToggle } from "./preview-mode-toggle";
import { ExperiencePreview } from "./experience-preview";

export function ExperienceSection() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>("lite");

  return (
    <section className="experience-section" aria-labelledby="experience-title">
      <div className="experience-copy">
        <p className="eyebrow eyebrow-light">
          <span className="eyebrow-line" />
          YOUR SPACE, YOUR WAY
        </p>
        <h2 id="experience-title">
          See the detail.
          <br />
          <em>Feel the difference.</em>
        </h2>
        <p>
          Browse light on any phone, or step into an interactive view when
          you want to get closer.
        </p>
        <PreviewModeToggle previewMode={previewMode} setPreviewMode={setPreviewMode} />
        <div className="experience-footnote">
          <span className="device-indicator" />
          {previewMode === "lite"
            ? "Optimised for every device"
            : "Turn it around. Check every angle."}
        </div>
      </div>
      <ExperiencePreview previewMode={previewMode} />
    </section>
  );
}
