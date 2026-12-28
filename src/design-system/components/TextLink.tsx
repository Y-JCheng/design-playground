import { ArrowUpRight } from "lucide-react";
import { cloneElement, isValidElement, type ComponentProps, type ReactElement } from "react";
import { cn } from "@/lib/utils";

/**
 * A link inside running text: a real `<a href>` that takes the size, weight and line height of the text
 * around it. Use it in a sentence, a table cell or a description; for a standalone "See all" action use
 * `Button variant="link"`.
 *
 * - Underlined at rest (WCAG 1.4.1: a link in a text block must not rely on colour alone); hover thickens
 *   the line and deepens the colour.
 * - The click area is the text itself, with no padding. WCAG 2.5.8 exempts links in a sentence from the
 *   24px target size, and a padded box would steal clicks from the words next to it.
 * - Focus is a ring that follows the text and wraps with it over several lines.
 * - `external` opens a new tab, adds `rel="noopener noreferrer"`, an arrow icon and a hidden "(opens in a
 *   new tab)" for screen readers.
 * - A router link works with `render={<Link />}`.
 * - `tone="inherit"` keeps the colour of the text around it (inside an alert or a coloured note).
 */
export type TextLinkProps = Omit<ComponentProps<"a">, "ref" | "href"> & {
  href: string;
  external?: boolean;
  tone?: "primary" | "inherit";
  render?: ReactElement<Record<string, unknown>>;
};

const base =
  "rounded-sm underline decoration-1 underline-offset-4 outline-none box-decoration-clone transition-colors hover:decoration-2 data-[state=hover]:decoration-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[state=focus]:ring-2 data-[state=focus]:ring-ring data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-background";

const tones = {
  primary:
    "text-primary hover:text-[color-mix(in_oklab,var(--primary),var(--text-primary)_25%)] data-[state=hover]:text-[color-mix(in_oklab,var(--primary),var(--text-primary)_25%)] active:text-[color-mix(in_oklab,var(--primary),var(--text-primary)_40%)] data-[state=pressed]:text-[color-mix(in_oklab,var(--primary),var(--text-primary)_40%)]",
  inherit: "text-inherit",
} as const;

export function TextLink({ href, external, tone = "primary", render, className, children, target, rel, ...props }: TextLinkProps) {
  const element = render && isValidElement(render) ? render : <a />;
  const blank = external ? "_blank" : target;
  return cloneElement(
    element,
    {
      "data-slot": "text-link",
      ...props,
      href,
      target: blank,
      rel: rel ?? (blank === "_blank" ? "noopener noreferrer" : undefined),
      className: cn(base, tones[tone], element.props.className as string | undefined, className),
    },
    <>
      {children}
      {external && (
        <>
          <ArrowUpRight aria-hidden className="ml-0.5 inline size-[1em] align-[-0.1em]" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </>,
  );
}
