import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";

const FIGMA_URL =
  "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-실습-공유-파일--멜론-디자인시스템--Brown-?node-id=8-21961";

// ── Types ─────────────────────────────────────────────────────

interface SwatchItem {
  cssVar: string;
  label: string;
  hex: string;
}
interface SemanticItem extends SwatchItem {
  ref: string;
}

// ── Helper Components ──────────────────────────────────────────

function Swatch({ cssVar, label, hex }: SwatchItem) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 76,
        gap: "var(--spacing-xxs)",
      }}
    >
      <div
        data-testid="color-swatch"
        style={{
          width: 48,
          height: 48,
          backgroundColor: `var(${cssVar})`,
          borderRadius: "var(--radius-xs)",
          border: "1px solid var(--primitive-grey-200)",
        }}
      />
      <span
        style={{
          fontSize: "var(--font-size-10)",
          fontWeight: "var(--font-weight-semibold)",
          fontFamily: "var(--font-family-sans)",
          color: "var(--color-text-grey)",
          textAlign: "center",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "var(--font-size-10)",
          fontFamily: "monospace",
          color: "var(--color-text-light-grey)",
          textAlign: "center",
        }}
      >
        {hex}
      </span>
    </div>
  );
}

function PaletteSection({
  title,
  swatches,
}: {
  title: string;
  swatches: SwatchItem[];
}) {
  return (
    <section style={{ marginBottom: "var(--spacing-2xl)" }}>
      <h3
        style={{
          margin: "0 0 var(--spacing-md)",
          fontSize: "var(--font-size-13)",
          fontWeight: "var(--font-weight-semibold)",
          fontFamily: "var(--font-family-sans)",
          color: "var(--color-text-secondary-dark-grey)",
        }}
      >
        {title}
      </h3>
      <div
        style={{ display: "flex", gap: "var(--spacing-sm)", flexWrap: "wrap" }}
      >
        {swatches.map((s) => (
          <Swatch key={s.cssVar} {...s} />
        ))}
      </div>
    </section>
  );
}

