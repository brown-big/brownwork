import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { SlideIndicator } from "./SlideIndicator";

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

describe("SlideIndicator", () => {
  it("role=tablist로 렌더링된다", () => {
    render(createElement(SlideIndicator, { activeIndex: 1 }));
    const el = container.querySelector("[role='tablist']");
    expect(el).toBeTruthy();
  });

  it("기본 aria-label에 현재 인덱스와 전체가 포함된다", () => {
    render(createElement(SlideIndicator, { activeIndex: 2 }));
    const el = container.querySelector("[role='tablist']") as HTMLElement;
    expect(el.getAttribute("aria-label")).toBe("슬라이드 2 / 4");
  });

  it("커스텀 aria-label을 받으면 그것을 사용한다", () => {
    render(
      createElement(SlideIndicator, {
        activeIndex: 1,
        "aria-label": "배너 슬라이드",
      }),
    );
    const el = container.querySelector("[role='tablist']") as HTMLElement;
    expect(el.getAttribute("aria-label")).toBe("배너 슬라이드");
  });

  it("항상 6개의 SVG를 렌더링한다 (5 circle + 1 pause icon)", () => {
    render(createElement(SlideIndicator, { activeIndex: 1 }));
    const svgs = container.querySelectorAll("svg");
    // 4 일반 dot (circle svg 각 1개) + 1 paused dot (circle svg + pause svg) = 6
    expect(svgs.length).toBe(6);
  });

  it("activeIndex=1이면 첫 번째 circle이 focus 색상이다", () => {
    render(createElement(SlideIndicator, { activeIndex: 1 }));
    const circles = container.querySelectorAll("circle");
    expect(circles[0].getAttribute("stroke")).toBe("var(--color-icon-grey)");
    expect(circles[1].getAttribute("stroke")).toBe(
      "var(--color-icon-light-grey)",
    );
    expect(circles[2].getAttribute("stroke")).toBe(
      "var(--color-icon-light-grey)",
    );
    expect(circles[3].getAttribute("stroke")).toBe(
      "var(--color-icon-light-grey)",
    );
    expect(circles[4].getAttribute("stroke")).toBe(
      "var(--color-icon-light-grey)",
    );
  });

  it("activeIndex=3이면 세 번째 circle이 focus 색상이다", () => {
    render(createElement(SlideIndicator, { activeIndex: 3 }));
    const circles = container.querySelectorAll("circle");
    expect(circles[0].getAttribute("stroke")).toBe(
      "var(--color-icon-light-grey)",
    );
    expect(circles[1].getAttribute("stroke")).toBe(
      "var(--color-icon-light-grey)",
    );
    expect(circles[2].getAttribute("stroke")).toBe("var(--color-icon-grey)");
    expect(circles[3].getAttribute("stroke")).toBe(
      "var(--color-icon-light-grey)",
    );
  });

  it("paused dot에는 일시정지 아이콘 path 2개가 렌더링된다", () => {
    render(createElement(SlideIndicator, { activeIndex: 1 }));
    const paths = container.querySelectorAll("path");
    expect(paths.length).toBe(2);
    paths.forEach((path) => {
      expect(path.getAttribute("fill")).toBe("var(--color-icon-light-grey)");
    });
  });

  it("gap에 spacing 토큰이 적용된다", () => {
    render(createElement(SlideIndicator, { activeIndex: 1 }));
    const wrapper = container.querySelector("[role='tablist']") as HTMLElement;
    expect(wrapper.style.gap).toBe("var(--spacing-xxs)");
  });

  it("className prop이 wrapper에 전달된다", () => {
    render(
      createElement(SlideIndicator, {
        activeIndex: 1,
        className: "custom-class",
      }),
    );
    const wrapper = container.querySelector("[role='tablist']") as HTMLElement;
    expect(wrapper.classList.contains("custom-class")).toBe(true);
  });
});
