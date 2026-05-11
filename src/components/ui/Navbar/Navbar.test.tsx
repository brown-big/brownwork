import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Navbar, RankBadge } from "./Navbar";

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

// ─── Navbar ──────────────────────────────────────────────

describe("Navbar", () => {
  it("header 요소로 렌더링된다", () => {
    act(() => {
      root.render(createElement(Navbar, {}));
    });
    expect(container.querySelector("header")).not.toBeNull();
  });

  it("role=banner 속성을 가진다", () => {
    act(() => {
      root.render(createElement(Navbar, {}));
    });
    expect(container.querySelector("[role='banner']")).not.toBeNull();
  });

  it("로고 이미지가 항상 렌더링된다", () => {
    act(() => {
      root.render(createElement(Navbar, {}));
    });
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img!.getAttribute("alt")).toBe("Melon");
  });

  it("className prop이 루트 클래스에 병합된다", () => {
    act(() => {
      root.render(createElement(Navbar, { className: "custom-nav" }));
    });
    const header = container.querySelector("header")!;
    expect(header.className).toContain("custom-nav");
    expect(header.className).toContain("melon-navbar");
  });

  // ─── UtilMenu 행 ─────────────────────────────────────

  it("utilLeft/utilRight가 없으면 util 행이 렌더링되지 않는다", () => {
    act(() => {
      root.render(createElement(Navbar, {}));
    });
    expect(container.querySelector(".melon-navbar__util")).toBeNull();
  });

  it("utilLeft가 있으면 util 행이 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Navbar, {
          utilLeft: [{ id: "my", label: "마이" }],
        }),
      );
    });
    expect(container.querySelector(".melon-navbar__util")).not.toBeNull();
  });

  it("utilLeft 탭 수만큼 버튼이 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Navbar, {
          utilLeft: [
            { id: "a", label: "A" },
            { id: "b", label: "B" },
          ],
        }),
      );
    });
    const leftButtons = container.querySelectorAll(
      ".melon-navbar__util-left button",
    );
    expect(leftButtons).toHaveLength(2);
  });

  it("선택된 util 탭에 melon-navbar__util-tab--selected 클래스가 부여된다", () => {
    act(() => {
      root.render(
        createElement(Navbar, {
          utilLeft: [{ id: "my", label: "마이", selected: true }],
        }),
      );
    });
    const btn = container.querySelector(".melon-navbar__util-left button")!;
    expect(btn.className).toContain("melon-navbar__util-tab--selected");
  });

  it("util 탭 클릭 시 onUtilClick이 해당 id로 호출된다", () => {
    const onUtilClick = vi.fn();
    act(() => {
      root.render(
        createElement(Navbar, {
          utilLeft: [{ id: "ticket", label: "티켓" }],
          onUtilClick,
        }),
      );
    });
    act(() => {
      (
        container.querySelector(
          ".melon-navbar__util-left button",
        ) as HTMLButtonElement
      ).click();
    });
    expect(onUtilClick).toHaveBeenCalledTimes(1);
    expect(onUtilClick).toHaveBeenCalledWith("ticket");
  });

  // ─── Main 행 (검색바) ────────────────────────────────

  it("검색 input이 항상 렌더링된다", () => {
    act(() => {
      root.render(createElement(Navbar, {}));
    });
    expect(container.querySelector("input[type='search']")).not.toBeNull();
  });

  it("displayKeyword가 있으면 키워드 영역이 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Navbar, {
          displayKeyword: { rank: 1, keyword: "아이유" },
        }),
      );
    });
    expect(container.querySelector(".melon-navbar__keyword")).not.toBeNull();
    expect(
      container.querySelector(".melon-navbar__keyword-text")!.textContent,
    ).toBe("아이유");
    expect(
      container.querySelector(".melon-navbar__keyword-rank")!.textContent,
    ).toBe("1");
  });

  it("displayKeyword가 없으면 키워드 영역이 렌더링되지 않는다", () => {
    act(() => {
      root.render(createElement(Navbar, {}));
    });
    expect(container.querySelector(".melon-navbar__keyword")).toBeNull();
  });

  // ─── GnbMenu 행 ──────────────────────────────────────

  it("gnbTabs가 없으면 nav 요소가 렌더링되지 않는다", () => {
    act(() => {
      root.render(createElement(Navbar, {}));
    });
    expect(container.querySelector("nav")).toBeNull();
  });

  it("gnbTabs가 있으면 nav 요소가 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Navbar, {
          gnbTabs: [{ id: "home", label: "홈" }],
        }),
      );
    });
    const nav = container.querySelector("nav");
    expect(nav).not.toBeNull();
    expect(nav!.getAttribute("aria-label")).toBe("메인 내비게이션");
  });

  it("activeTabId에 해당하는 탭에 aria-selected=true가 부여된다", () => {
    act(() => {
      root.render(
        createElement(Navbar, {
          gnbTabs: [
            { id: "home", label: "홈" },
            { id: "chart", label: "차트" },
          ],
          activeTabId: "chart",
        }),
      );
    });
    const buttons = container.querySelectorAll(".melon-navbar__gnb button");
    expect(buttons[0].getAttribute("aria-selected")).toBe("false");
    expect(buttons[1].getAttribute("aria-selected")).toBe("true");
  });

  it("탭 클릭 시 onTabChange가 해당 id로 호출된다", () => {
    const onTabChange = vi.fn();
    act(() => {
      root.render(
        createElement(Navbar, {
          gnbTabs: [
            { id: "home", label: "홈" },
            { id: "chart", label: "차트" },
          ],
          activeTabId: "home",
          onTabChange,
        }),
      );
    });
    act(() => {
      (
        container.querySelectorAll(
          ".melon-navbar__gnb button",
        )[1] as HTMLButtonElement
      ).click();
    });
    expect(onTabChange).toHaveBeenCalledTimes(1);
    expect(onTabChange).toHaveBeenCalledWith("chart");
  });

  it("gnbExtra가 있으면 우측 고정 탭이 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Navbar, {
          gnbTabs: [{ id: "home", label: "홈" }],
          gnbExtra: { id: "all", label: "전체보기" },
        }),
      );
    });
    const extra = container.querySelector(".melon-navbar__gnb-extra");
    expect(extra).not.toBeNull();
    expect(extra!.textContent).toContain("전체보기");
  });
});

