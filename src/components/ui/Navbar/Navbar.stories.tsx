import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { useState } from "react";

import { Icon } from "../Icon/Icon";
import { Navbar, RankBadge } from "./Navbar";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-";

const meta = {
  title: "UI/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  parameters: {
    design: { url: FIGMA_URL },
    layout: "fullscreen",
  },
  argTypes: {
    logoSize: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    tabSize: {
      control: "select",
      options: ["lg", "md", "sm"],
    },
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 샘플 데이터 ─────────────────────────────────────────

const SAMPLE_UTIL_LEFT = [
  { id: "music", label: "뮤직", selected: true },
  { id: "video", label: "동영상" },
];

const SAMPLE_UTIL_RIGHT = [
  { id: "login", label: "로그인", icon: <Icon name="arrow-right" size="sm" /> },
  { id: "ticket", label: "이용권", icon: <Icon name="ticket" size="sm" /> },
  { id: "my", label: "MY", icon: <Icon name="star" size="sm" /> },
];

const SAMPLE_GNB_TABS = [
  { id: "home", label: "홈", icon: <Icon name="star" size="sm" /> },
  { id: "chart", label: "차트", icon: <Icon name="arrow-up" size="sm" /> },
  { id: "ticket", label: "티켓", icon: <Icon name="ticket" size="sm" /> },
  { id: "search", label: "검색", icon: <Icon name="search" size="sm" /> },
];

const GNB_EXTRA = { id: "all", label: "전체보기" };

// ─── Full (3행 모두) ─────────────────────────────────────

export const Full: Story = {
  name: "Navbar / Full (UtilMenu + Main + GnbMenu)",
  args: {
    utilLeft: SAMPLE_UTIL_LEFT,
    utilRight: SAMPLE_UTIL_RIGHT,
    logoSize: "md",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
    displayKeyword: {
      rank: 1,
      keyword: "아이유",
      rankChange: "up",
      rankDelta: 2,
    },
    gnbTabs: SAMPLE_GNB_TABS,
    gnbExtra: GNB_EXTRA,
    activeTabId: "home",
    tabSize: "md",
  },
};

// ─── UtilMenu 행만 ───────────────────────────────────────

export const UtilMenuOnly: Story = {
  name: "Navbar / UtilMenu 행만",
  args: {
    utilLeft: SAMPLE_UTIL_LEFT,
    utilRight: SAMPLE_UTIL_RIGHT,
    logoSize: "md",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
  },
};

// ─── Main 행 (검색바 + 인기검색어) ──────────────────────

export const MainWithKeyword: Story = {
  name: "Navbar / Main (로고 + 검색바 + 인기검색어)",
  args: {
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
    displayKeyword: {
      rank: 1,
      keyword: "아이유",
      rankChange: "up",
      rankDelta: 2,
    },
  },
};

export const MainWithKeywordDown: Story = {
  name: "Navbar / Main (순위 하락 키워드)",
  args: {
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
    displayKeyword: {
      rank: 3,
      keyword: "BTS",
      rankChange: "down",
      rankDelta: 1,
    },
  },
};

export const MainWithKeywordNone: Story = {
  name: "Navbar / Main (순위 변동 없음)",
  args: {
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
    displayKeyword: {
      rank: 5,
      keyword: "NewJeans",
      rankChange: "none",
      rankDelta: 0,
    },
  },
};

// ─── GnbMenu 탭 크기별 ───────────────────────────────────

export const GnbTabsMd: Story = {
  name: "Navbar / GnbMenu / md",
  args: {
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
    gnbTabs: SAMPLE_GNB_TABS,
    gnbExtra: GNB_EXTRA,
    activeTabId: "home",
    tabSize: "md",
  },
};

export const GnbTabsLg: Story = {
  name: "Navbar / GnbMenu / lg",
  args: {
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
    gnbTabs: SAMPLE_GNB_TABS,
    gnbExtra: GNB_EXTRA,
    activeTabId: "chart",
    tabSize: "lg",
  },
};

export const GnbTabsSm: Story = {
  name: "Navbar / GnbMenu / sm",
  args: {
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
    gnbTabs: [
      { id: "all", label: "전체" },
      { id: "domestic", label: "국내" },
      { id: "overseas", label: "해외" },
      { id: "idol", label: "아이돌" },
    ],
    activeTabId: "all",
    tabSize: "sm",
  },
};

// ─── RankBadge 독립 story ────────────────────────────────

export const RankBadgeVariants: Story = {
  name: "RankBadge / 순위 변동 뱃지",
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-md)",
        padding: "var(--spacing-xl)",
      }}
    >
      <p
        style={{
          fontSize: "var(--font-size-12)",
          color: "var(--color-text-grey)",
          margin: 0,
        }}
      >
        순위 변동 뱃지 — rank-up / rank-down 토큰 사용
      </p>
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-md)",
          alignItems: "center",
        }}
      >
        <RankBadge change="up" delta={3} />
        <RankBadge change="down" delta={2} />
        <RankBadge change="none" delta={0} />
      </div>
    </div>
  ),
};

