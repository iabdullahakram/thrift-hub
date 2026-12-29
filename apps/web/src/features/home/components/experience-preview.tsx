"use client";

import { Handbag, QrCode } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import type { PreviewMode } from "../types/preview-mode";

export function ExperiencePreview({ previewMode }: { previewMode: PreviewMode }) {
  return (
    <div
      className={`experience-preview ${
        previewMode === "interactive" ? "is-interactive" : ""
      }`}
      aria-live="polite"
    >
      <div className="preview-toolbar">
        <span className="preview-window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>ITEM VIEWER / 01</span>
        <span className="preview-zoom">↗</span>
      </div>
      <motion.div
        animate={
          previewMode === "interactive"
            ? { rotateY: -18, rotateX: 4, scale: 1.04 }
            : { rotateY: 0, rotateX: 0, scale: 1 }
        }
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        className="preview-object"
      >
        <Handbag aria-hidden="true" size={150} weight="duotone" />
      </motion.div>
      <div className="preview-flaw-pin pin-one">
        <span />
        <small>Soft patina</small>
      </div>
      <div className="preview-flaw-pin pin-two">
        <span />
        <small>Stitching intact</small>
      </div>
      <div className="preview-bottom">
        <span>
          <span className="preview-green-dot" />
          CONDITION PIN 02
        </span>
        <span>
          <QrCode aria-hidden="true" size={15} />
          DETAILS
        </span>
      </div>
      <div className="preview-caption">
        {previewMode === "lite" ? "A clear view, without the wait." : "A little closer, from every side."}
      </div>
    </div>
  );
}
