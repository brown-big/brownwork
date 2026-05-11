import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { SearchBar } from "./SearchBar";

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

describe("SearchBar", () => {
  it("기본 렌더링: input[type=search] 요소가 존재한다", () => {
    act(() => {
      root.render(createElement(SearchBar, {}));
    });
    const input = container.querySelector("input[type='search']");
    expect(input).not.toBeNull();
  });

  it("placeholder 기본값이 표시된다", () => {
    act(() => {
      root.render(createElement(SearchBar, {}));
    });
    const input = container.querySelector("input") as HTMLInputElement;
    expect(input.placeholder).toBe("검색어를 입력하세요");
  });

  it("placeholder prop이 적용된다", () => {
    act(() => {
      root.render(createElement(SearchBar, { placeholder: "곡 검색" }));
    });
    const input = container.querySelector("input") as HTMLInputElement;
    expect(input.placeholder).toBe("곡 검색");
  });

  it("value prop이 반영된다", () => {
    act(() => {
      root.render(
        createElement(SearchBar, { value: "아이유", onChange: () => {} }),
      );
    });
    const input = container.querySelector("input") as HTMLInputElement;
    expect(input.value).toBe("아이유");
  });

  it("value가 있으면 지우기 버튼이 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(SearchBar, { value: "아이유", onChange: () => {} }),
      );
    });
    const clearBtn = container.querySelector(".melon-search-bar__clear");
    expect(clearBtn).not.toBeNull();
  });

  it("value가 비어 있으면 지우기 버튼이 렌더링되지 않는다", () => {
    act(() => {
      root.render(createElement(SearchBar, { value: "", onChange: () => {} }));
    });
    const clearBtn = container.querySelector(".melon-search-bar__clear");
    expect(clearBtn).toBeNull();
  });

  it("value 미지정이면 지우기 버튼이 렌더링되지 않는다", () => {
    act(() => {
      root.render(createElement(SearchBar, {}));
    });
    const clearBtn = container.querySelector(".melon-search-bar__clear");
    expect(clearBtn).toBeNull();
  });

  it("disabled=true 이면 input이 비활성화된다", () => {
    act(() => {
      root.render(createElement(SearchBar, { disabled: true }));
    });
    const input = container.querySelector("input") as HTMLInputElement;
    expect(input.disabled).toBe(true);
  });

  it("disabled=true 이면 value가 있어도 지우기 버튼이 없다", () => {
    act(() => {
      root.render(
        createElement(SearchBar, {
          value: "아이유",
          onChange: () => {},
          disabled: true,
        }),
      );
    });
    const clearBtn = container.querySelector(".melon-search-bar__clear");
    expect(clearBtn).toBeNull();
  });

  it("disabled 상태에서 melon-search-bar--disabled 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(SearchBar, { disabled: true }));
    });
    const wrapper = container.querySelector(".melon-search-bar");
    expect(wrapper?.className).toContain("melon-search-bar--disabled");
  });

  it("onClear 핸들러가 지우기 버튼 클릭 시 호출된다", () => {
    const onClear = vi.fn();
    act(() => {
      root.render(
        createElement(SearchBar, {
          value: "아이유",
          onChange: () => {},
          onClear,
        }),
      );
    });
    const clearBtn = container.querySelector(
      ".melon-search-bar__clear",
    ) as HTMLButtonElement;
    act(() => {
      clearBtn.click();
    });
    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("onChange 핸들러가 input 변경 시 호출된다", () => {
    const onChange = vi.fn();

    act(() => {
      root.render(
        createElement(SearchBar, {
          value: "초기값",
          onChange,
        }),
      );
    });
    const input = container.querySelector("input") as HTMLInputElement;
    // input 요소에 onChange 핸들러가 연결되어 있는지 확인
    expect(input).not.toBeNull();
    // nativeInputValueSetter를 통해 value 변경 후 change 이벤트 dispatch
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value",
    )?.set;
    act(() => {
      nativeInputValueSetter?.call(input, "멜론");
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("검색 아이콘이 렌더링된다", () => {
    act(() => {
      root.render(createElement(SearchBar, {}));
    });
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
  });

  it("wrapper에 melon-search-bar 클래스가 있다", () => {
    act(() => {
      root.render(createElement(SearchBar, {}));
    });
    const wrapper = container.querySelector(".melon-search-bar");
    expect(wrapper).not.toBeNull();
  });

  it("className prop이 wrapper에 추가된다", () => {
    act(() => {
      root.render(createElement(SearchBar, { className: "my-search" }));
    });
    const wrapper = container.querySelector(".melon-search-bar");
    expect(wrapper?.className).toContain("my-search");
    expect(wrapper?.className).toContain("melon-search-bar");
  });
});
