import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

import {
  DEFAULT_COMPANY_INFO_ITEMS,
  DEFAULT_MENU_LINKS,
  DEFAULT_POLICY_LINKS,
  Footer,
} from "./Footer";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=50-8867";

const meta = {
  title: "UI/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    design: { url: FIGMA_URL },
    layout: "fullscreen",
  },
  argTypes: {
    menuLinks: { control: "object" },
    policyLinks: { control: "object" },
    companyInfoItems: { control: "object" },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── Default (기본 멜론 푸터) ────────────────────────────

export const Default: Story = {
  name: "Footer / Default (기본)",
  args: {
    menuLinks: DEFAULT_MENU_LINKS,
    policyLinks: DEFAULT_POLICY_LINKS,
    companyInfoItems: DEFAULT_COMPANY_INFO_ITEMS,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 푸터 루트 확인
    const footer = canvasElement.querySelector("footer");
    expect(footer).not.toBeNull();
    expect(footer?.getAttribute("role")).toBe("contentinfo");

    // 메뉴 항목 확인
    const menuNav = canvas.getByRole("navigation", { name: "푸터 메뉴" });
    expect(menuNav).toBeTruthy();

    // 약관 텍스트 확인
    const termsLink = canvas.getByText("이용약관");
    expect(termsLink).toBeTruthy();

    // 회사 정보 텍스트 확인 (부분 일치)
    const companySection = canvasElement.querySelector(
      ".melon-footer__company",
    );
    expect(companySection).not.toBeNull();
  },
};

// ─── 커스텀 메뉴 링크 ────────────────────────────────────

export const CustomMenuLinks: Story = {
  name: "Footer / Custom Menu Links (커스텀 메뉴)",
  args: {
    menuLinks: [
      { label: "홈", href: "/" },
      { label: "차트", href: "/chart" },
      { label: "최신음악", href: "/new" },
      { label: "고객센터", href: "/help" },
    ],
    policyLinks: DEFAULT_POLICY_LINKS,
    companyInfoItems: DEFAULT_COMPANY_INFO_ITEMS,
  },
};

// ─── 최소 구성 ────────────────────────────────────────────

export const Minimal: Story = {
  name: "Footer / Minimal (최소 구성)",
  args: {
    menuLinks: [{ label: "고객센터" }],
    policyLinks: [
      { label: "이용약관", bold: true },
      { label: "개인정보처리방침", bold: true },
    ],
    companyInfoItems: ["© Kakao Entertainment Corp."],
  },
};
