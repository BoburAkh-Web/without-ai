import { useId, type ComponentProps, type ReactNode } from "react";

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
  const generatedIdTwo = useId();
  console.log(generatedId, generatedIdTwo);

  return <input />;
}

export default MyInput;
