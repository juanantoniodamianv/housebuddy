"use client";

import { useState } from "react";

import { Button } from "../atoms/Button";
import { Input } from "../atoms/Input";

interface SearchBarProps {
  placeholder?: string;
  defaultValue?: string;
  onSearch: (query: string) => void;
  isLoading?: boolean;
  submitLabel?: string;
  className?: string;
}

export function SearchBar({
  placeholder = "Search services…",
  defaultValue = "",
  onSearch,
  isLoading = false,
  submitLabel = "Search",
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(defaultValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={["flex items-center gap-2", className].filter(Boolean).join(" ")}
    >
      <Input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search query"
        className="flex-1"
      />
      <Button type="submit" isLoading={isLoading} size="md" className="shrink-0">
        {submitLabel}
      </Button>
    </form>
  );
}
