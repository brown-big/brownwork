import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { StepperButton, StepperTab } from "./Stepper";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-?node-id=2083-5753";

const meta = {
  title: "UI/Stepper",
  component: StepperTab,
  tags: ["autodocs"],
  parameters: {
    design: { url: FIGMA_URL },
  },
} satisfies Meta<typeof StepperTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prevBtn = canvas.getByRole("button", { name: "이전" });
    const nextBtn = canvas.getByRole("button", { name: "다음" });
    await expect(prevBtn).toBeInTheDocument();
    await expect(nextBtn).toBeInTheDocument();
  },
};

export const ButtonLeftDefault: Story = {
  name: "Button / Left / Default",
  render: () => <StepperButton arrow="left" state="default" />,
};

export const ButtonRightDefault: Story = {
  name: "Button / Right / Default",
  render: () => <StepperButton arrow="right" state="default" />,
};

export const ButtonLeftFocus: Story = {
  name: "Button / Left / Focus",
  render: () => <StepperButton arrow="left" state="focus" />,
};

export const ButtonRightFocus: Story = {
  name: "Button / Right / Focus",
  render: () => <StepperButton arrow="right" state="focus" />,
};

export const AllVariants: Story = {
  name: "All Variants",
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-md)",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-sm)",
          alignItems: "center",
        }}
      >
        <StepperButton arrow="left" state="default" />
        <StepperButton arrow="right" state="default" />
        <span style={{ fontSize: 12, color: "var(--color-border-grey)" }}>
          Default
        </span>
      </div>
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-sm)",
          alignItems: "center",
        }}
      >
        <StepperButton arrow="left" state="focus" />
        <StepperButton arrow="right" state="focus" />
        <span style={{ fontSize: 12, color: "var(--color-border-grey)" }}>
          Focus
        </span>
      </div>
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-sm)",
          alignItems: "center",
        }}
      >
        <StepperTab />
        <span style={{ fontSize: 12, color: "var(--color-border-grey)" }}>
          StepperTab
        </span>
      </div>
    </div>
  ),
};
