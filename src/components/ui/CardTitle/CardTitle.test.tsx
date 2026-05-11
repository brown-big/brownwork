import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CardTitle } from "./CardTitle";

let container: HTMLDivElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
});

afterEach(() => {
  document.body.removeChild(container);
});

function render(ui: React.ReactElement) {
  const root = createRoot(container);
  act(() => root.render(ui));
  return container;
}

describe("CardTitle", () => {
  it("text prop이 렌더링된다", () => {
    render(createElement(CardTitle, { text: "봄의 왈츠" }));
    expect(container.textContent).toContain("봄의 왈츠");
  });

  it("기본 state는 default다", () => {
    render(createElement(CardTitle, { text: "테스트" }));
    const wrapper = container.querySelector("div") as HTMLElement;
    expect(wrapper.style.borderBottom).toBe("");
  });

  it("state=focus면 하단 보더가 적용된다", () => {
    render(createElement(CardTitle, { text: "테스트", state: "focus" }));
    const wrapper = container.querySelector("div") as HTMLElement;
    expect(wrapper.style.borderBottom).toContain("var(--color-border-grey)");
  });

  it("텍스트에 grey 색상 토큰이 적용된다", () => {
    render(createElement(CardTitle, { text: "테스트" }));
    const p = container.querySelector("p") as HTMLElement;
    expect(p.style.color).toBe("var(--color-text-grey)");
  });

  it("텍스트에 font-size 토큰이 적용된다", () => {
    render(createElement(CardTitle, { text: "테스트" }));
    const p = container.querySelector("p") as HTMLElement;
    expect(p.style.fontSize).toBe("var(--font-size-12)");
  });

  it("텍스트에 font-weight bold 토큰이 적용된다", () => {
    render(createElement(CardTitle, { text: "테스트" }));
    const p = container.querySelector("p") as HTMLElement;
    expect(p.style.fontWeight).toBe("var(--font-weight-bold)");
  });

  it("className prop이 wrapper에 전달된다", () => {
    render(createElement(CardTitle, { text: "테스트", className: "my-class" }));
    const wrapper = container.querySelector("div") as HTMLElement;
    expect(wrapper.classList.contains("my-class")).toBe(true);
  });
});
