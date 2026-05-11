import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CardImage } from "./CardImage";

const PLACEHOLDER_SM = "https://placehold.co/156x156/f2f2f2/bbbbbb?text=sm";
const PLACEHOLDER_MD = "https://placehold.co/223x148/f2f2f2/bbbbbb?text=md";

const meta = {
  title: "UI/CardImage",
  component: CardImage,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=2135-1228",
    },
  },
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["sm", "md"],
      description: "이미지 크기 (sm: 156x156 / md: 223x148)",
    },
    src: {
      control: "text",
      description: "이미지 URL",
    },
    alt: {
      control: "text",
      description: "이미지 대체 텍스트",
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
          background: "var(--color-surface-grey)",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CardImage>;

export default meta;
type Story = StoryObj<typeof meta>;

/** sm 크기 — 156x156 정사각형 (앨범 커버형) */
export const Small: Story = {
  name: "Small (156x156)",
  args: {
    size: "sm",
    src: PLACEHOLDER_SM,
    alt: "앨범 커버",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("alt", "앨범 커버");
    // wrapper 크기 확인
    const wrapper = img.parentElement as HTMLElement;
    expect(wrapper.style.width).toBe("156px");
    expect(wrapper.style.height).toBe("156px");
  },
};

/** md 크기 — 223x148 가로형 (영상 썸네일형) */
export const Medium: Story = {
  name: "Medium (223x148)",
  args: {
    size: "md",
    src: PLACEHOLDER_MD,
    alt: "영상 썸네일",
  },
};

/** 모든 size variant 비교 */
export const AllVariants: Story = {
  name: "전체 variant 비교",
  args: {
    size: "sm",
    src: PLACEHOLDER_SM,
  },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-xl)",
        alignItems: "flex-end",
        flexWrap: "wrap",
      }}
    >
      {(["sm", "md"] as const).map((s) => (
        <div
          key={s}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
          }}
        >
          <CardImage
            size={s}
            src={s === "sm" ? PLACEHOLDER_SM : PLACEHOLDER_MD}
            alt={s === "sm" ? "앨범 커버" : "영상 썸네일"}
          />
          <span
            style={{
              fontSize: "var(--font-size-12)",
              color: "var(--color-text-grey)",
              fontFamily: "var(--font-family-sans)",
            }}
          >
            {s === "sm" ? "sm (156x156)" : "md (223x148)"}
          </span>
        </div>
      ))}
    </div>
  ),
};
