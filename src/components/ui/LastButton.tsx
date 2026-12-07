import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

type Variant = "bir" | "ikki" | "uch";
type Size = "kichik" | "orta" | "katta";
type Color = "white" | "black" | "gray";
type LastButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  color?: Color;
  loading?: boolean;
};

const variantClasses: Record<Variant, string> = {
  bir: "bg-[#123]",
  ikki: "bg-[#342]",
  uch: "bg-[#a21]",
};

const sizeClasses: Record<Size, string> = {
  kichik: "px-6 py-2",
  orta: "px-8 py-4",
  katta: "px-10 py-6",
};

const globalClasses: Record<Color, string> = {
  black: "black",
  white: "white",
  gray: "gray",
};
function LastButton({
  variant = "bir",
  size = "katta",
  loading,
  type = "button",
  color = "gray",
  children,
  disabled,
  ...rest
}: LastButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        globalClasses[color],
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export default LastButton;
