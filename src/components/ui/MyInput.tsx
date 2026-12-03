import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";

type InputProps = ComponentProps<"input"> & {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
};

function MyInput({
  label,
  error,
  helperText,
  leftIcon,
  id,
  className,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? helperText;
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {leftIcon}
          </span>
        )}
        <input
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={cn(
            "h-10 w-full rounded-lg border px-3 outline-none transition-colors focus:ring-2",
            leftIcon ? "pl-10" : undefined,
            error
              ? "border-red-500 focus:ring-red-200"
              : "border-gray-300 focus:border-blue-500 focus:ring-blue-200",
            className,
          )}
          type="text"
          id={inputId}
          {...rest}
        />
        {message && (
          <p
            id={messageId}
            className={cn("text-sm", error ? "text-red-600" : "text-gray-500")}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default MyInput;
