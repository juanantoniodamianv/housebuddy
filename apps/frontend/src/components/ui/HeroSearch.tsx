"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/services?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl overflow-hidden rounded-2xl bg-cream-50 shadow-xl"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="What do you need help with?"
        className="flex-1 bg-transparent px-6 py-4 font-body text-base text-forest-900 outline-none placeholder:text-forest-700/40"
      />
      <button
        type="submit"
        className="m-1.5 rounded-xl bg-terra-500 px-6 py-3 font-body text-sm font-medium text-white transition-colors hover:bg-terra-600"
      >
        Search
      </button>
    </form>
  );
}
