import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FormField } from "@/components/molecules/FormField";

describe("FormField", () => {
  it("renders label and input", () => {
    render(<FormField id="email" label="Email address" />);
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
  });

  it("marks the label as required", () => {
    render(<FormField id="name" label="Full name" required />);
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("shows hint text when no error", () => {
    render(<FormField id="bio" label="Bio" hint="Max 500 characters" />);
    expect(screen.getByText("Max 500 characters")).toBeInTheDocument();
  });

  it("shows error message and hides hint when error is set", () => {
    render(
      <FormField
        id="bio"
        label="Bio"
        hint="Max 500 characters"
        error="This field is required"
      />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("This field is required");
    expect(screen.queryByText("Max 500 characters")).not.toBeInTheDocument();
  });

  it("renders a textarea when as='textarea'", () => {
    render(<FormField id="notes" label="Notes" as="textarea" />);
    expect(screen.getByRole("textbox")).toBeInstanceOf(HTMLTextAreaElement);
  });
});
