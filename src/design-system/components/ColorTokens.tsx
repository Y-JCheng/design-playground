"use client";

import { useState } from "react";
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipTrigger } from "./TooltipTrigger";
import { TooltipContent } from "./TooltipContent";
import { cn } from "@/lib/utils";
import { describeColor } from "../theme/color-format";
import { useTokenColors } from "../theme/use-token-colors";

/**
 * Reference sheet of the colour tokens, resolved for the active theme.
 * `light` / `dark` name the primitive each semantic token points at in
 * semantic.css (keep in step with it; the Light/Dark stories check the match).
 * `mix` marks alpha tints built with color-mix(), which have no single step.
 */
type Token = { name: string; light: string; dark: string; mix?: boolean };

const groups: { title: string; tokens: Token[] }[] = [
  {
    title: "Base & surface",
    tokens: [
      { name: "bg-canvas", light: "stone-100", dark: "navy-950" },
      { name: "bg-surface", light: "stone-50", dark: "navy-900" },
      { name: "bg-subtle", light: "stone-100", dark: "navy-800" },
      { name: "bg-glass", light: "stone-50 · 91%", dark: "navy-800 · 93%", mix: true },
      { name: "border-subtle", light: "stone-200", dark: "navy-700" },
      { name: "border-control", light: "stone-550", dark: "navy-450" },
      { name: "text-primary", light: "stone-950", dark: "navy-50" },
      { name: "text-secondary", light: "stone-700", dark: "navy-300" },
      { name: "text-disabled", light: "stone-500", dark: "navy-500" },
    ],
  },
  {
    title: "Actions",
    tokens: [
      { name: "action-primary-bg", light: "info-575", dark: "info-300" },
      { name: "action-primary-text", light: "stone-50", dark: "navy-950" },
      { name: "action-secondary-bg", light: "stone-200", dark: "navy-700" },
      { name: "focus-ring", light: "stone-800", dark: "navy-300" },
      { name: "selected-bg", light: "info-100", dark: "info-500 · 22%", mix: true },
      { name: "selected-text", light: "info-800", dark: "info-300" },
    ],
  },
  {
    title: "Status",
    tokens: [
      { name: "status-info-bg", light: "info-100", dark: "info-500 · 22%", mix: true },
      { name: "status-info-text", light: "info-800", dark: "info-300" },
      { name: "status-success-bg", light: "success-100", dark: "success-600 · 20%", mix: true },
      { name: "status-success-text", light: "success-800", dark: "success-400" },
      { name: "status-warning-bg", light: "warning-100", dark: "warning-600 · 22%", mix: true },
      { name: "status-warning-text", light: "warning-800", dark: "warning-400" },
      { name: "status-error-bg", light: "error-100", dark: "error-600 · 22%", mix: true },
      { name: "status-error-text", light: "error-800", dark: "error-400" },
    ],
  },
  {
    title: "AI identity",
    tokens: [
      { name: "ai-accent-primary", light: "aqua-600", dark: "aqua-300" },
      { name: "ai-accent-text", light: "aqua-800", dark: "aqua-300" },
      { name: "ai-accent-tint", light: "aqua-100", dark: "aqua-300 · 14%", mix: true },
    ],
  },
  {
    title: "Data visualisation",
    tokens: [
      { name: "chart-series-1", light: "aqua-600", dark: "aqua-300" },
      { name: "chart-series-2", light: "indigo-700", dark: "indigo-400" },
      { name: "chart-series-3", light: "terracotta-600", dark: "terracotta-500" },
      { name: "chart-series-4", light: "violet-700", dark: "violet-400" },
      { name: "chart-series-5", light: "stone-700", dark: "navy-400" },
    ],
  },
  {
    title: "Brand",
    tokens: [{ name: "brand-accent", light: "brand-186c", dark: "brand-186c" }],
  },
];

/**
 * The primitive steps components really use: only the steps semantic.css points at, not the whole 50–950
 * scale (the unused steps stay in primitives.css as room to grow, but they are not shown here). Keep in step
 * with semantic.css. 525 / 550 / 425 / 450 / 575 are half steps, added between two steps only where a WCAG
 * contrast target needs a value the scale lacks (control borders, field borders, the primary fill).
 */
