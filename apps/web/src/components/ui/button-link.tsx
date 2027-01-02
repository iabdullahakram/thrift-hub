import type { ComponentPropsWithRef } from "react";
import {
  buttonClassName,
  type ButtonAppearance,
  type ButtonVariant,
} from "./button-variants";

type ButtonLinkProps = Omit<ComponentPropsWithRef<"a">, "href"> &
  Omit<ButtonAppearance, "variant"> & {
    href: string;
    variant?: Exclude<ButtonVariant, "toggle">;
  };

// Use native anchors for in-page destinations and external protocols.
export function ButtonLink({
  variant = "primary",
  size = "default",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...props}
      className={buttonClassName(className)}
      data-variant={variant}
      data-size={size}
    />
  );
}
