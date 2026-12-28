import type { ComponentProps } from "react";
import { ComboboxInput as ComboboxInputPrimitive, ComboboxTrigger } from "@/components/ui/combobox";
import { InputGroupAddon, InputGroupButton } from "@/components/ui/input-group";
import { type FieldSize, type FieldVariant, groupVariantClasses, groupSizeClasses, groupStates } from "./field-states";

export type ComboboxInputProps = Omit<ComponentProps<typeof ComboboxInputPrimitive>, "size"> & {
  /** xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px. */
  size?: FieldSize;
  /** outline (default: bordered, surface-coloured fill) · filled (faint ink fill) · unstyled (no chrome). */
  variant?: FieldVariant;
  /** Accessible name of the chevron button (the vendor one has none). */
  triggerLabel?: string;
};

/** Our Combobox input: use with Combobox, ComboboxContent and ComboboxItem from components/ui. */
export function ComboboxInput({ size = "md", variant = "outline", className, showTrigger = true, triggerLabel = "Show options", disabled, children, ...props }: ComboboxInputProps) {
  const classes = [groupSizeClasses[size], groupStates, groupVariantClasses[variant], className].filter(Boolean).join(" ");
  return (
    <ComboboxInputPrimitive className={classes} showTrigger={false} disabled={disabled} {...props}>
      {showTrigger && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            variant="ghost"
            render={<ComboboxTrigger aria-label={triggerLabel} />}
            data-slot="input-group-button"
            className="group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
            disabled={disabled}
          />
        </InputGroupAddon>
      )}
      {children}
    </ComboboxInputPrimitive>
  );
}
