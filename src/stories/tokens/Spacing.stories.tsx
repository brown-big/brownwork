import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-?node-id=8-21961";

// ── Helper Components ──────────────────────────────────────────

function SectionTitle({ children }: { children: string }) {
  return (
    <h2
      style={{
        margin: "0 0 var(--spacing-lg)",
        fontSize: "var(--font-size-15)",
        fontWeight: "var(--font-weight-semibold)",
        fontFamily: "var(--font-family-sans)",
        color: "var(--color-text-secondary-dark-grey)",
        borderBottom: "2px solid var(--color-border-divider)",
        paddingBottom: "var(--spacing-xs)",
      }}
    >
      {children}
    </h2>
  );
}

function SpacingRow({
  cssVar,
  label,
  px,
}: {
  cssVar: string;
  label: string;
  px: string;
}) {
  return (
    <div
      data-testid="spacing-row"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-md)",
        marginBottom: "var(--spacing-sm)",
        fontFamily: "var(--font-family-sans)",
      }}
    >
      <code
        style={{
          width: 160,
          fontSize: "var(--font-size-12)",
          fontFamily: "monospace",
          color: "var(--color-text-grey)",
          flexShrink: 0,
        }}
      >
        {cssVar}
      </code>
      <div
        style={{
          height: 24,
          width: `var(${cssVar})`,
          backgroundColor: "var(--primitive-primary-500)",
          borderRadius: "var(--radius-xxs)",
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: "var(--font-size-12)",
          color: "var(--color-text-light-grey)",
          fontFamily: "monospace",
        }}
      >
        {px}
      </span>
      <span
        style={{
          fontSize: "var(--font-size-12)",
          color: "var(--color-text-secondary-dark-grey)",
          fontFamily: "var(--font-family-sans)",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function RadiusBox({
  cssVar,
  label,
  value,
}: {
  cssVar: string;
  label: string;
  value: string;
}) {
  return (
    <div
      data-testid="radius-box"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--spacing-sm)",
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          backgroundColor: "var(--primitive-primary-100)",
          border: "2px solid var(--primitive-primary-500)",
          borderRadius: `var(${cssVar})`,
        }}
      />
      <code
        style={{
          fontSize: "var(--font-size-10)",
          fontFamily: "monospace",
          color: "var(--color-text-grey)",
          textAlign: "center",
        }}
      >
        {cssVar}
      </code>
      <span
        style={{
          fontSize: "var(--font-size-12)",
          fontFamily: "var(--font-family-sans)",
          color: "var(--color-text-light-grey)",
        }}
      >
        {value} · {label}
      </span>
    </div>
  );
}

function ShadowBox({
  cssVar,
  label,
  description,
}: {
  cssVar: string;
  label: string;
  description: string;
}) {
  return (
    <div
      data-testid="shadow-box"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--spacing-md)",
      }}
    >
      <div
        style={{
          width: 120,
          height: 80,
          backgroundColor: "var(--color-surface-white)",
          borderRadius: "var(--radius-sm)",
          boxShadow: `var(${cssVar})`,
        }}
      />
      <code
        style={{
          fontSize: "var(--font-size-10)",
          fontFamily: "monospace",
          color: "var(--color-text-grey)",
          textAlign: "center",
        }}
      >
        {cssVar}
      </code>
      <span
        style={{
          fontSize: "var(--font-size-12)",
          fontFamily: "var(--font-family-sans)",
          color: "var(--color-text-light-grey)",
          textAlign: "center",
        }}
      >
        {label}
        <br />
        <span style={{ fontSize: "var(--font-size-10)" }}>{description}</span>
      </span>
    </div>
  );
}

// ── Meta ──────────────────────────────────────────────────────

function SpacingTokenPage() {
  return null;
}

const meta = {
  title: "Design Tokens/Spacing",
  component: SpacingTokenPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
  },
} satisfies Meta<typeof SpacingTokenPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Stories ───────────────────────────────────────────────────

export const SpacingScale: Story = {
  name: "Spacing Scale",
  render: () => (
    <div style={{ padding: "var(--spacing-xl)" }}>
      <SectionTitle>Spacing</SectionTitle>
      <SpacingRow cssVar="--spacing-xxs" label="spacing-xxs" px="4px" />
      <SpacingRow cssVar="--spacing-xs" label="spacing-xs" px="8px" />
      <SpacingRow cssVar="--spacing-sm" label="spacing-sm" px="12px" />
      <SpacingRow cssVar="--spacing-md" label="spacing-md" px="16px" />
      <SpacingRow cssVar="--spacing-lg" label="spacing-lg" px="20px" />
      <SpacingRow cssVar="--spacing-xl" label="spacing-xl" px="24px" />
      <SpacingRow cssVar="--spacing-2xl" label="spacing-2xl" px="32px" />
      <SpacingRow cssVar="--spacing-3xl" label="spacing-3xl" px="40px" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rows = canvas.getAllByTestId("spacing-row");
    expect(rows.length).toBe(8);
  },
};

export const RadiusScale: Story = {
  name: "Radius Scale",
  render: () => (
    <div style={{ padding: "var(--spacing-xl)" }}>
      <SectionTitle>Border Radius</SectionTitle>
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-2xl)",
          flexWrap: "wrap",
          alignItems: "flex-end",
        }}
      >
        <RadiusBox cssVar="--radius-none" label="radius-none" value="0" />
        <RadiusBox cssVar="--radius-xxs" label="radius-xxs" value="2px" />
        <RadiusBox cssVar="--radius-xs" label="radius-xs" value="4px" />
        <RadiusBox cssVar="--radius-sm" label="radius-sm" value="8px" />
        <RadiusBox cssVar="--radius-lg" label="radius-lg" value="16px" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const boxes = canvas.getAllByTestId("radius-box");
    expect(boxes.length).toBe(5);
  },
};

export const ShadowScale: Story = {
  name: "Shadow Scale",
  render: () => (
    <div
      style={{
        padding: "var(--spacing-2xl)",
        backgroundColor: "var(--color-surface-light-grey)",
      }}
    >
      <SectionTitle>Shadow</SectionTitle>
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-3xl)",
          flexWrap: "wrap",
          alignItems: "flex-end",
          paddingTop: "var(--spacing-lg)",
        }}
      >
        <ShadowBox
          cssVar="--shadow-sm"
          label="shadow-sm"
          description="0 2px 4px #0000000d"
        />
        <ShadowBox
          cssVar="--shadow-md"
          label="shadow-md"
          description="0 4px 12px #00000014"
        />
        <ShadowBox
          cssVar="--shadow-lg"
          label="shadow-lg"
          description="0 8px 24px #0000001f"
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const boxes = canvas.getAllByTestId("shadow-box");
    expect(boxes.length).toBe(3);
  },
};
