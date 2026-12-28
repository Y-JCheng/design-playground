"use client";

import { GripVerticalIcon, PencilIcon, Trash2Icon } from "lucide-react";
import type { ComponentProps, KeyboardEvent } from "react";
import { Tooltip } from "@/components/ui/tooltip";
import { Button } from "./Button";
import { surfaceLevelClasses, surfacePaddingClasses, type SurfacePadding } from "./Surface";
import { TooltipContent } from "./TooltipContent";
import { TooltipTrigger } from "./TooltipTrigger";

/**
 * WIDGET — a `surface` tile that settles forward when you point at it.
 *
 * The tile itself is not a control: what you can click is inside it (links, buttons, charts). Pointing at
 * it, or moving focus into it, only marks it as the active tile: 1px up, `shadow-raised`, over 400ms
 * (in dark, which shows a shadow poorly, also a 5% lighter fill). prefers-reduced-motion keeps the
 * shadow and drops the movement; touch has no hover, so it stays flat.
 *
 * Edit mode (`editing`): a small toolbar at the top right with Edit, Move and Remove for the callbacks
 * you pass. It appears on hover and on focus-within; the buttons are always in the DOM and in the tab
 * order, so a keyboard user reaches them (focus reveals the toolbar), and where there is no hover
 * (touch) the toolbar is always visible. Move is a drag handle; drag has to have a non-drag alternative
 * (WCAG 2.5.7), so with Move focused the arrow keys call `onMove("previous" | "next")`.
 *
 * The toolbar overlays the top-right corner (about 112px wide), so keep that corner free of anything
 * important: pad the title row while editing (`group-data-editing/widget:pr-28`, see WidgetBoard).
 *
 * Name it with `label`: it names the group and every action ("Remove Revenue"). One shadowed surface per
 * view region still applies: only the tile under the pointer is raised. Tests force the state with
 * `data-state="hover"`, like Button.
 */
const lift = [
  "group/widget relative transition-[translate,box-shadow,background-color] duration-400 ease-out",
  "hover:-translate-y-px hover:shadow-raised focus-within:-translate-y-px focus-within:shadow-raised data-[state=hover]:-translate-y-px data-[state=hover]:shadow-raised",
  "dark:hover:bg-[color-mix(in_srgb,var(--bg-surface),var(--foreground)_5%)] dark:focus-within:bg-[color-mix(in_srgb,var(--bg-surface),var(--foreground)_5%)] dark:data-[state=hover]:bg-[color-mix(in_srgb,var(--bg-surface),var(--foreground)_5%)]",
  "motion-reduce:transition-[box-shadow,background-color] motion-reduce:hover:translate-y-0 motion-reduce:focus-within:translate-y-0 motion-reduce:data-[state=hover]:translate-y-0",
].join(" ");

const toolbar = [
  "absolute top-2 right-2 flex gap-1 rounded-lg bg-inherit p-1 shadow-control opacity-0 transition-opacity duration-300",
  "group-hover/widget:opacity-100 group-focus-within/widget:opacity-100 group-data-[state=hover]/widget:opacity-100 [@media(hover:none)]:opacity-100",
  "motion-reduce:transition-none",
].join(" ");

export type WidgetMove = "previous" | "next";

export type WidgetProps = ComponentProps<"div"> & {
  /** Names the tile and its actions. */
  label?: string;
  /** Shows the action toolbar on hover and focus. */
  editing?: boolean;
  onEdit?: () => void;
  /** Called with the arrow keys while Move is focused (← ↑ previous, → ↓ next). */
  onMove?: (direction: WidgetMove) => void;
  onRemove?: () => void;
  /** none 0 · sm 12 · md 16 (default) · lg 24px, same as Surface. */
  padding?: SurfacePadding;
};

function moveKey(e: KeyboardEvent<HTMLButtonElement>, onMove: (d: WidgetMove) => void) {
  const dir = e.key === "ArrowLeft" || e.key === "ArrowUp" ? "previous" : e.key === "ArrowRight" || e.key === "ArrowDown" ? "next" : null;
  if (!dir) return;
  e.preventDefault();
  onMove(dir);
}

function Action({ name, tip, children, ...props }: ComponentProps<typeof Button> & { name: string; tip: string }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" iconOnly size="sm" aria-label={name} {...props} />}>{children}</TooltipTrigger>
      <TooltipContent>{tip}</TooltipContent>
    </Tooltip>
  );
}

export function Widget({ label, editing, onEdit, onMove, onRemove, padding = "md", className, children, ...props }: WidgetProps) {
  const target = label ?? "widget";
  return (
    <div
      role={label ? "group" : undefined}
      aria-label={label}
      data-slot="widget"
      data-editing={editing || undefined}
      className={[surfaceLevelClasses.surface, surfacePaddingClasses[padding], "text-text-primary", lift, className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
      {editing && (
        <div role="toolbar" aria-label={`${target} actions`} className={toolbar}>
          {onEdit && (
            <Action name={`Edit ${target}`} tip="Edit" onClick={onEdit}>
              <PencilIcon />
            </Action>
          )}
          {onMove && (
            <Action name={`Move ${target}`} tip="Move: drag, or use the arrow keys" aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown" className="cursor-grab" onKeyDown={(e) => moveKey(e, onMove)}>
              <GripVerticalIcon />
            </Action>
          )}
          {onRemove && (
            <Action name={`Remove ${target}`} tip="Remove" variant="destructive" onClick={onRemove}>
              <Trash2Icon />
            </Action>
          )}
        </div>
      )}
    </div>
  );
}
