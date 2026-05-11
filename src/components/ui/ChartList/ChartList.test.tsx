import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ChartList } from "./ChartList";
import type { ChartItem } from "./ChartList";

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

const SAMPLE_ITEMS: ChartItem[] = [
  {
    rank: 1,
    rankChange: "same",
    rankDiff: 0,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
    thumbnailUrl: "https://example.com/album.jpg",
  },
  {
    rank: 2,
    rankChange: "up",
    rankDiff: 3,
    title: "두 번째 곡",
    artist: "아티스트명",
  },
  {
    rank: 3,
    rankChange: "down",
    rankDiff: 1,
    title: "세 번째 곡",
    artist: "아티스트명",
  },
];

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("ChartList", () => {
  it("기본 렌더링: role=region 요소가 존재한다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const region = container.querySelector('[role="region"]');
    expect(region).not.toBeNull();
  });

  it("aria-label='차트 목록'이 부여된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const region = container.querySelector('[aria-label="차트 목록"]');
    expect(region).not.toBeNull();
  });

  it("탭이 3개 렌더링된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const tabs = container.querySelectorAll('[role="tab"]');
    expect(tabs.length).toBe(3);
  });

  it("activeTab=top100이면 TOP 100 탭이 aria-selected=true이다", () => {
    act(() => {
      root.render(
        createElement(ChartList, { items: SAMPLE_ITEMS, activeTab: "top100" }),
      );
    });
    const tabs = container.querySelectorAll('[role="tab"]');
    const top100Tab = Array.from(tabs).find((t) =>
      t.textContent?.includes("TOP 100"),
    );
    expect(top100Tab?.getAttribute("aria-selected")).toBe("true");
  });

  it("activeTab=pop이면 POP 탭이 aria-selected=true이다", () => {
    act(() => {
      root.render(
        createElement(ChartList, { items: SAMPLE_ITEMS, activeTab: "pop" }),
      );
    });
    const tabs = container.querySelectorAll('[role="tab"]');
    const popTab = Array.from(tabs).find((t) => t.textContent?.includes("POP"));
    expect(popTab?.getAttribute("aria-selected")).toBe("true");
  });

  it("activeTab=artist이면 아티스트 탭이 aria-selected=true이다", () => {
    act(() => {
      root.render(
        createElement(ChartList, { items: SAMPLE_ITEMS, activeTab: "artist" }),
      );
    });
    const tabs = container.querySelectorAll('[role="tab"]');
    const artistTab = Array.from(tabs).find((t) =>
      t.textContent?.includes("아티스트"),
    );
    expect(artistTab?.getAttribute("aria-selected")).toBe("true");
  });

  it("items 배열 개수만큼 li가 렌더링된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const items = container.querySelectorAll(".melon-chart-list__item");
    expect(items.length).toBe(SAMPLE_ITEMS.length);
  });

  it("빈 배열이면 li가 렌더링되지 않는다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: [] }));
    });
    const items = container.querySelectorAll(".melon-chart-list__item");
    expect(items.length).toBe(0);
  });

  it("1위 아이템에만 썸네일 이미지가 렌더링된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const img = container.querySelector(".melon-chart-list__thumb-img");
    expect(img).not.toBeNull();
    // 이미지가 1개만 있어야 함
    const allImgs = container.querySelectorAll(".melon-chart-list__thumb-img");
    expect(allImgs.length).toBe(1);
  });

  it("곡 제목이 렌더링된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const titles = container.querySelectorAll(".melon-chart-list__title");
    expect(titles[0]?.textContent).toBe("기쁨, 슬픔, 아름다운 마음");
  });

  it("아티스트명이 렌더링된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const artists = container.querySelectorAll(".melon-chart-list__artist");
    expect(artists[0]?.textContent).toBe("AKMU (악뮤)");
  });

  it("셔플듣기 버튼이 렌더링된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const footer = container.querySelector(".melon-chart-list__footer");
    const buttons = footer?.querySelectorAll("button");
    const shuffleBtn = Array.from(buttons ?? []).find((b) =>
      b.textContent?.includes("셔플듣기"),
    );
    expect(shuffleBtn).not.toBeNull();
  });

  it("더보기 버튼이 렌더링된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const footer = container.querySelector(".melon-chart-list__footer");
    const buttons = footer?.querySelectorAll("button");
    const moreBtn = Array.from(buttons ?? []).find((b) =>
      b.textContent?.includes("더보기"),
    );
    expect(moreBtn).not.toBeNull();
  });

  it("onTabChange 핸들러가 탭 클릭 시 호출된다", () => {
    const onTabChange = vi.fn();
    act(() => {
      root.render(
        createElement(ChartList, {
          items: SAMPLE_ITEMS,
          activeTab: "top100",
          onTabChange,
        }),
      );
    });
    const tabs = container.querySelectorAll('[role="tab"]');
    const popTab = Array.from(tabs).find((t) =>
      t.textContent?.includes("POP"),
    ) as HTMLButtonElement;
    act(() => {
      popTab.click();
    });
    expect(onTabChange).toHaveBeenCalledWith("pop");
  });

  it("onShuffle 핸들러가 셔플듣기 클릭 시 호출된다", () => {
    const onShuffle = vi.fn();
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS, onShuffle }));
    });
    const footer = container.querySelector(".melon-chart-list__footer");
    const buttons = footer?.querySelectorAll("button");
    const shuffleBtn = Array.from(buttons ?? []).find((b) =>
      b.textContent?.includes("셔플듣기"),
    ) as HTMLButtonElement;
    act(() => {
      shuffleBtn.click();
    });
    expect(onShuffle).toHaveBeenCalledTimes(1);
  });

  it("onMore 핸들러가 더보기 클릭 시 호출된다", () => {
    const onMore = vi.fn();
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS, onMore }));
    });
    const footer = container.querySelector(".melon-chart-list__footer");
    const buttons = footer?.querySelectorAll("button");
    const moreBtn = Array.from(buttons ?? []).find((b) =>
      b.textContent?.includes("더보기"),
    ) as HTMLButtonElement;
    act(() => {
      moreBtn.click();
    });
    expect(onMore).toHaveBeenCalledTimes(1);
  });

  it("className prop이 wrapper에 추가된다", () => {
    act(() => {
      root.render(
        createElement(ChartList, {
          items: SAMPLE_ITEMS,
          className: "custom-class",
        }),
      );
    });
    const wrapper = container.querySelector(".melon-chart-list");
    expect(wrapper?.className).toContain("custom-class");
    expect(wrapper?.className).toContain("melon-chart-list");
  });

  it("순위 변동이 up인 항목에 rank-diff--up 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const upDiffs = container.querySelectorAll(
      ".melon-chart-list__rank-diff--up",
    );
    expect(upDiffs.length).toBeGreaterThan(0);
  });

  it("순위 변동이 down인 항목에 rank-diff--down 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(ChartList, { items: SAMPLE_ITEMS }));
    });
    const downDiffs = container.querySelectorAll(
      ".melon-chart-list__rank-diff--down",
    );
    expect(downDiffs.length).toBeGreaterThan(0);
  });
});
