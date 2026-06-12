import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Avatar } from "@/components/atoms/Avatar";

describe("Avatar", () => {
  it("renders initials when no src is provided", () => {
    render(<Avatar name="John Doe" />);
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("renders only first two words of initials", () => {
    render(<Avatar name="Ana Maria Costa" />);
    expect(screen.getByText("AM")).toBeInTheDocument();
  });

  it("renders an image when src is provided", () => {
    render(<Avatar name="John Doe" src="https://example.com/avatar.jpg" />);
    expect(screen.getByRole("img", { name: "John Doe" })).toBeInTheDocument();
  });
});
