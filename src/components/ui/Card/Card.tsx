/**
 * Card
 *
 * 두 가지 레이아웃 유형을 지원하는 카드 컴포넌트.
 *
 * - CardCompact: 정사각형(156×156) 썸네일 카드
 *   - state="default": 전체 dim + PlayOverlay + 타이틀/아티스트
 *   - state="hover": 하단 narrow dim + 아티스트명
 *
 * - CardDetailed: 이미지 + 텍스트 라벨 카드
 *   - layout="vertical": 이미지 위 / 라벨 아래 세로 배치
 *   - layout="horizontal": 이미지 좌 / 라벨 우 가로 배치
 *   - state="default": 기본 텍스트
 *   - state="focus": CardTitle에 하단 보더 표시
 *
 * Figma: https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=50-12357
 */

import type { CSSProperties } from "react";
import { CardTitle } from "../CardTitle/CardTitle";
import { PlayOverlay } from "../PlayOverlay/PlayOverlay";

// ────────────────────────────────────────────────────────────
// CardCompact
// ────────────────────────────────────────────────────────────

export type CardCompactState = "default" | "hover";

export interface CardCompactProps {
  /** 카드 상태 */
  state?: CardCompactState;
  /** 콘텐츠 제목 (default state에서만 표시) */
  title?: string;
  /** 아티스트명 */
  artist?: string;
  /** 썸네일 이미지 URL */
  imageSrc?: string;
  /** 이미지 alt 텍스트 */
  imageAlt?: string;
  /** 재생 버튼 클릭 핸들러 */
  onPlay?: () => void;
  /** 추가 CSS 클래스 */
  className?: string;
}

export function CardCompact({
  state = "hover",
  title,
  artist = "Various Artists",
  imageSrc,
  imageAlt = "",
  onPlay,
  className,
}: CardCompactProps) {
  const isDefault = state === "default";

  const wrapperStyle: CSSProperties = {
    position: "relative",
    width: "156px",
    height: "156px",
    overflow: isDefault ? undefined : "clip",
    flexShrink: 0,
  };

  const thumbnailStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    overflow: "clip",
    width: "156px",
    height: "156px",
    border: `1px solid var(--primitive-black-10)`,
    boxSizing: "border-box",
  };

  const imgStyle: CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };

  const dimStyle: CSSProperties = {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "156px",
    backdropFilter: "blur(2px)",
    backgroundColor: "var(--primitive-black-80)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: isDefault ? "center" : undefined,
    paddingTop: isDefault ? undefined : "var(--spacing-xs)",
    height: isDefault ? "156px" : "30px",
  };

  const labelStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    fontWeight: "var(--font-weight-regular)",
    lineHeight: "var(--line-height-18)",
    color: "var(--color-text-primary-white)",
    textAlign: "center",
    whiteSpace: "nowrap",
  };

  return (
    <div style={wrapperStyle} className={className}>
      {/* 썸네일 이미지 */}
      <div style={thumbnailStyle}>
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt} style={imgStyle} />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "var(--primitive-black-10)",
            }}
          />
        )}
      </div>

      {/* Dim 오버레이 */}
      <div style={dimStyle}>
        <div style={labelStyle}>
          {isDefault && title && (
            <p style={{ lineHeight: "var(--line-height-18)", margin: 0 }}>
              {title}
            </p>
          )}
          <p style={{ lineHeight: "var(--line-height-18)", margin: 0 }}>
            {artist}
          </p>
        </div>

        {/* 재생 버튼 (default state에서만) */}
        {isDefault && (
          <div
            style={{
              position: "absolute",
              right: "var(--spacing-xs)",
              bottom: "var(--spacing-xs)",
            }}
          >
            <PlayOverlay state="default" onClick={onPlay} aria-label="재생" />
          </div>
        )}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// CardDetailed
// ────────────────────────────────────────────────────────────

export type CardDetailedLayout = "vertical" | "horizontal";
export type CardDetailedState = "default" | "focus";

