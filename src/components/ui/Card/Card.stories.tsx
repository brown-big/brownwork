import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { CardCompact, CardDetailed } from "./Card";

// ────────────────────────────────────────────────────────────
// CardCompact Stories
// ────────────────────────────────────────────────────────────

const compactMeta = {
  title: "UI/Card/CardCompact",
  component: CardCompact,
  tags: ["autodocs"],
  parameters: {
    design: {
      url: "https://www.figma.com/design/RYC0pKvMbrj95BGceNOJr8/-%EC%8B%A4%EC%8A%B5-%EA%B3%B5%EC%9C%A0-%ED%8C%8C%EC%9D%BC--%EB%A9%9C%EB%A1%A0-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C--Brown-?node-id=50-12357",
    },
  },
  argTypes: {
    state: {
      control: { type: "select" },
      options: ["default", "hover"],
      description:
        "카드 상태 (default: 전체 dim + PlayOverlay / hover: 하단 dim)",
    },
    title: {
      control: "text",
      description: "콘텐츠 제목 (default state에서만 표시)",
    },
    artist: { control: "text", description: "아티스트명" },
    imageSrc: { control: "text", description: "썸네일 이미지 URL" },
    onPlay: { action: "play clicked" },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "var(--spacing-2xl)",
          background: "var(--color-surface-white)",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CardCompact>;

export default compactMeta;
type CompactStory = StoryObj<typeof compactMeta>;

/** default 상태 — 전체 dim + PlayOverlay + 타이틀/아티스트 */
export const CompactDefault: CompactStory = {
  name: "Compact / Default",
  args: {
    state: "default",
    title: "Title",
    artist: "Various Artists",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // PlayOverlay 버튼이 렌더링된다
    const playBtn = canvas.getByRole("button", { name: "재생" });
    expect(playBtn).toBeTruthy();
  },
};

/** hover 상태 — 하단 narrow dim + 아티스트명만 */
export const CompactHover: CompactStory = {
  name: "Compact / Hover",
  args: {
    state: "hover",
    artist: "Various Artists",
  },
};

/** 이미지 없는 상태 */
export const CompactNoImage: CompactStory = {
  name: "Compact / No Image (플레이스홀더)",
  args: {
    state: "default",
    title: "Title",
    artist: "Various Artists",
  },
};

// ────────────────────────────────────────────────────────────
// CardDetailed Stories — 별도 meta로 분리
// ────────────────────────────────────────────────────────────

export const DetailedVerticalDefault: StoryObj = {
  name: "Detailed / Vertical Default",
  render: () => (
    <div style={{ padding: "var(--spacing-2xl)" }}>
      <CardDetailed
        layout="vertical"
        state="default"
        title="안녕"
        artist="한로로"
        tag="멜론TV"
      />
    </div>
  ),
};

export const DetailedVerticalFocus: StoryObj = {
  name: "Detailed / Vertical Focus",
  render: () => (
    <div style={{ padding: "var(--spacing-2xl)" }}>
      <CardDetailed
        layout="vertical"
        state="focus"
        title="안녕"
        artist="한로로"
        tag="멜론TV"
      />
    </div>
  ),
};

export const DetailedHorizontalDefault: StoryObj = {
  name: "Detailed / Horizontal Default",
  render: () => (
    <div style={{ padding: "var(--spacing-2xl)" }}>
      <CardDetailed
        layout="horizontal"
        state="default"
        title="안녕"
        artist="한로로"
        tag="멜론TV"
      />
    </div>
  ),
};

export const DetailedHorizontalFocus: StoryObj = {
  name: "Detailed / Horizontal Focus",
  render: () => (
    <div style={{ padding: "var(--spacing-2xl)" }}>
      <CardDetailed
        layout="horizontal"
        state="focus"
        title="안녕"
        artist="한로로"
        tag="멜론TV"
      />
    </div>
  ),
};

/** 모든 variant 비교 */
export const AllVariants: StoryObj = {
  name: "전체 variant 비교",
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-2xl)",
        padding: "var(--spacing-2xl)",
        background: "var(--color-surface-white)",
      }}
    >
      {/* Compact */}
      <section>
        <p
          style={{
            fontFamily: "var(--font-family-sans)",
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
            marginBottom: "var(--spacing-sm)",
          }}
        >
          CardCompact
        </p>
        <div style={{ display: "flex", gap: "var(--spacing-md)" }}>
          {(["default", "hover"] as const).map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "var(--spacing-xs)",
              }}
            >
              <CardCompact
                state={s}
                title="Title"
                artist="Various Artists"
                onPlay={() => {}}
              />
              <span
                style={{
                  fontFamily: "var(--font-family-sans)",
                  fontSize: "var(--font-size-12)",
                  color: "var(--color-text-grey)",
                }}
              >
                {s}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Vertical */}
      <section>
        <p
          style={{
            fontFamily: "var(--font-family-sans)",
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
            marginBottom: "var(--spacing-sm)",
          }}
        >
          CardDetailed / vertical
        </p>
        <div style={{ display: "flex", gap: "var(--spacing-xl)" }}>
          {(["default", "focus"] as const).map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "var(--spacing-xs)",
              }}
            >
              <CardDetailed
                layout="vertical"
                state={s}
                title="안녕"
                artist="한로로"
                tag="멜론TV"
              />
              <span
                style={{
                  fontFamily: "var(--font-family-sans)",
                  fontSize: "var(--font-size-12)",
                  color: "var(--color-text-grey)",
                }}
              >
                {s}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed Horizontal */}
      <section>
        <p
          style={{
            fontFamily: "var(--font-family-sans)",
            fontSize: "var(--font-size-12)",
            color: "var(--color-text-grey)",
            marginBottom: "var(--spacing-sm)",
          }}
        >
          CardDetailed / horizontal
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-sm)",
          }}
        >
          {(["default", "focus"] as const).map((s) => (
            <div
              key={s}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--spacing-sm)",
              }}
            >
              <CardDetailed
                layout="horizontal"
                state={s}
                title="안녕"
                artist="한로로"
                tag="멜론TV"
              />
              <span
                style={{
                  fontFamily: "var(--font-family-sans)",
                  fontSize: "var(--font-size-12)",
                  color: "var(--color-text-grey)",
                }}
              >
                {s}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
};
