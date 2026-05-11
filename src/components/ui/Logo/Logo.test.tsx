import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./Logo";

describe("Logo", () => {
  it("renders with default props", () => {
    render(<Logo />);
    const img = screen.getByRole("img", { name: "Melon" });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("width", "130");
    expect(img).toHaveAttribute("height", "36");
  });

  it("renders small size", () => {
    render(<Logo size="sm" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("width", "80");
    expect(img).toHaveAttribute("height", "22");
  });

  it("renders large size", () => {
    render(<Logo size="lg" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("width", "195");
    expect(img).toHaveAttribute("height", "54");
  });

  it("renders custom alt text", () => {
    render(<Logo alt="멜론" />);
    expect(screen.getByRole("img", { name: "멜론" })).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(<Logo className="custom-class" />);
    expect(screen.getByRole("img")).toHaveClass("custom-class");
  });
});
