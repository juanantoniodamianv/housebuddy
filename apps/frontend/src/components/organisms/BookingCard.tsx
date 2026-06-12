import type { Booking } from "@housebuddy/shared";

import { Button } from "../atoms/Button";
import { PriceDisplay } from "../molecules/PriceDisplay";
import { StatusBadge } from "../molecules/StatusBadge";
import { UserInfo } from "../molecules/UserInfo";

interface Participant {
  name: string;
  avatarUrl?: string | null;
  role: "client" | "worker";
}

interface BookingCardProps {
  booking: Booking;
  currentUserRole: "client" | "worker";
  participant?: Participant;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
  onCancel?: (id: string) => void;
  onComplete?: (id: string) => void;
  isActionLoading?: boolean;
  className?: string;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

export function BookingCard({
  booking,
  currentUserRole,
  participant,
  onAccept,
  onReject,
  onCancel,
  onComplete,
  isActionLoading = false,
  className = "",
}: BookingCardProps) {
  const scheduledDate = new Date(booking.scheduledAt);

  return (
    <article
      className={[
        "flex flex-col gap-4 rounded-2xl border border-sand-300 bg-cream-50 p-5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-body text-xs font-medium uppercase tracking-wider text-forest-700/50">
            Booking #{booking.id.slice(-6).toUpperCase()}
          </p>
          <p className="mt-0.5 font-body text-sm font-medium text-forest-800">
            {dateFormatter.format(scheduledDate)}
          </p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      {/* Participant */}
      {participant && (
        <UserInfo
          name={participant.name}
          role={participant.role}
          avatarUrl={participant.avatarUrl}
          subtitle={currentUserRole === "client" ? "Your worker" : "Your client"}
          size="sm"
        />
      )}

      {/* Address & notes */}
      <div className="rounded-xl border border-sand-300/60 bg-cream-100 p-3">
        <p className="font-body text-xs text-forest-700/60">📍 {booking.address}</p>
        {booking.notes && (
          <p className="mt-1 font-body text-xs text-forest-700/60 line-clamp-2">
            💬 {booking.notes}
          </p>
        )}
      </div>

      {/* Price */}
      <PriceDisplay
        amount={booking.totalPrice}
        currency={booking.currency}
        pricingType="fixed"
        size="sm"
      />

      {/* Actions */}
      <div className="flex flex-wrap gap-2 border-t border-sand-300/60 pt-3">
        {currentUserRole === "worker" && booking.status === "pending" && (
          <>
            <Button
              size="sm"
              onClick={() => onAccept?.(booking.id)}
              isLoading={isActionLoading}
            >
              Accept
            </Button>
            <Button
              size="sm"
              variant="destructive"
              onClick={() => onReject?.(booking.id)}
              isLoading={isActionLoading}
            >
              Reject
            </Button>
          </>
        )}

        {currentUserRole === "worker" && booking.status === "accepted" && (
          <Button
            size="sm"
            onClick={() => onComplete?.(booking.id)}
            isLoading={isActionLoading}
          >
            Mark complete
          </Button>
        )}

        {currentUserRole === "client" &&
          (booking.status === "pending" || booking.status === "accepted") && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onCancel?.(booking.id)}
              isLoading={isActionLoading}
            >
              Cancel booking
            </Button>
          )}
      </div>
    </article>
  );
}
