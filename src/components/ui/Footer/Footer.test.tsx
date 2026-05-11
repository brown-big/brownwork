import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  DEFAULT_COMPANY_INFO_ITEMS,
  DEFAULT_MENU_LINKS,
  DEFAULT_POLICY_LINKS,
  Footer,
} from "./Footer";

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

// ─── Footer ──────────────────────────────────────────────

describe("Footer", () => {
  it("footer 요소로 렌더링된다", () => {
    act(() => {
      root.render(createElement(Footer, {}));
    });
    const footer = container.querySelector("footer");
    expect(footer).not.toBeNull();
  });

  it("role=contentinfo 속성을 가진다", () => {
    act(() => {
      root.render(createElement(Footer, {}));
    });
    const footer = container.querySelector("[role='contentinfo']");
    expect(footer).not.toBeNull();
  });

  it("melon-footer 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(Footer, {}));
    });
    const footer = container.querySelector("footer");
    expect(footer?.className).toContain("melon-footer");
  });

  it("className prop이 추가 클래스로 적용된다", () => {
    act(() => {
      root.render(createElement(Footer, { className: "custom-class" }));
    });
    const footer = container.querySelector("footer");
    expect(footer?.className).toContain("custom-class");
  });

  it("기본 메뉴 링크가 렌더링된다", () => {
    act(() => {
      root.render(createElement(Footer, { menuLinks: DEFAULT_MENU_LINKS }));
    });
    const menuNav = container.querySelector("[aria-label='푸터 메뉴']");
    expect(menuNav).not.toBeNull();
    const menuItems = container.querySelectorAll(".melon-footer__menu-item");
    expect(menuItems.length).toBe(DEFAULT_MENU_LINKS.length);
  });

  it("기본 약관 링크가 렌더링된다", () => {
    act(() => {
      root.render(createElement(Footer, { policyLinks: DEFAULT_POLICY_LINKS }));
    });
    const policyNav = container.querySelector("[aria-label='약관 및 정책']");
    expect(policyNav).not.toBeNull();
    const policyItems = container.querySelectorAll(
      ".melon-footer__policy-item",
    );
    expect(policyItems.length).toBe(DEFAULT_POLICY_LINKS.length);
  });

  it("bold prop이 있는 약관 항목에 --bold 클래스가 적용된다", () => {
    act(() => {
      root.render(createElement(Footer, { policyLinks: DEFAULT_POLICY_LINKS }));
    });
    const boldItems = container.querySelectorAll(
      ".melon-footer__policy-link--bold",
    );
    const expectedBoldCount = DEFAULT_POLICY_LINKS.filter((l) => l.bold).length;
    expect(boldItems.length).toBe(expectedBoldCount);
  });

  it("회사 정보 아이템이 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Footer, {
          companyInfoItems: DEFAULT_COMPANY_INFO_ITEMS,
        }),
      );
    });
    const companyItems = container.querySelectorAll(
      ".melon-footer__company-item",
    );
    expect(companyItems.length).toBe(DEFAULT_COMPANY_INFO_ITEMS.length);
  });

  it("href가 있는 메뉴 링크는 a 태그로 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Footer, {
          menuLinks: [{ label: "홈", href: "/" }],
        }),
      );
    });
    const anchor = container.querySelector(".melon-footer__menu-link[href]");
    expect(anchor?.tagName).toBe("A");
    expect(anchor?.getAttribute("href")).toBe("/");
  });

  it("href가 없는 메뉴 링크는 span 태그로 렌더링된다", () => {
    act(() => {
      root.render(
        createElement(Footer, {
          menuLinks: [{ label: "고객센터" }],
        }),
      );
    });
    const spans = container.querySelectorAll(
      ".melon-footer__menu-link:not([href])",
    );
    expect(spans.length).toBeGreaterThan(0);
    expect(spans[0].tagName).toBe("SPAN");
  });

  it("커스텀 menuLinks prop이 반영된다", () => {
    const customLinks = [
      { label: "홈", href: "/" },
      { label: "차트", href: "/chart" },
    ];
    act(() => {
      root.render(createElement(Footer, { menuLinks: customLinks }));
    });
    const menuItems = container.querySelectorAll(".melon-footer__menu-item");
    expect(menuItems.length).toBe(2);
    expect(menuItems[0].textContent).toBe("홈");
    expect(menuItems[1].textContent).toBe("차트");
  });
});
