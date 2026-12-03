import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import MyInput from "./MyInput";

type InputProps = ComponentProps<"input"> & {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
};

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  id,
  className,
  ...rest
}: InputProps) {
  // useId har bir Input uchun noyob id beradi (label bilan bog'lash uchun)
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? helperText; // error bo'lsa error, bo'lmasa helperText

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
          id={inputId}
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
          {...rest}
        />
      </div>

      {message && (
        <p
          id={messageId}
          className={cn("text-sm", error ? "text-red-600" : "text-gray-500")}
        >
          {message}
        </p>
      )}
    </div>
  );
}

// Ishlatish:
export function InputDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Input
        label="Ism"
        placeholder="Ismingiz"
        helperText="Pasportdagidek yozing"
      />
      <Input label="Email" type="email" error="bu email avval ishlatilingan" />
      <Input label="Qidiruv" leftIcon="🔍" placeholder="Qidirish..." />
      <MyInput
        label="fullName"
        placeholder="write your fullname"
        helperText="input fullname"
        error="please input your name here"
        leftIcon="😎"
      />
    </div>
  );
}
