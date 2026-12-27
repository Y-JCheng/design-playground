"use client";

/**
 * Typography usage guide (tokens/typography.css): spec table, numerals,
 * Chinese/Latin mixing, text-colour contrast and truncation.
 * Values are read from the live stylesheet / computed styles, so the guide
 * follows the tokens when they change.
 * Class names are written out in full: Tailwind cannot detect built strings.
 */
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* 1 · Spec table                                                      */
/* ------------------------------------------------------------------ */

const VARIANTS = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  "subtitle1", "subtitle2", "body1", "body2", "caption", "overline", "note",
] as const;

type Decls = Partial<Record<"font-size" | "font-weight" | "line-height" | "letter-spacing", string>>;
export type TypeSpec = { base: Decls; desktop: Decls; zh: Decls };

const PROPS = ["font-size", "font-weight", "line-height", "letter-spacing"] as const;

function readDecls(style: CSSStyleDeclaration, into: Decls) {
  for (const p of PROPS) {
    const v = style.getPropertyValue(p).trim();
    if (v) into[p] = v;
  }
}

/** Walks the CSSOM for `.text-<variant>` rules: base, ≥900px, and :lang(zh). */
export function readTypeSpecs(): Record<string, TypeSpec> {
  const specs: Record<string, TypeSpec> = {};
  for (const v of VARIANTS) specs[v] = { base: {}, desktop: {}, zh: {} };

  const slot = (variant: string, media: string | null, zh: boolean): Decls => {
    const s = specs[variant];
    if (zh) return s.zh;
    return media && /min-width/.test(media) ? s.desktop : s.base;
  };

  const walk = (rules: CSSRuleList, media: string | null, ctx: { variant: string; zh: boolean } | null) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSMediaRule) {
        walk(rule.cssRules, rule.conditionText, ctx);
      } else if (rule instanceof CSSStyleRule) {
        const sel = rule.selectorText;
        const m = sel.match(/^\.text-([a-z0-9]+)(:lang\(zh\))?$/);
        let next = ctx;
        if (m && (VARIANTS as readonly string[]).includes(m[1])) {
          next = { variant: m[1], zh: Boolean(m[2]) };
        } else if (ctx && /^&:lang\(zh\)$/.test(sel)) {
          next = { variant: ctx.variant, zh: true };
        } else if (!(ctx && sel === "&")) {
          next = null;
        }
        if (next) readDecls(rule.style, slot(next.variant, media, next.zh));
        if (rule.cssRules?.length) walk(rule.cssRules, media, next);
      } else if (ctx && "style" in rule) {
        // CSSNestedDeclarations inside a nested @media / &:lang block
        readDecls((rule as CSSRule & { style: CSSStyleDeclaration }).style, slot(ctx.variant, media, ctx.zh));
      } else if ("cssRules" in rule) {
        // @layer utilities { … }, @supports, …
        walk((rule as CSSGroupingRule).cssRules, media, ctx);
      }
    }
  };

  for (const sheet of Array.from(document.styleSheets)) {
    try {
      walk(sheet.cssRules, null, null);
    } catch {
      // cross-origin sheet: not ours
    }
  }
  return specs;
}

const rootPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;

function fmtSize(v: string | undefined) {
  if (!v) return "—";
  if (v.endsWith("rem")) return `${v} · ${Math.round(parseFloat(v) * rootPx() * 100) / 100}px`;
  return v;
}

function fmtLeading(lh: string | undefined, size: string | undefined) {
  if (!lh) return "—";
  if (!/^[\d.]+$/.test(lh) || !size?.endsWith("rem")) return lh;
  return `${lh} · ${Math.round(parseFloat(lh) * parseFloat(size) * rootPx() * 10) / 10}px`;
}

const fmtTracking = (v: string | undefined) => (v === undefined ? "—" : v === "0" ? "0px" : v);

