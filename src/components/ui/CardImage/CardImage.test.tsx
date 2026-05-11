import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { CardImage } from "./CardImage";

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

describe("CardImage", () => {
  it("img 요소가 렌더링된다", () => {
    render(createElement(CardImage, { src: "/test.png", alt: "테스트" }));
    const img = container.querySelector("img");
    expect(img).toBeTruthy();
  });

  it("src prop이 img에 전달된다", () => {
    render(createElement(CardImage, { src: "/test.png" }));
    const img = container.querySelector("img") as HTMLImageElement;
    expect(img.getAttribute("src")).toBe("/test.png");
  });

  it("alt prop이 img에 전달된다", () => {
    render(createElement(CardImage, { src: "/test.png", alt: "앨범 커버" }));
    const img = container.querySelector("img") as HTMLImageElement;
    expect(img.getAttribute("alt")).toBe("앨범 커버");
  });

  it("기본 size는 sm이다", () => {
    render(createElement(CardImage, { src: "/test.png" }));
    const wrapper = container.querySelector("div") as HTMLElement;
    expect(wrapper.style.width).toBe("156px");
    expect(wrapper.style.height).toBe("156px");
  });

  it("size=md면 223x148 치수가 적용된다", () => {
    render(createElement(CardImage, { src: "/test.png", size: "md" }));
    const wrapper = container.querySelector("div") as HTMLElement;
    expect(wrapper.style.width).toBe("223px");
    expect(wrapper.style.height).toBe("148px");
  });

  it("size=sm면 156x156 치수가 적용된다", () => {
    render(createElement(CardImage, { src: "/test.png", size: "sm" }));
    const wrapper = container.querySelector("div") as HTMLElement;
    expect(wrapper.style.width).toBe("156px");
    expect(wrapper.style.height).toBe("156px");
  });

  it("overflow가 hidden이다", () => {
    render(createElement(CardImage, { src: "/test.png" }));
    const wrapper = container.querySelector("div") as HTMLElement;
    expect(wrapper.style.overflow).toBe("hidden");
  });

  it("className prop이 wrapper에 전달된다", () => {
    render(
      createElement(CardImage, { src: "/test.png", className: "my-image" }),
    );
    const wrapper = container.querySelector("div") as HTMLElement;
    expect(wrapper.classList.contains("my-image")).toBe(true);
  });
});
