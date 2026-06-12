import Link from "next/link";

import { Avatar } from "../atoms/Avatar";
import { Badge } from "../atoms/Badge";
import { RatingDisplay } from "../molecules/RatingDisplay";

interface WorkerProfileCardProps {
  id: string;
  name: string;
  avatarUrl?: string | null;
  bio?: string;
  skills: string[];
  averageRating: number;
  totalReviews: number;
  isAvailable: boolean;
  serviceArea?: string;
  className?: string;
}

export function WorkerProfileCard({
  id,
  name,
  avatarUrl,
  bio,
  skills,
  averageRating,
  totalReviews,
  isAvailable,
  serviceArea,
  className = "",
}: WorkerProfileCardProps) {
  return (
    <article
      className={[
        "flex flex-col gap-4 rounded-2xl border border-sand-300 bg-cream-50 p-5",
        "transition-shadow hover:shadow-md",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar src={avatarUrl} name={name} size="lg" />
          <div>
            <h3 className="font-display text-lg font-semibold text-forest-900">{name}</h3>
            <RatingDisplay value={averageRating} count={totalReviews} size="sm" />
          </div>
        </div>

        <Badge variant={isAvailable ? "success" : "default"}>
          {isAvailable ? "Available" : "Busy"}
        </Badge>
      </div>

      {/* Bio */}
      {bio && (
        <p className="font-body text-sm text-forest-700/70 line-clamp-3">{bio}</p>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 5).map((skill) => (
            <Badge key={skill} variant="category">
              {skill}
            </Badge>
          ))}
          {skills.length > 5 && (
            <Badge variant="default">+{skills.length - 5} more</Badge>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-sand-300/60 pt-3">
        {serviceArea && (
          <p className="font-body text-xs text-forest-700/60">📍 {serviceArea}</p>
        )}
        <Link
          href={`/workers/${id}`}
          className="ml-auto rounded-xl bg-cream-200 px-4 py-1.5 font-body text-sm font-medium text-forest-800 transition-colors hover:bg-sand-300"
        >
          View profile
        </Link>
      </div>
    </article>
  );
}
