import type { ButtonHTMLAttributes, ReactNode } from "react";

import "./Button.css";

export type ButtonSize = "lg" | "md" | "sm";
export type ButtonVariant = "filled" | "outline";

export interface ButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "style"
> {
  /** 버튼 크기: lg (52px), md (40px), sm (24px) */
  size?: ButtonSize;
  /** 버튼 스타일: filled (채우기), outline (테두리) */
  variant?: ButtonVariant;
  /** 버튼 비활성화 상태 */
  disabled?: boolean;
  /** 버튼 텍스트 또는 자식 요소 */
  children?: ReactNode;
  className?: string;
}

export function Button({
  size = "md",
  variant = "filled",
  disabled = false,
  children = "Button",
  className,
  type = "button",
  ...rest
}: ButtonProps) {
  const classes = [
    "melon-btn",
    `melon-btn--${size}`,
    `melon-btn--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}
      aria-disabled={disabled}
      {...rest}
    >
      <span className="melon-btn__inner">{children}</span>
    </button>
  );
}
