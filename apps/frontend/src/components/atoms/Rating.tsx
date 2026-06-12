interface RatingProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
};

export function Rating({ value, max = 5, size = "md", className = "" }: RatingProps) {
  const clamped = Math.max(0, Math.min(value, max));

  return (
    <span
      className={["inline-flex items-center gap-0.5", sizeClasses[size], className]
        .filter(Boolean)
        .join(" ")}
      aria-label={`Rating: ${clamped.toFixed(1)} out of ${max}`}
      role="img"
    >
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.floor(clamped);
        const partial = !filled && i < clamped;
        const fillPercent = partial ? Math.round((clamped - Math.floor(clamped)) * 100) : 0;

        return (
          <span key={i} className="relative inline-block leading-none text-sand-300">
            ★
            {(filled || partial) && (
              <span
                className="absolute inset-0 overflow-hidden text-terra-400"
                style={partial ? { width: `${fillPercent}%` } : undefined}
              >
                ★
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
