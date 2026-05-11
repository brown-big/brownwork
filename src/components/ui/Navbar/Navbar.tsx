import type { ReactNode } from "react";

import { Logo } from "../Logo/Logo";
import { SearchBar } from "../SearchBar/SearchBar";
import { Tab, TabList } from "../Tab/Tab";
import "./Navbar.css";

// ─── UtilMenuItem ────────────────────────────────────────

export interface UtilMenuItem {
  /** 유틸 탭 고유 키 */
  id: string;
  /** 유틸 탭 레이블 */
  label: string;
  /** 유틸 탭 아이콘 (선택) */
  icon?: ReactNode;
  /** 선택 상태 */
  selected?: boolean;
  /** 클릭 핸들러 */
  onClick?: () => void;
}

// ─── NavItem (GNB 탭 데이터) ─────────────────────────────

export interface NavItem {
  /** 탭 고유 키 */
  id: string;
  /** 탭 레이블 */
  label: string;
  /** 탭 아이콘 (선택) */
  icon?: ReactNode;
}

// ─── RankBadge ──────────────────────────────────────────

export type RankChange = "up" | "down" | "none";

export interface RankBadgeProps {
  /** 순위 변동 방향 */
  change: RankChange;
  /** 변동 수치 (0이면 표시 안 함) */
  delta?: number;
}

export function RankBadge({ change, delta = 0 }: RankBadgeProps) {
  if (change === "none" || delta === 0) return null;

  const classes = [
    "melon-rank-badge",
    change === "up" ? "melon-rank-badge--up" : "melon-rank-badge--down",
  ].join(" ");

  return (
    <span
      className={classes}
      aria-label={`${change === "up" ? "상승" : "하락"} ${delta}위`}
    >
      {change === "up" ? "▲" : "▼"}
      {delta}
    </span>
  );
}

// ─── NavbarProps ─────────────────────────────────────────

export interface NavbarProps {
  // ─ UtilMenu 행 ─
  /** 좌측 유틸 탭 목록 */
  utilLeft?: UtilMenuItem[];
  /** 우측 유틸 탭 목록 (구분선으로 분리) */
  utilRight?: UtilMenuItem[];
  /** 유틸 탭 클릭 핸들러 */
  onUtilClick?: (id: string) => void;

  // ─ Main 행 (로고 + 검색바 + 인기검색어) ─
  /** 로고 크기 */
  logoSize?: "sm" | "md" | "lg";
  /** 검색바 값 (controlled) */
  searchValue?: string;
  /** 검색바 placeholder */
  searchPlaceholder?: string;
  /** 검색어 변경 핸들러 */
  onSearchChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 검색어 지우기 핸들러 */
  onSearchClear?: () => void;
  /** 인기검색어 표시 데이터 */
  displayKeyword?: {
    rank: number;
    keyword: string;
    rankChange?: RankChange;
    rankDelta?: number;
  };

  // ─ GnbMenu 행 ─
  /** 좌측 GNB 탭 목록 */
  gnbTabs?: NavItem[];
  /** 우측 고정 탭 (예: "전체보기") */
  gnbExtra?: NavItem;
  /** 현재 선택된 탭 id */
  activeTabId?: string;
  /** 탭 변경 핸들러 */
  onTabChange?: (id: string) => void;
  /** 탭 크기 */
  tabSize?: "lg" | "md" | "sm";

  /** 추가 CSS 클래스 */
  className?: string;
}

/**
 * Navbar — 멜론 상단 내비게이션 바
 *
 * 세 행으로 구성됩니다.
 * - UtilMenu 행: 좌측 Label 탭 + 우측 아이콘+Label 탭 (구분선으로 분리)
 * - Main 행: 로고 + 검색바 + 인기검색어
 * - GnbMenu 행: GNB 탭 목록 + 우측 고정 탭
 */
export function Navbar({
  utilLeft = [],
  utilRight = [],
  onUtilClick,
  logoSize = "md",
  searchValue,
  searchPlaceholder,
  onSearchChange,
  onSearchClear,
  displayKeyword,
  gnbTabs = [],
  gnbExtra,
  activeTabId,
  onTabChange,
  tabSize = "md",
  className,
}: NavbarProps) {
  const rootClasses = ["melon-navbar", className].filter(Boolean).join(" ");

  const hasUtil = utilLeft.length > 0 || utilRight.length > 0;
  const hasGnb = gnbTabs.length > 0 || gnbExtra != null;

  return (
    <header className={rootClasses} role="banner">
      {/* UtilMenu 행 */}
      {hasUtil && (
        <div className="melon-navbar__util">
          {/* 좌측 유틸 탭 */}
          <div className="melon-navbar__util-left">
            {utilLeft.map((item) => (
              <button
                key={item.id}
                type="button"
                className={[
                  "melon-navbar__util-tab",
                  item.selected ? "melon-navbar__util-tab--selected" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-selected={item.selected ?? false}
                onClick={() => {
                  item.onClick?.();
                  onUtilClick?.(item.id);
                }}
              >
                {item.icon && (
                  <span className="melon-navbar__util-tab-icon">
                    {item.icon}
                  </span>
                )}
                <span className="melon-navbar__util-tab-label">
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          {/* 우측 유틸 탭 */}
          {utilRight.length > 0 && (
            <div className="melon-navbar__util-right">
              {utilRight.map((item, idx) => (
                <div key={item.id} className="melon-navbar__util-right-item">
                  {idx > 0 && (
                    <span
                      className="melon-navbar__util-divider"
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    className={[
                      "melon-navbar__util-tab",
                      item.selected ? "melon-navbar__util-tab--selected" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-selected={item.selected ?? false}
                    onClick={() => {
                      item.onClick?.();
                      onUtilClick?.(item.id);
                    }}
                  >
                    {item.icon && (
                      <span className="melon-navbar__util-tab-icon">
                        {item.icon}
                      </span>
                    )}
                    <span className="melon-navbar__util-tab-label">
                      {item.label}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Main 행: 로고 + 검색바 + 인기검색어 */}
      <div className="melon-navbar__main">
        <div className="melon-navbar__logo">
          <Logo size={logoSize} />
        </div>

        <div className="melon-navbar__search">
          <SearchBar
            value={searchValue}
            placeholder={searchPlaceholder}
            onChange={onSearchChange}
            onClear={onSearchClear}
          />
        </div>

        {displayKeyword && (
          <div className="melon-navbar__keyword">
            <span className="melon-navbar__keyword-rank">
              {displayKeyword.rank}
            </span>
            <span className="melon-navbar__keyword-text">
              {displayKeyword.keyword}
            </span>
            {displayKeyword.rankChange && displayKeyword.rankDelta != null && (
              <RankBadge
                change={displayKeyword.rankChange}
                delta={displayKeyword.rankDelta}
              />
            )}
          </div>
        )}
      </div>

      {/* GnbMenu 행 */}
      {hasGnb && (
        <nav className="melon-navbar__gnb" aria-label="메인 내비게이션">
          <TabList size={tabSize}>
            {gnbTabs.map((tab) => (
              <Tab
                key={tab.id}
                size={tabSize}
                icon={tab.icon}
                label={tab.label}
                selected={tab.id === activeTabId}
                onClick={() => onTabChange?.(tab.id)}
              />
            ))}
          </TabList>

          {gnbExtra && (
            <Tab
              size={tabSize}
              icon={gnbExtra.icon}
              label={gnbExtra.label}
              selected={gnbExtra.id === activeTabId}
              onClick={() => onTabChange?.(gnbExtra.id)}
              className="melon-navbar__gnb-extra"
            />
          )}
        </nav>
      )}
    </header>
  );
}
