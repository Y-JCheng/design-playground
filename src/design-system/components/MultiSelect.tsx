"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { XIcon } from "lucide-react";
import { Fragment, useMemo, useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { ComboboxContent } from "./ComboboxContent";
import { type DropdownWidth } from "./dropdown-width";
import { type FieldVariant, groupStates, groupVariantClasses } from "./field-states";

/**
 * Pick several options from a long list, by typing to filter and clicking (or Enter) to toggle.
 * Selected options sit in the field as removable chips; past `maxVisible` they collapse into one
 * "+N" chip, so the field stays one line however much is selected.
 *
 * Built on the Combobox (`multiple`). Single choice from a long list is Combobox; a short fixed
 * list is Select.
 *
 *   size   height   chip
 *   sm     32px     24px
 *   md     40px     28px
 *   lg     48px     32px
 *   xl     56px     36px   (no xs: a 16px chip with a remove button would be under the 24px WCAG 2.2 target size)
 */
export const MULTI_SELECT_SIZES = ["sm", "md", "lg", "xl"] as const;
export type MultiSelectSize = (typeof MULTI_SELECT_SIZES)[number];

export type MultiSelectOption = { value: string; label: string };

export type MultiSelectProps = {
  options: MultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  placeholder?: string;
  size?: MultiSelectSize;
  /** outline (default) · filled · unstyled, as the other fields. */
  variant?: FieldVariant;
  /** Chips shown before the rest collapse into "+N". Default 2; `Infinity` shows them all. */
  maxVisible?: number;
  /** Adds a "Select all" row on top (toggles every option). Pass a string to rename it. Off by default: for big lists "all" rarely means anything. */
  selectAll?: boolean | string;
  /** Shows a clear-all button while something is selected. Default true. */
  clearable?: boolean;
  /** Width of the list: the field's (default) or `content` for the longest option. */
  dropdownWidth?: DropdownWidth;
  emptyText?: string;
  disabled?: boolean;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  className?: string;
};

const ALL = "__multi-select-all__";

const box: Record<MultiSelectSize, string> = {
  sm: "min-h-8 rounded-lg px-1.5 py-0.5 text-sm has-data-[slot=combobox-chip]:px-1.5",
  md: "min-h-10 rounded-lg px-2 py-1 text-sm has-data-[slot=combobox-chip]:px-2",
  lg: "min-h-12 rounded-xl px-2.5 py-1.5 text-base has-data-[slot=combobox-chip]:px-2.5",
  xl: "min-h-14 rounded-xl px-3 py-2 text-base has-data-[slot=combobox-chip]:px-3",
};
const chipSize: Record<MultiSelectSize, { chip: string; remove: string }> = {
  sm: { chip: "h-6 text-xs", remove: "size-6" },
  md: { chip: "h-7 text-sm", remove: "size-7" },
  lg: { chip: "h-8 text-sm", remove: "size-8" },
  xl: { chip: "h-9 text-base", remove: "size-9" },
};

export function MultiSelect({
  options,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  placeholder = "Select…",
  size = "md",
  variant = "outline",
  maxVisible = 2,
  selectAll = false,
  clearable = true,
  dropdownWidth = "anchor",
  emptyText = "No match",
  disabled,
  className,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
}: MultiSelectProps) {
  const anchor = useComboboxAnchor();
  const [inner, setInner] = useState(defaultValue);
  const selected = valueProp ?? inner;
  const selectAllLabel = typeof selectAll === "string" ? selectAll : "Select all";
  const labels = useMemo(() => new Map(options.map((o) => [o.value, o.label])), [options]);
  const items = useMemo(() => [...(selectAll ? [ALL] : []), ...options.map((o) => o.value)], [options, selectAll]);
  const allSelected = Boolean(selectAll) && options.length > 0 && selected.length === options.length;
  const labelOf = (v: string) => (v === ALL ? selectAllLabel : (labels.get(v) ?? v));

  const commit = (next: string[]) => {
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
  };
  // "Select all" is a row of the list, so the list's own value carries a marker for it while everything is selected.
  const change = (next: string[]) => {
    const real = next.filter((v) => v !== ALL);
    if (!selectAll) return commit(real);
    const hasAll = next.includes(ALL);
    if (!allSelected) return commit(hasAll ? options.map((o) => o.value) : real);
    return commit(hasAll ? real : []);
  };

  const sz = chipSize[size];
  const chipClass = `${sz.chip} gap-0 rounded-md bg-bg-subtle pr-0 pl-2 font-medium text-text-primary`;
  const classes = [box[size], groupStates, groupVariantClasses[variant], "has-disabled:pointer-events-none has-disabled:opacity-50", className].filter(Boolean).join(" ");

  return (
    <Combobox
      multiple
      items={items}
      value={allSelected ? [...selected, ALL] : selected}
      onValueChange={change}
      itemToStringLabel={labelOf}
      disabled={disabled}
    >
      <ComboboxChips ref={anchor} className={classes} data-size={size}>
        <ComboboxValue>
          {(values: string[]) => {
            const real = values.filter((v) => v !== ALL);
            const shown = real.slice(0, maxVisible);
            const hidden = real.slice(maxVisible);
            return (
              <>
                {shown.map((v) => (
                  <ComboboxChip key={v} showRemove={false} className={chipClass} aria-label={labelOf(v)}>
                    {labelOf(v)}
                    <ComboboxPrimitive.ChipRemove
                      aria-label={`Remove ${labelOf(v)}`}
                      className={`${sz.remove} inline-flex shrink-0 items-center justify-center rounded-md text-text-secondary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-ring`}
                    >
                      <XIcon className="pointer-events-none size-3.5" />
                    </ComboboxPrimitive.ChipRemove>
                  </ComboboxChip>
                ))}
                {hidden.length > 0 && (
                  <span
                    className={`${sz.chip} inline-flex items-center rounded-md bg-bg-subtle px-2 font-medium text-text-secondary`}
                    title={hidden.map(labelOf).join(", ")}
                    aria-label={`and ${hidden.length} more: ${hidden.map(labelOf).join(", ")}`}
                  >
                    +{hidden.length}
                  </span>
                )}
                <ComboboxChipsInput
                  aria-label={ariaLabel}
                  aria-invalid={ariaInvalid || undefined}
                  placeholder={real.length === 0 ? placeholder : ""}
                  className="min-w-8 bg-transparent text-text-primary placeholder:text-text-secondary"
                />
                <span className="ml-auto flex shrink-0 items-center">
                  {clearable && real.length > 0 && (
                    <ComboboxPrimitive.Clear
                      aria-label="Clear all"
                      className="inline-flex size-6 items-center justify-center rounded-md text-text-secondary outline-none hover:bg-bg-subtle focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <XIcon className="pointer-events-none size-4" />
                    </ComboboxPrimitive.Clear>
                  )}
                  <ComboboxTrigger aria-label="Show options" className="inline-flex size-6 items-center justify-center rounded-md hover:bg-bg-subtle" />
                </span>
              </>
            );
          }}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor} width={dropdownWidth}>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(v: string) =>
            v === ALL ? (
              <Fragment key={v}>
                <ComboboxItem value={v} className="font-medium">
                  {selectAllLabel}
                </ComboboxItem>
                <ComboboxSeparator />
              </Fragment>
            ) : (
              <ComboboxItem key={v} value={v}>
                {labelOf(v)}
              </ComboboxItem>
            )
          }
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
