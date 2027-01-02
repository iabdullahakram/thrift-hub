import type { ComponentPropsWithRef } from "react";

export function Card({ className, ...props }: ComponentPropsWithRef<"article">) {
  return <article {...props} className={["ui-card", className].filter(Boolean).join(" ")} />;
}
