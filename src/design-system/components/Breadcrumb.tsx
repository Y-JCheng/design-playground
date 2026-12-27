import type { ComponentProps } from "react";
import {
  BreadcrumbLink as BreadcrumbLinkPrimitive,
  BreadcrumbPage as BreadcrumbPagePrimitive,
} from "@/components/ui/breadcrumb";

/**
 * Breadcrumb trail. Ancestors are links that look like links: the primary (info) colour and an underline at
 * rest (WCAG 1.4.1, not colour alone), the line thickens and the colour deepens on hover. The current page
 * is text-primary, medium weight, not underlined and not a link, so the two are told apart by more than
 * colour. The click area is the text (no side padding) and 24px tall (WCAG 2.5.8); focus is the same ring
 * as Button. Use Breadcrumb, BreadcrumbList, BreadcrumbItem and BreadcrumbSeparator from components/ui
 * around them.
 */
const link =
  "inline-flex h-6 items-center rounded-sm text-body2 text-primary underline decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-2 hover:text-[color-mix(in_oklab,var(--primary),var(--text-primary)_25%)] data-[state=hover]:decoration-2 data-[state=hover]:text-[color-mix(in_oklab,var(--primary),var(--text-primary)_25%)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";

export function BreadcrumbLink({ className, ...props }: Omit<ComponentProps<typeof BreadcrumbLinkPrimitive>, "className"> & { className?: string }) {
  return <BreadcrumbLinkPrimitive className={[link, className].filter(Boolean).join(" ")} {...props} />;
}

export function BreadcrumbPage({ className, ...props }: ComponentProps<typeof BreadcrumbPagePrimitive>) {
  return <BreadcrumbPagePrimitive className={["text-body2 font-medium text-text-primary", className].filter(Boolean).join(" ")} {...props} />;
}