function SemanticRow({ cssVar, label, hex, ref }: SemanticItem) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--spacing-md)",
        padding: "var(--spacing-xs) 0",
        borderBottom: "1px solid var(--color-border-divider)",
        fontFamily: "var(--font-family-sans)",
      }}
    >
      <div
        data-testid="semantic-swatch"
        style={{
          width: 32,
          height: 32,
          backgroundColor: `var(${cssVar})`,
          borderRadius: "var(--radius-xs)",
          border: "1px solid var(--primitive-grey-200)",
          flexShrink: 0,
        }}
      />
      <code
        style={{
          width: 300,
          fontSize: "var(--font-size-12)",
          fontFamily: "monospace",
          color: "var(--color-text-primary-black)",
        }}
      >
        {cssVar}
      </code>
      <span
        style={{
          width: 96,
          fontSize: "var(--font-size-12)",
          fontFamily: "monospace",
          color: "var(--color-text-grey)",
        }}
      >
        {hex}
      </span>
      <code
        style={{
          fontSize: "var(--font-size-12)",
          fontFamily: "monospace",
          color: "var(--color-text-light-grey)",
        }}
      >
        → {ref}
      </code>
      <span
        style={{
          fontSize: "var(--font-size-10)",
          color: "var(--color-text-light-grey)",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function SemanticSection({
  title,
  items,
}: {
  title: string;
  items: SemanticItem[];
}) {
  return (
    <section style={{ marginBottom: "var(--spacing-2xl)" }}>
      <h3
        style={{
          margin: "0 0 var(--spacing-xs)",
          fontSize: "var(--font-size-13)",
          fontWeight: "var(--font-weight-semibold)",
          fontFamily: "var(--font-family-sans)",
          color: "var(--color-text-secondary-dark-grey)",
        }}
      >
        {title}
      </h3>
      {items.map((item) => (
        <SemanticRow key={item.cssVar} {...item} />
      ))}
    </section>
  );
}

// ── Meta ──────────────────────────────────────────────────────

function ColorTokenPage() {
  return null;
}

const meta = {
  title: "Design Tokens/Colors",
  component: ColorTokenPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
  },
} satisfies Meta<typeof ColorTokenPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Data: Primitives ──────────────────────────────────────────

const PALETTES = [
  {
    title: "Primary — Melon Green",
    swatches: [
      { cssVar: "--primitive-primary-900", label: "900", hex: "#003d12" },
      { cssVar: "--primitive-primary-800", label: "800", hex: "#005c1c" },
      { cssVar: "--primitive-primary-700", label: "700", hex: "#007a26" },
      { cssVar: "--primitive-primary-600", label: "600", hex: "#009930" },
      { cssVar: "--primitive-primary-500", label: "500", hex: "#00cd3c" },
      { cssVar: "--primitive-primary-400", label: "400", hex: "#33d966" },
      { cssVar: "--primitive-primary-300", label: "300", hex: "#66e690" },
      { cssVar: "--primitive-primary-200", label: "200", hex: "#99f2ba" },
      { cssVar: "--primitive-primary-100", label: "100", hex: "#ccfae5" },
      { cssVar: "--primitive-primary-50", label: "50", hex: "#e5fdf2" },
    ],
  },
  {
    title: "Grey",
    swatches: [
      { cssVar: "--primitive-grey-900", label: "900", hex: "#1a1a1a" },
      { cssVar: "--primitive-grey-800", label: "800", hex: "#333333" },
      { cssVar: "--primitive-grey-700", label: "700", hex: "#505050" },
      { cssVar: "--primitive-grey-600", label: "600", hex: "#666666" },
      { cssVar: "--primitive-grey-500", label: "500", hex: "#888888" },
      { cssVar: "--primitive-grey-400", label: "400", hex: "#999999" },
      { cssVar: "--primitive-grey-300", label: "300", hex: "#bbbbbb" },
      { cssVar: "--primitive-grey-200", label: "200", hex: "#dddddd" },
      { cssVar: "--primitive-grey-100", label: "100", hex: "#f2f2f2" },
      { cssVar: "--primitive-grey-50", label: "50", hex: "#f9f9f9" },
    ],
  },
  {
    title: "Red",
    swatches: [
      { cssVar: "--primitive-red-900", label: "900", hex: "#4d0008" },
      { cssVar: "--primitive-red-800", label: "800", hex: "#801020" },
      { cssVar: "--primitive-red-700", label: "700", hex: "#aa2535" },
      { cssVar: "--primitive-red-600", label: "600", hex: "#d94c5e" },
      { cssVar: "--primitive-red-500", label: "500", hex: "#ff9295" },
      { cssVar: "--primitive-red-400", label: "400", hex: "#ffa8ab" },
      { cssVar: "--primitive-red-300", label: "300", hex: "#ffbfc1" },
      { cssVar: "--primitive-red-200", label: "200", hex: "#ffd5d6" },
      { cssVar: "--primitive-red-100", label: "100", hex: "#ffeaeb" },
      { cssVar: "--primitive-red-50", label: "50", hex: "#fff5f5" },
    ],
  },
  {
    title: "Green",
    swatches: [
      { cssVar: "--primitive-green-900", label: "900", hex: "#1c2707" },
      { cssVar: "--primitive-green-800", label: "800", hex: "#374d0d" },
      { cssVar: "--primitive-green-700", label: "700", hex: "#537414" },
      { cssVar: "--primitive-green-600", label: "600", hex: "#6e9a1a" },
      { cssVar: "--primitive-green-500", label: "500", hex: "#8ac121" },
      { cssVar: "--primitive-green-400", label: "400", hex: "#9cca42" },
      { cssVar: "--primitive-green-300", label: "300", hex: "#add464" },
      { cssVar: "--primitive-green-200", label: "200", hex: "#c4e090" },
      { cssVar: "--primitive-green-100", label: "100", hex: "#e2efc7" },
      { cssVar: "--primitive-green-50", label: "50", hex: "#f3f9e9" },
    ],
  },
  {
    title: "Blue",
    swatches: [
      { cssVar: "--primitive-blue-900", label: "900", hex: "#001a33" },
      { cssVar: "--primitive-blue-800", label: "800", hex: "#003a6b" },
      { cssVar: "--primitive-blue-700", label: "700", hex: "#0058b3" },
      { cssVar: "--primitive-blue-600", label: "600", hex: "#0078d7" },
      { cssVar: "--primitive-blue-500", label: "500", hex: "#00a1f1" },
      { cssVar: "--primitive-blue-400", label: "400", hex: "#33b5e5" },
      { cssVar: "--primitive-blue-300", label: "300", hex: "#66c9e8" },
      { cssVar: "--primitive-blue-200", label: "200", hex: "#99e6f2" },
      { cssVar: "--primitive-blue-100", label: "100", hex: "#ccf0ff" },
      { cssVar: "--primitive-blue-50", label: "50", hex: "#e6f7ff" },
    ],
  },
  {
    title: "Yellow",
    swatches: [
      { cssVar: "--primitive-yellow-900", label: "900", hex: "#3a2a00" },
      { cssVar: "--primitive-yellow-800", label: "800", hex: "#6b4a00" },
      { cssVar: "--primitive-yellow-700", label: "700", hex: "#a65a00" },
      { cssVar: "--primitive-yellow-600", label: "600", hex: "#d97700" },
      { cssVar: "--primitive-yellow-500", label: "500", hex: "#f2c94c" },
      { cssVar: "--primitive-yellow-400", label: "400", hex: "#f7d96b" },
      { cssVar: "--primitive-yellow-300", label: "300", hex: "#fbe88b" },
      { cssVar: "--primitive-yellow-200", label: "200", hex: "#fde9a8" },
      { cssVar: "--primitive-yellow-100", label: "100", hex: "#ffe7b8" },
      { cssVar: "--primitive-yellow-50", label: "50", hex: "#fff7d6" },
    ],
  },
];

const ALPHA_PALETTES = [
  {
    title: "White (알파)",
    swatches: [
      { cssVar: "--primitive-white-100", label: "100%", hex: "#ffffff" },
      { cssVar: "--primitive-white-90", label: "90%", hex: "#ffffffe5" },
      { cssVar: "--primitive-white-80", label: "80%", hex: "#ffffffcc" },
      { cssVar: "--primitive-white-70", label: "70%", hex: "#ffffffb2" },
      { cssVar: "--primitive-white-60", label: "60%", hex: "#ffffff99" },
      { cssVar: "--primitive-white-50", label: "50%", hex: "#ffffff80" },
      { cssVar: "--primitive-white-40", label: "40%", hex: "#ffffff66" },
      { cssVar: "--primitive-white-30", label: "30%", hex: "#ffffff4d" },
      { cssVar: "--primitive-white-20", label: "20%", hex: "#ffffff33" },
      { cssVar: "--primitive-white-10", label: "10%", hex: "#ffffff1a" },
    ],
  },
  {
    title: "Black (알파)",
    swatches: [
      { cssVar: "--primitive-black-100", label: "100%", hex: "#000000" },
      { cssVar: "--primitive-black-90", label: "90%", hex: "#000000e5" },
      { cssVar: "--primitive-black-80", label: "80%", hex: "#000000cc" },
      { cssVar: "--primitive-black-70", label: "70%", hex: "#000000b2" },
      { cssVar: "--primitive-black-60", label: "60%", hex: "#00000099" },
      { cssVar: "--primitive-black-50", label: "50%", hex: "#00000080" },
      { cssVar: "--primitive-black-40", label: "40%", hex: "#00000066" },
      { cssVar: "--primitive-black-30", label: "30%", hex: "#0000004d" },
      { cssVar: "--primitive-black-20", label: "20%", hex: "#00000033" },
      { cssVar: "--primitive-black-10", label: "10%", hex: "#0000001a" },
    ],
  },
];

// ── Data: Semantics ───────────────────────────────────────────

const SEMANTIC_GROUPS = [
  {
    title: "Text",
    items: [
      {
        cssVar: "--color-text-primary-black",
        label: "Text/primary-black",
        hex: "#000000",
        ref: "--primitive-black-100",
      },
      {
        cssVar: "--color-text-primary-white",
        label: "Text/primary-white",
        hex: "#ffffff",
        ref: "--primitive-white-100",
      },
      {
        cssVar: "--color-text-secondary-dark-grey",
        label: "Text/secondary-dark-grey",
        hex: "#505050",
        ref: "--primitive-grey-700",
      },
      {
        cssVar: "--color-text-grey",
        label: "Text/grey",
        hex: "#666666",
        ref: "--primitive-grey-600",
      },
      {
        cssVar: "--color-text-light-grey",
        label: "Text/light-grey",
        hex: "#bbbbbb",
        ref: "--primitive-grey-300",
      },
      {
        cssVar: "--color-text-disabled",
        label: "Text/disabled",
        hex: "#999999",
        ref: "--primitive-grey-400",
      },
      {
        cssVar: "--color-text-accent",
        label: "Text/accent",
        hex: "#00cd3c",
        ref: "--primitive-primary-500",
      },
      {
        cssVar: "--color-text-secondary",
        label: "Text/secondary",
        hex: "#8ac121",
        ref: "--primitive-green-500",
      },
      {
        cssVar: "--color-text-secondary-white",
        label: "Text/secondary-white",
        hex: "#ffffff33",
        ref: "--primitive-white-20",
      },
      {
        cssVar: "--color-text-success",
        label: "Text/success",
        hex: "#00cd3c",
        ref: "--primitive-primary-500",
      },
      {
        cssVar: "--color-text-info",
        label: "Text/info",
        hex: "#00a1f1",
        ref: "--primitive-blue-500",
      },
      {
        cssVar: "--color-text-text-info",
        label: "Text/text-info",
        hex: "#0078d7",
        ref: "--primitive-blue-600",
      },
      {
        cssVar: "--color-text-warning",
        label: "Text/warning",
        hex: "#f2c94c",
        ref: "--primitive-yellow-500",
      },
      {
        cssVar: "--color-text-error",
        label: "Text/error",
        hex: "#ff9295",
        ref: "--primitive-red-500",
      },
    ] satisfies SemanticItem[],
  },
  {
    title: "Icon",
    items: [
      {
        cssVar: "--color-icon-white",
        label: "Icon/white",
        hex: "#ffffff",
        ref: "--primitive-white-100",
      },
      {
        cssVar: "--color-icon-black",
        label: "Icon/black",
        hex: "#000000",
        ref: "--primitive-black-100",
      },
      {
        cssVar: "--color-icon-accent",
        label: "Icon/accent",
        hex: "#00cd3c",
        ref: "--primitive-primary-500",
      },
      {
        cssVar: "--color-icon-grey",
        label: "Icon/grey",
        hex: "#666666",
        ref: "--primitive-grey-600",
      },
      {
        cssVar: "--color-icon-light-grey",
        label: "Icon/light-grey",
        hex: "#bbbbbb",
        ref: "--primitive-grey-300",
      },
      {
        cssVar: "--color-icon-disabled",
        label: "Icon/disabled",
        hex: "#999999",
        ref: "--primitive-grey-400",
      },
      {
        cssVar: "--color-icon-secondary",
        label: "Icon/secondary",
        hex: "#8ac121",
        ref: "--primitive-green-500",
      },
      {
        cssVar: "--color-icon-success",
        label: "Icon/success",
        hex: "#00cd3c",
        ref: "--primitive-primary-500",
      },
      {
        cssVar: "--color-icon-info",
        label: "Icon/info",
        hex: "#00a1f1",
        ref: "--primitive-blue-500",
      },
      {
        cssVar: "--color-icon-warning",
        label: "Icon/warning",
        hex: "#f2c94c",
        ref: "--primitive-yellow-500",
      },
      {
        cssVar: "--color-icon-error",
        label: "Icon/error",
        hex: "#ff9295",
        ref: "--primitive-red-500",
      },
    ] satisfies SemanticItem[],
  },
  {
    title: "Surface",
    items: [
      {
        cssVar: "--color-surface-white",
        label: "Surface/white",
        hex: "#ffffff",
        ref: "--primitive-white-100",
      },
      {
        cssVar: "--color-surface-black",
        label: "Surface/black",
        hex: "#000000",
        ref: "--primitive-black-100",
      },
      {
        cssVar: "--color-surface-grey",
        label: "Surface/grey",
        hex: "#f2f2f2",
        ref: "--primitive-grey-100",
      },
      {
        cssVar: "--color-surface-light-grey",
        label: "Surface/light grey",
        hex: "#f9f9f9",
        ref: "--primitive-grey-50",
      },
      {
        cssVar: "--color-surface-accent",
        label: "Surface/accent",
        hex: "#00cd3c",
        ref: "--primitive-primary-500",
      },
      {
        cssVar: "--color-surface-active",
        label: "Surface/active",
        hex: "#009930",
        ref: "--primitive-primary-600",
      },
      {
        cssVar: "--color-surface-pressed",
        label: "Surface/pressed",
        hex: "#007a26",
        ref: "--primitive-primary-700",
      },
      {
        cssVar: "--color-surface-secondary",
        label: "Surface/secondary",
        hex: "#8ac121",
        ref: "--primitive-green-500",
      },
    ] satisfies SemanticItem[],
  },
  {
    title: "Border",
    items: [
      {
        cssVar: "--color-border-default",
        label: "Border/default",
        hex: "#dddddd",
        ref: "--primitive-grey-200",
      },
      {
        cssVar: "--color-border-divider",
        label: "Border/divider",
        hex: "#f2f2f2",
        ref: "--primitive-grey-100",
      },
      {
        cssVar: "--color-border-accent",
        label: "Border/accent",
        hex: "#00cd3c",
        ref: "--primitive-primary-500",
      },
      {
        cssVar: "--color-border-focused",
        label: "Border/focused",
        hex: "#005c1c",
        ref: "--primitive-primary-800",
      },
      {
        cssVar: "--color-border-secondary",
        label: "Border/secondary",
        hex: "#8ac121",
        ref: "--primitive-green-500",
      },
      {
        cssVar: "--color-border-grey",
        label: "Border/grey",
        hex: "#666666",
        ref: "--primitive-grey-600",
      },
      {
        cssVar: "--color-border-disabled",
        label: "Border/disabled",
        hex: "#999999",
        ref: "--primitive-grey-400",
      },
    ] satisfies SemanticItem[],
  },
];

// ── Stories ───────────────────────────────────────────────────

export const Palettes: Story = {
  name: "Primitive — Palettes",
  render: () => (
    <div style={{ padding: "var(--spacing-xl)" }}>
      {PALETTES.map((p) => (
        <PaletteSection key={p.title} {...p} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const swatches = canvas.getAllByTestId("color-swatch");
    expect(swatches.length).toBe(60);
  },
};

export const AlphaScales: Story = {
  name: "Primitive — Alpha Scales",
  render: () => (
    <div
      style={{
        padding: "var(--spacing-xl)",
        background:
          "repeating-conic-gradient(var(--primitive-grey-100) 0% 25%, white 0% 50%) 0 0 / 16px 16px",
      }}
    >
      {ALPHA_PALETTES.map((p) => (
        <PaletteSection key={p.title} {...p} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const swatches = canvas.getAllByTestId("color-swatch");
    expect(swatches.length).toBe(20);
  },
};

export const SemanticColors: Story = {
  name: "Semantic — Text / Icon / Surface / Border",
  render: () => (
    <div style={{ padding: "var(--spacing-xl)" }}>
      {SEMANTIC_GROUPS.map((g) => (
        <SemanticSection key={g.title} {...g} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const swatches = canvas.getAllByTestId("semantic-swatch");
    expect(swatches.length).toBe(40);
  },
};
