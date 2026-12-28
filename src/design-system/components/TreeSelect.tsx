"use client";

import { CheckIcon, ChevronDownIcon, ChevronRightIcon, SearchIcon } from "lucide-react";
import { type KeyboardEvent, type ReactNode, useMemo, useRef, useState } from "react";
import { InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Checkbox } from "./Checkbox";
import { type DropdownWidth, dropdownWidthClasses } from "./dropdown-width";
import { type FieldSize, type FieldVariant, fieldStates, fieldVariantClasses, selectSizeClasses } from "./field-states";
import { InputGroup } from "./InputGroup";
import { PopoverContent } from "./PopoverContent";

/**
 * Pick from hierarchical data (regions → countries, teams → people, folders → files).
 *
 *   multiple   (default) every row has a checkbox. Ticking a branch ticks all the leaves under it; a branch
 *              with only some of them ticked shows the indeterminate dash. `value` holds leaf values only.
 *   single     one leaf is chosen; clicking a branch only expands it.
 *
 * Keyboard (WAI-ARIA tree): ↑ ↓ move, → expands or enters a branch, ← collapses or goes to the parent,
 * Home / End jump, Enter or Space selects.
 *
 * `searchable` (default) puts a search field at the top of the panel and focuses it on open. Typing keeps the rows whose
 * label contains the text (not case-sensitive), with their ancestors for context and, under a row that matches itself,
 * everything below it; branches that hold a match open by themselves and the matched text is bold. In `multiple` mode
 * ticking a branch while searching ticks only the leaves still showing. ↓ moves from the field into the list, ↑ from the
 * first row back; Escape clears the text first and closes the panel the second time. Closing the panel clears the search. Nesting is shown by indentation only (one 24px slot per ancestor), with no guide lines.
 */
export type TreeSelectNode = { value: string; label: string; children?: TreeSelectNode[]; disabled?: boolean };

export type TreeSelectProps = {
  nodes: TreeSelectNode[];
  /** Selected leaf values. In `single` mode at most one. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  mode?: "multiple" | "single";
  /** Branches open at the start: "all", or the values of the branches. Ancestors of the selected leaves are always open. */
  defaultExpanded?: "all" | string[];
  placeholder?: string;
  size?: FieldSize;
  variant?: FieldVariant;
  /** A search field at the top of the panel (default true). Set false for short lists. */
  searchable?: boolean;
  /** Width of the panel: the field's (default) or `content` for the longest row. */
  dropdownWidth?: DropdownWidth;
  disabled?: boolean;
  "aria-label": string;
  "aria-invalid"?: boolean;
  className?: string;
};

type Row = { node: TreeSelectNode; level: number; parent: TreeSelectNode | null; ancestors: TreeSelectNode[] };

const leavesOf = (node: TreeSelectNode): TreeSelectNode[] => (node.children?.length ? node.children.flatMap(leavesOf) : [node]);
const hasChildren = (node: TreeSelectNode) => Boolean(node.children?.length);

