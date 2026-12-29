import { Handshake, Scan, ShieldCheck } from "@phosphor-icons/react";
export const trustSteps = [
  {
    number: "01",
    title: "AI Condition & Flaw Pins",
    description:
      "See the wear, zoom the details, and know exactly what you’re getting.",
    icon: Scan,
    accent: "step-blue",
  },
  {
    number: "02",
    title: "Guardrailed Bargaining",
    description:
      "Make a fair offer with clear limits. No awkward back-and-forth.",
    icon: Handshake,
    accent: "step-ochre",
  },
  {
    number: "03",
    title: "48h Escrow & QR Handover",
    description:
      "Your payment stays protected until your item is safely in hand.",
    icon: ShieldCheck,
    accent: "step-pine",
  },
];

export type TrustStep = (typeof trustSteps)[number];
