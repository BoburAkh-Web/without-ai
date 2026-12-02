import type { ComponentProps } from "react";
import { cn } from "../../lib/cn";
import Spinner from "./Spinner";
import MyButton from "./MyButton";
import ThirdButton from "./ThirdButton";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";
type ButtonProps = ComponentProps<"button"> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
};

const variantClasses: Record<Variant, string> = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
  ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

// Record<Variant, string> = Taxminan quyidagi type’ga teng:👇
// type VariantClasses = {
//   primary: string
//   secondary: string
//   ghost: string
//   danger: string
// }

const sizeClasses: Record<Size, string> = {
  sm: "h-8  px-3 text-sm",
  md: "h-10 px-4 text-base",
  lg: "h-12 px-6 text-lg",
};

function Button({
  variant = "primary",
  size = "md",
  disabled,
  loading = false,
  type = "button",
  className,
  children,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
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

export default Button;

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Saqlash</Button>
      <Button variant="secondary" size="sm">
        Bekor qilish
      </Button>
      <Button variant="danger" loading>
        O'chirilmoqda
      </Button>
      <Button variant="ghost" disabled>
        Disabled
      </Button>
      <Button type="submit" onClick={() => console.log("bosildi")}>
        Yuborish
      </Button>
      <MyButton type="button" size="desktop">
        Salomlar
      </MyButton>
      <ThirdButton variant="prime">Hello</ThirdButton>
    </div>
  );
}
