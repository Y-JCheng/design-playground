"use client";

import { HistoryIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { Combobox, ComboboxEmpty, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Button } from "./Button";
import { ComboboxContent } from "./ComboboxContent";
import { ComboboxInput } from "./ComboboxInput";
import { type DropdownWidth } from "./dropdown-width";
import { type FieldSize, type FieldVariant } from "./field-states";
import { useSearchHistory } from "./use-search-history";

/**
 * A searchable select that remembers what was picked: the last few choices (default 5) float to the
 * top of the list with a history icon, and a "Clear history" row empties them. History lives in
 * localStorage under `storageKey`, so give each field its own key (fields sharing a key share history).
 * Use it for things people pick again and again (a customer, a model, a workspace) out of a long list.
 */
export type SelectWithSearchHistoryOption = { value: string; label: string };

export type SelectWithSearchHistoryProps = {
  options: SelectWithSearchHistoryOption[];
  /** localStorage key of this field's history. */
  storageKey: string;
  /** How many recent choices to keep. Default 5. */
  maxHistory?: number;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  size?: FieldSize;
  variant?: FieldVariant;
  /** Width of the list: the field's (default) or `content` for the longest option. */
  dropdownWidth?: DropdownWidth;
  emptyText?: string;
  disabled?: boolean;
  "aria-label"?: string;
  className?: string;
};

export function SelectWithSearchHistory({
  options,
  storageKey,
  maxHistory = 5,
  value: valueProp,
  defaultValue = null,
  onValueChange,
  placeholder = "Search…",
  size = "md",
  variant = "outline",
  dropdownWidth = "anchor",
  emptyText = "No match",
  disabled,
  className,
  "aria-label": ariaLabel,
}: SelectWithSearchHistoryProps) {
  const { history, add, clear } = useSearchHistory(storageKey, maxHistory);
  const [inner, setInner] = useState<string | null>(defaultValue);
  const value = valueProp === undefined ? inner : valueProp;
  const labels = useMemo(() => new Map(options.map((o) => [o.value, o.label])), [options]);
  const recent = useMemo(() => history.filter((v) => labels.has(v)), [history, labels]);
  // Recent choices first, then the rest in the order given.
  const items = useMemo(() => [...recent, ...options.map((o) => o.value).filter((v) => !recent.includes(v))], [recent, options]);

  return (
    <Combobox
      items={items}
      value={value}
      onValueChange={(next: string | null) => {
        if (valueProp === undefined) setInner(next);
        if (next) add(next);
        onValueChange?.(next);
      }}
      itemToStringLabel={(v: string) => labels.get(v) ?? v}
      disabled={disabled}
    >
      <ComboboxInput size={size} variant={variant} placeholder={placeholder} aria-label={ariaLabel} className={className} disabled={disabled} />
      <ComboboxContent width={dropdownWidth}>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(v: string) => (
            <ComboboxItem key={v} value={v}>
              {recent.includes(v) && <HistoryIcon aria-label="Recent" className="text-text-secondary" />}
              {labels.get(v) ?? v}
            </ComboboxItem>
          )}
        </ComboboxList>
        {recent.length > 0 && (
          <div className="border-t border-border-subtle p-1">
            <Button variant="ghost" size="xs" className="w-full justify-start text-text-secondary" onClick={clear}>
              Clear history
            </Button>
          </div>
        )}
      </ComboboxContent>
    </Combobox>
  );
}
