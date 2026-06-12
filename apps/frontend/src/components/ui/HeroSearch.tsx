"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

import { SearchBar } from "../molecules/SearchBar";

export function HeroSearch() {
  const router = useRouter();
  const t = useTranslations("search");

  return (
    <div className="w-full max-w-xl rounded-2xl bg-cream-50 p-1.5 shadow-xl">
      <SearchBar
        placeholder={t("placeholder")}
        submitLabel={t("button")}
        onSearch={(q) => {
          if (q) router.push(`/services?q=${encodeURIComponent(q)}`);
        }}
      />
    </div>
  );
}
