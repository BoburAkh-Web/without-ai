import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import Spinner from "./Spinner";

type Variant = "first" | "second" | "third";
type Size = "phone" | "tablet" | "desktop";
type MyButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
};

const variantClasses: Record<Variant, string> = {
  first: "bg-pink-700 text-white",
  second: "bg-green-700 text-white",
  third: "bg-black text-white",
};

const sizeClasses: Record<Size, string> = {
  phone: "px-4 py-2",
  tablet: "px-5 py-2.5",
  desktop: "px-6 py-3",
};
function MyButton({
  variant = "first",
  size = "tablet",
  disabled,
  loading = false,
  type = "button",
  className,
  children,
  ...rest
}: MyButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button
      disabled={isDisabled}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export default MyButton;
