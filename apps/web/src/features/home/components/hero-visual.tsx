"use client";

import { Check, Handbag, MapPin, Sparkle } from "@phosphor-icons/react";
import { motion } from "framer-motion";


export function HeroVisual() {
  return (
    <motion.div
      className="hero-visual"
      initial={false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-art">
        <div className="hero-art-topline">
          <span>OBJECTS WITH A SECOND STORY</span>
          <span>01 / 04</span>
        </div>
        <div className="hero-sun" />
        <div className="hero-art-orbit hero-art-orbit-one" />
        <div className="hero-art-orbit hero-art-orbit-two" />
        <div className="hero-product-mark">
          <Handbag aria-hidden="true" size={142} weight="duotone" />
        </div>
        <div className="hero-art-caption">
          <span>THE EVERYDAY ICON</span>
          <strong>Made to be found again.</strong>
        </div>
        <div className="floating-score">
          <span className="score-icon">
            <Sparkle aria-hidden="true" size={15} weight="duotone" />
          </span>
          <span>
            <small>AI CONDITION</small>
            <strong>9.4 <i>/ 10</i></strong>
          </span>
          <Check aria-hidden="true" className="score-check" size={16} weight="bold" />
        </div>
        <div className="floating-location">
          <MapPin aria-hidden="true" size={14} weight="fill" />
          Lahore, PK
        </div>
      </div>
      <div className="hero-visual-note">
        <span>NOT NEW. JUST NEW TO YOU.</span>
        <span>CURATED IN LAHORE ↗</span>
      </div>
    </motion.div>
  );
}
