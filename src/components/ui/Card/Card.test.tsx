import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CardCompact, CardDetailed } from "./Card";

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

// ────────────────────────────────────────────────────────────
// CardCompact
// ────────────────────────────────────────────────────────────

describe("CardCompact", () => {
  it("기본 렌더링: hover state에서 PlayOverlay가 없다", () => {
    render(
      createElement(CardCompact, { state: "hover", artist: "Test Artist" }),
    );
    const btn = container.querySelector("button");
    expect(btn).toBeFalsy();
  });

  it("default state에서 PlayOverlay(button)가 렌더링된다", () => {
    render(
      createElement(CardCompact, {
        state: "default",
        title: "Title",
        artist: "Various Artists",
        onPlay: () => {},
      }),
    );
    const btn = container.querySelector("button");
    expect(btn).toBeTruthy();
  });

  it("default state에서 title이 렌더링된다", () => {
    render(
      createElement(CardCompact, {
        state: "default",
        title: "앨범 제목",
        artist: "아티스트",
      }),
    );
    expect(container.textContent).toContain("앨범 제목");
  });

  it("hover state에서 title이 렌더링되지 않는다", () => {
    render(
      createElement(CardCompact, {
        state: "hover",
        title: "앨범 제목",
        artist: "아티스트",
      }),
    );
    expect(container.textContent).not.toContain("앨범 제목");
  });

  it("아티스트명이 렌더링된다", () => {
    render(createElement(CardCompact, { artist: "Various Artists" }));
    expect(container.textContent).toContain("Various Artists");
  });

  it("onPlay 핸들러가 클릭 시 호출된다", () => {
    const handler = vi.fn();
    render(
      createElement(CardCompact, {
        state: "default",
        onPlay: handler,
      }),
    );
    const btn = container.querySelector("button") as HTMLElement;
    act(() => btn.click());
    expect(handler).toHaveBeenCalledOnce();
  });

  it("imageSrc가 있으면 img 태그가 렌더링된다", () => {
    render(
      createElement(CardCompact, {
        imageSrc: "https://example.com/image.jpg",
        imageAlt: "앨범 커버",
      }),
    );
    const img = container.querySelector("img");
    expect(img).toBeTruthy();
    expect(img?.getAttribute("src")).toBe("https://example.com/image.jpg");
    expect(img?.getAttribute("alt")).toBe("앨범 커버");
  });

  it("className prop이 전달된다", () => {
    render(createElement(CardCompact, { className: "my-card" }));
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.classList.contains("my-card")).toBe(true);
  });
});

// ────────────────────────────────────────────────────────────
// CardDetailed
// ────────────────────────────────────────────────────────────

describe("CardDetailed", () => {
  it("vertical layout 기본 렌더링", () => {
    render(
      createElement(CardDetailed, {
        layout: "vertical",
        title: "안녕",
        artist: "한로로",
        tag: "멜론TV",
      }),
    );
    expect(container.textContent).toContain("안녕");
    expect(container.textContent).toContain("한로로");
    expect(container.textContent).toContain("멜론TV");
  });

  it("horizontal layout 기본 렌더링", () => {
    render(
      createElement(CardDetailed, {
        layout: "horizontal",
        title: "안녕",
        artist: "한로로",
        tag: "멜론TV",
      }),
    );
    expect(container.textContent).toContain("안녕");
    expect(container.textContent).toContain("한로로");
    expect(container.textContent).toContain("멜론TV");
  });

  it("tag가 없으면 tag 텍스트가 렌더링되지 않는다", () => {
    render(
      createElement(CardDetailed, {
        layout: "vertical",
        title: "안녕",
        artist: "한로로",
        tag: undefined,
      }),
    );
    expect(container.textContent).not.toContain("멜론TV");
  });

  it("imageSrc가 있으면 img 태그가 렌더링된다", () => {
    render(
      createElement(CardDetailed, {
        imageSrc: "https://example.com/thumb.jpg",
        imageAlt: "썸네일",
      }),
    );
    const img = container.querySelector("img");
    expect(img).toBeTruthy();
    expect(img?.getAttribute("src")).toBe("https://example.com/thumb.jpg");
  });

  it("focus state에서 CardTitle에 border가 적용된다", () => {
    render(
      createElement(CardDetailed, {
        layout: "vertical",
        state: "focus",
        title: "안녕",
      }),
    );
    // CardTitle의 wrapper div에 borderBottom 스타일이 있어야 한다
    const cardTitleWrapper = container.querySelector(
      "div[style*='border-bottom']",
    );
    expect(cardTitleWrapper).toBeTruthy();
  });

  it("className prop이 전달된다", () => {
    render(createElement(CardDetailed, { className: "my-detailed-card" }));
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.classList.contains("my-detailed-card")).toBe(true);
  });
});
