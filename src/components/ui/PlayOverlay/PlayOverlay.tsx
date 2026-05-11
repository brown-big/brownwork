/**
 * PlayOverlay
 *
 * 카드 위에 표시되는 원형 재생 버튼 오버레이.
 * - default: 흰색 테두리 + 흰색 플레이 아이콘
 * - hover: 초록(secondary) 테두리 + 초록 플레이 아이콘
 *
 * Figma: https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8?node-id=2123-2334
 */

import type { CSSProperties } from "react";

export type PlayOverlayState = "default" | "hover";

export interface PlayOverlayProps {
  /** 버튼 상태 (default: 흰색, hover: 초록) */
  state?: PlayOverlayState;
  /** 버튼 클릭 핸들러 */
  onClick?: () => void;
  /** 접근성 레이블 */
  "aria-label"?: string;
  /** 추가 CSS 클래스 */
  className?: string;
}

const ICON_COLOR: Record<PlayOverlayState, string> = {
  default: "var(--color-icon-white)",
  hover: "var(--color-icon-secondary)",
};

const BORDER_COLOR: Record<PlayOverlayState, string> = {
  default: "var(--color-icon-white)",
  hover: "var(--color-icon-secondary)",
};

export function PlayOverlay({
  state = "default",
  onClick,
  "aria-label": ariaLabel = "재생",
  className,
}: PlayOverlayProps) {
  const iconColor = ICON_COLOR[state];
  const borderColor = BORDER_COLOR[state];

  const wrapperStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "37px",
    height: "37px",
    borderRadius: "50%",
    border: `1px solid ${borderColor}`,
    overflow: "hidden",
    flexShrink: 0,
    cursor: onClick ? "pointer" : undefined,
    background: "transparent",
    padding: 0,
  };

  const iconStyle: CSSProperties = {
    display: "block",
    width: "15px",
    height: "18px",
    color: iconColor,
  };

  const Tag = onClick ? "button" : "div";

  return (
    <Tag
      style={wrapperStyle}
      className={className}
      onClick={onClick}
      aria-label={onClick ? ariaLabel : undefined}
      role={onClick ? "button" : undefined}
    >
      {/* 플레이(삼각형) 아이콘 — 위쪽 꼭짓점 삼각형을 90도 회전하여 오른쪽 방향으로 */}
      <svg
        viewBox="0 0 18 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          ...iconStyle,
          transform: "rotate(90deg)",
        }}
        aria-hidden="true"
      >
        <path d="M9 0L18 15H0L9 0Z" fill="currentColor" />
      </svg>
    </Tag>
  );
}