export function TreeSelect({
  nodes,
  value: valueProp,
  defaultValue = [],
  onValueChange,
  mode = "multiple",
  defaultExpanded = [],
  placeholder = "Select…",
  size = "md",
  variant = "outline",
  searchable = true,
  dropdownWidth = "anchor",
  disabled,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  className,
}: TreeSelectProps) {
  const [inner, setInner] = useState(defaultValue);
  const selected = valueProp ?? inner;
  const [open, setOpen] = useState(false);
  const treeRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const q = searchable ? query.trim().toLowerCase() : "";
  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery("");
  };

  // Every node, with its depth and ancestry.
  const { all, byValue } = useMemo(() => {
    const all: Row[] = [];
    const walk = (list: TreeSelectNode[], level: number, ancestors: TreeSelectNode[]) => {
      for (const node of list) {
        all.push({ node, level, parent: ancestors.at(-1) ?? null, ancestors });
        if (node.children) walk(node.children, level + 1, [...ancestors, node]);
      }
    };
    walk(nodes, 1, []);
    return { all, byValue: new Map(all.map((r) => [r.node.value, r])) };
  }, [nodes]);

  const [expanded, setExpanded] = useState<Set<string>>(() => {
    const set = new Set<string>(defaultExpanded === "all" ? all.filter((r) => hasChildren(r.node)).map((r) => r.node.value) : defaultExpanded);
    for (const v of selected) byValue.get(v)?.ancestors.forEach((a) => set.add(a.value));
    return set;
  });
  const [focused, setFocused] = useState<string | null>(null);

  // While searching: the rows that match, their ancestors, and everything under a row that matches itself.
  const found = useMemo(() => {
    if (!q) return null;
    const matched = new Set(all.filter((r) => r.node.label.toLowerCase().includes(q)).map((r) => r.node.value));
    const show = new Set<string>();
    for (const r of all) {
      if (matched.has(r.node.value) || r.ancestors.some((a) => matched.has(a.value))) {
        show.add(r.node.value);
        r.ancestors.forEach((a) => show.add(a.value));
      }
    }
    return { show, matches: matched.size };
  }, [all, q]);
  const visible = useMemo(
    () => (found ? all.filter((r) => found.show.has(r.node.value)) : all.filter((r) => r.ancestors.every((a) => expanded.has(a.value)))),
    [all, expanded, found],
  );
  const selectedSet = new Set(selected);
  /** The leaves a click on this node acts on: all of them, or only those showing while searching. */
  const scopeLeaves = (node: TreeSelectNode) => leavesOf(node).filter((l) => !l.disabled && (!found || found.show.has(l.value)));

  const commit = (next: string[]) => {
    if (valueProp === undefined) setInner(next);
    onValueChange?.(next);
  };
  const stateOf = (node: TreeSelectNode): boolean | "mixed" => {
    const leaves = scopeLeaves(node);
    const n = leaves.filter((l) => selectedSet.has(l.value)).length;
    return n === 0 ? false : n === leaves.length ? true : "mixed";
  };
  const toggleExpanded = (value: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (!next.delete(value)) next.add(value);
      return next;
    });
  const choose = (node: TreeSelectNode) => {
    if (node.disabled) return;
    if (mode === "single") {
      if (hasChildren(node)) return toggleExpanded(node.value);
      commit([node.value]);
      changeOpen(false);
      return;
    }
    const leaves = scopeLeaves(node).map((l) => l.value);
    const everySelected = leaves.every((v) => selectedSet.has(v));
    commit(everySelected ? selected.filter((v) => !leaves.includes(v)) : [...selected, ...leaves.filter((v) => !selectedSet.has(v))]);
  };

  const focusRow = (value: string) => {
    setFocused(value);
    treeRef.current?.querySelector<HTMLElement>(`[data-node-value="${CSS.escape(value)}"]`)?.focus();
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = visible.findIndex((r) => r.node.value === focused);
    const row = visible[index];
    if (!row) return;
    const go = (target?: Row) => {
      if (target) focusRow(target.node.value);
      event.preventDefault();
    };
    switch (event.key) {
      case "ArrowDown": return go(visible[index + 1]);
      case "ArrowUp":
        if (index === 0 && searchable) {
          searchRef.current?.focus();
          return event.preventDefault();
        }
        return go(visible[index - 1]);
      case "Home": return go(visible[0]);
      case "End": return go(visible.at(-1));
      case "ArrowRight":
        if (hasChildren(row.node)) {
          if (!expanded.has(row.node.value)) toggleExpanded(row.node.value);
          else go(visible[index + 1]);
        }
        return event.preventDefault();
      case "ArrowLeft":
        if (hasChildren(row.node) && expanded.has(row.node.value)) toggleExpanded(row.node.value);
        else if (row.parent) focusRow(row.parent.value);
        return event.preventDefault();
      case "Enter":
      case " ":
        choose(row.node);
        return event.preventDefault();
    }
  };

  const onSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" && visible[0]) {
      event.preventDefault();
      focusRow(visible[0].node.value);
    }
    if (event.key === "Escape" && query) {
      event.preventDefault();
      event.stopPropagation(); // the first Escape clears the text; the panel stays open
      setQuery("");
    }
  };
  /** The matched part of a label in bold. */
  const highlight = (label: string): ReactNode => {
    const at = q ? label.toLowerCase().indexOf(q) : -1;
    if (at < 0) return label;
    return (
      <>
        {label.slice(0, at)}
        <strong className="font-semibold text-text-primary">{label.slice(at, at + q.length)}</strong>
        {label.slice(at + q.length)}
      </>
    );
  };

  const labels = selected.map((v) => byValue.get(v)?.node.label ?? v);
  const summary = labels.length > 2 ? `${labels.slice(0, 2).join(", ")} +${labels.length - 2}` : labels.join(", ");
  const tabStop = focused && visible.some((r) => r.node.value === focused) ? focused : (visible.find((r) => selectedSet.has(r.node.value)) ?? visible[0])?.node.value;

  // cn (tailwind-merge) so the variant's fill beats the state fill and `className` can set the width
  const triggerClasses = cn(
    "flex w-full items-center justify-between gap-2 border text-left whitespace-nowrap outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
    selectSizeClasses[size],
    fieldStates,
    fieldVariantClasses[variant],
    className,
  );

  return (
    <Popover open={open} onOpenChange={changeOpen}>
      <PopoverTrigger
        data-size="default"
        data-field-size={size}
        disabled={disabled}
        // the visible text (the picked values, or the placeholder) must be in the name too (WCAG 2.5.3 Label in Name)
        aria-label={`${ariaLabel}: ${summary || placeholder}`}
        aria-invalid={ariaInvalid || undefined}
        className={triggerClasses}
      >
        <span className={summary ? "truncate text-text-primary" : "truncate text-text-secondary"}>{summary || placeholder}</span>
        <ChevronDownIcon className="size-4 shrink-0 text-text-secondary" aria-hidden />
      </PopoverTrigger>
      <PopoverContent align="start" aria-label={ariaLabel} className={`${dropdownWidthClasses[dropdownWidth]} gap-0 p-1`}>
        {searchable && (
          <div className="p-1 pb-2">
            <InputGroup size="sm" className="w-full">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                ref={searchRef}
                value={query}
                placeholder="Search"
                aria-label={`Search ${ariaLabel}`}
                autoComplete="off"
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onSearchKeyDown}
              />
            </InputGroup>
          </div>
        )}
        <div aria-live="polite" className="sr-only">
          {found ? `${found.matches} ${found.matches === 1 ? "match" : "matches"}` : ""}
        </div>
        {found && visible.length === 0 && <p className="px-3 py-6 text-center text-body2 text-text-secondary">{`No match for “${query.trim()}”`}</p>}
        <div
          ref={treeRef}
          role="tree"
          aria-label={ariaLabel}
          aria-multiselectable={mode === "multiple" || undefined}
          className="max-h-72 overflow-y-auto"
          onKeyDown={onKeyDown}
        >
          {visible.map(({ node, level, ancestors }) => {
            const branch = hasChildren(node);
            const isOpen = found ? true : expanded.has(node.value);
            const state = mode === "multiple" ? stateOf(node) : selectedSet.has(node.value);
            return (
              <div
                key={node.value}
                role="treeitem"
                data-node-value={node.value}
                aria-level={level}
                aria-expanded={branch ? isOpen : undefined}
                aria-selected={mode === "single" ? state === true : undefined}
                aria-checked={mode === "multiple" ? state : undefined}
                aria-disabled={node.disabled || undefined}
                tabIndex={node.value === tabStop ? 0 : -1}
                onFocus={() => setFocused(node.value)}
                onClick={() => choose(node)}
                className="flex h-8 w-full cursor-default items-center rounded-md pr-2 text-body2 outline-none select-none hover:bg-accent focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-selected:bg-selected-bg aria-selected:text-selected-text"
              >
                {/* one 24px indent slot per ancestor, no guide line */}
                {ancestors.map((a) => (
                  <span key={a.value} aria-hidden className="size-6 shrink-0" />
                ))}
                <span className="flex size-6 shrink-0 items-center justify-center">
                  {branch && found && <ChevronRightIcon className="size-4 rotate-90 text-text-secondary" aria-hidden />}
                  {branch && !found && (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-label={`${isOpen ? "Collapse" : "Expand"} ${node.label}`}
                      className="flex size-6 items-center justify-center rounded-md text-text-secondary hover:bg-bg-subtle"
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleExpanded(node.value);
                      }}
                    >
                      <ChevronRightIcon className={`size-4 transition-transform ${isOpen ? "rotate-90" : ""}`} aria-hidden />
                    </button>
                  )}
                </span>
                {mode === "multiple" && (
                  <Checkbox
                    aria-hidden
                    tabIndex={-1}
                    checked={state === true}
                    indeterminate={state === "mixed"}
                    className="pointer-events-none mr-2"
                  />
                )}
                <span className="min-w-0 flex-1 truncate">{highlight(node.label)}</span>
                {mode === "single" && state === true && <CheckIcon className="size-4 shrink-0" aria-hidden />}
              </div>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
