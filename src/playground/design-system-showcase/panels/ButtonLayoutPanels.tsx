import { DownloadIcon } from "lucide-react";
import { AiButton } from "@/design-system/components/AiButton";
import { BUTTON_SIZES, BUTTON_SIZE_SPECS, Button } from "@/design-system/components/Button";
import { PAGE_CONTAINER_SIZES, PageContainer } from "@/design-system/components/PageContainer";
import { ScrollArea } from "@/design-system/components/ScrollArea";
import { Separator } from "@/design-system/components/Separator";
import { TextLink } from "@/design-system/components/TextLink";
import { SENTIMENTS, SENTIMENT_VARIANTS, SentimentButton } from "@/design-system/components/SentimentButton";
import { DemoRow, DemoSection, SizeGuide } from "../Demo";
import { BUTTON_GUIDE, BASIS_INTERACTIVE } from "../size-guidance";


export function TextLinkPanel() {
  return (
    <>
      <DemoSection
        label="In a sentence"
        description="A real <a href>, underlined at rest so it does not rely on colour alone. The click area is the text, with no padding, so it never steals clicks from the words beside it. It takes the size of the text around it."
      >
        <div className="flex max-w-prose flex-col gap-3">
          <p className="text-body1">
            Your plan renews on 2026/12/31. Read the <TextLink href="#billing">billing terms</TextLink> or{" "}
            <TextLink href="#contact">contact sales</TextLink> before you change seats.
          </p>
          <p className="text-body2 text-text-secondary">
            Smaller text, same link: see the <TextLink href="#usage">usage report</TextLink> for details.
          </p>
        </div>
      </DemoSection>
      <DemoSection label="External" description="`external` opens a new tab with rel=noopener noreferrer, adds an arrow, and tells screen readers.">
        <p className="text-body1">
          Follow the <TextLink href="https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html" external>target size guidance</TextLink>.
        </p>
      </DemoSection>
      <DemoSection label="Inherit colour" description='`tone="inherit"` keeps the surrounding text colour, for a link inside a coloured note.'>
        <p className="text-body2 text-status-error-text">
          Payment failed. <TextLink href="#retry" tone="inherit">Update your card</TextLink> to keep the plan.
        </p>
      </DemoSection>
      <DemoSection
        label="Link or Button?"
        description='A link in running text is a TextLink. A standalone "See all" action is Button variant="link": it has no side padding, so its hover and focus hug the text, but it keeps the height of its size as the click target.'
      >
        <DemoRow>
          <Button variant="link" size="sm" href="#all">
            See all requests →
          </Button>
        </DemoRow>
      </DemoSection>
    </>
  );
}

