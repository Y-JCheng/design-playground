import type { ComponentProps } from "react";

/**
 * The action row at the bottom of a dialog: no fill, no divider, no bleed to the edge. The dialog is already
 * a glass container, so a tinted strip would add a second surface for no reason; the buttons sit on the
 * dialog's own surface, aligned right (Cancel ghost, then the primary action) and stacked on phones with the
 * primary action on top. Use these instead of the ones in components/ui.
 */
const row = "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end";

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="dialog-footer" className={[row, className].filter(Boolean).join(" ")} {...props} />;
}

/** AlertDialogFooter: the same row; in the small alert size the two buttons share the width. */
export function AlertDialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={[row, "group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
