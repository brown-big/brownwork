import { describe, expect, it, vi } from "vitest";
import { createRoot } from "react-dom/client";
import { act } from "react-dom/test-utils";
import { Banner } from "./Banner";

// ─── 헬퍼 ──────────────────────────────────────────────────

function renderIntoDocument(jsx: React.ReactElement) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(jsx);
  });
  return container;
}

// ─── Tests ─────────────────────────────────────────────────

describe("Banner", () => {
  // orientation 기본값 ─────────────────────────────────────

  it("orientation 기본값은 vertical", () => {
    const container = renderIntoDocument(<Banner />);
    const root = container.firstElementChild as HTMLElement;
    // 236px 너비 확인
    expect(root.style.width).toBe("236px");
    expect(root.style.height).toBe("315px");
  });

  it("orientation=horizontal이면 280×188 크기", () => {
    const container = renderIntoDocument(<Banner orientation="horizontal" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.width).toBe("280px");
    expect(root.style.height).toBe("188px");
  });

  // 텍스트 오버레이 ────────────────────────────────────────

  it("vertical에서 label/title/subtitle 렌더링", () => {
    const container = renderIntoDocument(
      <Banner
        orientation="vertical"
        label="Melon Event"
        title="홍이삭"
        subtitle="단독 콘서트 'Sway' 초대 이벤트"
      />,
    );
    expect(container.textContent).toContain("Melon Event");
    expect(container.textContent).toContain("홍이삭");
    expect(container.textContent).toContain("단독 콘서트 'Sway' 초대 이벤트");
  });

  it("horizontal에서 텍스트 오버레이 미렌더링", () => {
    const container = renderIntoDocument(
      <Banner
        orientation="horizontal"
        label="Melon Event"
        title="홍이삭"
        subtitle="부제"
      />,
    );
    expect(container.textContent).toBe("");
  });

  // 이미지 ────────────────────────────────────────────────

  it("imageSrc가 있으면 img 태그 렌더링", () => {
    const container = renderIntoDocument(
      <Banner
        imageSrc="https://example.com/img.jpg"
        imageAlt="테스트 이미지"
      />,
    );
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img?.src).toContain("example.com/img.jpg");
    expect(img?.alt).toBe("테스트 이미지");
  });

  it("imageSrc가 없으면 placeholder div 렌더링", () => {
    const container = renderIntoDocument(<Banner />);
    const img = container.querySelector("img");
    expect(img).toBeNull();
  });

  // 클릭 ──────────────────────────────────────────────────

  it("onClick이 있으면 role=button 부여", () => {
    const container = renderIntoDocument(<Banner onClick={() => {}} />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("role")).toBe("button");
    expect(root.getAttribute("tabindex")).toBe("0");
  });

  it("onClick 없으면 role 속성 없음", () => {
    const container = renderIntoDocument(<Banner />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("role")).toBeNull();
  });

  it("클릭 시 onClick 핸들러 호출", () => {
    const handleClick = vi.fn();
    const container = renderIntoDocument(<Banner onClick={handleClick} />);
    const root = container.firstElementChild as HTMLElement;
    act(() => {
      root.click();
    });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // className ──────────────────────────────────────────────

  it("className prop이 적용됨", () => {
    const container = renderIntoDocument(<Banner className="custom-class" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("custom-class")).toBe(true);
  });
});
