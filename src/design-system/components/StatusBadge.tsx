import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Tinted status pill built on the status-* / ai-accent-* tokens.
 * shadcn's Badge has no info/success/warning variants, so this wraps the
 * same pill shape with our semantic tokens. `info` is the primary colour (primary = info),
 * `error` is the reference repo's "critical", `neutral` is the uncoloured badge and `ai` the AI-identity badge.
 * Light tint only: a fill and a label colour, no border (no filled / outline / dot variants), five sizes.
 */
const statusBadgeVariants = cva(
  "inline-flex w-fit items-center gap-1 rounded-4xl font-medium whitespace-nowrap",
  {
    variants: {
      status: {
        neutral: "bg-bg-subtle text-text-primary",
        info: "bg-status-info-bg text-status-info-text",
        success: "bg-status-success-bg text-status-success-text",
        warning: "bg-status-warning-bg text-status-warning-text",
        error: "bg-status-error-bg text-status-error-text",
        ai: "bg-ai-accent-tint text-ai-accent-text",
      },
      /** Height 16 · 20 · 24 (default) · 28 · 32px — the same scale as Checkbox and Switch. */
      size: {
        xs: "h-4 px-1.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-5 px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        md: "h-6 px-2.5 text-sm [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-7 px-3 text-sm [&_svg:not([class*='size-'])]:size-4",
        xl: "h-8 px-3.5 text-base [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: { status: "info", size: "md" },
  },
);

export type StatusBadgeProps = React.ComponentProps<"span"> &
  VariantProps<typeof statusBadgeVariants>;

export function StatusBadge({ status, size, className, ...props }: StatusBadgeProps) {
  return (
    <span
      data-slot="status-badge"
      data-status={status ?? "info"}
      className={cn(statusBadgeVariants({ status, size }), className)}
      {...props}
    />
  );
}
