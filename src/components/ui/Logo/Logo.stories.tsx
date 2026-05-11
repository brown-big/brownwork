import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-?node-id=2001-8153";

const meta = {
  title: "UI/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    design: { url: FIGMA_URL },
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Small: Story = {
  args: { size: "sm" },
};

export const Medium: Story = {
  args: { size: "md" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const logo = canvas.getByRole("img", { name: "Melon" });
    await expect(logo).toBeInTheDocument();
    await expect(logo).toHaveAttribute("width", "130");
    await expect(logo).toHaveAttribute("height", "36");
  },
};

export const Large: Story = {
  args: { size: "lg" },
};

export const CustomAlt: Story = {
  args: { size: "md", alt: "멜론" },
};
