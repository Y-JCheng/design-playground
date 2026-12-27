"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import { DialogOverlay, DialogPortal } from "@/components/ui/dialog";
import { Button } from "./Button";

export type DialogContentProps = DialogPrimitive.Popup.Props & { showCloseButton?: boolean };

/**
 * Our dialog: a glass container, radius 16px (container rule), padding 16px. Use DialogFooter / AlertDialogFooter from ./DialogFooter (no fill, no divider), not the ones in components/ui.
 * Glass here relies on text-primary / text-secondary only; the controls inside
 * (buttons, fields) keep their own opaque fills. Use with Dialog, DialogHeader,
 * DialogTitle… from components/ui.
 */
export function DialogContent({ className, children, showCloseButton = true, ...props }: DialogContentProps) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={[
          "glass fixed top-1/2 left-1/2 z-50 grid w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl p-4 text-body2 text-text-primary duration-100 outline-none sm:max-w-md",
          "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            render={<Button variant="ghost" iconOnly size="xs" aria-label="Close" className="absolute top-3 right-3" />}
          >
            <XIcon />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPortal>
  );
}
