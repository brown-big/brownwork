import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Tab, TabList } from "./Tab";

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

describe("Tab", () => {
  it("button 요소로 렌더링된다", () => {
    act(() => {
      root.render(createElement(Tab, { size: "md", label: "Label" }));
    });
    const btn = container.querySelector("button");
    expect(btn).not.toBeNull();
  });

  it("label 텍스트가 표시된다", () => {
    act(() => {
      root.render(createElement(Tab, { size: "md", label: "테스트탭" }));
    });
    const btn = container.querySelector("button");
    expect(btn!.textContent).toContain("테스트탭");
  });

  it("size=lg 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(Tab, { size: "lg", label: "L" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("melon-tab--lg");
  });

  it("size=md 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(Tab, { size: "md", label: "M" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("melon-tab--md");
  });

  it("size=sm 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(Tab, { size: "sm", label: "S" }));
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("melon-tab--sm");
  });

  it("selected=true 이면 melon-tab--selected 클래스가 추가된다", () => {
    act(() => {
      root.render(
        createElement(Tab, { size: "md", label: "탭", selected: true }),
      );
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("melon-tab--selected");
  });

  it("selected=true 이면 aria-selected 속성이 true 이다", () => {
    act(() => {
      root.render(
        createElement(Tab, { size: "md", label: "탭", selected: true }),
      );
    });
    const btn = container.querySelector("button")!;
    expect(btn.getAttribute("aria-selected")).toBe("true");
  });

  it("selected=false 이면 melon-tab--selected 클래스가 없다", () => {
    act(() => {
      root.render(
        createElement(Tab, { size: "md", label: "탭", selected: false }),
      );
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).not.toContain("melon-tab--selected");
  });

  it("disabled=true 이면 button이 비활성화된다", () => {
    act(() => {
      root.render(
        createElement(Tab, { size: "md", label: "탭", disabled: true }),
      );
    });
    const btn = container.querySelector("button")!;
    expect(btn.disabled).toBe(true);
  });

  it("disabled=true 이면 aria-disabled 속성이 true 이다", () => {
    act(() => {
      root.render(
        createElement(Tab, { size: "md", label: "탭", disabled: true }),
      );
    });
    const btn = container.querySelector("button")!;
    expect(btn.getAttribute("aria-disabled")).toBe("true");
  });

  it("disabled=false 이면 button이 활성화된다", () => {
    act(() => {
      root.render(
        createElement(Tab, { size: "md", label: "탭", disabled: false }),
      );
    });
    const btn = container.querySelector("button")!;
    expect(btn.disabled).toBe(false);
  });

  it("onClick이 호출된다", () => {
    const handleClick = vi.fn();
    act(() => {
      root.render(
        createElement(Tab, { size: "md", label: "탭", onClick: handleClick }),
      );
    });
    act(() => {
      container.querySelector("button")!.click();
    });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("disabled 상태에서는 onClick이 호출되지 않는다", () => {
    const handleClick = vi.fn();
    act(() => {
      root.render(
        createElement(Tab, {
          size: "md",
          label: "탭",
          disabled: true,
          onClick: handleClick,
        }),
      );
    });
    act(() => {
      container.querySelector("button")!.click();
    });
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("lg/md size 에서 icon prop이 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Tab, {
          size: "md",
          label: "탭",
          icon: createElement("span", { "data-testid": "icon" }, "I"),
        }),
      );
    });
    const iconWrap = container.querySelector(".melon-tab__icon");
    expect(iconWrap).not.toBeNull();
  });

  it("sm size 에서는 icon prop이 있어도 아이콘이 렌더링되지 않는다", () => {
    act(() => {
      root.render(
        createElement(Tab, {
          size: "sm",
          label: "탭",
          icon: createElement("span", { "data-testid": "icon" }, "I"),
        }),
      );
    });
    const iconWrap = container.querySelector(".melon-tab__icon");
    expect(iconWrap).toBeNull();
  });

  it("className이 추가 클래스로 병합된다", () => {
    act(() => {
      root.render(
        createElement(Tab, {
          size: "md",
          label: "탭",
          className: "custom-class",
        }),
      );
    });
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("custom-class");
    expect(btn.className).toContain("melon-tab");
  });
});

describe("TabList", () => {
  it("role=tablist 속성을 가진다", () => {
    act(() => {
      root.render(
        createElement(TabList, {
          size: "md",
          children: [
            createElement(Tab, { key: "a", size: "md", label: "A" }),
            createElement(Tab, { key: "b", size: "md", label: "B" }),
          ],
        }),
      );
    });
    const list = container.querySelector("[role='tablist']");
    expect(list).not.toBeNull();
  });

  it("melon-tab-list--md 클래스가 부여된다", () => {
    act(() => {
      root.render(
        createElement(TabList, {
          size: "md",
          children: createElement(Tab, { size: "md", label: "A" }),
        }),
      );
    });
    const list = container.querySelector(".melon-tab-list")!;
    expect(list.className).toContain("melon-tab-list--md");
  });

  it("melon-tab-list--sm 클래스가 부여된다", () => {
    act(() => {
      root.render(
        createElement(TabList, {
          size: "sm",
          children: createElement(Tab, { size: "sm", label: "A" }),
        }),
      );
    });
    const list = container.querySelector(".melon-tab-list")!;
    expect(list.className).toContain("melon-tab-list--sm");
  });

  it("탭 사이에 구분선이 삽입된다 (탭 N개 → 구분선 N-1개)", () => {
    act(() => {
      root.render(
        createElement(TabList, {
          size: "md",
          children: [
            createElement(Tab, { key: "a", size: "md", label: "A" }),
            createElement(Tab, { key: "b", size: "md", label: "B" }),
            createElement(Tab, { key: "c", size: "md", label: "C" }),
          ],
        }),
      );
    });
    const dividers = container.querySelectorAll(".melon-tab-list__divider");
    expect(dividers).toHaveLength(2);
  });

  it("탭이 1개이면 구분선이 없다", () => {
    act(() => {
      root.render(
        createElement(TabList, {
          size: "md",
          children: createElement(Tab, { size: "md", label: "A" }),
        }),
      );
    });
    const dividers = container.querySelectorAll(".melon-tab-list__divider");
    expect(dividers).toHaveLength(0);
  });
});
