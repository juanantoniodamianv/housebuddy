/**
 * Thin wrapper kept for backward compat.
 * Prefer importing ServiceCategoryGrid from @/components/organisms directly.
 */
import Link from "next/link";

interface ServiceCategoryCardProps {
  slug: string;
  label: string;
  icon: string;
  description: string;
}

export function ServiceCategoryCard({ slug, label, icon, description }: ServiceCategoryCardProps) {
  return (
    <Link
      href={`/services?category=${slug}`}
      className="group flex flex-col gap-3 rounded-2xl border border-sand-300 bg-cream-50 p-5 transition-all hover:-translate-y-0.5 hover:border-terra-400 hover:shadow-md"
    >
      <span className="text-2xl text-terra-500 transition-transform duration-200 group-hover:scale-110">
        {icon}
      </span>
      <div>
        <p className="font-body text-sm font-medium text-forest-800">{label}</p>
        <p className="mt-1 font-body text-xs text-forest-700/60">{description}</p>
      </div>
    </Link>
  );
}