// ─── RankBadge ───────────────────────────────────────────

describe("RankBadge", () => {
  it("change=up 이면 melon-rank-badge--up 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(RankBadge, { change: "up", delta: 3 }));
    });
    const badge = container.querySelector(".melon-rank-badge");
    expect(badge).not.toBeNull();
    expect(badge!.className).toContain("melon-rank-badge--up");
  });

  it("change=down 이면 melon-rank-badge--down 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(RankBadge, { change: "down", delta: 2 }));
    });
    const badge = container.querySelector(".melon-rank-badge");
    expect(badge).not.toBeNull();
    expect(badge!.className).toContain("melon-rank-badge--down");
  });

  it("change=none 이면 아무것도 렌더링되지 않는다", () => {
    act(() => {
      root.render(createElement(RankBadge, { change: "none", delta: 5 }));
    });
    expect(container.querySelector(".melon-rank-badge")).toBeNull();
  });

  it("delta=0 이면 아무것도 렌더링되지 않는다", () => {
    act(() => {
      root.render(createElement(RankBadge, { change: "up", delta: 0 }));
    });
    expect(container.querySelector(".melon-rank-badge")).toBeNull();
  });

  it("up 뱃지에 delta 숫자와 ▲ 기호가 표시된다", () => {
    act(() => {
      root.render(createElement(RankBadge, { change: "up", delta: 7 }));
    });
    const badge = container.querySelector(".melon-rank-badge")!;
    expect(badge.textContent).toContain("7");
    expect(badge.textContent).toContain("▲");
  });

  it("down 뱃지에 delta 숫자와 ▼ 기호가 표시된다", () => {
    act(() => {
      root.render(createElement(RankBadge, { change: "down", delta: 4 }));
    });
    const badge = container.querySelector(".melon-rank-badge")!;
    expect(badge.textContent).toContain("4");
    expect(badge.textContent).toContain("▼");
  });

  it("aria-label에 방향과 delta가 포함된다", () => {
    act(() => {
      root.render(createElement(RankBadge, { change: "up", delta: 3 }));
    });
    const badge = container.querySelector(".melon-rank-badge")!;
    expect(badge.getAttribute("aria-label")).toBe("상승 3위");
  });
});
