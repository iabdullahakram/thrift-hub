import type { ComponentPropsWithRef } from "react";

type IconButtonProps = ComponentPropsWithRef<"button"> & { "aria-label": string };

export function IconButton({ className, type = "button", ...props }: IconButtonProps) {
  return <button {...props} type={type} className={["ui-icon-button", className].filter(Boolean).join(" ")} />;
}
