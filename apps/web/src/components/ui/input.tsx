import type { ComponentPropsWithRef } from "react";

type InputProps = ComponentPropsWithRef<"input"> & {
  appearance?: "default" | "embedded";
};

export function Input({ appearance = "default", className, ...props }: InputProps) {
  return <input {...props} data-appearance={appearance} className={["ui-input", className].filter(Boolean).join(" ")} />;
}
