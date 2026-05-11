import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";

import { ChartList } from "./ChartList";
import type { ChartItem } from "./ChartList";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-?node-id=50-13516";

/* ─── Mock Data ──────────────────────────────────────────── */

const SAMPLE_ITEMS: ChartItem[] = [
  {
    rank: 1,
    rankChange: "same",
    rankDiff: 0,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
    thumbnailUrl:
      "https://cdnimg.melon.co.kr/cm/album/images/113/00/922/11300922_20230710161027_org.jpg",
  },
  {
    rank: 2,
    rankChange: "up",
    rankDiff: 3,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
  {
    rank: 3,
    rankChange: "down",
    rankDiff: 1,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
  {
    rank: 4,
    rankChange: "same",
    rankDiff: 0,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
  {
    rank: 5,
    rankChange: "up",
    rankDiff: 2,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
  {
    rank: 6,
    rankChange: "down",
    rankDiff: 4,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
  {
    rank: 7,
    rankChange: "same",
    rankDiff: 0,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
  {
    rank: 8,
    rankChange: "up",
    rankDiff: 1,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
  {
    rank: 9,
    rankChange: "down",
    rankDiff: 2,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
  {
    rank: 10,
    rankChange: "same",
    rankDiff: 0,
    title: "기쁨, 슬픔, 아름다운 마음",
    artist: "AKMU (악뮤)",
  },
];

/* ─── Meta ───────────────────────────────────────────────── */

const meta = {
  title: "UI/ChartList",
  component: ChartList,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { url: FIGMA_URL },
  },
  argTypes: {
    activeTab: {
      control: "radio",
      options: ["top100", "pop", "artist"],
      description: "현재 선택된 탭",
    },
  },
  args: {
    items: SAMPLE_ITEMS,
    activeTab: "top100",
  },
} satisfies Meta<typeof ChartList>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ─── Stories ────────────────────────────────────────────── */

export const Default: Story = {
  name: "Default / TOP 100",
  args: {
    activeTab: "top100",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 차트 목록 영역 존재 확인
    const region = canvas.getByRole("region", { name: "차트 목록" });
    await expect(region).toBeInTheDocument();

    // TOP 100 탭이 선택된 상태 확인
    const top100Tab = canvas.getByRole("tab", { name: "TOP 100" });
    await expect(top100Tab).toHaveAttribute("aria-selected", "true");

    // 셔플듣기, 더보기 버튼 존재 확인
    const shuffleBtn = canvas.getByRole("button", { name: "셔플듣기" });
    const moreBtn = canvas.getByRole("button", { name: "더보기" });
    await expect(shuffleBtn).toBeInTheDocument();
    await expect(moreBtn).toBeInTheDocument();
  },
};

export const TabPop: Story = {
  name: "Tab / POP 선택",
  args: {
    activeTab: "pop",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const popTab = canvas.getByRole("tab", { name: "POP" });
    await expect(popTab).toHaveAttribute("aria-selected", "true");
    await expect(popTab).toHaveClass("melon-chart-list__tab--active");
  },
};

export const TabArtist: Story = {
  name: "Tab / 아티스트 선택",
  args: {
    activeTab: "artist",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const artistTab = canvas.getByRole("tab", { name: "아티스트" });
    await expect(artistTab).toHaveAttribute("aria-selected", "true");
    await expect(artistTab).toHaveClass("melon-chart-list__tab--active");
  },
};

export const TabInteraction: Story = {
  name: "Interaction / 탭 클릭",
  args: {
    activeTab: "top100",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // POP 탭 클릭
    const popTab = canvas.getByRole("tab", { name: "POP" });
    await userEvent.click(popTab);

    // TOP 100 탭이 여전히 active (controlled 컴포넌트 — 외부에서 상태 관리)
    const top100Tab = canvas.getByRole("tab", { name: "TOP 100" });
    await expect(top100Tab).toBeInTheDocument();
  },
};

export const ShortList: Story = {
  name: "Short / 3개 아이템",
  args: {
    items: SAMPLE_ITEMS.slice(0, 3),
    activeTab: "top100",
  },
};

export const WithRankChanges: Story = {
  name: "Rank Changes / 다양한 변동",
  args: {
    items: [
      {
        rank: 1,
        rankChange: "same",
        rankDiff: 0,
        title: "유지 곡 제목",
        artist: "아티스트명",
        thumbnailUrl:
          "https://cdnimg.melon.co.kr/cm/album/images/113/00/922/11300922_20230710161027_org.jpg",
      },
      {
        rank: 2,
        rankChange: "up",
        rankDiff: 5,
        title: "상승 곡 제목이 조금 긴 경우 말줄임표 처리",
        artist: "아티스트명",
      },
      {
        rank: 3,
        rankChange: "down",
        rankDiff: 2,
        title: "하락 곡 제목",
        artist: "아티스트명",
      },
    ],
    activeTab: "top100",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 순위 변동 aria-label 확인
    const upLabel = canvas.getByLabelText("5위 상승");
    await expect(upLabel).toBeInTheDocument();

    const downLabel = canvas.getByLabelText("2위 하락");
    await expect(downLabel).toBeInTheDocument();

    const sameLabel = canvas.getByLabelText("변동 없음");
    await expect(sameLabel).toBeInTheDocument();
  },
};

export const EmptyList: Story = {
  name: "Empty / 아이템 없음",
  args: {
    items: [],
  },
};
