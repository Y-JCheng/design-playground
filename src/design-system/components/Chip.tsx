"use client";

import { CheckIcon, XIcon, type LucideIcon } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const CHIP_SIZES = ["sm", "md", "lg", "xl"] as const;
export type ChipSize = (typeof CHIP_SIZES)[number];
export const CHIP_COLORS = ["neutral", "info", "success", "warning", "error"] as const;
export type ChipColor = (typeof CHIP_COLORS)[number];

/** Height = one Button size smaller than the field of the same name; a removable chip's × is a square of that height. */
export const CHIP_SIZE_SPECS: Record<ChipSize, { height: number; text: number; icon: number }> = {
  sm: { height: 24, text: 12, icon: 12 },
  md: { height: 32, text: 14, icon: 14 },
  lg: { height: 40, text: 14, icon: 16 },
  xl: { height: 48, text: 16, icon: 16 },
};

const sizeClasses: Record<ChipSize, { box: string; label: string; remove: string; icon: string }> = {
  sm: { box: "h-6 rounded-md text-caption", label: "px-2 gap-1", remove: "size-6", icon: "size-3" },
  md: { box: "h-8 rounded-lg text-body2", label: "px-3 gap-1.5", remove: "size-8", icon: "size-3.5" },
  lg: { box: "h-10 rounded-lg text-body2", label: "px-4 gap-2", remove: "size-10", icon: "size-4" },
  xl: { box: "h-12 rounded-xl text-body1", label: "px-5 gap-2", remove: "size-12", icon: "size-4" },
};

/** Tints are the same status pairs as StatusBadge and Alert (≥4.5:1). */
const colorClasses: Record<ChipColor, string> = {
  neutral: "bg-action-secondary-bg text-text-primary",
  info: "bg-status-info-bg text-status-info-text",
  success: "bg-status-success-bg text-status-success-text",
  warning: "bg-status-warning-bg text-status-warning-text",
  error: "bg-status-error-bg text-status-error-text",
};

const focus = "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset";

export type ChipProps = Omit<ComponentProps<"span">, "onSelect" | "children"> & {
  children: ReactNode;
  /** xs is left out: a 16px chip with a remove button is under the 24px WCAG 2.2 target size. sm 24 · md 32 (default) · lg 40 · xl 48px. */
  size?: ChipSize;
  /** Tint of a plain or removable chip. A selectable chip is outlined, and tinted `selected` when on. */
  color?: ChipColor;
  icon?: LucideIcon;
  /** Makes it a toggle (a filter chip): bordered when off, tinted with a check when on. */
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Makes it removable: a × button at the end. */
  onRemove?: () => void;
  /** Accessible name of the × button; default "Remove <label>" when the label is text. */
  removeLabel?: string;
  disabled?: boolean;
};

/**
 * A compact token: a tag (static), a filter (selectable, `aria-pressed`), or an entry you can take away
 * (removable). It is not a Badge: a Badge only reports status; a Chip is something you pick or remove.
 * The toggle and the × are separate buttons (each at least 24px), so you can select one and remove it
 * independently. Place several in a ChipGroup.
 */
export function Chip({ children, size = "md", color = "neutral", icon: Icon, selected, onSelectedChange, onRemove, removeLabel, disabled, className, ...props }: ChipProps) {
  const s = sizeClasses[size];
  const selectable = onSelectedChange !== undefined;
  const on = selectable && !!selected;
  const body = (
    <>
      {on ? <CheckIcon className={s.icon} aria-hidden /> : Icon && <Icon className={s.icon} aria-hidden />}
      <span className="truncate">{children}</span>
    </>
  );
  const fill = selectable
    ? on
      ? "bg-selected-bg text-selected-text"
      : "bg-bg-surface text-text-primary border border-control"
    : colorClasses[color];
  const name = removeLabel ?? (typeof children === "string" ? `Remove ${children}` : "Remove");

  return (
    <span
      data-slot="chip"
      data-size={size}
      data-selected={selectable ? on : undefined}
      aria-disabled={disabled || undefined}
      className={cn("inline-flex max-w-full items-center overflow-hidden align-middle font-medium", s.box, fill, disabled && "opacity-50", className)}
      {...props}
    >
      {selectable ? (
        <button
          type="button"
          aria-pressed={on}
          disabled={disabled}
          onClick={() => onSelectedChange?.(!on)}
          className={cn("inline-flex h-full min-w-0 items-center transition-colors hover:bg-black/5 dark:hover:bg-white/10", s.label, onRemove && "pr-1", focus, "rounded-[inherit]")}
        >
          {body}
        </button>
      ) : (
        <span className={cn("inline-flex h-full min-w-0 items-center", s.label, onRemove && "pr-1")}>{body}</span>
      )}
      {onRemove && (
        <button
          type="button"
          aria-label={name}
          disabled={disabled}
          onClick={onRemove}
          className={cn("inline-flex shrink-0 items-center justify-center transition-colors hover:bg-black/10 dark:hover:bg-white/15", s.remove, focus, "rounded-[inherit]")}
        >
          <XIcon className={s.icon} />
        </button>
      )}
    </span>
  );
}

/** A wrapping row of chips with the right gap. Give it an `aria-label` when the chips are a filter set. */
export function ChipGroup({ className, ...props }: ComponentProps<"div">) {
  return <div role="group" data-slot="chip-group" className={cn("flex flex-wrap items-center gap-2", className)} {...props} />;
}
