import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { contrast, luminance as lum, pixel } from "../theme/contrast";
import { Button } from "./Button";
import {
  SENTIMENTS,
  SENTIMENT_VARIANTS,
  SentimentButton,
} from "./SentimentButton";

const meta = preview.meta({
  component: SentimentButton,
  args: { children: "Button" },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Button" });
    await expect(button).toHaveAttribute("data-sentiment", "primary");
    await expect(button).toHaveAttribute("data-variant", "filled");
  },
});

// Rule: primary = info. Every variant of primary looks exactly like info,
// and shadcn's default Button has the same fill as filled info.
export const PrimaryEqualsInfo = meta.story({
  render: () => (
    <div className="flex flex-col gap-2">
      {SENTIMENT_VARIANTS.map((v) => (
        <div key={v} className="flex gap-2">
          <SentimentButton sentiment="primary" variant={v}>{"primary " + v}</SentimentButton>
          <SentimentButton sentiment="info" variant={v}>{"info " + v}</SentimentButton>
        </div>
      ))}
      <div>
        <Button>shadcn default</Button>
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    const look = (name: string) => {
      const cs = getComputedStyle(canvas.getByRole("button", { name }));
      return { bg: cs.backgroundColor, color: cs.color, border: cs.borderTopColor };
    };
    for (const v of SENTIMENT_VARIANTS) {
      await expect(look("primary " + v)).toEqual(look("info " + v));
    }
    await expect(look("shadcn default").bg).toBe(look("info filled").bg);
  },
});

// Same size scale as Button; status text colour survives every size class.
export const Sizes = meta.story({
  render: () => (
    <div className="flex items-end gap-4">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
        <SentimentButton key={s} sentiment="info" variant="light" size={s}>
          {s}
        </SentimentButton>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const heights = { xs: 24, sm: 32, md: 40, lg: 48, xl: 56 };
    const xs = canvas.getByRole("button", { name: "xs" });
    for (const [s, h] of Object.entries(heights)) {
      const button = canvas.getByRole("button", { name: s });
      await expect(button.getBoundingClientRect().height).toBe(h);
      await expect(getComputedStyle(button).color).toBe(getComputedStyle(xs).color);
    }
  },
});

export const Critical = meta.story({
  args: { sentiment: "critical", variant: "light", children: "Delete" },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button")).toBeDisabled();
  },
});

const renderMatrix = () => (
  <div className="grid grid-cols-[auto_repeat(4,max-content)] items-center gap-3 rounded-xl bg-bg-surface p-4">
    <span />
    {SENTIMENT_VARIANTS.map((v) => (
      <span key={v} className="text-overline text-text-secondary">
        {v}
      </span>
    ))}
    {SENTIMENTS.map((s) => (
      <div key={s} className="contents">
        <span className="text-overline text-text-secondary">{s}</span>
        {SENTIMENT_VARIANTS.map((v) => (
          <SentimentButton key={v} sentiment={s} variant={v}>
            {s}
          </SentimentButton>
        ))}
      </div>
    ))}
  </div>
);

export const Matrix = meta.story({
  render: renderMatrix,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("button")).toHaveLength(
      SENTIMENTS.length * SENTIMENT_VARIANTS.length,
    );
  },
});

// WCAG 1.4.3: the label stays ≥ 4.5:1 against the fill in every state.
// A real :hover can't be triggered from a test, so data-state forces the same rules.
async function expectStateContrast(canvasElement: HTMLElement) {
  const page = pixel(getComputedStyle(canvasElement.querySelector<HTMLElement>("[data-surface]")!).backgroundColor);
  const worst: Record<string, number> = {};
  for (const button of canvasElement.querySelectorAll<HTMLElement>('[data-slot="sentiment-button"]')) {
    button.style.transition = "none";
    for (const state of ["rest", "hover", "pressed"]) {
      if (state === "rest") delete button.dataset.state;
      else button.dataset.state = state;
      const cs = getComputedStyle(button);
      const bg = pixel(cs.backgroundColor);
      const behind = page.map((c, i) => (i < 3 ? c * (1 - bg[3]) + bg[i] * bg[3] : 1));
      const label = pixel(cs.color);
      worst[`${button.dataset.sentiment}/${button.dataset.variant}/${state}`] = contrast(behind, label);
    }
    delete button.dataset.state;
  }
  const low = Object.entries(worst)
    .filter(([, ratio]) => ratio < 4.5)
    .map(([name, ratio]) => `${name} ${ratio.toFixed(2)}`);
  if (low.length) throw new Error("Label contrast below 4.5:1 → " + low.join(", "));
  await expect(Object.keys(worst)).toHaveLength(SENTIMENTS.length * SENTIMENT_VARIANTS.length * 3);
}

