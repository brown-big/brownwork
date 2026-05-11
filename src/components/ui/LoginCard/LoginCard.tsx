import type { MouseEventHandler } from "react";

import { Button } from "../Button";
import "./LoginCard.css";

export type LoginCardTab = "none" | "register";

export interface LoginCardProps {
  /** 우측 탭 활성 상태: 'register' 선택 시 하단 border + 검정 텍스트 */
  activeTab?: LoginCardTab;
  /** 로그인 버튼 클릭 핸들러 */
  onLogin?: MouseEventHandler<HTMLButtonElement>;
  /** 회원가입 탭 클릭 핸들러 */
  onRegister?: MouseEventHandler<HTMLButtonElement>;
  /** 추가 클래스명 */
  className?: string;
}

export function LoginCard({
  activeTab = "none",
  onLogin,
  onRegister,
  className,
}: LoginCardProps) {
  const cardClasses = ["melon-login-card", className].filter(Boolean).join(" ");

  const tabClasses = [
    "melon-login-card__tab",
    activeTab === "register" ? "melon-login-card__tab--active" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cardClasses}>
      <div className="melon-login-card__top">
        <p className="melon-login-card__guide">
          멜론을 더 안전하게 이용하세요.
        </p>
        <button
          type="button"
          className={tabClasses}
          onClick={onRegister}
          aria-pressed={activeTab === "register"}
        >
          회원가
        </button>
      </div>
      <Button
        size="lg"
        variant="filled"
        className="melon-login-card__btn"
        onClick={onLogin}
      >
        로그인
      </Button>
    </div>
  );
}
