import { type ComponentProps, type ReactElement, type ReactNode, cloneElement, isValidElement, useId } from "react";
import { cn } from "@/lib/utils";
import type { FieldSize } from "./field-states";

/**
 * Label size follows the size of the field it names. A label is never larger than the field's own
 * text, and it is weight 600 so it still reads as the label at the same size.
 *
 *   field   field text   label            gap to field
 *   xs      12px         12px  label-sm   4px
 *   sm      14px         12px  label-sm   4px   (compact forms)
 *   md      14px         14px  label-md   6px   (default)
 *   lg      16px         14px  label-md   8px   (same label as md: only the gap grows)
 *   xl      16px         16px  label-lg   8px
 *
 * Invalid: the label turns the error-text colour (≥4.5:1 on canvas and surface in both themes). Colour is never the only cue: the control is `aria-invalid`, its border and fill turn red, and `Field` shows the error text.
 *
 * Only xs/sm (12px), md/lg (14px) and xl (16px) differ, so there are three label sizes, not five.
 */
export const LABEL_SIZE_SPECS: Record<FieldSize, { text: number; gap: number }> = {
  xs: { text: 12, gap: 4 },
  sm: { text: 12, gap: 4 },
  md: { text: 14, gap: 6 },
  lg: { text: 14, gap: 8 },
  xl: { text: 16, gap: 8 },
};

/** Written out in full so Tailwind can detect the class names. */
export const labelSizeClasses: Record<FieldSize, string> = {
  xs: "text-label-sm",
  sm: "text-label-sm",
  md: "text-label-md",
  lg: "text-label-md",
  xl: "text-label-lg",
};

export const labelGapClasses: Record<FieldSize, string> = {
  xs: "gap-1",
  sm: "gap-1",
  md: "gap-1.5",
  lg: "gap-2",
  xl: "gap-2",
};

export type LabelProps = ComponentProps<"label"> & {
  /** Same size as the field this label names. */
  size?: FieldSize;
  /** Marks the field as invalid: the label turns red (the same colour as the error text). Automatic inside `Field`, and right after a Checkbox, Radio or Switch that is `aria-invalid`. */
  invalid?: boolean;
  /** Adds a red asterisk. It is hidden from screen readers; also set `required` on the field itself. */
  required?: boolean;
};

export function Label({ size = "md", required, invalid, className, children, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      data-invalid={invalid || undefined}
      className={cn(
        "flex w-fit items-center gap-1 text-text-primary select-none peer-aria-invalid:text-status-error-text peer-data-[invalid=true]:text-status-error-text data-invalid:text-status-error-text peer-disabled:cursor-not-allowed peer-disabled:opacity-50 group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
        labelSizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
      {required && (
        <span aria-hidden className="text-status-error-text">
          *
        </span>
      )}
    </label>
  );
}

export type FieldProps = {
  label: ReactNode;
  /** The id of the control inside; connects the label to it. Leave out for composed fields that carry their own aria-label. */
  htmlFor?: string;
  size?: FieldSize;
  required?: boolean;
  /** Help text under the field. */
  description?: ReactNode;
  /** Marks the field as invalid even without an error message. Also detected from an `aria-invalid` control inside. */
  invalid?: boolean;
  /** Error text under the field; replaces the description. */
  error?: ReactNode;
  className?: string;
  children: ReactNode;
};

/** A label, the control and its help or error text, spaced by the size of the field. */
export function Field({ label, htmlFor, size = "md", required, invalid, description, error, className, children }: FieldProps) {
  const note = error ?? description;
  const noteId = useId();
  // Tie the message to the control (aria-describedby) and mark it invalid when there is an error, so a screen reader
  // reads the reason, not only "invalid". Only a single element child can be wired; a composed field forwards what it supports.
  let control = children;
  if (isValidElement(children)) {
    const child = children as ReactElement<Record<string, unknown>>;
    const describedBy = [child.props["aria-describedby"], note ? noteId : undefined].filter(Boolean).join(" ") || undefined;
    control = cloneElement(child, { ...(describedBy ? { "aria-describedby": describedBy } : {}), ...(error ? { "aria-invalid": true } : {}) });
  }
  return (
    <div className={cn("flex flex-col has-[[aria-invalid=true]]:[&>label]:text-status-error-text", labelGapClasses[size], className)}>
      <Label htmlFor={htmlFor} size={size} required={required} invalid={invalid || Boolean(error)}>
        {label}
      </Label>
      {control}
      {note && (
        <p id={noteId} className={cn("text-note", error ? "text-status-error-text" : "text-text-secondary")}>
          {note}
        </p>
      )}
    </div>
  );
}
