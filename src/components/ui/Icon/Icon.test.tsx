import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "./Icon";

describe("Icon", () => {
  it("렌더링: aria-label 없으면 aria-hidden", () => {
    const { container } = render(<Icon name="search" />);
    const svg = container.querySelector("svg")!;
    expect(svg.getAttribute("aria-hidden")).toBe("true");
  });

  it("렌더링: aria-label 있으면 role=img", () => {
    render(<Icon name="search" aria-label="검색" />);
    expect(screen.getByRole("img", { name: "검색" })).toBeInTheDocument();
  });

  it("크기: sm → --spacing-md", () => {
    const { container } = render(<Icon name="search" size="sm" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.width).toBe("var(--spacing-md)");
    expect(svg.style.height).toBe("var(--spacing-md)");
  });

  it("크기: md → --spacing-xl", () => {
    const { container } = render(<Icon name="search" size="md" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.width).toBe("var(--spacing-xl)");
    expect(svg.style.height).toBe("var(--spacing-xl)");
  });

  it("색상: color prop 적용", () => {
    const { container } = render(<Icon name="star" color="accent" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.color).toBe("var(--color-icon-accent)");
  });

  it("색상: color 미지정 시 상위 color 상속", () => {
    const { container } = render(<Icon name="star" />);
    const svg = container.querySelector("svg")!;
    expect(svg.style.color).toBe("");
  });

  it("className 적용", () => {
    const { container } = render(<Icon name="search" className="custom" />);
    expect(container.querySelector("svg")).toHaveClass("custom");
  });

  it("up 아이콘: filled path 렌더링", () => {
    const { container } = render(<Icon name="up" />);
    const path = container.querySelector("path")!;
    expect(path.getAttribute("fill")).toBe("currentColor");
    expect(path.getAttribute("stroke")).toBe("none");
  });

  it("모든 아이콘 이름 렌더링", () => {
    const names = [
      "nav-arrow-left",
      "nav-arrow-right",
      "shuffle",
      "ticket",
      "star",
      "search",
      "arrow-up",
      "arrow-left",
      "arrow-right",
      "up",
      "close",
    ] as const;
    names.forEach((name) => {
      const { container } = render(<Icon name={name} />);
      expect(container.querySelector("svg")).not.toBeNull();
    });
  });
});
