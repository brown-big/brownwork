import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { Button } from "./Button";

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("Button", () => {
  it("기본 렌더링: button 요소가 존재한다", () => {
    act(() => {
      root.render(createElement(Button, {}, "확인"));
    });
    const btn = container.querySelector("button");
    expect(btn).not.toBeNull();
    expect(btn!.textContent).toContain("확인");
  });

  it("기본 props: size=md, variant=filled 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(Button, { size: "md", variant: "filled" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("melon-btn--md");
    expect(btn.className).toContain("melon-btn--filled");
  });

  it("size=lg 클래스가 적용된다", () => {
    act(() => {
      root.render(createElement(Button, { size: "lg" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("melon-btn--lg");
  });

  it("size=sm 클래스가 적용된다", () => {
    act(() => {
      root.render(createElement(Button, { size: "sm" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("melon-btn--sm");
  });

  it("variant=outline 클래스가 적용된다", () => {
    act(() => {
      root.render(createElement(Button, { variant: "outline" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("melon-btn--outline");
  });

  it("disabled=true 이면 button이 비활성화된다", () => {
    act(() => {
      root.render(createElement(Button, { disabled: true }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.disabled).toBe(true);
  });

  it("disabled=false 이면 button이 활성화된다", () => {
    act(() => {
      root.render(createElement(Button, { disabled: false }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.disabled).toBe(false);
  });

  it("기본 type은 button이다", () => {
    act(() => {
      root.render(createElement(Button, {}));
    });
    const btn = container.querySelector("button")!;
    expect(btn.type).toBe("button");
  });

  it("type=submit을 전달할 수 있다", () => {
    act(() => {
      root.render(createElement(Button, { type: "submit" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.type).toBe("submit");
  });

  it("className이 추가 클래스로 병합된다", () => {
    act(() => {
      root.render(createElement(Button, { className: "my-custom" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("my-custom");
    expect(btn.className).toContain("melon-btn");
  });

  it("melon-btn__inner span이 렌더링된다", () => {
    act(() => {
      root.render(createElement(Button, {}, "텍스트"));
    });
    const inner = container.querySelector(".melon-btn__inner");
    expect(inner).not.toBeNull();
    expect(inner!.textContent).toBe("텍스트");
  });

  it("children 미지정 시 기본값 'Button'이 표시된다", () => {
    act(() => {
      root.render(createElement(Button, {}));
    });
    const btn = container.querySelector("button")!;
    expect(btn.textContent).toContain("Button");
  });
});
