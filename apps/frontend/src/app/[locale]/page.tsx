import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

import type { ServiceCategory } from "@housebuddy/shared";

import { Link } from "@/i18n/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSearch } from "@/components/ui/HeroSearch";
import { ServiceCategoryGrid } from "@/components/organisms/ServiceCategoryGrid";

const CATEGORY_SLUGS: ServiceCategory[] = [
  "cleaning",
  "plumbing",
  "electrical",
  "painting",
  "gardening",
  "moving",
];

const CATEGORY_ICONS: Record<ServiceCategory, string> = {
  cleaning: "✦",
  plumbing: "◈",
  electrical: "◎",
  painting: "◐",
  gardening: "◉",
  moving: "◫",
  carpentry: "◧",
  other: "◌",
};

function HomeContent() {
  const t = useTranslations();

  const categories = CATEGORY_SLUGS.map((slug) => ({
    slug,
    icon: CATEGORY_ICONS[slug] ?? "◌",
    label: t(`categories.${slug}`),
    description: t(`categoryDescriptions.${slug}`),
  }));

  const valueProps = [
    { key: "verified", title: t("valueProps.verifiedTitle"), body: t("valueProps.verifiedBody") },
    { key: "pricing", title: t("valueProps.pricingTitle"), body: t("valueProps.pricingBody") },
    { key: "reviews", title: t("valueProps.reviewsTitle"), body: t("valueProps.reviewsBody") },
  ];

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
            {t("home.eyebrow")}
          </p>
          <h1 className="mb-6 font-display text-5xl font-bold leading-tight text-balance md:text-7xl">
            {t("home.heading")}
            <br />
            <em className="font-normal text-terra-400">{t("home.headingAccent")}</em>
          </h1>
          <p className="mx-auto mb-12 max-w-xl font-body text-lg font-light text-cream-200/80">
            {t("home.subheading")}
          </p>
          <HeroSearch />
        </div>
      </section>

      {/* Categories */}
      <section className="bg-cream-100 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-3 font-display text-4xl font-semibold text-forest-900">
            {t("home.categoriesTitle")}
          </h2>
          <p className="mb-12 font-body text-sand-500">{t("home.categoriesSubtitle")}</p>
          <ServiceCategoryGrid categories={categories} />
        </div>
      </section>

      {/* Value Props */}
      <section className="bg-cream-50 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-3">
            {valueProps.map((prop) => (
              <div key={prop.key} className="border-t-2 border-sand-300 pt-8">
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
          <h2 className="mb-4 font-display text-4xl font-bold">{t("home.ctaTitle")}</h2>
          <p className="mb-10 font-body text-lg font-light text-cream-100/80">
            {t("home.ctaSubtitle")}
          </p>
          <Link
            href="/sign-up"
            className="inline-block rounded-2xl bg-forest-800 px-10 py-4 font-body font-medium text-cream-50 transition-colors hover:bg-forest-900"
          >
            {t("home.ctaButton")}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sand-300 bg-cream-100 px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <span className="font-display text-xl font-semibold text-forest-800">HouseBuddy</span>
          <p className="font-body text-sm text-forest-700/50">
            © {new Date().getFullYear()} HouseBuddy. {t("home.footer")}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await getTranslations({ locale });
  return <HomeContent />;
}
