import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";

type SecondInputProps = ComponentProps<"input"> & {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
};

function SecondInput({
  label,
  error,
  helperText,
  className,
  id,
  leftIcon,
  ...rest
}: SecondInputProps) {
  const generatedSecondId = useId();
  const inputId = id ?? generatedSecondId;
  const messageId = `${inputId}-message`;
  const message = error ?? helperText;
  return (
    <div>
      {label && <label htmlFor={inputId}>{label}</label>}
      <div>
        {leftIcon && <span>{leftIcon}</span>}
        <input
          type="text"
          {...rest}
          className={cn(error ? "border-amber-700" : undefined, className)}
        />
        {message && (
          <p
            id={messageId}
            className={cn(
              `text-sm ${error ? "text-red-700" : "text-gray-600"}`,
            )}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default SecondInput;
