export type ButtonVariant = "primary" | "highlight" | "dark" | "toggle";
export type ButtonSize = "default" | "compact";

export type ButtonAppearance = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function buttonClassName(className?: string) {
  return ["ui-button", className].filter(Boolean).join(" ");
}
