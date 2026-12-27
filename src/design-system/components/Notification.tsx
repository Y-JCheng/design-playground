"use client";

import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon, XIcon, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { toast, Toaster as Sonner, type ToasterProps } from "sonner";
import { Button } from "@/design-system/components/Button";
import { cn } from "@/lib/utils";

export const NOTIFICATION_VARIANTS = ["default", "success", "warning", "error"] as const;
export type NotificationVariant = (typeof NOTIFICATION_VARIANTS)[number];

/** Icon and the status tint of its tile (same pairs as StatusBadge and Alert, ≥4.5:1). Text never takes the status colour. */
const variantStyles: Record<NotificationVariant, { icon: LucideIcon; tile: string; label: string }> = {
  default: { icon: InfoIcon, tile: "bg-status-info-bg text-status-info-text", label: "Information" },
  success: { icon: CircleCheckIcon, tile: "bg-status-success-bg text-status-success-text", label: "Success" },
  warning: { icon: TriangleAlertIcon, tile: "bg-status-warning-bg text-status-warning-text", label: "Warning" },
  error: { icon: OctagonXIcon, tile: "bg-status-error-bg text-status-error-text", label: "Error" },
};

export type NotificationAction = { label: string; onClick: () => void };

export type NotificationProps = {
  variant?: NotificationVariant;
  title: ReactNode;
  /** What happened, in a sentence. */
  message?: ReactNode;
  /** One follow-up step ("Undo", "View invoice"). Dismisses the notification after it runs. */
  action?: NotificationAction;
  /** Shows a close button when given. `notifications.show` always passes it. */
  onClose?: () => void;
  className?: string;
};

/**
 * One notification: a glass card (non-interactive surface, so glass is allowed; its two buttons are
 * opaque Buttons on top) with a status icon tile, a title, an optional message and an optional action.
 * The status is carried by the icon, its label and the words, not by colour alone, and text stays
 * text-primary / text-secondary. Use `notifications.show` to raise one; render this directly only to
 * show it in a story or a doc.
 */
export function Notification({ variant = "default", title, message, action, onClose, className }: NotificationProps) {
  const { icon: Icon, tile, label } = variantStyles[variant];
  return (
    <div
      data-slot="notification"
      data-variant={variant}
      className={cn("glass flex w-80 max-w-full items-start gap-3 rounded-xl p-3 text-body2 text-text-primary", className)}
    >
      <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", tile)}>
        <Icon className="size-4" aria-hidden />
        <span className="sr-only">{label}:</span>
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1 py-1">
        <p className="text-subtitle2">{title}</p>
        {message && <p className="text-body2 text-text-secondary">{message}</p>}
        {action && (
          <Button className="mt-1 w-fit" size="sm" variant="secondary" onClick={() => { action.onClick(); onClose?.(); }}>
            {action.label}
          </Button>
        )}
      </div>
      {onClose && (
        <Button size="sm" variant="ghost" iconOnly aria-label="Dismiss notification" onClick={onClose}>
          <XIcon />
        </Button>
      )}
    </div>
  );
}

export type ShowNotificationOptions = Omit<NotificationProps, "onClose" | "className"> & {
  /** Re-use an id to replace a notification instead of stacking a new one. */
  id?: string | number;
  /** Milliseconds before it closes itself. Default 5000; `Infinity` keeps it until dismissed. */
  duration?: number;
};

/**
 * Raise or dismiss notifications from anywhere (event handlers, effects). Needs one
 * `<NotificationHost />` mounted in the app shell.
 *
 *   notifications.show({ variant: "success", title: "Settings saved" })
 *   notifications.show({ variant: "error", title: "Sync failed", message: "Try again in a minute.", action: { label: "Retry", onClick } })
 */
export const notifications = {
  show: ({ id, duration, ...props }: ShowNotificationOptions) =>
    toast.custom((toastId) => <Notification {...props} onClose={() => toast.dismiss(toastId)} />, { id, duration }),
  dismiss: (id?: string | number) => toast.dismiss(id),
};

/** Where notifications appear: mount once in the app shell. Stacks bottom-right by default (`position` to move it). */
export function NotificationHost(props: ToasterProps) {
  return <Sonner className="toaster group" toastOptions={{ unstyled: true }} {...props} />;
}
