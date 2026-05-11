import "./Footer.css";

export interface FooterLink {
  /** 링크 레이블 */
  label: string;
  /** 링크 href (없으면 button 렌더) */
  href?: string;
  /** 볼드 강조 여부 (약관 목록 사용) */
  bold?: boolean;
}

export interface FooterProps {
  /**
   * 상단 메뉴 링크 목록 (멜론 스튜디오 등)
   * @default DEFAULT_MENU_LINKS
   */
  menuLinks?: FooterLink[];

  /**
   * 약관/정책 링크 목록
   * @default DEFAULT_POLICY_LINKS
   */
  policyLinks?: FooterLink[];

  /**
   * 회사 기본 정보 (주소, 대표이사, 사업자번호 등)
   * @default DEFAULT_COMPANY_INFO
   */
  companyInfoItems?: string[];

  /** 추가 CSS 클래스 */
  className?: string;
}

// ─── 기본 데이터 ─────────────────────────────────────────

export const DEFAULT_MENU_LINKS: FooterLink[] = [
  { label: "멜론 스튜디오" },
  { label: "Windows 플레이어" },
  { label: "Mac 플레이어" },
  { label: "iPad" },
  { label: "고객센터" },
];

export const DEFAULT_POLICY_LINKS: FooterLink[] = [
  { label: "이용약관", bold: true },
  { label: "위치기반서비스 이용약관", bold: true },
  { label: "개인정보처리방침", bold: true },
  { label: "청소년보호정책", bold: true },
  { label: "제휴/프로모션문의" },
  { label: "이메일주소무단수집거부", bold: true },
  { label: "파트너센터" },
];

export const DEFAULT_COMPANY_INFO_ITEMS: string[] = [
  "문의전화 : 1566-7727 (평일 09:00-18:00, 유료)",
  "(주)카카오엔터테인먼트  경기도 성남시 분당구 판교역로 235, 에이치스퀘어 N동 8, 9, 10층",
  "이메일 : melon_info@kakaoent.com",
  "공동대표이사 : 고정희, 장윤중",
  "호스팅서비스사업자 : (주)카카오엔터테인먼트",
  "사업자등록번호 : 220-88-02594",
  "© Kakao Entertainment Corp.",
  "통신판매업신고번호 : 2018-성남분당B-0004",
  "사업자정보확인",
];

/**
 * Footer — 멜론 웹 서비스 하단 푸터
 *
 * 상단 메뉴, 약관/정책 링크, 회사 사업자 정보 3단 구조.
 */
export function Footer({
  menuLinks = DEFAULT_MENU_LINKS,
  policyLinks = DEFAULT_POLICY_LINKS,
  companyInfoItems = DEFAULT_COMPANY_INFO_ITEMS,
  className,
}: FooterProps) {
  const rootClasses = ["melon-footer", className].filter(Boolean).join(" ");

  return (
    <footer className={rootClasses} role="contentinfo">
      {/* 상단 메뉴 영역 */}
      <nav className="melon-footer__menu" aria-label="푸터 메뉴">
        <ul className="melon-footer__menu-list" role="list">
          {menuLinks.map((item) => (
            <li key={item.label} className="melon-footer__menu-item">
              {item.href ? (
                <a href={item.href} className="melon-footer__menu-link">
                  {item.label}
                </a>
              ) : (
                <span className="melon-footer__menu-link">{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* 약관/정책 링크 영역 */}
      <nav className="melon-footer__policy" aria-label="약관 및 정책">
        <ul className="melon-footer__policy-list" role="list">
          {policyLinks.map((item) => (
            <li key={item.label} className="melon-footer__policy-item">
              {item.href ? (
                <a
                  href={item.href}
                  className={[
                    "melon-footer__policy-link",
                    item.bold ? "melon-footer__policy-link--bold" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  className={[
                    "melon-footer__policy-link",
                    item.bold ? "melon-footer__policy-link--bold" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* 회사 정보 영역 */}
      <div className="melon-footer__company" aria-label="회사 정보">
        <ul className="melon-footer__company-list" role="list">
          {companyInfoItems.map((item, index) => (
            <li key={index} className="melon-footer__company-item">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
