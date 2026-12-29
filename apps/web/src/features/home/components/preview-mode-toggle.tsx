"use client";

import { Cube, Scan } from "@phosphor-icons/react";
import type { PreviewMode } from "../types/preview-mode";

export function PreviewModeToggle({ previewMode, setPreviewMode }: { previewMode: PreviewMode; setPreviewMode: (mode: PreviewMode) => void }) {
  return (
    <div className="experience-toggle" aria-label="Choose item preview">
      <button
        aria-pressed={previewMode === "lite"}
        className={previewMode === "lite" ? "active" : ""}
        onClick={() => setPreviewMode("lite")}
        type="button"
      >
        <Scan aria-hidden="true" size={15} />
        Lite 2D
      </button>
      <button
        aria-pressed={previewMode === "interactive"}
        className={previewMode === "interactive" ? "active" : ""}
        onClick={() => setPreviewMode("interactive")}
        type="button"
      >
        <Cube aria-hidden="true" size={15} />
        Interactive 3D
      </button>
    </div>
  );
}
