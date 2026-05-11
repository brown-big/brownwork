import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

import { Banner } from "./Banner";

const meta = {
  title: "UI/Banner",
  component: Banner,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=50-12922",
    },
  },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["vertical", "horizontal"],
      description: "배너 방향/레이아웃",
    },
    imageSrc: { control: "text", description: "배너 이미지 URL" },
    imageAlt: { control: "text", description: "이미지 alt 텍스트" },
    label: {
      control: "text",
      description: "이벤트 레이블 (vertical만, 노란색 소제목)",
    },
    title: {
      control: "text",
      description: "메인 타이틀 (vertical만, 아티스트명 등)",
    },
    subtitle: {
      control: "text",
      description: "부제 (vertical만, 이벤트 설명)",
    },
    onClick: { action: "clicked", description: "배너 클릭 핸들러" },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Vertical ──────────────────────────────────────────────

export const Vertical: Story = {
  name: "Vertical (세로형)",
  args: {
    orientation: "vertical",
    imageSrc:
      "http://localhost:3845/assets/7412096372fb9de0d9e3c7483a9b6c4dd1711dcf.png",
    imageAlt: "홍이삭",
    label: "Melon Event",
    title: "홍이삭",
    subtitle: "단독 콘서트 'Sway' 초대 이벤트",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 이벤트 레이블 렌더링 확인
    const labelEl = canvas.getByText("Melon Event");
    expect(labelEl).toBeInTheDocument();

    // 아티스트명 렌더링 확인
    const titleEl = canvas.getByText("홍이삭");
    expect(titleEl).toBeInTheDocument();

    // 부제 렌더링 확인
    const subtitleEl = canvas.getByText("단독 콘서트 'Sway' 초대 이벤트");
    expect(subtitleEl).toBeInTheDocument();
  },
};

// ─── Vertical (이미지 없음) ─────────────────────────────────

export const VerticalNoImage: Story = {
  name: "Vertical — 이미지 없음",
  args: {
    orientation: "vertical",
    label: "Melon Event",
    title: "아티스트명",
    subtitle: "이벤트 설명 텍스트",
  },
};

// ─── Vertical (텍스트 없음) ─────────────────────────────────

export const VerticalNoText: Story = {
  name: "Vertical — 텍스트 없음",
  args: {
    orientation: "vertical",
    imageSrc:
      "http://localhost:3845/assets/7412096372fb9de0d9e3c7483a9b6c4dd1711dcf.png",
    imageAlt: "홍이삭",
  },
};

// ─── Horizontal ────────────────────────────────────────────

export const Horizontal: Story = {
  name: "Horizontal (가로형)",
  args: {
    orientation: "horizontal",
    imageSrc:
      "http://localhost:3845/assets/6489aa31fb8c2dbd4fb70ebca3853a851c423a0e.png",
    imageAlt: "뮤지컬 베토벤",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // horizontal에서는 텍스트 오버레이가 없어야 함
    const banner = canvasElement.querySelector("[role='button']");
    expect(banner).toBeNull();

    // 이미지 요소 확인
    const img = canvas.getByRole("img");
    expect(img).toBeInTheDocument();
  },
};

// ─── Horizontal (이미지 없음) ───────────────────────────────

export const HorizontalNoImage: Story = {
  name: "Horizontal — 이미지 없음",
  args: {
    orientation: "horizontal",
  },
};

// ─── Clickable ─────────────────────────────────────────────

export const Clickable: Story = {
  name: "Clickable (클릭 가능)",
  args: {
    orientation: "vertical",
    imageSrc:
      "http://localhost:3845/assets/7412096372fb9de0d9e3c7483a9b6c4dd1711dcf.png",
    imageAlt: "홍이삭",
    label: "Melon Event",
    title: "홍이삭",
    subtitle: "단독 콘서트 'Sway' 초대 이벤트",
    onClick: () => alert("배너 클릭"),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // role="button" 속성 확인
    const bannerBtn = canvas.getByRole("button");
    expect(bannerBtn).toBeInTheDocument();
  },
};
