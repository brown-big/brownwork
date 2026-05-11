import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PlayOverlay } from "./PlayOverlay";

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

describe("PlayOverlay", () => {
  it("onClick이 있으면 button으로 렌더링된다", () => {
    render(createElement(PlayOverlay, { onClick: () => {} }));
    const btn = container.querySelector("button");
    expect(btn).toBeTruthy();
  });

  it("onClick이 없으면 div로 렌더링된다", () => {
    render(createElement(PlayOverlay, {}));
    const div = container.querySelector("div");
    expect(div).toBeTruthy();
    const btn = container.querySelector("button");
    expect(btn).toBeFalsy();
  });

  it("기본 state는 default다", () => {
    render(createElement(PlayOverlay, { onClick: () => {} }));
    const btn = container.querySelector("button") as HTMLElement;
    expect(btn.style.border).toContain("var(--color-icon-white)");
  });

  it("state=hover면 border에 secondary 토큰이 적용된다", () => {
    render(createElement(PlayOverlay, { state: "hover", onClick: () => {} }));
    const btn = container.querySelector("button") as HTMLElement;
    expect(btn.style.border).toContain("var(--color-icon-secondary)");
  });

  it("내부 SVG 아이콘이 존재한다", () => {
    render(createElement(PlayOverlay, { onClick: () => {} }));
    const svg = container.querySelector("svg");
    expect(svg).toBeTruthy();
    expect(svg?.getAttribute("aria-hidden")).toBe("true");
  });

  it("aria-label prop이 버튼에 전달된다", () => {
    render(
      createElement(PlayOverlay, {
        "aria-label": "음악 재생",
        onClick: () => {},
      }),
    );
    const btn = container.querySelector("button") as HTMLElement;
    expect(btn.getAttribute("aria-label")).toBe("음악 재생");
  });

  it("onClick 핸들러가 클릭 시 호출된다", () => {
    const handler = vi.fn();
    render(createElement(PlayOverlay, { onClick: handler }));
    const btn = container.querySelector("button") as HTMLElement;
    act(() => btn.click());
    expect(handler).toHaveBeenCalledOnce();
  });

  it("className prop이 전달된다", () => {
    render(
      createElement(PlayOverlay, {
        className: "my-overlay",
        onClick: () => {},
      }),
    );
    const btn = container.querySelector("button") as HTMLElement;
    expect(btn.classList.contains("my-overlay")).toBe(true);
  });

  it("border-radius가 50%이다", () => {
    render(createElement(PlayOverlay, { onClick: () => {} }));
    const btn = container.querySelector("button") as HTMLElement;
    expect(btn.style.borderRadius).toBe("50%");
  });
});
