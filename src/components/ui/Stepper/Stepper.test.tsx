import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { StepperButton, StepperTab } from "./Stepper";

describe("StepperButton", () => {
  it("renders left arrow button", () => {
    render(<StepperButton arrow="left" />);
    expect(screen.getByRole("button", { name: "이전" })).toBeInTheDocument();
  });

  it("renders right arrow button", () => {
    render(<StepperButton arrow="right" />);
    expect(screen.getByRole("button", { name: "다음" })).toBeInTheDocument();
  });

  it("calls onClick when clicked", () => {
    const onClick = vi.fn();
    render(<StepperButton arrow="left" onClick={onClick} />);
    screen.getByRole("button", { name: "이전" }).click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies focus state border color", () => {
    render(<StepperButton arrow="left" state="focus" />);
    const btn = screen.getByRole("button", { name: "이전" });
    // jsdom은 CSS 변수를 resolve하지 않으므로 style 속성 문자열을 직접 확인
    expect(btn.style.border).toContain("var(--color-border-grey)");
  });

  it("applies default state border color", () => {
    render(<StepperButton arrow="left" state="default" />);
    const btn = screen.getByRole("button", { name: "이전" });
    // jsdom은 CSS 변수를 resolve하지 않으므로 style 속성 문자열을 직접 확인
    expect(btn.style.border).toContain("var(--color-border-default)");
  });

  it("applies custom className", () => {
    render(<StepperButton arrow="left" className="custom-class" />);
    expect(screen.getByRole("button", { name: "이전" })).toHaveClass(
      "custom-class",
    );
  });
});

describe("StepperTab", () => {
  it("renders both prev and next buttons", () => {
    render(<StepperTab />);
    expect(screen.getByRole("button", { name: "이전" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "다음" })).toBeInTheDocument();
  });

  it("calls onPrev when left button clicked", () => {
    const onPrev = vi.fn();
    render(<StepperTab onPrev={onPrev} />);
    screen.getByRole("button", { name: "이전" }).click();
    expect(onPrev).toHaveBeenCalledTimes(1);
  });

  it("calls onNext when right button clicked", () => {
    const onNext = vi.fn();
    render(<StepperTab onNext={onNext} />);
    screen.getByRole("button", { name: "다음" }).click();
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
