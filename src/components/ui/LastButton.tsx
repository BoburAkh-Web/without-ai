import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";

type Variant = "bir" | "ikki" | "uch";
type Size = "kichik" | "orta" | "katta";
type LastButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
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
function LastButton({
  variant = "bir",
  size = "katta",
  loading,
  type = "button",
  children,
  disabled,
  ...rest
}: LastButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button type={type} disabled={isDisabled} className={cn()} {...rest}>
      {children}
    </button>
  );
}

export default LastButton;
