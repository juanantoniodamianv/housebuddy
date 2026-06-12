import type { TextareaHTMLAttributes } from "react";
import { forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ hasError = false, className = "", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={props.rows ?? 4}
        className={[
          "w-full resize-y rounded-xl border bg-cream-50 px-4 py-2.5 font-body text-sm text-forest-900",
          "outline-none transition-colors placeholder:text-forest-700/40",
          "focus:border-terra-400 focus:ring-2 focus:ring-terra-400/20",
          "disabled:cursor-not-allowed disabled:bg-cream-200 disabled:text-forest-700/50",
          hasError
            ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
            : "border-sand-300",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";
