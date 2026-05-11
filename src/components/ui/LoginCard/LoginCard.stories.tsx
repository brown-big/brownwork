import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";

import { LoginCard } from "./LoginCard";

const meta = {
  title: "UI/LoginCard",
  component: LoginCard,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8?node-id=2035-5917",
    },
    layout: "centered",
  },
  argTypes: {
    activeTab: {
      control: "radio",
      options: ["none", "register"],
      description: "우측 탭 활성 상태",
    },
    onLogin: { action: "onLogin" },
    onRegister: { action: "onRegister" },
  },
} satisfies Meta<typeof LoginCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 기본 상태 — 회원가 탭 비활성 */
export const Default: Story = {
  args: {
    activeTab: "none",
  },
};

/** 회원가 탭 활성 상태 — 하단 border + 검정 텍스트 */
export const RegisterTabActive: Story = {
  args: {
    activeTab: "register",
  },
};

/** 로그인 버튼 클릭 인터랙션 */
export const LoginInteraction: Story = {
  args: {
    activeTab: "none",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 로그인 버튼이 렌더링되어 있는지 확인
    const loginBtn = canvas.getByRole("button", { name: "로그인" });
    await expect(loginBtn).toBeInTheDocument();

    // 회원가 탭 버튼이 있는지 확인
    const registerTab = canvas.getByRole("button", { name: "회원가" });
    await expect(registerTab).toBeInTheDocument();

    // 회원가 탭 클릭 — aria-pressed 상태 확인 (기본: false)
    await expect(registerTab).toHaveAttribute("aria-pressed", "false");

    // 로그인 버튼 클릭
    await userEvent.click(loginBtn);
  },
};
