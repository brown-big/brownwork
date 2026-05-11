import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { PlayOverlay } from "./PlayOverlay";

const meta = {
  title: "UI/PlayOverlay",
  component: PlayOverlay,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=2123-2334",
    },
  },
  argTypes: {
    state: {
      control: { type: "select" },
      options: ["default", "hover"],
      description: "버튼 상태 (default: 흰색 / hover: 초록)",
    },
    onClick: { action: "clicked" },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "var(--spacing-2xl)",
          background: "var(--color-surface-black)",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PlayOverlay>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 상태 — 흰색 테두리와 흰색 아이콘 */
export const Default: Story = {
  name: "Default (기본)",
  args: {
    state: "default",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button");
    expect(btn).toBeInTheDocument();
    // 내부에 SVG 아이콘이 렌더링되어 있는지 확인
    const svg = canvasElement.querySelector("svg");
    expect(svg).toBeTruthy();
  },
};

/** 호버 상태 — 초록 테두리와 초록 아이콘 */
export const Hover: Story = {
  name: "Hover (호버)",
  args: {
    state: "hover",
  },
};

/** 모든 variant 비교 */
export const AllVariants: Story = {
  name: "전체 variant 비교",
  args: {
    state: "default",
  },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-lg)",
        alignItems: "center",
      }}
    >
      {(["default", "hover"] as const).map((s) => (
        <div
          key={s}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
          }}
        >
          <PlayOverlay state={s} onClick={() => {}} />
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--color-text-primary-white)",
              fontFamily: "var(--font-family-sans)",
            }}
          >
            {s}
          </span>
        </div>
      ))}
    </div>
  ),
};
