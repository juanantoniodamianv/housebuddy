import Link from "next/link";

import type { ServiceCategory } from "@housebuddy/shared";

interface CategoryItem {
  slug: ServiceCategory;
  label: string;
  icon: string;
  description: string;
}

interface ServiceCategoryGridProps {
  categories: CategoryItem[];
  activeCategory?: ServiceCategory;
  className?: string;
}

export function ServiceCategoryGrid({
  categories,
  activeCategory,
  className = "",
}: ServiceCategoryGridProps) {
  return (
    <div
      role="list"
      className={[
        "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {categories.map((cat) => {
        const isActive = cat.slug === activeCategory;

        return (
          <Link
            key={cat.slug}
            href={`/services?category=${cat.slug}`}
            role="listitem"
            aria-current={isActive ? "page" : undefined}
            className={[
              "group flex flex-col gap-3 rounded-2xl border p-4 transition-all",
              "hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terra-400",
              isActive
                ? "border-terra-400 bg-terra-500/5"
                : "border-sand-300 bg-cream-50 hover:border-terra-400",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span
              className="text-2xl transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            >
              {cat.icon}
            </span>
            <div>
              <p
                className={[
                  "font-body text-sm font-medium",
                  isActive ? "text-terra-600" : "text-forest-800",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {cat.label}
              </p>
              <p className="mt-0.5 font-body text-xs text-forest-700/60">
                {cat.description}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
