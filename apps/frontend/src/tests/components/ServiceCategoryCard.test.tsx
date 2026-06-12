import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ServiceCategoryCard } from "@/components/ui/ServiceCategoryCard";

describe("ServiceCategoryCard", () => {
  const defaultProps = {
    slug: "cleaning",
    label: "Cleaning",
    icon: "✦",
    description: "Deep cleans, regular upkeep",
  };

  it("renders the label and description", () => {
    render(<ServiceCategoryCard {...defaultProps} />);

    expect(screen.getByText("Cleaning")).toBeInTheDocument();
    expect(screen.getByText("Deep cleans, regular upkeep")).toBeInTheDocument();
  });

  it("links to the correct category URL", () => {
    render(<ServiceCategoryCard {...defaultProps} />);

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/services?category=cleaning");
  });
});
