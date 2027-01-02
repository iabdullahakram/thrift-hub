import type { ComponentPropsWithRef } from "react";
import { buttonClassName, type ButtonAppearance } from "./button-variants";

type ButtonProps = ComponentPropsWithRef<"button"> & ButtonAppearance;

export function Button({
  variant = "primary",
  size = "default",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={buttonClassName(className)}
      data-variant={variant}
      data-size={size}
    />
  );
}
