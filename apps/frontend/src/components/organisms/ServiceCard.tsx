import Image from "next/image";
import Link from "next/link";

import type { Service } from "@housebuddy/shared";

import { Badge } from "../atoms/Badge";
import { PriceDisplay } from "../molecules/PriceDisplay";
import { RatingDisplay } from "../molecules/RatingDisplay";
import { UserInfo } from "../molecules/UserInfo";

interface WorkerPreview {
  id: string;
  name: string;
  avatarUrl?: string | null;
  averageRating: number;
  totalReviews: number;
}

interface ServiceCardProps {
  service: Service;
  worker?: WorkerPreview;
  className?: string;
}

const categoryLabel: Record<Service["category"], string> = {
  cleaning: "Cleaning",
  plumbing: "Plumbing",
  electrical: "Electrical",
  painting: "Painting",
  gardening: "Gardening",
  moving: "Moving",
  carpentry: "Carpentry",
  other: "Other",
};

export function ServiceCard({ service, worker, className = "" }: ServiceCardProps) {
  const coverImage = service.images[0];

  return (
    <Link
      href={`/services/${service.id}`}
      className={[
        "group flex flex-col overflow-hidden rounded-2xl border border-sand-300 bg-cream-50",
        "transition-all hover:-translate-y-0.5 hover:border-terra-400 hover:shadow-lg",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Cover image */}
      <div className="relative h-44 w-full overflow-hidden bg-cream-200">
        {coverImage ? (
          <Image
            src={coverImage}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-sand-400">
            🏠
          </div>
        )}
        <div className="absolute left-3 top-3">
          <Badge variant="category">{categoryLabel[service.category]}</Badge>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-forest-900 line-clamp-2">
            {service.title}
          </h3>
          <p className="mt-1 font-body text-sm text-forest-700/70 line-clamp-2">
            {service.description}
          </p>
        </div>

        {/* Worker info */}
        {worker && (
          <div className="flex items-center justify-between border-t border-sand-300/60 pt-3">
            <UserInfo
              name={worker.name}
              role="worker"
              avatarUrl={worker.avatarUrl}
              size="sm"
            />
            <RatingDisplay
              value={worker.averageRating}
              count={worker.totalReviews}
              size="sm"
            />
          </div>
        )}

        {/* Price */}
        <div className="mt-auto">
          <PriceDisplay
            amount={service.price}
            currency={service.currency}
            pricingType={service.pricingType}
            size="md"
          />
        </div>
      </div>
    </Link>
  );
}
