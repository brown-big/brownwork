import type { ReactNode } from "react";

import "./Tab.css";

export type TabSize = "lg" | "md" | "sm";

export interface TabProps {
  /** 탭 크기: lg (아이콘+텍스트, 17px), md (아이콘+텍스트, 13px), sm (텍스트만, 13px) */
  size: TabSize;
  /** 아이콘 (lg, md에서만 표시) */
  icon?: ReactNode;
  /** 탭 레이블 텍스트 */
  label: string;
  /** 선택된 탭 상태 */
  selected?: boolean;
  /** 비활성화 상태 */
  disabled?: boolean;
  /** 클릭 핸들러 */
  onClick?: () => void;
  /** 추가 클래스명 */
  className?: string;
}

export interface TabListProps {
  /** 탭 목록 크기 — 구분선 색상에 영향 */
  size?: TabSize;
  /** Tab 컴포넌트 자식 요소 */
  children: ReactNode;
  /** 추가 클래스명 */
  className?: string;
}

export function Tab({
  size,
  icon,
  label,
  selected = false,
  disabled = false,
  onClick,
  className,
}: TabProps) {
  const classes = [
    "melon-tab",
    `melon-tab--${size}`,
    selected ? "melon-tab--selected" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const showIcon = (size === "lg" || size === "md") && icon != null;

  return (
    <button
      type="button"
      className={classes}
      disabled={disabled}
      aria-disabled={disabled}
      aria-selected={selected}
      onClick={disabled ? undefined : onClick}
    >
      {showIcon && <span className="melon-tab__icon">{icon}</span>}
      <span className="melon-tab__label">{label}</span>
    </button>
  );
}

/**
 * TabList — Tab 컴포넌트들을 감싸는 컨테이너.
 * Tab 사이마다 구분선(divider)을 자동으로 삽입합니다.
 */
export function TabList({ size = "md", children, className }: TabListProps) {
  const classes = ["melon-tab-list", `melon-tab-list--${size}`, className]
    .filter(Boolean)
    .join(" ");

  const childArray = Array.isArray(children) ? children : [children];
  const validChildren = childArray.filter(Boolean);

  return (
    <div className={classes} role="tablist">
      {validChildren.map((child, index) => (
        <div key={index} style={{ display: "contents" }} data-tab-list-item="">
          {child}
          {index < validChildren.length - 1 && (
            <span className="melon-tab-list__divider" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  );
}
