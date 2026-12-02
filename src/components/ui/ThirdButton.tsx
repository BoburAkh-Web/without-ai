import type { ComponentProps } from "react";
import Spinner from "./Spinner";
import { cn } from "../../lib/cn";

type Variant = "prime" | "second" | "ghosty";
type Size = "light" | "medium" | "large";

type ThirdButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
};

const variantClasses: Record<Variant, string> = {
  prime: "bg-[#23aabb]",
  second: "bg-[#ece80d]",
  ghosty: "bg-[#07033f] text-white",
};

function ThirdButton({
  variant = "prime",
  disabled,
  loading,
  children,
  type,
  className,
  ...rest
}: ThirdButtonProps) {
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
      )}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export default ThirdButton;
