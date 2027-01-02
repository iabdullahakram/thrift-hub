"use client";
import { Localized } from "@/features/locale/localized";

import { ClockCountdown, ShieldCheck } from "@phosphor-icons/react";
import { trustSteps } from "../data/trust-steps";
import { TrustStepCard } from "./trust-step-card";

export function TrustSection() {
  return (
    <section className="trust-section" id="trust" aria-labelledby="trust-title">
      <div className="trust-heading">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          <Localized en="LESS GUESSWORK. MORE GOOD." ur="کم اندازے، زیادہ اعتماد۔"/>
        </p>
        <h2 id="trust-title">
          <Localized en="Trust is part of" ur="اعتماد خریداری کا"/> <em><Localized en="the find." ur="حصہ ہے۔"/></em>
        </h2>
        <p className="trust-intro">
          <Localized en="Planned marketplace tools for clearer condition details, offers and test payments." ur="حالت کی تفصیلات، پیشکشوں اور آزمائشی ادائیگیوں کے مجوزہ اختیارات۔"/>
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
          <Localized en="Sandbox payment and handover features are planned, not live." ur="آزمائشی ادائیگی اور حوالگی ابھی مجوزہ ہیں۔"/>
        </span>
        <ClockCountdown aria-hidden="true" size={16} weight="regular" />
      </div>
    </section>
  );
}
