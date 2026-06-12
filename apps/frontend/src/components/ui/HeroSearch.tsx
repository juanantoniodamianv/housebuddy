"use client";

import { useRouter } from "next/navigation";

import { SearchBar } from "../molecules/SearchBar";

export function HeroSearch() {
  const router = useRouter();

  return (
    <div className="w-full max-w-xl rounded-2xl bg-cream-50 p-1.5 shadow-xl">
      <SearchBar
        placeholder="What do you need help with?"
        onSearch={(q) => {
          if (q) router.push(`/services?q=${encodeURIComponent(q)}`);
        }}
      />
    </div>
  );
}
