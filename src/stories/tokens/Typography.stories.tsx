import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-?node-id=8-21961";

const SAMPLE_TEXT = "가나다라마바 ABC 123";
const SAMPLE_PARAGRAPH =
  "빠른 갈색 여우가 게으른 개를 뛰어넘었다. The quick brown fox jumps over the lazy dog.";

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

function FontSizeRow({ cssVar, px }: { cssVar: string; px: string }) {
  return (
    <div
      data-testid="font-size-row"
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "var(--spacing-lg)",
        padding: "var(--spacing-sm) 0",
        borderBottom: "1px solid var(--color-border-divider)",
      }}
    >
      <code
        style={{
          width: 140,
          fontSize: "var(--font-size-10)",
          fontFamily: "monospace",
          color: "var(--color-text-grey)",
          flexShrink: 0,
          lineHeight: 1,
        }}
      >
        {cssVar}
        <br />
        <span style={{ color: "var(--color-text-light-grey)" }}>{px}</span>
      </code>
      <span
        style={{
          fontSize: `var(${cssVar})`,
          fontFamily: "var(--font-family-sans)",
          fontWeight: "var(--font-weight-regular)",
          color: "var(--color-text-primary-black)",
          lineHeight: 1.5,
        }}
      >
        {SAMPLE_TEXT}
      </span>
    </div>
  );
}

function FontWeightRow({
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
      data-testid="font-weight-row"
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: "var(--spacing-lg)",
        padding: "var(--spacing-sm) 0",
        borderBottom: "1px solid var(--color-border-divider)",
      }}
    >
      <code
        style={{
          width: 200,
          fontSize: "var(--font-size-10)",
          fontFamily: "monospace",
          color: "var(--color-text-grey)",
          flexShrink: 0,
          lineHeight: 1,
        }}
      >
        {cssVar}
        <br />
        <span style={{ color: "var(--color-text-light-grey)" }}>
          {label} · {value}
        </span>
      </code>
      <span
        style={{
          fontSize: "var(--font-size-17)",
          fontFamily: "var(--font-family-sans)",
          fontWeight: `var(${cssVar})`,
          color: "var(--color-text-primary-black)",
          lineHeight: 1.5,
        }}
      >
        {SAMPLE_TEXT}
      </span>
    </div>
  );
}

function LineHeightRow({
  cssVar,
  label,
  px,
  fontSize,
}: {
  cssVar: string;
  label: string;
  px: string;
  fontSize: string;
}) {
  return (
    <div
      data-testid="line-height-row"
      style={{
        display: "grid",
        gridTemplateColumns: "200px 1fr",
        gap: "var(--spacing-lg)",
        padding: "var(--spacing-md) 0",
        borderBottom: "1px solid var(--color-border-divider)",
        alignItems: "start",
      }}
    >
      <code
        style={{
          fontSize: "var(--font-size-10)",
          fontFamily: "monospace",
          color: "var(--color-text-grey)",
          lineHeight: 1.6,
          paddingTop: "var(--spacing-xxs)",
        }}
      >
        {cssVar}
        <br />
        <span style={{ color: "var(--color-text-light-grey)" }}>
          {label} · {px} · {fontSize}
        </span>
      </code>
      <p
        style={{
          margin: 0,
          fontSize: fontSize,
          fontFamily: "var(--font-family-sans)",
          fontWeight: "var(--font-weight-regular)",
          lineHeight: `var(${cssVar})`,
          color: "var(--color-text-primary-black)",
          maxWidth: 480,
        }}
      >
        {SAMPLE_PARAGRAPH}
      </p>
    </div>
  );
}

// ── Meta ──────────────────────────────────────────────────────

function TypographyTokenPage() {
  return null;
}

const meta = {
  title: "Design Tokens/Typography",
  component: TypographyTokenPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
  },
} satisfies Meta<typeof TypographyTokenPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Stories ───────────────────────────────────────────────────

export const FontSizes: Story = {
  name: "Font Sizes",
  render: () => (
    <div style={{ padding: "var(--spacing-xl)" }}>
      <SectionTitle>Font Sizes — Pretendard</SectionTitle>
      <p
        style={{
          margin: "0 0 var(--spacing-lg)",
          fontSize: "var(--font-size-12)",
          color: "var(--color-text-light-grey)",
          fontFamily: "var(--font-family-sans)",
        }}
      >
        font-family: Pretendard · font-weight: Regular (400)
      </p>
      <FontSizeRow cssVar="--font-size-10" px="10px · 0.625rem" />
      <FontSizeRow cssVar="--font-size-12" px="12px · 0.75rem" />
      <FontSizeRow cssVar="--font-size-13" px="13px · 0.8125rem" />
      <FontSizeRow cssVar="--font-size-15" px="15px · 0.9375rem" />
      <FontSizeRow cssVar="--font-size-17" px="17px · 1.0625rem" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rows = canvas.getAllByTestId("font-size-row");
    expect(rows.length).toBe(5);
    const first = rows[0];
    expect(first).toBeInTheDocument();
  },
};

export const FontWeights: Story = {
  name: "Font Weights",
  render: () => (
    <div style={{ padding: "var(--spacing-xl)" }}>
      <SectionTitle>Font Weights — 17px 기준</SectionTitle>
      <p
        style={{
          margin: "0 0 var(--spacing-lg)",
          fontSize: "var(--font-size-12)",
          color: "var(--color-text-light-grey)",
          fontFamily: "var(--font-family-sans)",
        }}
      >
        font-size: --font-size-17 (17px) 고정
      </p>
      <FontWeightRow
        cssVar="--font-weight-regular"
        label="Regular"
        value="400"
      />
      <FontWeightRow
        cssVar="--font-weight-semibold"
        label="SemiBold"
        value="600"
      />
      <FontWeightRow cssVar="--font-weight-bold" label="Bold" value="700" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rows = canvas.getAllByTestId("font-weight-row");
    expect(rows.length).toBe(3);
  },
};

export const LineHeights: Story = {
  name: "Line Heights",
  render: () => (
    <div style={{ padding: "var(--spacing-xl)" }}>
      <SectionTitle>Line Heights</SectionTitle>
      <p
        style={{
          margin: "0 0 var(--spacing-lg)",
          fontSize: "var(--font-size-12)",
          color: "var(--color-text-light-grey)",
          fontFamily: "var(--font-family-sans)",
        }}
      >
        각 line-height에 맞는 font-size 조합으로 표시
      </p>
      <LineHeightRow
        cssVar="--line-height-14"
        label="line-height-14"
        px="14px"
        fontSize="var(--font-size-10)"
      />
      <LineHeightRow
        cssVar="--line-height-16"
        label="line-height-16"
        px="16px"
        fontSize="var(--font-size-12)"
      />
      <LineHeightRow
        cssVar="--line-height-18"
        label="line-height-18"
        px="18px"
        fontSize="var(--font-size-13)"
      />
      <LineHeightRow
        cssVar="--line-height-58"
        label="line-height-58"
        px="58px"
        fontSize="var(--font-size-17)"
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rows = canvas.getAllByTestId("line-height-row");
    expect(rows.length).toBe(4);
  },
};
