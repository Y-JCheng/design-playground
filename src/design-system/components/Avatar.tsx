"use client";

import { createContext, useContext, type ComponentProps } from "react";
import {
  Avatar as AvatarPrimitive,
  AvatarBadge as AvatarBadgePrimitive,
  AvatarFallback as AvatarFallbackPrimitive,
  AvatarGroup as AvatarGroupPrimitive,
  AvatarGroupCount as AvatarGroupCountPrimitive,
} from "@/components/ui/avatar";

/** Same scale as Button: 24 · 32 · 40 · 48 · 56px. */
export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const box: Record<AvatarSize, string> = { xs: "size-6", sm: "size-8", md: "size-10", lg: "size-12", xl: "size-14" };
const text: Record<AvatarSize, string> = { xs: "text-caption", sm: "text-caption", md: "text-body2", lg: "text-body1", xl: "text-body1" };
// same variant as the shadcn badge so tailwind-merge replaces its size
const dot: Record<AvatarSize, string> = {
  xs: "group-data-[size=default]/avatar:size-2",
  sm: "group-data-[size=default]/avatar:size-2.5",
  md: "group-data-[size=default]/avatar:size-3",
  lg: "group-data-[size=default]/avatar:size-3.5",
  xl: "group-data-[size=default]/avatar:size-4",
};

/** Tint of the initials: the same soft fill + text pairs as StatusBadge (each ≥4.5:1). `info` is the default. */
const tints = {
  info: "bg-status-info-bg text-status-info-text",
  success: "bg-status-success-bg text-status-success-text",
  warning: "bg-status-warning-bg text-status-warning-text",
  error: "bg-status-error-bg text-status-error-text",
  neutral: "bg-bg-subtle text-text-primary",
  ai: "bg-ai-accent-tint text-ai-accent-text",
} as const;
export type AvatarColor = keyof typeof tints;

/**
 * No border: the soft tint separates the avatar from the surface and a small shadow lifts it, tinted by
 * the avatar's own colour (the shadow rule: the element that casts it sets its tint). The vendor hairline
 * ring (`after:border`) is switched off.
 */
const lift: Record<AvatarColor, string> = {
  info: "[--shadow-tint:var(--status-info-text)]",
  success: "[--shadow-tint:var(--status-success-text)]",
  warning: "[--shadow-tint:var(--status-warning-text)]",
  error: "[--shadow-tint:var(--status-error-text)]",
  neutral: "[--shadow-tint:var(--text-primary)]",
  ai: "[--shadow-tint:var(--ai-accent-text)]",
};

const SizeContext = createContext<AvatarSize>("sm");
const ColorContext = createContext<AvatarColor>("info");

export type AvatarProps = Omit<ComponentProps<typeof AvatarPrimitive>, "size" | "className"> & { size?: AvatarSize; color?: AvatarColor; className?: string };

export function Avatar({ size = "md", color = "info", className, ...props }: AvatarProps) {
  return (
    <SizeContext.Provider value={size}>
      <ColorContext.Provider value={color}>
        <AvatarPrimitive data-avatar-size={size} className={[box[size], "shadow-control after:border-0", lift[color], className].filter(Boolean).join(" ")} {...props} />
      </ColorContext.Provider>
    </SizeContext.Provider>
  );
}

/** Initials or an icon on a soft tint (see `color` on Avatar), ≥4.5:1 in both themes. */
export function AvatarFallback({ className, ...props }: Omit<ComponentProps<typeof AvatarFallbackPrimitive>, "className"> & { className?: string }) {
  const size = useContext(SizeContext);
  const color = useContext(ColorContext);
  return (
    <AvatarFallbackPrimitive
      className={[tints[color], "font-medium", text[size], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

const presence = {
  online: "bg-status-success-text",
  busy: "bg-status-error-text",
  away: "bg-status-warning-text",
  offline: "bg-border-control",
} as const;

export type AvatarBadgeProps = Omit<ComponentProps<typeof AvatarBadgePrimitive>, "className"> & {
  status?: keyof typeof presence;
  className?: string;
};

const statusLabels: Record<string, string> = { online: "Online", away: "Away", busy: "Busy", offline: "Offline" };

/** A presence dot. It is an image with a text name ("Online"…), so the status is not colour alone; pass `aria-label` to change it. */
export function AvatarBadge({ status = "online", className, ...props }: AvatarBadgeProps) {
  const size = useContext(SizeContext);
  return (
    <AvatarBadgePrimitive
      role="img"
      aria-label={statusLabels[status] ?? status}
      data-status={status}
      className={[dot[size], presence[status], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

export function AvatarGroup({ size = "md", ...props }: ComponentProps<typeof AvatarGroupPrimitive> & { size?: AvatarSize }) {
  return (
    <SizeContext.Provider value={size}>
      <AvatarGroupPrimitive {...props} />
    </SizeContext.Provider>
  );
}

export function AvatarGroupCount({ className, ...props }: ComponentProps<typeof AvatarGroupCountPrimitive>) {
  const size = useContext(SizeContext);
  return <AvatarGroupCountPrimitive className={[box[size], text[size], tints.neutral, "shadow-control", className].filter(Boolean).join(" ")} {...props} />;
}