// ─── 인터랙션: GNB 탭 클릭 ──────────────────────────────

export const GnbTabInteraction: Story = {
  name: "Interaction / GNB 탭 클릭으로 activeTab 변경",
  args: {
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
    gnbTabs: SAMPLE_GNB_TABS,
    gnbExtra: GNB_EXTRA,
    activeTabId: "home",
    tabSize: "md",
  },
  render: (args) => {
    const [activeTabId, setActiveTabId] = useState(args.activeTabId ?? "home");
    return (
      <Navbar
        {...args}
        activeTabId={activeTabId}
        onTabChange={setActiveTabId}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const tabs = canvas.getAllByRole("button");
    // 첫 번째 GNB 탭("홈")이 selected
    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    await expect(tabs[1]).toHaveAttribute("aria-selected", "false");

    // 두 번째 GNB 탭("차트") 클릭
    await userEvent.click(tabs[1]);

    // "차트" 탭이 selected로 바뀌어야 함
    await expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    await expect(tabs[0]).toHaveAttribute("aria-selected", "false");
  },
};

// ─── 인터랙션: 유틸 탭 클릭 ─────────────────────────────

export const UtilTabInteraction: Story = {
  name: "Interaction / 유틸 탭 클릭",
  args: {
    utilLeft: SAMPLE_UTIL_LEFT,
    utilRight: SAMPLE_UTIL_RIGHT,
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
  },
  render: (args) => {
    const [selectedId, setSelectedId] = useState("music");
    const utilLeft = (args.utilLeft ?? []).map((item) => ({
      ...item,
      selected: item.id === selectedId,
    }));
    return <Navbar {...args} utilLeft={utilLeft} onUtilClick={setSelectedId} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // "뮤직" 탭이 초기 selected
    const musicBtn = canvas.getByRole("button", { name: "뮤직" });
    const videoBtn = canvas.getByRole("button", { name: "동영상" });
    await expect(musicBtn).toHaveAttribute("aria-selected", "true");
    await expect(videoBtn).toHaveAttribute("aria-selected", "false");

    // "동영상" 탭 클릭
    await userEvent.click(videoBtn);
    await expect(videoBtn).toHaveAttribute("aria-selected", "true");
  },
};

// ─── 인터랙션: 검색어 입력 ───────────────────────────────

export const SearchInteraction: Story = {
  name: "Interaction / 검색어 입력 및 지우기",
  args: {
    logoSize: "sm",
    searchValue: "",
    searchPlaceholder: "아티스트, 앨범, 노래 검색",
  },
  render: (args) => {
    const [value, setValue] = useState(args.searchValue ?? "");
    return (
      <Navbar
        {...args}
        searchValue={value}
        onSearchChange={(e) => setValue(e.target.value)}
        onSearchClear={() => setValue("")}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const input = canvas.getByRole("searchbox");
    await expect(input).toBeInTheDocument();

    await userEvent.click(input);
    await userEvent.type(input, "IU");
    await expect(input).toHaveValue("IU");
  },
};