const renderSurfaceMatrix = () => (
  <div data-surface className="bg-bg-surface p-4">
    {renderMatrix()}
  </div>
);

export const StateContrast = meta.story({
  render: renderSurfaceMatrix,
  play: async ({ canvasElement }) => expectStateContrast(canvasElement),
});

export const StateContrastDark = meta.story({
  globals: { theme: "dark" },
  render: renderSurfaceMatrix,
  play: async ({ canvasElement }) => expectStateContrast(canvasElement),
});

// Hover and pressed deepen the fill (never fade it): filled moves away from the label.
export const StateChange = meta.story({
  args: { children: "Save" },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Save" });
    button.style.transition = "none";
    const rest = pixel(getComputedStyle(button).backgroundColor);
    button.dataset.state = "hover";
    const hover = pixel(getComputedStyle(button).backgroundColor);
    button.dataset.state = "pressed";
    const pressed = pixel(getComputedStyle(button).backgroundColor);
    await expect(rest[3]).toBe(1);
    await expect(hover[3]).toBe(1); // still opaque: no fade
    await expect(hover).not.toEqual(rest);
    await expect(pressed).not.toEqual(hover);
    // filled primary is dark with a light label: pressed is darker than hover, hover darker than rest
    await expect(lum(pressed)).toBeLessThan(lum(hover));
    await expect(lum(hover)).toBeLessThan(lum(rest));
  },
});

// Hover has to be visible: a filled button's fill moves by at least 3.5 L* on hover and 5.5 L* when pressed
// (the eye notices about 2.3 L*; the old 6% layer moved it by under 2).
const lightness = (c: number[]) => {
  const y = lum(c);
  return 116 * (y > 0.008856 ? Math.cbrt(y) : 7.787 * y + 16 / 116) - 16;
};

async function expectFilledStateVisible(canvasElement: HTMLElement) {
  const weak: string[] = [];
  let n = 0;
  for (const button of canvasElement.querySelectorAll<HTMLElement>('[data-slot="sentiment-button"][data-variant="filled"]')) {
    button.style.transition = "none";
    delete button.dataset.state;
    const rest = lightness(pixel(getComputedStyle(button).backgroundColor));
    button.dataset.state = "hover";
    const hover = Math.abs(lightness(pixel(getComputedStyle(button).backgroundColor)) - rest);
    button.dataset.state = "pressed";
    const pressed = Math.abs(lightness(pixel(getComputedStyle(button).backgroundColor)) - rest);
    delete button.dataset.state;
    n++;
    if (hover < 3.5) weak.push(`${button.dataset.sentiment} hover ΔL* ${hover.toFixed(1)}`);
    if (pressed < 5.5) weak.push(`${button.dataset.sentiment} pressed ΔL* ${pressed.toFixed(1)}`);
  }
  await expect(n).toBeGreaterThan(0);
  if (weak.length) throw new Error("State change too faint → " + weak.join(", "));
}

export const FilledHoverVisible = meta.story({
  render: renderSurfaceMatrix,
  play: async ({ canvasElement }) => expectFilledStateVisible(canvasElement),
});

export const FilledHoverVisibleDark = meta.story({
  globals: { theme: "dark" },
  render: renderSurfaceMatrix,
  play: async ({ canvasElement }) => expectFilledStateVisible(canvasElement),
});

// link: text only, no fill or border, underlined on hover, in the sentiment colour.
export const Link = meta.story({
  args: { variant: "link", sentiment: "info", children: "View details" },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "View details" });
    const cs = getComputedStyle(button);
    await expect(pixel(cs.backgroundColor)[3]).toBe(0);
    await expect(cs.textDecorationLine).toBe("none");
    // user-event can't trigger CSS :hover, so check the rule is on the element
    await expect(button.className).toContain("hover:underline");
    // forced hover / pressed: underline only, never a fill
    button.style.transition = "none";
    for (const state of ["hover", "pressed"]) {
      button.dataset.state = state;
      await expect(pixel(getComputedStyle(button).backgroundColor)[3]).toBe(0);
    }
    button.dataset.state = "hover";
    await expect(getComputedStyle(button).textDecorationLine).toBe("underline");
  },
});

export const MatrixDark = meta.story({
  globals: { theme: "dark" },
  render: renderMatrix,
});

export const AsLink = meta.story({
  args: { href: "#plans", sentiment: "info", variant: "light", children: "See plans" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "See plans" });
    await expect(link.tagName).toBe("A");
    await expect(link).not.toHaveAttribute("role");
    await expect(link).toHaveAttribute("data-slot", "sentiment-button");
    await expect(canvas.queryByRole("button")).toBeNull();
  },
});