const scales = [
  { name: "stone", note: "light neutrals", steps: [50, 100, 200, 500, 525, 550, 700, 800, 950] },
  { name: "navy", note: "dark neutrals", steps: [50, 300, 400, 425, 450, 500, 700, 800, 900, 950] },
  { name: "aqua", note: "AI", steps: [100, 300, 600, 800] },
  { name: "info", note: "status, primary action", steps: [100, 300, 500, 575, 800] },
  { name: "success", note: "status", steps: [100, 400, 600, 800] },
  { name: "warning", note: "status", steps: [100, 400, 600, 800] },
  { name: "error", note: "status", steps: [100, 400, 600, 800] },
  { name: "indigo", note: "chart series 2", steps: [400, 700] },
  { name: "terracotta", note: "chart series 3", steps: [500, 600] },
  { name: "violet", note: "chart series 4", steps: [400, 700] },
] as const;

/**
 * Colour swatch: hover shows the oklch value, click copies the CSS custom
 * property (`--stone-500`) to the clipboard.
 */
function Swatch({ token, oklch, className }: { token: string; oklch?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const cssVar = `--${token}`;

  const copy = async () => {
    await navigator.clipboard.writeText(cssVar);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <Tooltip>
      <TooltipTrigger
        closeOnClick={false}
        delay={150}
        render={
          <button
            type="button"
            onClick={copy}
            aria-label={`Copy ${cssVar}`}
            data-oklch={oklch}
            className={cn(
              "block w-full cursor-copy border border-border-subtle outline-none focus-visible:ring-2 focus-visible:ring-ring",
              className,
            )}
            style={{ background: `var(${cssVar})` }}
          />
        }
      />
      <TooltipContent className="font-mono">
        {copied ? `Copied ${cssVar}` : (oklch ?? cssVar)}
      </TooltipContent>
    </Tooltip>
  );
}

const paletteNames = scales.flatMap((sc) => sc.steps.map((step) => `${sc.name}-${step}`));
const semanticNames = groups.flatMap((g) => g.tokens.map((t) => t.name));
const allNames = [...paletteNames, ...semanticNames];

export function ColorTokens() {
  // computed colours of every token, re-resolved when the theme toggles
  const colors = useTokenColors(allNames);
  const value = (name: string) => describeColor(colors?.[name]);

  return (
    <div className="space-y-8 bg-bg-canvas p-6 text-text-primary">
      <section className="space-y-3" aria-label="Palette">
        <h2 className="text-sm font-semibold text-text-secondary">
          Palette · the primitive steps in use
        </h2>
        <p className="text-xs text-text-secondary">
          Only the steps the semantic tokens point at. Hover a swatch for its oklch value, click to copy its token.
        </p>
        <div className="space-y-4">
          {scales.map((scale) => (
            <div key={scale.name} data-scale={scale.name}>
              <p className="mb-1 text-xs text-text-secondary">
                <span className="font-mono text-text-primary">{scale.name}</span>{" "}
                · {scale.note}
              </p>
              <ul className="flex flex-wrap gap-1">
                {scale.steps.map((step) => {
                  const name = `${scale.name}-${step}`;
                  const c = value(name);
                  return (
                    <li key={step} data-step={step} className="w-20 min-w-0">
                      <Swatch token={name} oklch={c?.oklch} className="h-12 rounded-md" />
                      <p className="mt-1 text-center font-mono text-xs text-text-secondary">
                        {step}
                      </p>
                      <p
                        data-hex
                        className="truncate text-center font-mono text-xs text-text-secondary"
                      >
                        {c?.hex}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {groups.map((group) => (
        <section key={group.title} className="space-y-3">
          <h2 className="text-sm font-semibold text-text-secondary">
            {group.title}
          </h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {group.tokens.map((token) => (
              <li
                key={token.name}
                data-token={token.name}
                data-light={token.mix ? undefined : token.light}
                data-dark={token.mix ? undefined : token.dark}
                className="overflow-hidden rounded-xl border border-border-subtle bg-bg-surface"
              >
                <Swatch
                  token={token.name}
                  oklch={value(token.name)?.oklch}
                  className="h-14 border-0 border-b"
                />
                <div className="space-y-0.5 p-2">
                  <p className="font-mono text-xs">{token.name}</p>
                  <p className="font-mono text-xs text-text-secondary">
                    Light · {token.light}
                  </p>
                  <p className="font-mono text-xs text-text-secondary">
                    Dark · {token.dark}
                  </p>
                  <p data-hex className="font-mono text-xs text-text-secondary">
                    {value(token.name)?.hex}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
