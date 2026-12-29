"use client";

import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { motion } from "framer-motion";


export function HeroCopy() {
  return (
    <motion.div
      className="hero-copy"
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="eyebrow">
        <span className="eyebrow-line" />
        A NEW WAY TO FIND YOUR NEXT FAVOURITE
      </div>
      <h1 id="hero-title">
        Pre-loved in Lahore,
        <br />
        <em>verified by AI</em> &amp; protected by Escrow.
      </h1>
      <p className="hero-intro">
        The pieces with a past deserve a better way forward. Find yours,
        with every detail in the open.
      </p>
      <div className="hero-actions">
        <a className="button-primary" href="#drops">
          Explore Drops
          <ArrowUpRight
            aria-hidden="true"
            className="ms-1"
            size={17}
            weight="bold"
          />
        </a>
        <a className="button-secondary" href="#sell">
          Sell an Item
          <ArrowRight aria-hidden="true" size={16} weight="regular" />
        </a>
      </div>
      <div className="hero-proof">
        <span className="escrow-pill">
          <span className="pulse-dot" />
          48h Escrow Active
        </span>
        <span className="proof-caption">A little more peace of mind.</span>
      </div>
    </motion.div>
  );
}
