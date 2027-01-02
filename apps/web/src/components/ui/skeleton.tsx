import type { ComponentPropsWithoutRef } from "react";

export function Skeleton({ className, ...props }: Omit<ComponentPropsWithoutRef<"div">, "children">) {
  return <div {...props} aria-hidden="true" className={["ui-skeleton", className].filter(Boolean).join(" ")} />;
}