export function ButtonPanel() {
  return (
    <>
      <SizeGuide rows={BUTTON_GUIDE} basis={BASIS_INTERACTIVE} />
      <DemoSection label="Sizes" description="xs 24 · sm 32 · md 40 · lg 48 · xl 56px. Default is md, the same height as Input.">
        <div className="flex flex-wrap items-end gap-4">
          {BUTTON_SIZES.map((s) => (
            <div key={s} className="flex flex-col items-start gap-2">
              <Button size={s}>
                <DownloadIcon data-icon="inline-start" /> Export
              </Button>
              <Button size={s} iconOnly aria-label={"Download " + s}>
                <DownloadIcon />
              </Button>
              <span className="font-mono text-caption text-text-secondary">{s}</span>
            </div>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Size specs & accessibility" description="WCAG 2.2 target size: AA needs ≥24×24px (2.5.8), AAA needs ≥44×44px (2.5.5).">
        <div className="overflow-x-auto rounded-lg border border-border-subtle bg-bg-surface">
          <table className="w-full min-w-[40rem] text-body2 tabular-nums">
            <thead className="text-left text-caption text-text-secondary">
              <tr className="border-b border-border-subtle">
                <th className="px-4 py-2 font-medium">size</th>
                <th className="px-4 py-2 font-medium">height</th>
                <th className="px-4 py-2 font-medium">radius</th>
                <th className="px-4 py-2 font-medium">text</th>
                <th className="px-4 py-2 font-medium">icon</th>
                <th className="px-4 py-2 font-medium">WCAG</th>
                <th className="px-4 py-2 font-medium">use</th>
              </tr>
            </thead>
            <tbody>
              {BUTTON_SIZES.map((s) => {
                const spec = BUTTON_SIZE_SPECS[s];
                const aaa = spec.height >= 44;
                return (
                  <tr key={s} className="border-b border-border-subtle last:border-b-0">
                    <td className="px-4 py-2 font-mono">{s}</td>
                    <td className="px-4 py-2">{spec.height}px</td>
                    <td className="px-4 py-2">{spec.radius}px</td>
                    <td className="px-4 py-2">{spec.text}</td>
                    <td className="px-4 py-2">{spec.icon}px</td>
                    <td className="px-4 py-2">
                      <span className="rounded bg-status-success-bg px-1 text-caption text-status-success-text">AA</span>
                      {aaa && <span className="ml-1 rounded bg-status-success-bg px-1 text-caption text-status-success-text">AAA</span>}
                    </td>
                    <td className="px-4 py-2 text-text-secondary">{spec.use}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-body2 text-text-secondary">
          On touch screens use lg or larger for primary actions. xs sits exactly on the AA minimum — don&apos;t shrink it further with padding or a fixed width.
        </p>
      </DemoSection>
      <DemoSection
        label="Priority × Sentiment"
        description="SentimentButton adds intent as a second axis: 4 priorities (filled = Primary, light = Secondary, subtle = Tertiary, link) × 7 sentiments, built on the status-*, action and ai tokens. There is no bordered button: a border means input here."
      >
        <div className="grid w-fit grid-cols-[auto_repeat(4,max-content)] items-center gap-4">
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
      </DemoSection>
      <DemoSection
        label="AI action"
        description="Aqua is reserved for AI. AiButton adds the sparkle, so every AI action is recognisable without reading the label. Light by default; filled for the single AI call to action of a screen."
      >
        <DemoRow>
          <AiButton>Summarise</AiButton>
          <AiButton variant="filled">Ask Copilot</AiButton>
          <AiButton size="md">Generate report</AiButton>
          <AiButton disabled>Disabled</AiButton>
        </DemoRow>
      </DemoSection>
      <DemoSection
        label="Press ripple"
        description="Press: a ripple spreads from the pointer and dissolves slowly after release. Hover only changes the fill. prefers-reduced-motion turns the ripple off. The last button is forced to the pressed state."
      >
        <DemoRow>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Tertiary</Button>
          <SentimentButton sentiment="success" variant="light">Success</SentimentButton>
          <AiButton>Summarise</AiButton>
          <Button data-state="pressed">Pressed</Button>
        </DemoRow>
      </DemoSection>
      <DemoSection
        label="States"
        description="Hover and pressed mix a thin layer of the button's own ink into its fill (6% / 9%, tokens --state-hover / --state-pressed) — no opacity fade, so label contrast stays ≥ 4.5:1. Filled buttons also lift slightly. Forced here so you don't need a mouse."
      >
        <div className="grid w-fit grid-cols-[auto_repeat(5,max-content)] items-center gap-x-6 gap-y-3">
          <span />
          {(["rest", "hover", "pressed", "focus", "disabled"] as const).map((st) => (
            <span key={st} className="text-overline text-text-secondary">
              {st}
            </span>
          ))}
          {(["primary", "critical"] as const).map((sentiment) =>
            SENTIMENT_VARIANTS.map((v) => (
              <div key={sentiment + v} className="contents">
                <span className="font-mono text-caption text-text-secondary">
                  {sentiment} · {v}
                </span>
                {(["rest", "hover", "pressed", "focus", "disabled"] as const).map((st) => (
                  <SentimentButton
                    key={st}
                    sentiment={sentiment}
                    variant={v}
                    data-state={st === "rest" || st === "disabled" ? undefined : st}
                    disabled={st === "disabled"}
                  >
                    {v}
                  </SentimentButton>
                ))}
              </div>
            )),
          )}
        </div>
        <DemoRow>
          <Button>
            <DownloadIcon data-icon="inline-start" /> With icon
          </Button>
          <Button disabled>Disabled</Button>
        </DemoRow>
      </DemoSection>
    </>
  
  );
}

export function SeparatorPanel() {
  return (
    <DemoSection label="Horizontal & vertical">
      <div className="w-72 text-body2">
        <p>Above</p>
        <Separator className="my-2" />
        <div className="flex h-5 items-center gap-2">
          <span>Left</span>
          <Separator orientation="vertical" />
          <span>Right</span>
        </div>
        <Separator variant="dashed" className="my-2" />
        <Separator variant="dotted" className="my-2" />
        <p className="text-caption text-text-secondary">solid · dashed (default) · dotted</p>
      </div>
    </DemoSection>
  );
}

const ROWS = Array.from({ length: 30 }, (_, i) => "Row " + (i + 1));

export function ScrollAreaPanel() {
  return (
    <>
      <DemoSection label="Default" description="Plain scrolling with our thin scrollbar.">
        <ScrollArea className="h-48 w-64 rounded-lg bg-bg-surface">
          <ul className="p-4 text-body2">
            {ROWS.map((r) => (
              <li key={r} className="py-1">{r}</li>
            ))}
          </ul>
        </ScrollArea>
      </DemoSection>
      <DemoSection label="Fade" description='variant="fade": the edge fades while there is more to scroll to, and clears when you reach it. A mask, so it works on any background.'>
        <ScrollArea variant="fade" className="h-48 w-64 rounded-lg bg-bg-surface">
          <ul className="p-4 text-body2">
            {ROWS.map((r) => (
              <li key={r} className="py-1">{r}</li>
            ))}
          </ul>
        </ScrollArea>
      </DemoSection>
      <DemoSection label="Fade, horizontal" description='orientation="horizontal"'>
        <ScrollArea variant="fade" orientation="horizontal" className="w-80 rounded-lg bg-bg-surface">
          <div className="flex w-max gap-2 p-4 pb-5 text-body2">
            {ROWS.map((r) => (
              <span key={r} className="rounded-md bg-bg-subtle px-3 py-1.5">{r}</span>
            ))}
          </div>
        </ScrollArea>
      </DemoSection>
    </>
  );
}

export function PageContainerPanel() {
  return (
    <DemoSection
      label="Sizes"
      description="Fills the width and height its parent leaves, stacks children with the section gap, keeps the page side margin. size caps the width and centres it: sm 672 · md 896 · lg 1152 · xl 1280px · full (default)."
    >
      <div className="flex flex-col gap-4">
        {PAGE_CONTAINER_SIZES.map((size) => (
          <div key={size} className="rounded-xl bg-bg-subtle py-4">
            <PageContainer size={size} className="gap-2 rounded-lg bg-bg-surface py-3">
              <span className="font-mono text-caption text-text-secondary">size=&quot;{size}&quot;</span>
            </PageContainer>
          </div>
        ))}
      </div>
    </DemoSection>
  );
}
