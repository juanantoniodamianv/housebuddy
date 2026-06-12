import type { LabelHTMLAttributes } from "react";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({ required, children, className = "", ...props }: LabelProps) {
  return (
    <label
      className={[
        "inline-block font-body text-sm font-medium text-forest-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
      {required && (
        <span className="ml-0.5 text-terra-500" aria-hidden="true">
          *
        </span>
      )}
    </label>
  );
}
