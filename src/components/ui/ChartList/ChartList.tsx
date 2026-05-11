import type { MouseEventHandler, ReactNode } from "react";

import { Button } from "../Button";
import "./ChartList.css";

/* ─── Types ──────────────────────────────────────────────── */

export type RankChange = "up" | "down" | "same";

export interface ChartItem {
  /** 순위 번호 (1-based) */
  rank: number;
  /** 순위 변동 방향 */
  rankChange: RankChange;
  /** 순위 변동 수치 (0이면 유지로 표시) */
  rankDiff: number;
  /** 곡 제목 */
  title: string;
  /** 아티스트 명 */
  artist: string;
  /** 앨범 아트 이미지 URL (1번 곡은 표시, 나머지는 숨김) */
  thumbnailUrl?: string;
}

export type ChartTab = "top100" | "pop" | "artist";

export interface ChartListProps {
  /** 차트 아이템 배열 */
  items: ChartItem[];
  /** 현재 선택된 탭 */
  activeTab?: ChartTab;
  /** 탭 변경 콜백 */
  onTabChange?: (tab: ChartTab) => void;
  /** 셔플듣기 버튼 클릭 콜백 */
  onShuffle?: MouseEventHandler<HTMLButtonElement>;
  /** 더보기 버튼 클릭 콜백 */
  onMore?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

/* ─── Sub-components ────────────────────────────────────── */

function RankChangeIcon({ change }: { change: RankChange }): ReactNode {
  if (change === "up") {
    return (
      <svg
        width="5"
        height="6"
        viewBox="0 0 5 6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M2.5 0L5 6H0L2.5 0Z" fill="var(--color-text-rank-up)" />
      </svg>
    );
  }
  if (change === "down") {
    return (
      <svg
        width="5"
        height="6"
        viewBox="0 0 5 6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M2.5 6L0 0H5L2.5 6Z" fill="var(--color-text-rank-down)" />
      </svg>
    );
  }
  /* same */
  return (
    <svg
      width="5"
      height="2"
      viewBox="0 0 5 2"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="5" height="2" fill="var(--color-text-grey)" />
    </svg>
  );
}

function ChartThumbnail({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="melon-chart-list__thumb" aria-label={alt}>
      {src ? (
        <img src={src} alt={alt} className="melon-chart-list__thumb-img" />
      ) : (
        <div className="melon-chart-list__thumb-placeholder" />
      )}
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────── */

export function ChartList({
  items,
  activeTab = "top100",
  onTabChange,
  onShuffle,
  onMore,
  className,
}: ChartListProps) {
  const tabLabels: Record<ChartTab, string> = {
    top100: "TOP 100",
    pop: "POP",
    artist: "아티스트",
  };

  return (
    <div
      className={["melon-chart-list", className].filter(Boolean).join(" ")}
      role="region"
      aria-label="차트 목록"
    >
      {/* ── 탭 영역 ── */}
      <div className="melon-chart-list__tabs" role="tablist">
        {(["top100", "pop", "artist"] as ChartTab[]).map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            className={[
              "melon-chart-list__tab",
              activeTab === tab && "melon-chart-list__tab--active",
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => onTabChange?.(tab)}
          >
            {tab === "artist" && (
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="melon-chart-list__tab-icon"
                aria-hidden="true"
              >
                <path
                  d="M8 1.5L9.545 6.045H14.364L10.409 8.91L11.955 13.455L8 10.59L4.045 13.455L5.591 8.91L1.636 6.045H6.455L8 1.5Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>
            )}
            <span>{tabLabels[tab]}</span>
          </button>
        ))}
      </div>

      {/* ── 곡 목록 ── */}
      <ol className="melon-chart-list__items" aria-label="차트 순위">
        {items.map((item, index) => {
          const isFirst = index === 0;
          const isEven = index % 2 === 0;
          return (
            <li
              key={`${item.rank}-${item.title}`}
              className={[
                "melon-chart-list__item",
                isEven
                  ? "melon-chart-list__item--white"
                  : "melon-chart-list__item--grey",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {/* 순위 번호 */}
              <div
                className="melon-chart-list__rank"
                aria-label={`순위 ${item.rank}`}
              >
                <span className="melon-chart-list__rank-number">
                  {item.rank}
                </span>
              </div>

              {/* 순위 변동 */}
              <div
                className="melon-chart-list__rank-change"
                aria-label={
                  item.rankChange === "up"
                    ? `${item.rankDiff}위 상승`
                    : item.rankChange === "down"
                      ? `${item.rankDiff}위 하락`
                      : "변동 없음"
                }
              >
                <RankChangeIcon change={item.rankChange} />
                <span
                  className={[
                    "melon-chart-list__rank-diff",
                    item.rankChange === "up" &&
                      "melon-chart-list__rank-diff--up",
                    item.rankChange === "down" &&
                      "melon-chart-list__rank-diff--down",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {item.rankDiff > 0 ? item.rankDiff : ""}
                </span>
              </div>

              {/* 1위만 썸네일 표시 */}
              {isFirst && (
                <div className="melon-chart-list__album">
                  <ChartThumbnail src={item.thumbnailUrl} alt={item.title} />
                </div>
              )}

              {/* 곡 정보 */}
              <div
                className={[
                  "melon-chart-list__info",
                  isFirst && "melon-chart-list__info--featured",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <p className="melon-chart-list__title">{item.title}</p>
                <p className="melon-chart-list__artist">{item.artist}</p>
              </div>
            </li>
          );
        })}
      </ol>

      {/* ── 하단 버튼 영역 ── */}
      <div className="melon-chart-list__footer">
        <Button size="sm" variant="outline" onClick={onShuffle}>
          셔플듣기
        </Button>
        <Button size="sm" variant="outline" onClick={onMore}>
          더보기
        </Button>
      </div>
    </div>
  );
}
