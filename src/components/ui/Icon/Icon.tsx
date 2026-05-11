import type { CSSProperties } from "react";

export type IconName =
  | "nav-arrow-left"
  | "nav-arrow-right"
  | "shuffle"
  | "ticket"
  | "star"
  | "search"
  | "arrow-up"
  | "arrow-left"
  | "arrow-right"
  | "up"
  | "close";

export type IconSize = "sm" | "md";

export type IconColor =
  | "black"
  | "white"
  | "accent"
  | "grey"
  | "light-grey"
  | "disabled";

export interface IconProps {
  name: IconName;
  size?: IconSize;
  color?: IconColor;
  className?: string;
  "aria-label"?: string;
  "aria-hidden"?: boolean;
}

const SIZE_MAP: Record<IconSize, string> = {
  sm: "var(--spacing-md)",
  md: "var(--spacing-xl)",
};

const COLOR_MAP: Record<IconColor, string> = {
  black: "var(--color-icon-black)",
  white: "var(--color-icon-white)",
  accent: "var(--color-icon-accent)",
  grey: "var(--color-icon-grey)",
  "light-grey": "var(--color-icon-light-grey)",
  disabled: "var(--color-icon-disabled)",
};

const ICON_CONTENT: Record<IconName, React.ReactNode> = {
  "nav-arrow-left": <path d="M15 6L9 12L15 18" />,
  "nav-arrow-right": <path d="M9 6L15 12L9 18" />,
  shuffle: (
    <>
      <path d="M2 18h3.5a4 4 0 003.2-1.6l5.6-7.8A4 4 0 0117.5 7H22" />
      <path d="M22 7l-3-3M22 7l-3 3" />
      <path d="M2 6h3.5a4 4 0 013.2 1.6l.6.8" />
      <path d="M22 17h-4.5a4 4 0 01-3.2-1.6l-.6-.8" />
      <path d="M22 17l-3-3M22 17l-3 3" />
    </>
  ),
  ticket: (
    <path d="M15 5H9C7.343 5 6 6.343 6 8v1.5a2.5 2.5 0 000 5V16c0 1.657 1.343 3 3 3h6c1.657 0 3-1.343 3-3v-1.5a2.5 2.5 0 000-5V8c0-1.657-1.343-3-3-3z" />
  ),
  star: (
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  ),
  search: (
    <>
      <path d="M17 17L22 22" />
      <circle cx="10" cy="10" r="7" />
    </>
  ),
  "arrow-up": <path d="M12 20V4M6 10l6-6 6 6" />,
  "arrow-left": <path d="M20 12H4M10 18l-6-6 6-6" />,
  "arrow-right": <path d="M4 12h16M14 6l6 6-6 6" />,
  // filled solid triangle — overrides parent stroke with fill
  up: (
    <path
      d="M12 4L22 19H2L12 4z"
      fill="currentColor"
      stroke="none"
      strokeWidth="0"
    />
  ),
  // X shape for close / clear actions
  close: (
    <>
      <path d="M18 6L6 18" />
      <path d="M6 6L18 18" />
    </>
  ),
};

export function Icon({
  name,
  size = "md",
  color,
  className,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
}: IconProps) {
  const style: CSSProperties = {
    width: SIZE_MAP[size],
    height: SIZE_MAP[size],
    color: color ? COLOR_MAP[color] : undefined,
    display: "block",
    flexShrink: 0,
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden ?? (ariaLabel ? undefined : true)}
    >
      {ICON_CONTENT[name]}
    </svg>
  );
}
