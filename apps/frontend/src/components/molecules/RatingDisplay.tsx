import { Rating } from "../atoms/Rating";

interface RatingDisplayProps {
  value: number;
  count?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  className?: string;
}

export function RatingDisplay({
  value,
  count,
  size = "sm",
  showCount = true,
  className = "",
}: RatingDisplayProps) {
  return (
    <div
      className={["flex items-center gap-1.5", className].filter(Boolean).join(" ")}
    >
      <Rating value={value} size={size} />
      <span className="font-body text-sm font-medium text-forest-800">
        {value.toFixed(1)}
      </span>
      {showCount && count !== undefined && (
        <span className="font-body text-xs text-forest-700/60">
          ({count} {count === 1 ? "review" : "reviews"})
        </span>
      )}
    </div>
  );
}
