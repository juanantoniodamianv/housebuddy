"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const localeLabels: Record<Locale, string> = {
  es: "ES",
  en: "EN",
};

const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
};

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (next: Locale) => {
    router.replace(pathname, { locale: next });
  };

  return (
    <div className="flex items-center gap-1 rounded-xl border border-sand-300 p-0.5">
      {routing.locales.map((l) => {
        const isActive = l === locale;
        return (
          <button
            key={l}
            onClick={() => handleChange(l)}
            title={localeNames[l]}
            aria-pressed={isActive}
            className={[
              "rounded-lg px-2.5 py-1 font-body text-xs font-medium transition-colors",
              isActive
                ? "bg-forest-800 text-cream-50"
                : "text-forest-700 hover:bg-cream-200",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {localeLabels[l]}
          </button>
        );
      })}
    </div>
  );
}
