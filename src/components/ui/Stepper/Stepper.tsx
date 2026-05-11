import type { ButtonHTMLAttributes, CSSProperties } from "react";

export interface StepperButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 화살표 방향 */
  arrow: "left" | "right";
  /** 버튼 상태 */
  state?: "default" | "focus";
}

export interface StepperTabProps {
  /** 이전(←) 클릭 핸들러 */
  onPrev?: () => void;
  /** 다음(→) 클릭 핸들러 */
  onNext?: () => void;
  /** 추가 CSS 클래스 */
  className?: string;
}

function ChevronLeftIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9.5 4.5L6 8L9.5 11.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6.5 4.5L10 8L6.5 11.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StepperButton({
  arrow,
  state = "default",
  className,
  style,
  ...props
}: StepperButtonProps) {
  const isLeft = arrow === "left";
  const isFocus = state === "focus";

  const baseStyle: CSSProperties = {
    width: 18,
    height: "var(--spacing-md)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    flexShrink: 0,
    cursor: "pointer",
    backgroundColor: "var(--color-surface-white)",
    border: `1px solid ${isFocus ? "var(--color-border-grey)" : "var(--color-border-default)"}`,
    borderRadius: isLeft
      ? `var(--radius-sm) 0 0 var(--radius-sm)`
      : `0 var(--radius-sm) var(--radius-sm) 0`,
    ...style,
  };

  return (
    <button
      type="button"
      aria-label={isLeft ? "이전" : "다음"}
      className={className}
      style={baseStyle}
      {...props}
    >
      {isLeft ? <ChevronLeftIcon /> : <ChevronRightIcon />}
    </button>
  );
}

export function StepperTab({ onPrev, onNext, className }: StepperTabProps) {
  return (
    <div
      style={{ display: "flex", alignItems: "center" }}
      className={className}
    >
      {/* -1px overlap to collapse shared border between buttons */}
      <StepperButton
        arrow="left"
        onClick={onPrev}
        style={{ marginRight: -1 }}
      />
      <StepperButton arrow="right" onClick={onNext} />
    </div>
  );
}
