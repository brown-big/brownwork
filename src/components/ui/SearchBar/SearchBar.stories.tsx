import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { useState } from "react";

import { SearchBar } from "./SearchBar";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-";

const meta = {
  title: "UI/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { url: FIGMA_URL },
  },
  argTypes: {
    value: {
      control: "text",
      description: "입력값 (controlled)",
    },
    placeholder: {
      control: "text",
      description: "placeholder 텍스트",
    },
    disabled: {
      control: "boolean",
      description: "비활성화 상태",
    },
  },
  args: {
    placeholder: "검색어를 입력하세요",
    disabled: false,
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ─── 기본 상태 ───────────────────────────────────────────── */

export const Default: Story = {
  name: "Default / 기본",
  args: {
    value: "",
    placeholder: "검색어를 입력하세요",
  },
  render: (args) => {
    const [val, setVal] = useState(args.value ?? "");
    return (
      <div style={{ width: "320px" }}>
        <SearchBar
          {...args}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onClear={() => setVal("")}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await expect(input).toBeInTheDocument();
    await expect(input).not.toBeDisabled();
  },
};

/* ─── 값 입력된 상태 ──────────────────────────────────────── */

export const WithValue: Story = {
  name: "WithValue / 값 있음",
  args: {
    value: "아이유",
    placeholder: "검색어를 입력하세요",
  },
  render: (args) => {
    const [val, setVal] = useState(args.value ?? "아이유");
    return (
      <div style={{ width: "320px" }}>
        <SearchBar
          {...args}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onClear={() => setVal("")}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await expect(input).toHaveValue("아이유");
    const clearBtn = canvas.getByRole("button", { name: "검색어 지우기" });
    await expect(clearBtn).toBeInTheDocument();
  },
};

/* ─── 지우기 인터랙션 ─────────────────────────────────────── */

export const ClearInteraction: Story = {
  name: "Interaction / 지우기",
  args: {
    placeholder: "검색어를 입력하세요",
  },
  render: (args) => {
    const [val, setVal] = useState("멜론");
    return (
      <div style={{ width: "320px" }}>
        <SearchBar
          {...args}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onClear={() => setVal("")}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await expect(input).toHaveValue("멜론");
    const clearBtn = canvas.getByRole("button", { name: "검색어 지우기" });
    await userEvent.click(clearBtn);
    await expect(input).toHaveValue("");
  },
};

/* ─── 타이핑 인터랙션 ────────────────────────────────────── */

export const TypingInteraction: Story = {
  name: "Interaction / 타이핑",
  args: {
    placeholder: "검색어를 입력하세요",
  },
  render: (args) => {
    const [val, setVal] = useState("");
    return (
      <div style={{ width: "320px" }}>
        <SearchBar
          {...args}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onClear={() => setVal("")}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await userEvent.click(input);
    await userEvent.type(input, "아이유");
    await expect(input).toHaveValue("아이유");
    const clearBtn = canvas.getByRole("button", { name: "검색어 지우기" });
    await expect(clearBtn).toBeInTheDocument();
  },
};

/* ─── 비활성화 상태 ───────────────────────────────────────── */

export const Disabled: Story = {
  name: "Disabled / 비활성화",
  args: {
    value: "",
    placeholder: "검색 불가",
    disabled: true,
  },
  render: (args) => (
    <div style={{ width: "320px" }}>
      <SearchBar {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("searchbox");
    await expect(input).toBeDisabled();
  },
};

/* ─── All Variants ────────────────────────────────────────── */

export const AllVariants: Story = {
  name: "All Variants",
  args: { placeholder: "검색어를 입력하세요" },
  render: () => {
    const [val1, setVal1] = useState("");
    const [val2, setVal2] = useState("아이유");
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-lg)",
          padding: "var(--spacing-xl)",
          width: "360px",
        }}
      >
        <SearchBar
          value={val1}
          placeholder="기본 상태"
          onChange={(e) => setVal1(e.target.value)}
          onClear={() => setVal1("")}
        />
        <SearchBar
          value={val2}
          placeholder="값 있는 상태"
          onChange={(e) => setVal2(e.target.value)}
          onClear={() => setVal2("")}
        />
        <SearchBar value="" placeholder="비활성화 상태" disabled />
      </div>
    );
  },
};
