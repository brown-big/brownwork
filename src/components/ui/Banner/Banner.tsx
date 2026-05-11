/**
 * Banner
 *
 * 이벤트/프로모션 배너 컴포넌트.
 *
 * - orientation="vertical" (236×315): 아티스트 이미지 배경 + 하단 블러 텍스트 오버레이
 * - orientation="horizontal" (280×188): 이미지 전체 채움 (텍스트 없음)
 *
 * Figma: https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=50-12922
 */

import type { CSSProperties } from "react";

export type BannerOrientation = "vertical" | "horizontal";

export interface BannerProps {
  /** 배너 방향/레이아웃 */
  orientation?: BannerOrientation;
  /** 배너 이미지 URL */
  imageSrc?: string;
  /** 이미지 alt 텍스트 */
  imageAlt?: string;
  /**
   * 이벤트 레이블 (vertical에서만 표시, 예: "Melon Event")
   * 노란색 소제목
   */
  label?: string;
  /**
   * 메인 타이틀 (vertical에서만 표시, 예: 아티스트명)
   * 흰색 굵은 텍스트
   */
  title?: string;
  /**
   * 부제 (vertical에서만 표시, 예: 이벤트 설명)
   * 반투명 흰색 작은 텍스트
   */
  subtitle?: string;
  /** 배너 클릭 핸들러 */
  onClick?: () => void;
  /** 추가 CSS 클래스 */
  className?: string;
}

export function Banner({
  orientation = "vertical",
  imageSrc,
  imageAlt = "",
  label,
  title,
  subtitle,
  onClick,
  className,
}: BannerProps) {
  const isVertical = orientation === "vertical";

  const rootStyle: CSSProperties = {
    position: "relative",
    overflow: "clip",
    flexShrink: 0,
    cursor: onClick ? "pointer" : undefined,
    width: isVertical ? "236px" : "280px",
    height: isVertical ? "315px" : "188px",
  };

  const imgWrapperStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
  };

  const imgStyle: CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };

  const imgPlaceholderStyle: CSSProperties = {
    width: "100%",
    height: "100%",
    backgroundColor: "var(--primitive-black-10)",
  };

  // 하단 텍스트 오버레이 (vertical 전용)
  const overlayStyle: CSSProperties = {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "236px",
    height: "90px",
    display: "flex",
    flexDirection: "column",
    gap: "var(--spacing-xxs)",
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: "var(--spacing-md)",
    paddingTop: "var(--spacing-xs)",
    paddingBottom: "var(--spacing-xs)",
    boxSizing: "border-box",
    backgroundColor: "var(--primitive-green-800)",
    backdropFilter: "blur(2px)",
    whiteSpace: "nowrap",
  };

  // 이벤트 레이블 (노란색)
  const labelStyle: CSSProperties = {
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    fontWeight: "var(--font-weight-bold)",
    lineHeight: "var(--line-height-16)",
    color: "var(--primitive-yellow-400)",
    margin: 0,
  };

  // 메인 타이틀 (흰색 굵게)
  const titleStyle: CSSProperties = {
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-17)",
    fontWeight: "var(--font-weight-bold)",
    lineHeight: "28px" /* ⚠️ 누락된 토큰: Figma line-height 28px, 토큰 없음 */,
    color: "var(--color-text-primary-white)",
    margin: 0,
  };

  // 부제 (반투명 흰색)
  const subtitleStyle: CSSProperties = {
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-13)",
    fontWeight: "var(--font-weight-regular)",
    lineHeight: "var(--line-height-16)",
    color: "var(--primitive-white-60)",
    margin: 0,
  };

  return (
    <div
      style={rootStyle}
      className={className}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {/* 배경 이미지 */}
      <div style={imgWrapperStyle}>
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt} style={imgStyle} />
        ) : (
          <div style={imgPlaceholderStyle} />
        )}
      </div>

      {/* 텍스트 오버레이 (vertical 전용) */}
      {isVertical && (label || title || subtitle) && (
        <div style={overlayStyle}>
          {label && <p style={labelStyle}>{label}</p>}
          {title && <p style={titleStyle}>{title}</p>}
          {subtitle && <p style={subtitleStyle}>{subtitle}</p>}
        </div>
      )}
    </div>
  );
}
