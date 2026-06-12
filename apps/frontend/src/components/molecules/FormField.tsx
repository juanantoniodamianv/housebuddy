import type { ReactNode } from "react";

import { Input } from "../atoms/Input";
import { Label } from "../atoms/Label";
import { Textarea } from "../atoms/Textarea";

interface BaseFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
}

interface InputFieldProps extends BaseFieldProps {
  as?: "input";
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}

interface TextareaFieldProps extends BaseFieldProps {
  as: "textarea";
  inputProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
}

type FormFieldProps = InputFieldProps | TextareaFieldProps;

export function FormField({
  id,
  label,
  error,
  hint,
  required,
  className = "",
  as = "input",
  inputProps,
}: FormFieldProps) {
  const hasError = Boolean(error);

  const field: ReactNode =
    as === "textarea" ? (
      <Textarea
        id={id}
        hasError={hasError}
        aria-describedby={
          [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
            .filter(Boolean)
            .join(" ") || undefined
        }
        {...(inputProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
      />
    ) : (
      <Input
        id={id}
        hasError={hasError}
        aria-describedby={
          [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
            .filter(Boolean)
            .join(" ") || undefined
        }
        {...(inputProps as React.InputHTMLAttributes<HTMLInputElement>)}
      />
    );

  return (
    <div className={["flex flex-col gap-1.5", className].filter(Boolean).join(" ")}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>

      {field}

      {hint && !error && (
        <p id={`${id}-hint`} className="font-body text-xs text-forest-700/60">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="font-body text-xs font-medium text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
