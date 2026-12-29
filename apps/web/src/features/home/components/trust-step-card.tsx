"use client";

import { motion } from "framer-motion";
import type { TrustStep } from "../data/trust-steps";

export function TrustStepCard({ step, index }: { step: TrustStep; index: number }) {
  const StepIcon = step.icon;

  return (
    <motion.article
      className="trust-step"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
    >
      <div className="step-topline">
        <span>{step.number}</span>
        <span className="step-line" />
      </div>
      <div className={`step-icon ${step.accent}`}>
        <StepIcon aria-hidden="true" size={25} weight="duotone" />
      </div>
      <h3>{step.title}</h3>
      <p>{step.description}</p>
    </motion.article>
  );
}
