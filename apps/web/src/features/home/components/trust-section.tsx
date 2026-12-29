"use client";

import { ClockCountdown, ShieldCheck } from "@phosphor-icons/react";
import { trustSteps } from "../data/trust-steps";
import { TrustStepCard } from "./trust-step-card";

export function TrustSection() {
  return (
    <section className="trust-section" id="trust" aria-labelledby="trust-title">
      <div className="trust-heading">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          LESS GUESSWORK. MORE GOOD.
        </p>
        <h2 id="trust-title">
          Trust is part of <em>the find.</em>
        </h2>
        <p className="trust-intro">
          Thoughtful tools at every step, so the only surprise is how much you
          love it.
        </p>
      </div>
      <div className="trust-steps">
        {trustSteps.map((step, index) => (
          <TrustStepCard key={step.number} step={step} index={index} />
        ))}
      </div>
      <div className="escrow-note">
        <ShieldCheck
          aria-hidden="true"
          className="me-1"
          size={17}
          weight="duotone"
        />
        <span className="ps-1 pe-1">
          Payment is released only after the handover is confirmed.
        </span>
        <ClockCountdown aria-hidden="true" size={16} weight="regular" />
      </div>
    </section>
  );
}
