/**
 * CardImage
 *
 * 카드에 표시되는 이미지 컴포넌트.
 * - sm: 156x156px (정사각형, 앨범 커버 등)
 * - md: 223x148px (가로형, 영상 썸네일 등)
 *
 * Figma: https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8?node-id=2135-1228
 */

import type { CSSProperties } from "react";

export type CardImageSize = "sm" | "md";

export interface CardImageProps {
  /** 이미지 크기 (sm: 156x156 / md: 223x148) */
  size?: CardImageSize;
  /** 이미지 URL */
  src: string;
  /** 이미지 대체 텍스트 */
  alt?: string;
  /** 추가 CSS 클래스 */
  className?: string;
}

const SIZE_STYLES: Record<CardImageSize, CSSProperties> = {
  sm: { width: "156px", height: "156px" },
  md: { width: "223px", height: "148px" },
};

export function CardImage({
  size = "sm",
  src,
  alt = "",
  className,
}: CardImageProps) {
  const wrapperStyle: CSSProperties = {
    position: "relative",
    overflow: "hidden",
    flexShrink: 0,
    ...SIZE_STYLES[size],
  };

  const imgStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    pointerEvents: "none",
  };

  return (
    <div style={wrapperStyle} className={className}>
      <img src={src} alt={alt} style={imgStyle} />
    </div>
  );
}
