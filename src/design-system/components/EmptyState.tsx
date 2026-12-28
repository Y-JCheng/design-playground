import { InboxIcon, type LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type EmptyStateProps = Omit<ComponentProps<"div">, "title"> & {
  /** Icon in the round tile. Default: an empty inbox. */
  icon?: LucideIcon;
  title?: ReactNode;
  /** What happened and what to try next. */
  description?: ReactNode;
  /** The way out: a Button (or two) such as "Clear filters" / "Add customer". */
  action?: ReactNode;
};

/**
 * Nothing to show: an empty list, a search with no results, a chart with no data. Say why and offer
 * the next step. It has no surface of its own (place it in a Card, a table body, an inset well),
 * centres itself in the space it is given, and carries no outer margin. The icon is decorative.
 */
export function EmptyState({
  icon: Icon = InboxIcon,
  title = "Nothing here yet",
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div data-slot="empty-state" className={cn("flex flex-col items-center justify-center gap-3 p-6 text-center", className)} {...props}>
      <span aria-hidden className="flex size-14 items-center justify-center rounded-full bg-bg-subtle text-text-secondary">
        <Icon className="size-7" />
      </span>
      <div className="flex flex-col items-center gap-1">
        <p className="text-subtitle1 text-text-primary">{title}</p>
        {description && <p className="max-w-sm text-body2 text-text-secondary">{description}</p>}
      </div>
      {action && <div className="mt-1 flex flex-wrap items-center justify-center gap-2">{action}</div>}
    </div>
  );
}
