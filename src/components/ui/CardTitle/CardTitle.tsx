/**
 * CardTitle
 *
 * 카드에 표시되는 제목 텍스트 컴포넌트.
 * - default: 텍스트만 표시
 * - focus: 텍스트 + 하단 보더(grey) 표시
 *
 * Figma: https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8?node-id=2123-1441
 */

import type { CSSProperties } from "react";

export type CardTitleState = "default" | "focus";

export interface CardTitleProps {
  /** 표시할 제목 텍스트 */
  text: string;
  /** 상태 (default: 기본 / focus: 하단 보더 표시) */
  state?: CardTitleState;
  /** 추가 CSS 클래스 */
  className?: string;
}

export function CardTitle({
  text,
  state = "default",
  className,
}: CardTitleProps) {
  const wrapperStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    ...(state === "focus"
      ? {
          borderBottom: `1px solid var(--color-border-grey)`,
          paddingBottom: "1px",
        }
      : {}),
  };

  const textStyle: CSSProperties = {
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    fontWeight: "var(--font-weight-bold)",
    lineHeight: "var(--line-height-16)",
    color: "var(--color-text-grey)",
    whiteSpace: "nowrap",
    letterSpacing: 0,
  };

  return (
    <div style={wrapperStyle} className={className}>
      <p style={textStyle}>{text}</p>
    </div>
  );
}
