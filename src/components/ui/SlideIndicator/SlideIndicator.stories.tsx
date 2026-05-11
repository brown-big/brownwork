import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { SlideIndicator } from "./SlideIndicator";

const meta = {
  title: "UI/SlideIndicator",
  component: SlideIndicator,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=2083-5752",
    },
  },
  argTypes: {
    activeIndex: {
      control: { type: "select" },
      options: [1, 2, 3, 4],
      description: "현재 활성 슬라이드 인덱스 (1~4)",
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
} satisfies Meta<typeof SlideIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 첫 번째 슬라이드가 활성화된 상태 */
export const Index1: Story = {
  name: "Index 1 (첫 번째)",
  args: {
    activeIndex: 1,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const indicator = canvas.getByRole("tablist");
    expect(indicator).toBeInTheDocument();
    // 5개 dot이 렌더링되었는지 확인 (4 slides + 1 paused)
    const svgs = canvasElement.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThanOrEqual(5);
  },
};

/** 두 번째 슬라이드가 활성화된 상태 */
export const Index2: Story = {
  name: "Index 2 (두 번째)",
  args: {
    activeIndex: 2,
  },
};

/** 세 번째 슬라이드가 활성화된 상태 */
export const Index3: Story = {
  name: "Index 3 (세 번째)",
  args: {
    activeIndex: 3,
  },
};

/** 네 번째 슬라이드가 활성화된 상태 */
export const Index4: Story = {
  name: "Index 4 (네 번째)",
  args: {
    activeIndex: 4,
  },
};

/** 모든 인덱스를 한 화면에서 비교 */
export const AllVariants: Story = {
  name: "전체 variant 비교",
  args: {
    activeIndex: 1,
  },
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-lg)",
        alignItems: "flex-start",
      }}
    >
      {([1, 2, 3, 4] as const).map((idx) => (
        <div
          key={idx}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--spacing-md)",
          }}
        >
          <span
            style={{
              fontSize: "var(--font-size-13)",
              color: "var(--color-text-grey)",
              minWidth: "60px",
            }}
          >
            Index {idx}
          </span>
          <SlideIndicator activeIndex={idx} />
        </div>
      ))}
    </div>
  ),
};
