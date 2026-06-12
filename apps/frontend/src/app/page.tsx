import Link from "next/link";

import type { ServiceCategory } from "@housebuddy/shared";

import { Navbar } from "@/components/layout/Navbar";
import { HeroSearch } from "@/components/ui/HeroSearch";
import { ServiceCategoryGrid } from "@/components/organisms/ServiceCategoryGrid";

const CATEGORIES: Array<{
  slug: ServiceCategory;
  label: string;
  icon: string;
  description: string;
}> = [
  { slug: "cleaning", label: "Cleaning", icon: "✦", description: "Deep cleans, regular upkeep" },
  { slug: "plumbing", label: "Plumbing", icon: "◈", description: "Leaks, installs & more" },
  { slug: "electrical", label: "Electrical", icon: "◎", description: "Safe, certified work" },
  { slug: "painting", label: "Painting", icon: "◐", description: "Interior & exterior" },
  { slug: "gardening", label: "Gardening", icon: "◉", description: "Yards, pruning, planting" },
  { slug: "moving", label: "Moving", icon: "◫", description: "Local & long-distance" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-800 px-6 py-32 text-cream-50">
        <div
          aria-hidden
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 60%, #c2714f 0%, transparent 50%), radial-gradient(circle at 80% 20%, #d9c9a8 0%, transparent 50%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="mb-4 font-body text-sm font-medium uppercase tracking-[0.2em] text-sand-300">
            Your neighborhood, taken care of
          </p>
          <h1 className="mb-6 font-display text-5xl font-bold leading-tight text-balance md:text-7xl">
            Home services,
            <br />
            <em className="font-normal text-terra-400">done right.</em>
          </h1>
          <p className="mx-auto mb-12 max-w-xl font-body text-lg font-light text-cream-200/80">
            Find trusted local professionals for every task around the house. Transparent pricing,
            real reviews, guaranteed quality.
          </p>
          <HeroSearch />
        </div>
      </section>

      {/* Categories */}
      <section className="bg-cream-100 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-3 font-display text-4xl font-semibold text-forest-900">
            What do you need?
          </h2>
          <p className="mb-12 font-body text-sand-500">
            Browse by service category and find the right professional.
          </p>
          <ServiceCategoryGrid categories={CATEGORIES} />
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-cream-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-3">
            {[
              {
                title: "Verified workers",
                body: "Every professional is background-checked, reviewed, and rated by the community.",
              },
              {
                title: "Clear pricing",
                body: "No hidden fees. See the full price before you book — fixed or hourly, your choice.",
              },
              {
                title: "Real reviews",
                body: "Only clients who completed a booking can leave a review. Honest, always.",
              },
            ].map((prop) => (
              <div key={prop.title} className="border-t-2 border-sand-300 pt-8">
                <h3 className="mb-3 font-display text-2xl font-semibold text-forest-800">
                  {prop.title}
                </h3>
                <p className="font-body text-forest-700/70">{prop.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-terra-500 px-6 py-24 text-cream-50">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-4 font-display text-4xl font-bold">
            Are you a professional?
          </h2>
          <p className="mb-10 font-body text-lg font-light text-cream-100/80">
            Join hundreds of workers already growing their client base on HouseBuddy.
          </p>
          <Link
            href="/sign-up?role=worker"
            className="inline-block rounded-2xl bg-forest-800 px-10 py-4 font-body font-medium text-cream-50 transition-colors hover:bg-forest-900"
          >
            Join as a worker
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sand-300 bg-cream-100 px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <span className="font-display text-xl font-semibold text-forest-800">HouseBuddy</span>
          <p className="font-body text-sm text-forest-700/50">
            © {new Date().getFullYear()} HouseBuddy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
