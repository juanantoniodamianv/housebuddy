import type { BookingStatus } from "@housebuddy/shared";

import { Badge } from "../atoms/Badge";

type BadgeVariant = "default" | "success" | "warning" | "error" | "info" | "category";

interface StatusBadgeProps {
  status: BookingStatus;
  className?: string;
}

const statusConfig: Record<BookingStatus, { label: string; variant: BadgeVariant }> = {
  pending: { label: "Pending", variant: "warning" },
  accepted: { label: "Accepted", variant: "info" },
  rejected: { label: "Rejected", variant: "error" },
  in_progress: { label: "In Progress", variant: "info" },
  completed: { label: "Completed", variant: "success" },
  cancelled: { label: "Cancelled", variant: "error" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, variant } = statusConfig[status];

  return (
    <Badge variant={variant} className={className}>
      {label}
    </Badge>
  );
}
