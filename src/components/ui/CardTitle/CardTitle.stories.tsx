import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CardTitle } from "./CardTitle";

const meta = {
  title: "UI/CardTitle",
  component: CardTitle,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=2123-1441",
    },
  },
  argTypes: {
    text: {
      control: "text",
      description: "표시할 제목 텍스트",
    },
    state: {
      control: { type: "select" },
      options: ["default", "focus"],
      description: "상태 (default: 기본 / focus: 하단 보더)",
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "var(--spacing-2xl)",
          background: "var(--color-surface-white)",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CardTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 상태 — 보더 없음 */
export const Default: Story = {
  name: "Default (기본)",
  args: {
    text: "봄의 왈츠",
    state: "default",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const el = canvas.getByText("봄의 왈츠");
    expect(el).toBeInTheDocument();
    // 텍스트 색상 토큰 확인
    expect(el.style.color).toBe("var(--color-text-grey)");
  },
};

/** 포커스 상태 — 하단 회색 보더 표시 */
export const Focus: Story = {
  name: "Focus (포커스)",
  args: {
    text: "봄의 왈츠",
    state: "focus",
  },
};

/** 긴 텍스트 */
export const LongText: Story = {
  name: "Long Text (긴 텍스트)",
  args: {
    text: "빛나는 계절의 멜로디",
    state: "default",
  },
};

/** 모든 variant 비교 */
export const AllVariants: Story = {
  name: "전체 variant 비교",
  args: {
    text: "봄의 왈츠",
    state: "default",
  },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-xl)",
        alignItems: "flex-end",
      }}
    >
      {(["default", "focus"] as const).map((s) => (
        <div
          key={s}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
          }}
        >
          <CardTitle text="봄의 왈츠" state={s} />
          <span
            style={{
              fontSize: "var(--font-size-10)",
              color: "var(--color-text-light-grey)",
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
