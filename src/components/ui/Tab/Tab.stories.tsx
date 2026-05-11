import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";

import { Icon } from "../Icon/Icon";
import { Tab, TabList } from "./Tab";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=2-11161";

const meta = {
  title: "UI/Tab",
  component: Tab,
  tags: ["autodocs"],
  parameters: {
    design: { url: FIGMA_URL },
  },
  argTypes: {
    size: {
      control: "select",
      options: ["lg", "md", "sm"],
    },
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Tab>;

export default meta;
type Story = StoryObj<typeof meta>;

// ─── 단일 Tab 기본 stories ───────────────────────────────

export const LgDefault: Story = {
  name: "Tab / lg / Default",
  args: {
    size: "lg",
    label: "Label",
    icon: <Icon name="ticket" size="sm" />,
  },
};

export const LgSelected: Story = {
  name: "Tab / lg / Selected",
  args: {
    size: "lg",
    label: "Label",
    icon: <Icon name="ticket" size="sm" />,
    selected: true,
  },
};

export const LgDisabled: Story = {
  name: "Tab / lg / Disabled",
  args: {
    size: "lg",
    label: "Label",
    icon: <Icon name="ticket" size="sm" />,
    disabled: true,
  },
};

export const MdDefault: Story = {
  name: "Tab / md / Default",
  args: {
    size: "md",
    label: "Label",
    icon: <Icon name="ticket" size="sm" />,
  },
};

export const MdSelected: Story = {
  name: "Tab / md / Selected",
  args: {
    size: "md",
    label: "Label",
    icon: <Icon name="ticket" size="sm" />,
    selected: true,
  },
};

export const MdDisabled: Story = {
  name: "Tab / md / Disabled",
  args: {
    size: "md",
    label: "Label",
    icon: <Icon name="ticket" size="sm" />,
    disabled: true,
  },
};

export const SmDefault: Story = {
  name: "Tab / sm / Default",
  args: {
    size: "sm",
    label: "menu",
  },
};

export const SmSelected: Story = {
  name: "Tab / sm / Selected",
  args: {
    size: "sm",
    label: "menu",
    selected: true,
  },
};

export const SmDisabled: Story = {
  name: "Tab / sm / Disabled",
  args: {
    size: "sm",
    label: "menu",
    disabled: true,
  },
};

// ─── TabList stories ─────────────────────────────────────

export const TabMenuMd: Story = {
  name: "TabList / md (TabMenu)",
  args: { size: "md", label: "Label" },
  render: () => (
    <TabList size="md">
      <Tab
        size="md"
        label="Label"
        icon={<Icon name="ticket" size="sm" />}
        selected
      />
      <Tab size="md" label="Label" icon={<Icon name="ticket" size="sm" />} />
      <Tab size="md" label="Label" icon={<Icon name="ticket" size="sm" />} />
      <Tab size="md" label="Label" icon={<Icon name="ticket" size="sm" />} />
    </TabList>
  ),
};

export const TabListSm: Story = {
  name: "TabList / sm",
  args: { size: "sm", label: "menu" },
  render: () => (
    <TabList size="sm">
      <Tab size="sm" label="menu" selected />
      <Tab size="sm" label="menu" />
      <Tab size="sm" label="menu" />
    </TabList>
  ),
};

export const TabListLg: Story = {
  name: "TabList / lg",
  args: { size: "lg", label: "Label" },
  render: () => (
    <TabList size="lg">
      <Tab
        size="lg"
        label="Label"
        icon={<Icon name="ticket" size="sm" />}
        selected
      />
      <Tab size="lg" label="Label" icon={<Icon name="ticket" size="sm" />} />
      <Tab size="lg" label="Label" icon={<Icon name="ticket" size="sm" />} />
    </TabList>
  ),
};

// ─── 전체 variant 한눈에 보기 ────────────────────────────

export const AllVariants: Story = {
  name: "All Variants",
  args: { size: "md", label: "Label" },
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-xl)",
        padding: "var(--spacing-xl)",
      }}
    >
      <div>
        <p
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
            marginBottom: "var(--spacing-xs)",
          }}
        >
          lg size
        </p>
        <div style={{ display: "flex", gap: "var(--spacing-xs)" }}>
          <Tab
            size="lg"
            label="default"
            icon={<Icon name="ticket" size="sm" />}
          />
          <Tab
            size="lg"
            label="selected"
            icon={<Icon name="ticket" size="sm" />}
            selected
          />
          <Tab
            size="lg"
            label="disabled"
            icon={<Icon name="ticket" size="sm" />}
            disabled
          />
        </div>
      </div>
      <div>
        <p
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
            marginBottom: "var(--spacing-xs)",
          }}
        >
          md size
        </p>
        <div style={{ display: "flex", gap: "var(--spacing-xs)" }}>
          <Tab
            size="md"
            label="default"
            icon={<Icon name="ticket" size="sm" />}
          />
          <Tab
            size="md"
            label="selected"
            icon={<Icon name="ticket" size="sm" />}
            selected
          />
          <Tab
            size="md"
            label="disabled"
            icon={<Icon name="ticket" size="sm" />}
            disabled
          />
        </div>
      </div>
      <div>
        <p
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
            marginBottom: "var(--spacing-xs)",
          }}
        >
          sm size
        </p>
        <div style={{ display: "flex", gap: "var(--spacing-xs)" }}>
          <Tab size="sm" label="default" />
          <Tab size="sm" label="selected" selected />
          <Tab size="sm" label="disabled" disabled />
        </div>
      </div>
      <div>
        <p
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
            marginBottom: "var(--spacing-xs)",
          }}
        >
          TabList (md)
        </p>
        <TabList size="md">
          <Tab
            size="md"
            label="Label"
            icon={<Icon name="ticket" size="sm" />}
            selected
          />
          <Tab
            size="md"
            label="Label"
            icon={<Icon name="ticket" size="sm" />}
          />
          <Tab
            size="md"
            label="Label"
            icon={<Icon name="ticket" size="sm" />}
          />
        </TabList>
      </div>
      <div>
        <p
          style={{
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
            marginBottom: "var(--spacing-xs)",
          }}
        >
          TabList (sm)
        </p>
        <TabList size="sm">
          <Tab size="sm" label="menu" selected />
          <Tab size="sm" label="menu" />
          <Tab size="sm" label="menu" />
        </TabList>
      </div>
    </div>
  ),
};

// ─── play function ────────────────────────────────────────

export const InteractionTest: Story = {
  name: "Interaction / onClick 호출 확인",
  args: { size: "md", label: "첫번째" },
  render: () => {
    return (
      <TabList size="md">
        <Tab
          size="md"
          label="첫번째"
          icon={<Icon name="ticket" size="sm" />}
          selected
        />
        <Tab size="md" label="두번째" icon={<Icon name="ticket" size="sm" />} />
        <Tab
          size="md"
          label="비활성"
          icon={<Icon name="ticket" size="sm" />}
          disabled
        />
      </TabList>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const tabs = canvas.getAllByRole("button");
    await expect(tabs).toHaveLength(3);

    // 첫번째 탭: selected 상태 확인
    await expect(tabs[0]).toHaveAttribute("aria-selected", "true");

    // 두번째 탭: 클릭 가능
    await expect(tabs[1]).not.toBeDisabled();
    await userEvent.click(tabs[1]);

    // 세번째 탭: disabled 상태 확인
    await expect(tabs[2]).toBeDisabled();
    await expect(tabs[2]).toHaveAttribute("aria-disabled", "true");
  },
};
