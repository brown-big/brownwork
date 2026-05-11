/**
 * SlideIndicator
 *
 * 슬라이드 페이지 위치를 나타내는 dot 인디케이터 컴포넌트.
 * - focus: 현재 활성 dot (진한 테두리)
 * - default: 비활성 dot (연한 테두리)
 * - paused: 일시정지 아이콘 dot (항상 마지막 위치에 고정)
 *
 * Figma: https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8?node-id=2083-5752
 */

/** 개별 dot 상태 */
type DotState = "focus" | "default" | "paused";

interface SlideIndicatorDotProps {
  state: DotState;
}

function SlideIndicatorDot({ state }: SlideIndicatorDotProps) {
  return (
    <div
      style={{
        position: "relative",
        width: "10px",
        height: "10px",
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      {/* 원형 테두리 */}
      <svg
        viewBox="0 0 10 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: "block",
        }}
      >
        <circle
          cx="5"
          cy="5"
          r="4.375"
          stroke={
            state === "focus"
              ? "var(--color-icon-grey)"
              : "var(--color-icon-light-grey)"
          }
          strokeWidth="1.25"
        />
      </svg>

      {/* 일시정지 아이콘 (paused 상태만 표시) */}
      {state === "paused" && (
        <div
          style={{
            position: "absolute",
            top: "3px",
            left: "calc(50% + 0.35px)",
            transform: "translateX(-50%)",
            width: "2.7px",
            height: "4px",
          }}
        >
          <svg
            viewBox="0 0 2.7002 4"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: "block", width: "100%", height: "100%" }}
          >
            <path
              d="M0.700195 4H0V0H0.700195V4Z"
              fill="var(--color-icon-light-grey)"
            />
            <path
              d="M2.7002 4H2V0H2.7002V4Z"
              fill="var(--color-icon-light-grey)"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

export interface SlideIndicatorProps {
  /**
   * 현재 활성 슬라이드 인덱스 (1~4)
   * 해당 인덱스의 dot이 focus 상태로 표시됩니다.
   */
  activeIndex: 1 | 2 | 3 | 4;
  /** 접근성을 위한 현재 슬라이드 레이블 (스크린 리더용) */
  "aria-label"?: string;
  /** 추가 CSS 클래스 */
  className?: string;
}

/**
 * 슬라이드 인디케이터 컴포넌트.
 * 5개의 dot으로 구성 (4개 페이지 dot + 1개 고정 paused dot).
 */
export function SlideIndicator({
  activeIndex,
  "aria-label": ariaLabel,
  className,
}: SlideIndicatorProps) {
  const totalSlides = 4;

  return (
    <div
      role="tablist"
      aria-label={ariaLabel ?? `슬라이드 ${activeIndex} / ${totalSlides}`}
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--spacing-xxs)",
      }}
    >
      {Array.from({ length: totalSlides }, (_, i) => {
        const slideIndex = (i + 1) as 1 | 2 | 3 | 4;
        const isActive = slideIndex === activeIndex;
        return (
          <SlideIndicatorDot
            key={slideIndex}
            state={isActive ? "focus" : "default"}
          />
        );
      })}

      {/* 마지막 paused dot (항상 고정) */}
      <SlideIndicatorDot state="paused" />
    </div>
  );
}
