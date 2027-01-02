import { Handshake, Scan, ShieldCheck } from "@phosphor-icons/react";
export const trustSteps = [
  {
    number: "01",
    title: "AI Condition & Flaw Pins",
    description:
      "A planned condition report will help you inspect wear alongside original photos.",
    icon: Scan,
    accent: "step-brand",
  },
  {
    number: "02",
    title: "Guardrailed Bargaining",
    description:
      "A planned offer flow will support fair, transparent negotiations.",
    icon: Handshake,
    accent: "step-accent-strong",
  },
  {
    number: "03",
    title: "Sandbox Escrow & Handover",
    description:
      "Explore a planned test-payment flow with handover confirmation.",
    icon: ShieldCheck,
    accent: "step-success",
  },
];

export type TrustStep = (typeof trustSteps)[number];
