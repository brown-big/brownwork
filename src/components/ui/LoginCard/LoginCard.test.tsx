import { createElement } from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { LoginCard } from "./LoginCard";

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

describe("LoginCard", () => {
  it("기본 렌더링: 카드 컨테이너가 존재한다", () => {
    act(() => {
      root.render(createElement(LoginCard, {}));
    });
    const card = container.querySelector(".melon-login-card");
    expect(card).not.toBeNull();
  });

  it("안내 텍스트가 렌더링된다", () => {
    act(() => {
      root.render(createElement(LoginCard, {}));
    });
    const guide = container.querySelector(".melon-login-card__guide");
    expect(guide).not.toBeNull();
    expect(guide!.textContent).toContain("멜론을 더 안전하게 이용하세요.");
  });

  it("회원가 탭 버튼이 렌더링된다", () => {
    act(() => {
      root.render(createElement(LoginCard, {}));
    });
    const tab = container.querySelector(".melon-login-card__tab");
    expect(tab).not.toBeNull();
    expect(tab!.textContent).toContain("회원가");
  });

  it("로그인 버튼이 렌더링된다", () => {
    act(() => {
      root.render(createElement(LoginCard, {}));
    });
    // Button 컴포넌트가 melon-btn 클래스를 가진 button을 렌더링
    const buttons = container.querySelectorAll("button");
    const loginBtn = Array.from(buttons).find((b) =>
      b.textContent?.includes("로그인"),
    );
    expect(loginBtn).not.toBeUndefined();
  });

  it("activeTab=none 이면 회원가 탭에 active 클래스가 없다", () => {
    act(() => {
      root.render(createElement(LoginCard, { activeTab: "none" }));
    });
    const tab = container.querySelector(".melon-login-card__tab");
    expect(tab!.classList.contains("melon-login-card__tab--active")).toBe(
      false,
    );
  });

  it("activeTab=register 이면 회원가 탭에 active 클래스가 부여된다", () => {
    act(() => {
      root.render(createElement(LoginCard, { activeTab: "register" }));
    });
    const tab = container.querySelector(".melon-login-card__tab");
    expect(tab!.classList.contains("melon-login-card__tab--active")).toBe(true);
  });

  it("activeTab=register 이면 aria-pressed=true 가 된다", () => {
    act(() => {
      root.render(createElement(LoginCard, { activeTab: "register" }));
    });
    const tab = container.querySelector(
      ".melon-login-card__tab",
    ) as HTMLButtonElement;
    expect(tab.getAttribute("aria-pressed")).toBe("true");
  });

  it("activeTab=none 이면 aria-pressed=false 가 된다", () => {
    act(() => {
      root.render(createElement(LoginCard, { activeTab: "none" }));
    });
    const tab = container.querySelector(
      ".melon-login-card__tab",
    ) as HTMLButtonElement;
    expect(tab.getAttribute("aria-pressed")).toBe("false");
  });

  it("로그인 버튼 클릭 시 onLogin 콜백이 호출된다", () => {
    const onLogin = vi.fn();
    act(() => {
      root.render(createElement(LoginCard, { onLogin }));
    });
    const buttons = container.querySelectorAll("button");
    const loginBtn = Array.from(buttons).find((b) =>
      b.textContent?.includes("로그인"),
    ) as HTMLButtonElement;
    act(() => {
      loginBtn.click();
    });
    expect(onLogin).toHaveBeenCalledTimes(1);
  });

  it("회원가 탭 클릭 시 onRegister 콜백이 호출된다", () => {
    const onRegister = vi.fn();
    act(() => {
      root.render(createElement(LoginCard, { onRegister }));
    });
    const tab = container.querySelector(
      ".melon-login-card__tab",
    ) as HTMLButtonElement;
    act(() => {
      tab.click();
    });
    expect(onRegister).toHaveBeenCalledTimes(1);
  });

  it("className prop이 루트 요소에 병합된다", () => {
    act(() => {
      root.render(createElement(LoginCard, { className: "custom-card" }));
    });
    const card = container.querySelector(".melon-login-card");
    expect(card!.classList.contains("custom-card")).toBe(true);
  });

  it("로그인 버튼은 melon-btn--lg, melon-btn--filled 클래스를 가진다", () => {
    act(() => {
      root.render(createElement(LoginCard, {}));
    });
    const buttons = container.querySelectorAll("button");
    const loginBtn = Array.from(buttons).find((b) =>
      b.textContent?.includes("로그인"),
    ) as HTMLButtonElement;
    expect(loginBtn.classList.contains("melon-btn--lg")).toBe(true);
    expect(loginBtn.classList.contains("melon-btn--filled")).toBe(true);
  });
});
