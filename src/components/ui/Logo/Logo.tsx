import melonLogo from "@/assets/logo-melon.png";

export interface LogoProps {
  /** 로고 크기 */
  size?: "sm" | "md" | "lg";
  /** 추가 CSS 클래스 */
  className?: string;
  /** alt 텍스트 */
  alt?: string;
}

const SIZE_MAP: Record<
  NonNullable<LogoProps["size"]>,
  { width: number; height: number }
> = {
  sm: { width: 80, height: 22 },
  md: { width: 130, height: 36 },
  lg: { width: 195, height: 54 },
};

export function Logo({ size = "md", className, alt = "Melon" }: LogoProps) {
  const { width, height } = SIZE_MAP[size];
  return (
    <img
      src={melonLogo}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={{ display: "block", objectFit: "contain" }}
    />
  );
}
