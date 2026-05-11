import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Icon, type IconName } from "./Icon";

const ALL_ICONS: IconName[] = [
  "nav-arrow-left",
  "nav-arrow-right",
  "shuffle",
  "ticket",
  "star",
  "search",
  "arrow-up",
  "arrow-left",
  "arrow-right",
  "up",
  "close",
];

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-?node-id=2111-5743";

const meta = {
  title: "UI/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { url: FIGMA_URL },
  },
  argTypes: {
    name: { control: "select", options: ALL_ICONS },
    size: { control: "radio", options: ["sm", "md"] },
    color: {
      control: "select",
      options: ["black", "white", "accent", "grey", "light-grey", "disabled"],
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: "search",
    size: "md",
    "aria-label": "검색",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const icon = canvas.getByRole("img", { name: "검색" });
    await expect(icon).toBeInTheDocument();
    await expect(icon.tagName.toLowerCase()).toBe("svg");
  },
};

export const SizeSm: Story = {
  args: { name: "search", size: "sm", "aria-label": "검색 (작은)" },
};

export const SizeMd: Story = {
  args: { name: "search", size: "md", "aria-label": "검색 (중간)" },
};

export const ColorAccent: Story = {
  args: { name: "star", size: "md", color: "accent", "aria-label": "즐겨찾기" },
};

export const ColorGrey: Story = {
  args: { name: "search", size: "md", color: "grey", "aria-label": "검색" },
};

export const ColorDisabled: Story = {
  args: {
    name: "search",
    size: "md",
    color: "disabled",
    "aria-label": "검색 비활성화",
  },
};

export const AllIcons: Story = {
  args: { name: "search" },
  render: () => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "var(--spacing-lg)",
        padding: "var(--spacing-xl)",
        background: "var(--color-surface-white)",
      }}
    >
      {ALL_ICONS.map((name) => (
        <div
          key={name}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--spacing-xs)",
          }}
        >
          <Icon name={name} size="md" aria-label={name} />
          <span
            style={{
              fontSize: "var(--font-size-10)",
              color: "var(--color-text-grey)",
              textAlign: "center",
            }}
          >
            {name}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const BothSizes: Story = {
  args: { name: "arrow-up" },
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "var(--spacing-xl)",
        alignItems: "center",
        padding: "var(--spacing-xl)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "var(--spacing-xs)",
        }}
      >
        <Icon name="arrow-up" size="md" aria-label="위쪽 화살표 (md)" />
        <span
          style={{
            fontSize: "var(--font-size-10)",
            color: "var(--color-text-grey)",
          }}
        >
          md (24px)
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "var(--spacing-xs)",
        }}
      >
        <Icon name="arrow-up" size="sm" aria-label="위쪽 화살표 (sm)" />
        <span
          style={{
            fontSize: "var(--font-size-10)",
            color: "var(--color-text-grey)",
          }}
        >
          sm (16px)
        </span>
      </div>
    </div>
  ),
};
