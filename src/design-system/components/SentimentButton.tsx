"use client";
import { cn } from "@/lib/utils";
import { buttonSizeClasses, type ButtonSize } from "./Button";
import { linkState, raised, rippleOrigin, stateLayer, water } from "./button-states";

/**
 * Button with a semantic colour axis. shadcn's Button varies by style only
 * (default/secondary/ghost/destructive); this adds intent (sentiment) as a
 * second axis, built on the status-* and action tokens.
 *
 * variant:   filled (Primary) · light (Secondary: tinted) · subtle (Tertiary: text, tinted hover) · link (underline on hover)
 *            There is no outline: a border says "input" in this system.
 * sentiment: primary · neutral · info · success · warning · critical · ai (aqua: AI actions only, see AiButton)
 *
 * Rule: primary = info. `primary` renders exactly like `info` in every
 * variant, and shadcn's Button `default` uses the same colour
 * (both use --action-primary-bg in semantic.css).
 *
 * Class names are written out in full so Tailwind can detect them.
 */
export type Sentiment = "primary" | "neutral" | "info" | "success" | "warning" | "critical" | "ai";
export type SentimentVariant = "filled" | "light" | "subtle" | "link";

export const SENTIMENTS: Sentiment[] = ["primary", "neutral", "info", "success", "warning", "critical", "ai"];
export const SENTIMENT_VARIANTS: SentimentVariant[] = ["filled", "light", "subtle", "link"];

// Fill goes in --btn-bg, the mixed-in layer in --btn-ink (see button-states.ts).
// Filled controls mix --foreground (opposite of the label); the rest mix their
// own label colour. Class names are literal so Tailwind can detect them.
const styles: Record<Exclude<Sentiment, "primary">, Record<SentimentVariant, string>> = {
  neutral: {
    filled: "[--btn-bg:var(--action-neutral-bg)] [--btn-ink:var(--foreground)] text-action-neutral-text " + raised,
    light: "[--btn-bg:var(--action-secondary-bg)] text-text-primary",
    subtle: "text-text-secondary",
    link: "text-text-secondary " + linkState,
  },
  info: {
    filled: "[--btn-bg:var(--action-primary-bg)] [--btn-ink:var(--foreground)] text-primary-foreground " + raised,
    light: "[--btn-bg:var(--status-info-bg)] text-status-info-text",
    subtle: "text-status-info-text",
    link: "text-status-info-text " + linkState,
  },
  success: {
    filled: "[--btn-bg:var(--status-success-text)] [--btn-ink:var(--foreground)] text-background " + raised,
    light: "[--btn-bg:var(--status-success-bg)] text-status-success-text",
    subtle: "text-status-success-text",
    link: "text-status-success-text " + linkState,
  },
  warning: {
    filled: "[--btn-bg:var(--status-warning-text)] [--btn-ink:var(--foreground)] text-background " + raised,
    light: "[--btn-bg:var(--status-warning-bg)] text-status-warning-text",
    subtle: "text-status-warning-text",
    link: "text-status-warning-text " + linkState,
  },
  ai: {
    filled: "[--btn-bg:var(--ai-accent-text)] [--btn-ink:var(--foreground)] text-background " + raised,
    light: "[--btn-bg:var(--ai-accent-tint)] text-ai-accent-text",
    subtle: "text-ai-accent-text",
    link: "text-ai-accent-text " + linkState,
  },
  critical: {
    filled: "[--btn-bg:var(--status-error-text)] [--btn-ink:var(--foreground)] text-background " + raised,
    light: "[--btn-bg:var(--status-error-bg)] text-status-error-text",
    subtle: "text-status-error-text",
    link: "text-status-error-text " + linkState,
  },
};

export type SentimentButtonProps = Omit<React.ComponentProps<"button">, "color"> & {
  /** Navigation, not an action: renders a real `<a href>` with the same look (see Button `href`). */
  href?: string;
  target?: string;
  rel?: string;
  sentiment?: Sentiment;
  variant?: SentimentVariant;
  /** Same scale as Button: xs 24 · sm 32 · md 40 · lg 48 · xl 56px. */
  size?: ButtonSize;
};

export function SentimentButton({
  sentiment = "primary",
  variant = "filled",
  size = "md",
  className,
  type = "button",
  onPointerDown,
  href,
  target,
  rel,
  ...props
}: SentimentButtonProps) {
  const common = {
    "data-slot": "sentiment-button",
    "data-sentiment": sentiment,
    "data-variant": variant,
    "data-size": size,
    className: cn(
      "inline-flex shrink-0 items-center justify-center border border-transparent font-medium whitespace-nowrap no-underline outline-none select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      buttonSizeClasses[size],
      stateLayer,
      variant !== "link" && water,
      styles[sentiment === "primary" ? "info" : sentiment][variant],
      className,
    ),
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      rippleOrigin(event);
      (onPointerDown as ((e: React.PointerEvent<HTMLElement>) => void) | undefined)?.(event);
    },
  };
  if (href !== undefined) {
    const { disabled, ...rest } = props;
    return (
      <a
        {...(rest as React.ComponentProps<"a">)}
        {...common}
        href={disabled ? undefined : href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        aria-disabled={disabled || undefined}
      />
    );
  }
  return <button type={type} {...common} {...props} />;
}
