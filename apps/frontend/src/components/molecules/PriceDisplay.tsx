type PricingType = "hourly" | "fixed";

interface PriceDisplayProps {
  amount: number;
  currency?: string;
  pricingType: PricingType;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: { amount: "text-base", label: "text-xs" },
  md: { amount: "text-xl", label: "text-xs" },
  lg: { amount: "text-3xl", label: "text-sm" },
};

const currencySymbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  BRL: "R$",
  GBP: "£",
};

export function PriceDisplay({
  amount,
  currency = "USD",
  pricingType,
  size = "md",
  className = "",
}: PriceDisplayProps) {
  const symbol = currencySymbols[currency] ?? currency;
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return (
    <div
      className={["flex items-baseline gap-1", className].filter(Boolean).join(" ")}
    >
      <span
        className={[
          "font-display font-semibold text-forest-900",
          sizeClasses[size].amount,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {symbol}
        {formatted}
      </span>
      <span
        className={[
          "font-body text-forest-700/60",
          sizeClasses[size].label,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {pricingType === "hourly" ? "/ hr" : "fixed"}
      </span>
    </div>
  );
}
