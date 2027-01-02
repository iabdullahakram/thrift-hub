"use client";

import { Cube, Scan } from "@phosphor-icons/react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import type { PreviewMode } from "../types/preview-mode";

export function PreviewModeToggle({ previewMode, setPreviewMode }: { previewMode: PreviewMode; setPreviewMode: (mode: PreviewMode) => void }) {
  return (
    <SegmentedControl<PreviewMode> label="Choose item preview" tone="dark" value={previewMode} onChange={setPreviewMode} options={[
      { value: "lite", label: <><Scan size={17} aria-hidden="true" /> Photo view</> },
      { value: "interactive", label: <><Cube size={17} aria-hidden="true" /> 3D concept</> },
    ]} />
  );
}