export interface CardDetailedProps {
  /** 레이아웃 방향 */
  layout?: CardDetailedLayout;
  /** 카드 상태 */
  state?: CardDetailedState;
  /** 콘텐츠 제목 */
  title?: string;
  /** 아티스트명 */
  artist?: string;
  /** 태그 (멜론TV 등) */
  tag?: string;
  /** 썸네일 이미지 URL */
  imageSrc?: string;
  /** 이미지 alt 텍스트 */
  imageAlt?: string;
  /** 추가 CSS 클래스 */
  className?: string;
}

export function CardDetailed({
  layout = "vertical",
  state = "default",
  title,
  artist,
  tag,
  imageSrc,
  imageAlt = "",
  className,
}: CardDetailedProps) {
  const isFocus = state === "focus";
  const isHorizontal = layout === "horizontal";

  const artistStyle: CSSProperties = {
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-12)",
    fontWeight: "var(--font-weight-regular)",
    lineHeight: "var(--line-height-16)",
    color: "var(--color-text-light-grey)",
    whiteSpace: "nowrap",
    margin: 0,
  };

  const tagStyle: CSSProperties = {
    fontFamily: "var(--font-family-sans)",
    fontSize: "var(--font-size-10)",
    fontWeight: "var(--font-weight-regular)",
    lineHeight: "var(--line-height-18)",
    color: "var(--color-surface-secondary)",
    whiteSpace: "nowrap",
    margin: 0,
  };

  const imgPlaceholder = (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "var(--primitive-black-10)",
      }}
    />
  );

  if (isHorizontal) {
    const wrapperStyle: CSSProperties = {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      gap: "var(--spacing-sm)",
      paddingLeft: "var(--spacing-md)",
      paddingRight: "var(--spacing-md)",
      width: "340px",
      boxSizing: "border-box",
    };

    const imageWrapperStyle: CSSProperties = {
      position: "relative",
      width: "110px",
      height: "73px",
      flexShrink: 0,
      overflow: "hidden",
    };

    const imgStyle: CSSProperties = {
      width: "119.6%",
      height: "100%",
      objectFit: "cover",
      position: "absolute",
      left: 0,
      top: 0,
    };

    return (
      <div style={wrapperStyle} className={className}>
        {/* 이미지 */}
        <div style={imageWrapperStyle}>
          {imageSrc ? (
            <img src={imageSrc} alt={imageAlt} style={imgStyle} />
          ) : (
            imgPlaceholder
          )}
        </div>

        {/* 라벨 영역 */}
        <div
          style={{
            display: "flex",
            flex: "1 0 0",
            alignItems: "center",
            gap: "var(--spacing-sm)",
            minWidth: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              flex: "1 0 0",
              flexDirection: "column",
              gap: "var(--spacing-2)",
              alignItems: "flex-start",
              minWidth: 0,
            }}
          >
            <CardTitle
              text={title ?? ""}
              state={isFocus ? "focus" : "default"}
            />
            <p style={artistStyle}>{artist}</p>
          </div>

          {tag && (
            <div
              style={{ display: "flex", alignItems: "center", flexShrink: 0 }}
            >
              <p style={tagStyle}>{tag}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // vertical layout
  const wrapperStyle: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "var(--spacing-xs)",
    alignItems: "flex-start",
  };

  const imageWrapperStyle: CSSProperties = {
    position: "relative",
    width: "223px",
    height: "148px",
    flexShrink: 0,
    overflow: "hidden",
  };

  const imgStyle: CSSProperties = {
    width: "119.6%",
    height: "100%",
    objectFit: "cover",
    position: "absolute",
    left: 0,
    top: 0,
  };

  return (
    <div style={wrapperStyle} className={className}>
      {/* 이미지 */}
      <div style={imageWrapperStyle}>
        {imageSrc ? (
          <img src={imageSrc} alt={imageAlt} style={imgStyle} />
        ) : (
          imgPlaceholder
        )}
      </div>

      {/* 라벨 영역 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-2)",
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        <CardTitle text={title ?? ""} state={isFocus ? "focus" : "default"} />
        <p style={artistStyle}>{artist}</p>
        {tag && <p style={tagStyle}>{tag}</p>}
      </div>
    </div>
  );
}
