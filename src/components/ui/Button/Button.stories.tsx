import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";

import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-?node-id=2083-5746";

const meta = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { url: FIGMA_URL },
  },
  argTypes: {
    size: {
      control: "radio",
      options: ["lg", "md", "sm"],
      description: "버튼 크기 — lg(52px) / md(40px) / sm(24px)",
    },
    variant: {
      control: "radio",
      options: ["filled", "outline"],
      description: "버튼 스타일 — filled(채우기) / outline(테두리)",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태",
    },
    children: {
      control: "text",
      description: "버튼 레이블",
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ─── Filled ─────────────────────────────────────────── */

export const FilledLg: Story = {
  name: "Filled / Large",
  args: { size: "lg", variant: "filled", children: "Button" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "Button" });
    await expect(btn).toBeInTheDocument();
    await expect(btn).not.toBeDisabled();
    await expect(btn.className).toContain("melon-btn--filled");
    await expect(btn.className).toContain("melon-btn--lg");
  },
};

export const FilledMd: Story = {
  name: "Filled / Medium",
  args: { size: "md", variant: "filled", children: "Button" },
};

export const FilledSm: Story = {
  name: "Filled / Small",
  args: { size: "sm", variant: "filled", children: "Button" },
};

/* ─── Outline ─────────────────────────────────────────── */

export const OutlineLg: Story = {
  name: "Outline / Large",
  args: { size: "lg", variant: "outline", children: "Button" },
};

export const OutlineMd: Story = {
  name: "Outline / Medium",
  args: { size: "md", variant: "outline", children: "Button" },
};

export const OutlineSm: Story = {
  name: "Outline / Small",
  args: { size: "sm", variant: "outline", children: "Button" },
};

/* ─── Disabled ────────────────────────────────────────── */

export const FilledDisabled: Story = {
  name: "Filled / Disabled",
  args: { size: "md", variant: "filled", children: "Button", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "Button" });
    await expect(btn).toBeDisabled();
  },
};

export const OutlineDisabled: Story = {
  name: "Outline / Disabled",
  args: { size: "md", variant: "outline", children: "Button", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "Button" });
    await expect(btn).toBeDisabled();
  },
};

/* ─── Interaction ─────────────────────────────────────── */

export const ClickInteraction: Story = {
  name: "Interaction / Click",
  args: { size: "md", variant: "filled", children: "클릭하세요" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "클릭하세요" });
    await userEvent.click(btn);
    await expect(btn).not.toBeDisabled();
  },
};

export const DisabledNoClick: Story = {
  name: "Interaction / Disabled 클릭 차단",
  args: { size: "md", variant: "filled", children: "비활성", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const btn = canvas.getByRole("button", { name: "비활성" });
    await expect(btn).toBeDisabled();
    // disabled 버튼은 클릭 이벤트가 전달되지 않아야 함
    await userEvent.click(btn, { pointerEventsCheck: 0 });
    await expect(btn).toBeDisabled();
  },
};

/* ─── All Variants ────────────────────────────────────── */

export const AllVariants: Story = {
  name: "All Variants",
  args: { children: "Button" },
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-xl)",
        padding: "var(--spacing-xl)",
      }}
    >
      {/* Filled */}
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-md)",
          alignItems: "center",
        }}
      >
        <Button size="lg" variant="filled">
          Button
        </Button>
        <Button size="md" variant="filled">
          Button
        </Button>
        <Button size="sm" variant="filled">
          Button
        </Button>
        <Button size="md" variant="filled" disabled>
          Button
        </Button>
      </div>
      {/* Outline */}
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-md)",
          alignItems: "center",
        }}
      >
        <Button size="lg" variant="outline">
          Button
        </Button>
        <Button size="md" variant="outline">
          Button
        </Button>
        <Button size="sm" variant="outline">
          Button
        </Button>
        <Button size="md" variant="outline" disabled>
          Button
        </Button>
      </div>
    </div>
  ),
};
