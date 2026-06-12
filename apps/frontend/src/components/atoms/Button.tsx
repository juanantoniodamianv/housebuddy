import type { ButtonHTMLAttributes } from "react";

import { Spinner } from "./Spinner";

type Variant = "primary" | "secondary" | "ghost" | "destructive";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-terra-500 text-cream-50 hover:bg-terra-600 focus-visible:ring-terra-400 disabled:bg-terra-400/50",
  secondary:
    "bg-cream-200 text-forest-800 hover:bg-sand-300 focus-visible:ring-sand-400 disabled:bg-cream-200/50",
  ghost:
    "bg-transparent text-forest-700 hover:bg-cream-200 focus-visible:ring-sand-300 disabled:text-forest-700/40",
  destructive:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-400 disabled:bg-red-400/50",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-1.5 text-sm rounded-xl",
  md: "px-6 py-2.5 text-sm rounded-xl",
  lg: "px-8 py-3.5 text-base rounded-2xl",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  fullWidth = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled ?? isLoading}
      className={[
        "inline-flex items-center justify-center gap-2 font-body font-medium",
        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {isLoading && <Spinner size="sm" />}
      {children}
    </button>
  );
}
