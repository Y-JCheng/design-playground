"use client";

import type { ReactNode } from "react";
import { AllCommunityModule, ModuleRegistry, themeQuartz } from "ag-grid-community";
import { AgGridReact, type AgGridReactProps } from "ag-grid-react";
import { EmptyState } from "./EmptyState";

ModuleRegistry.registerModules([AllCommunityModule]);

/**
 * AG Grid themed with our semantic tokens. Values are CSS variables, so the grid follows light/dark
 * through the `.dark` class with no JS. Its controls follow the design system, not AG's defaults:
 *  - inputs (filters, set-filter search, pagination size): the compact `sm` field, 32px, radius 12px,
 *    `border-control`, `bg-surface` fill, our focus ring
 *  - checkboxes: the `sm` Checkbox (20px, radius 4px), primary (= info) when checked, `border-control` at rest
 *  - buttons: the secondary tint; popups, menus and the filter panel: opaque surface with `shadow-overlay`, no border
 *  - selected rows and range selection: `selected-bg`; the accent is the primary action colour (info blue, never the AI aqua)
 *  - text: 14px (`text-body2`), headers 600, hairline row borders, and a 1px `border-subtle` outline with 16px corners (the one bordered container here: a grid has no card around it to separate it from the canvas)
 */
export const gridTheme = themeQuartz.withParams({
  backgroundColor: "var(--bg-surface)",
  foregroundColor: "var(--text-primary)",
  borderColor: "var(--border-subtle)",
  chromeBackgroundColor: "var(--bg-subtle)",
  headerBackgroundColor: "var(--bg-subtle)",
  headerTextColor: "var(--text-secondary)",
  headerFontWeight: 600,
  rowHoverColor: "var(--bg-subtle)",
  selectedRowBackgroundColor: "var(--selected-bg)",
  rangeSelectionBackgroundColor: "var(--selected-bg)",
  rangeSelectionBorderColor: "var(--action-primary-bg)",
  accentColor: "var(--action-primary-bg)",
  browserColorScheme: "inherit",
  fontFamily: "inherit",
  fontSize: 14,
  headerFontSize: 12,
  borderRadius: 8,
  wrapperBorder: { style: "solid", width: 1, color: "var(--border-subtle)" },
  wrapperBorderRadius: 16,
  // inputs = the `sm` field
  inputHeight: 32,
  inputBackgroundColor: "var(--bg-surface)",
  inputBorder: { style: "solid", width: 1, color: "var(--border-control)" },
  inputBorderRadius: 12,
  inputTextColor: "var(--text-primary)",
  inputPlaceholderTextColor: "var(--text-secondary)",
  inputPaddingStart: 12,
  inputFocusBorder: { style: "solid", width: 1, color: "var(--ring)" },
  inputFocusShadow: { spread: 3, color: "color-mix(in srgb, var(--ring) 50%, transparent)" },
  inputInvalidBorder: { style: "solid", width: 1, color: "var(--destructive)" },
  inputDisabledBackgroundColor: "var(--bg-subtle)",
  inputDisabledTextColor: "var(--text-disabled)",
  focusShadow: { spread: 3, color: "color-mix(in srgb, var(--ring) 50%, transparent)" },
  // checkboxes = the `sm` Checkbox
  checkboxSize: 20,
  checkboxBorderRadius: 4,
  checkboxBorderWidth: 1,
  checkboxUncheckedBackgroundColor: "var(--bg-surface)",
  checkboxUncheckedBorderColor: "var(--border-control)",
  checkboxCheckedBackgroundColor: "var(--action-primary-bg)",
  checkboxCheckedBorderColor: "var(--action-primary-bg)",
  checkboxCheckedShapeColor: "var(--action-primary-text)",
  checkboxIndeterminateBackgroundColor: "var(--action-primary-bg)",
  checkboxIndeterminateBorderColor: "var(--action-primary-bg)",
  checkboxIndeterminateShapeColor: "var(--action-primary-text)",
  selectedRowCheckboxUncheckedBorderColor: "var(--border-control)",
  // buttons inside the grid (filter Apply / Reset…) = the secondary tint
  buttonBackgroundColor: "var(--action-secondary-bg)",
  buttonTextColor: "var(--text-primary)",
  buttonBorder: false,
  buttonBorderRadius: 12,
  buttonHoverBackgroundColor: "color-mix(in srgb, var(--action-secondary-bg), var(--text-primary) 6%)",
  // popups, menus, filter panels: opaque, no border, overlay shadow
  menuBackgroundColor: "var(--bg-surface)",
  menuBorder: false,
  popupShadow: "var(--elevation-overlay)",
  dialogBorder: false,
  pickerListBackgroundColor: "var(--bg-surface)",
  pickerListBorder: false,
  sideBarBackgroundColor: "var(--bg-surface)",
  tabSelectedUnderlineColor: "var(--action-primary-bg)",
  tabSelectedTextColor: "var(--text-primary)",
  iconButtonHoverBackgroundColor: "var(--bg-subtle)",
  iconButtonBorderRadius: 8,
  toggleButtonOnBackgroundColor: "var(--action-primary-bg)",
  toggleButtonOffBackgroundColor: "var(--border-control)",
});

// Lucide icon paths as inline SVG (AG Grid takes HTML strings), drawn in the header's text colour.
const svg = (paths: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

/**
 * Sort icons: up/down chevrons when unsorted, chevron-down for big to small (descending),
 * chevron-up for small to big (ascending). Override any of them with the `icons` prop.
 */
const sortIcons = {
  sortUnSort: svg('<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>'),
  sortAscending: svg('<path d="m18 15-6-6-6 6"/>'),
  sortDescending: svg('<path d="m6 9 6 6 6-6"/>'),
};

export type DataGridProps<TData> = AgGridReactProps<TData> & {
  /** Grid height in px. Omit to size the grid to its rows. */
  height?: number;
  /** Shown when there are no rows: an <EmptyState/>. Default: "No rows to show". */
  emptyState?: ReactNode;
};

/** Sortable, resizable data grid (AG Grid Community) styled with design tokens. */
export function DataGrid<TData>({ height, emptyState, ...props }: DataGridProps<TData>) {
  return (
    <div style={height ? { height } : undefined} className="w-full">
      <AgGridReact<TData>
        theme={gridTheme}
        domLayout={height ? "normal" : "autoHeight"}
        noRowsOverlayComponent={() => emptyState ?? <EmptyState title="No rows to show" description="Nothing matches yet." />}
        {...props}
        defaultColDef={{ sortable: true, unSortIcon: true, filter: true, resizable: true, flex: 1, minWidth: 100, ...props.defaultColDef }}
        icons={{ ...sortIcons, ...props.icons }}
      />
    </div>
  );
}
