"use client";
import { Localized } from "@/features/locale/localized";

import { motion, useReducedMotion } from "framer-motion";
import type { TrustStep } from "../data/trust-steps";

export function TrustStepCard({ step, index }: { step: TrustStep; index: number }) {
  const StepIcon = step.icon;
  const reduced = useReducedMotion();

  return (
    <motion.article
      className="trust-step"
      initial={reduced ? false : { opacity: .85, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : .32, delay: reduced ? 0 : index * .04 }}
    >
      <div className="step-topline">
        <span>{step.number}</span>
        <span className="step-line" />
      </div>
      <div className={`step-icon ${step.accent}`}>
        <StepIcon aria-hidden="true" size={25} weight="duotone" />
      </div>
      <h3><Localized en={step.title}/></h3>
      <p><Localized en={step.description}/></p>
    </motion.article>
  );
}
