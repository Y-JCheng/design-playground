"use client";

import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete";
import { type DropdownWidth, dropdownWidthClasses } from "./dropdown-width";
import { type FieldSize, type FieldVariant } from "./field-states";
import { Input } from "./Input";

/**
 * A text field that suggests as you type. The value is whatever the user typed: picking a suggestion
 * only fills the field in, so it is not limited to the list. Use it for search boxes and free-text
 * fields with hints (a tag, a city, a query). When the answer must be one of the options use
 * Combobox (single) or MultiSelect, which keep the choice inside the list.
 */
export type AutocompleteProps = {
  options: string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  /** xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px, like Input. */
  size?: FieldSize;
  /** outline · filled (default) · unstyled, like Input. */
  variant?: FieldVariant;
  /** Width of the list: the input's (default) or `content` for the longest suggestion. */
  dropdownWidth?: DropdownWidth;
  emptyText?: string;
  disabled?: boolean;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  className?: string;
};

export function Autocomplete({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  size = "md",
  variant = "outline",
  dropdownWidth = "anchor",
  emptyText = "No suggestions",
  disabled,
  className,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
}: AutocompleteProps) {
  return (
    <AutocompletePrimitive.Root
      items={options}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onValueChange?.(next)}
      disabled={disabled}
    >
      <AutocompletePrimitive.Input
        render={<Input size={size} variant={variant} className={className} />}
        placeholder={placeholder}
        aria-label={ariaLabel}
        aria-invalid={ariaInvalid || undefined}
      />
      <AutocompletePrimitive.Portal>
        <AutocompletePrimitive.Positioner sideOffset={6} align="start" className="isolate z-50 outline-hidden">
          <AutocompletePrimitive.Popup
            data-slot="autocomplete-content"
            className={`relative max-h-(--available-height) ${dropdownWidthClasses[dropdownWidth]} origin-(--transform-origin) overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-overlay! ring-1 ring-foreground/10 duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95`}
          >
            <AutocompletePrimitive.Empty className="px-3 py-2 text-body2 text-text-secondary empty:hidden">{emptyText}</AutocompletePrimitive.Empty>
            <AutocompletePrimitive.List className="max-h-72 scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-hidden data-empty:p-0">
              {(item: string) => (
                <AutocompletePrimitive.Item
                  key={item}
                  value={item}
                  className="relative flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
                >
                  {item}
                </AutocompletePrimitive.Item>
              )}
            </AutocompletePrimitive.List>
          </AutocompletePrimitive.Popup>
        </AutocompletePrimitive.Positioner>
      </AutocompletePrimitive.Portal>
    </AutocompletePrimitive.Root>
  );
}