// Read once per page load: the stylesheet doesn't change at runtime.
let specCache: Record<string, TypeSpec> | null = null;
const getSpecs = () => (specCache ??= readTypeSpecs());
const noSubscribe = () => () => {};

export function TypeSpecTable() {
  // null on the server (no CSSOM), the parsed specs in the browser
  const specs = useSyncExternalStore(noSubscribe, getSpecs, () => null);

  return (
    <div className="overflow-x-auto rounded-lg border border-border-subtle bg-bg-surface">
      <table className="w-full min-w-[46rem] text-body2 tabular-nums">
        <thead className="text-left text-caption text-text-secondary">
          <tr className="border-b border-border-subtle">
            <th className="px-4 py-3 font-medium">Utility</th>
            <th className="px-4 py-3 font-medium">Size · mobile</th>
            <th className="px-4 py-3 font-medium">Size · ≥900px</th>
            <th className="px-4 py-3 font-medium">Weight</th>
            <th className="px-4 py-3 font-medium">Line-height</th>
            <th className="px-4 py-3 font-medium">Tracking</th>
            <th className="px-4 py-3 font-medium">中文 :lang(zh)</th>
          </tr>
        </thead>
        <tbody>
          {VARIANTS.map((v) => {
            const s = specs?.[v];
            const size = s?.base["font-size"];
            const zh = s
              ? [
                  s.zh["letter-spacing"] !== undefined && `tracking ${fmtTracking(s.zh["letter-spacing"])}`,
                  s.zh["line-height"] && `line-height ${s.zh["line-height"]}`,
                ].filter(Boolean).join(" · ")
              : "";
            return (
              <tr key={v} data-spec={v} className="border-b border-border-subtle last:border-b-0">
                <td className="px-4 py-3 font-mono text-text-primary">text-{v}</td>
                <td className="px-4 py-3" data-col="size">{fmtSize(size)}</td>
                <td className="px-4 py-3" data-col="desktop">
                  {s?.desktop["font-size"] ? fmtSize(s.desktop["font-size"]) : <span className="text-text-secondary">same</span>}
                </td>
                <td className="px-4 py-3" data-col="weight">{s?.base["font-weight"] ?? "—"}</td>
                <td className="px-4 py-3" data-col="leading">{fmtLeading(s?.base["line-height"], size)}</td>
                <td className="px-4 py-3" data-col="tracking">{fmtTracking(s?.base["letter-spacing"])}</td>
                <td className="px-4 py-3 text-text-secondary" data-col="zh">{zh || "—"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2 · Numerals                                                        */
/* ------------------------------------------------------------------ */

const AMOUNTS = ["$1,111.11", "$108,400.00", "$9,870.50", "$71,001.17"];

function AmountColumn({ label, tabular }: { label: string; tabular: boolean }) {
  return (
    <div className="flex-1 rounded-lg border border-border-subtle bg-bg-surface p-4">
      <p className="mb-2 font-mono text-caption text-text-secondary">{label}</p>
      {/* not cn(): tailwind-merge treats text-body2 and text-text-primary as conflicting */}
      <ul className={"text-right text-body2 text-text-primary" + (tabular ? " tabular-nums" : "")} data-numerals={tabular ? "tabular" : "proportional"}>
        {AMOUNTS.map((a) => (
          <li key={a} className="py-0.5">
            <span data-amount>{a}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NumeralsDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <AmountColumn label="proportional (default)" tabular={false} />
        <AmountColumn label="tabular-nums" tabular />
      </div>
      <ul className="list-disc space-y-0.5 pl-5 text-body2 text-text-secondary">
        <li>
          Tables, KPIs, counters and anything that updates live: add <code className="font-mono text-text-primary">tabular-nums</code> so digits line up and values don&apos;t jitter.
        </li>
        <li>Right-align numeric columns; keep the same decimals within a column.</li>
        <li>Running text keeps proportional digits — they read more naturally in sentences.</li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3 · Chinese / Latin mixing                                          */
/* ------------------------------------------------------------------ */

function Pair({ label, good, bad }: { label: string; good: ReactNode; bad: ReactNode }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[9rem_1fr_1fr] sm:items-baseline">
      <p className="text-caption text-text-secondary">{label}</p>
      <p className="text-body1 text-text-primary">
        <span className="mr-2 text-caption text-status-success-text">Do</span>
        {good}
      </p>
      <p className="text-body1 text-text-secondary">
        <span className="mr-2 text-caption text-status-error-text">Don&apos;t</span>
        {bad}
      </p>
    </div>
  );
}

export function MixedScriptDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div lang="zh-Hant" data-sample="mixed" className="rounded-lg border border-border-subtle bg-bg-surface p-6">
        <p className="text-h5 text-text-primary">2026 Q4 營收總覽 Revenue</p>
        <p className="mt-2 text-body1 text-text-primary">
          本季 North America 營收成長 12.4%，達到 $128,400；APAC 訂單數為 3,204 筆。
        </p>
        <p className="mt-1 text-caption text-text-secondary">資料來源：Data Warehouse，每小時更新。</p>
      </div>
      <div className="flex flex-col gap-4" lang="zh-Hant">
        <Pair label="中英之間加空格" good="本季 North America 成長 12.4%" bad="本季North America成長12.4%" />
        <Pair label="中文用全形標點" good="已完成，共 3 筆。" bad="已完成,共3筆." />
        <Pair label="強調用字重，不用斜體" good={<strong className="font-semibold">重要通知</strong>} bad={<em>重要通知</em>} />
      </div>
      <ul className="list-disc space-y-0.5 pl-5 text-body2 text-text-secondary">
        <li>
          Wrap Chinese content in <code className="font-mono text-text-primary">lang=&quot;zh-Hant&quot;</code> — it enables the CJK heading metrics (no negative tracking, taller line-height).
        </li>
        <li>Latin and digits always render in Figtree; Chinese falls through to PingFang TC (Apple) or Noto Sans TC.</li>
        <li>Keep lines around 35–40 Chinese characters (60–75 Latin characters) for running text.</li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4 · Text colour × background contrast                               */
/* ------------------------------------------------------------------ */

const TEXTS = [
  { token: "text-primary", cls: "text-text-primary" },
  { token: "text-secondary", cls: "text-text-secondary" },
  { token: "text-disabled", cls: "text-text-disabled" },
] as const;

const BGS = [
  { token: "bg-canvas", cls: "bg-bg-canvas" },
  { token: "bg-surface", cls: "bg-bg-surface" },
  { token: "bg-subtle", cls: "bg-bg-subtle" },
] as const;

/** Any CSS colour → sRGB 0–255 via a 1px canvas (handles oklch, color-mix, …). */
function toRgb(color: string): [number, number, number] | null {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = "#000";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

function luminance([r, g, b]: [number, number, number]) {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(fg: string, bg: string) {
  const a = toRgb(fg);
  const b = toRgb(bg);
  if (!a || !b) return null;
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const grade = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA Large" : "Fail");

function ContrastCell({ text, bg }: { text: (typeof TEXTS)[number]; bg: (typeof BGS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      setRatio(contrastRatio(cs.color, cs.backgroundColor));
    };
    measure();
    // re-measure when the theme class on <html> changes
    const mo = new MutationObserver(measure);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  const g = ratio === null ? null : grade(ratio);
  return (
    <div
      ref={ref}
      data-contrast={`${text.token}/${bg.token}`}
      data-ratio={ratio?.toFixed(2)}
      // the disabled token is exempt from WCAG contrast (inactive UI); this sample stands for an inactive control
      aria-disabled={text.token === "text-disabled" ? true : undefined}
      className={cn("rounded-md border border-border-subtle p-4", bg.cls, text.cls)}
    >
      <p className="text-body2">營收 Revenue $128,400</p>
      <p className="mt-1 flex items-center gap-2 text-caption">
        <span className="font-mono tabular-nums">{ratio ? `${ratio.toFixed(2)}:1` : "…"}</span>
        {g && (
          <span
            className={cn(
              "rounded px-1 font-medium",
              g === "Fail" ? "bg-status-error-bg text-status-error-text" : g === "AA Large" ? "bg-status-warning-bg text-status-warning-text" : "bg-status-success-bg text-status-success-text",
            )}
          >
            {g}
          </span>
        )}
      </p>
    </div>
  );
}

export function TextContrastMatrix() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-[7rem_repeat(3,minmax(0,1fr))] gap-2">
        <span />
        {BGS.map((b) => (
          <p key={b.token} className="font-mono text-caption text-text-secondary">{b.token}</p>
        ))}
        {TEXTS.map((t) => (
          <div key={t.token} className="contents">
            <p className="self-center font-mono text-caption text-text-secondary">{t.token}</p>
            {BGS.map((b) => (
              <ContrastCell key={b.token} text={t} bg={b} />
            ))}
          </div>
        ))}
      </div>
      <ul className="list-disc space-y-0.5 pl-5 text-body2 text-text-secondary">
        <li>WCAG AA: 4.5:1 for body text, 3:1 for large text (≥24px, or ≥18.66px bold).</li>
        <li>
          <code className="font-mono text-text-primary">text-disabled</code> is exempt (inactive UI) — never use it for content people must read.
        </li>
        <li>Ratios are measured live for the current theme; switch theme to check the other.</li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5 · Truncation & wrapping                                           */
/* ------------------------------------------------------------------ */

const LONG_NAME = "North America — Enterprise renewals pipeline 北美企業續約案件";
const LONG_TEXT =
  "本季各地區營收穩定成長，North America 表現最為突出，APAC 受匯率影響略有下滑。Revenue grew steadily across all regions; EMEA stayed flat while new logos offset churn.";

function TruncCase({ label, code, children }: { label: string; code: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-caption text-text-secondary">
        {label} · <code className="font-mono text-text-primary">{code}</code>
      </p>
      <div className="w-64 max-w-full rounded-md border border-border-subtle bg-bg-surface p-4 text-body2 text-text-primary">{children}</div>
    </div>
  );
}

export function TruncationDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2" lang="zh-Hant">
        <TruncCase label="單行省略：表格、清單名稱" code="truncate + title">
          <p className="truncate" title={LONG_NAME} data-case="truncate">{LONG_NAME}</p>
        </TruncCase>
        <TruncCase label="多行截斷：卡片描述" code="line-clamp-2">
          <p className="line-clamp-2" data-case="clamp">{LONG_TEXT}</p>
        </TruncCase>
        <TruncCase label="數字、日期、單號不換行" code="whitespace-nowrap tabular-nums">
          <p>
            更新於 <span className="whitespace-nowrap tabular-nums" data-case="nowrap">2026-12-17 14:30</span>，單號{" "}
            <span className="whitespace-nowrap font-mono" data-case="nowrap">PO-2026-004821</span>
          </p>
        </TruncCase>
        <TruncCase label="長 ID、URL 允許斷字" code="break-all">
          <p className="font-mono break-all" data-case="break">lot-7f3a9c21e4b84d0f9a1c5e7d2b6f8a90</p>
        </TruncCase>
      </div>
      <ul className="list-disc space-y-0.5 pl-5 text-body2 text-text-secondary">
        <li>Truncated text must stay reachable: add a <code className="font-mono text-text-primary">title</code> or a tooltip with the full value.</li>
        <li>Never truncate numbers — widen the column or abbreviate the unit (12.4K) instead.</li>
        <li>Truncation needs a bounded width: inside flex/grid, give the item <code className="font-mono text-text-primary">min-w-0</code>.</li>
      </ul>
    </div>
  );
}
