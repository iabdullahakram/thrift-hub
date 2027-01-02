import type { ComponentPropsWithoutRef } from "react";

type StatusMessageProps = ComponentPropsWithoutRef<"p"> & {
  tone?: "neutral" | "success" | "error";
};

export function StatusMessage({ tone = "neutral", className, ...props }: StatusMessageProps) {
  return <p {...props} role={tone === "error" ? "alert" : "status"} data-tone={tone} className={["ui-status", className].filter(Boolean).join(" ")} />;
}
