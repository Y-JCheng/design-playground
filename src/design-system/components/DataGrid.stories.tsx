import type { ColDef } from "ag-grid-community";
import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { DataGrid } from "./DataGrid";
import { StatusBadge, type StatusBadgeProps } from "./StatusBadge";

type Row = {
  region: string;
  revenue: number;
  growth: number;
  status: NonNullable<StatusBadgeProps["status"]>;
};

const rowData: Row[] = [
  { region: "North America", revenue: 128400, growth: 12.4, status: "success" },
  { region: "Europe", revenue: 96250, growth: 3.1, status: "warning" },
  { region: "Asia Pacific", revenue: 74980, growth: 8.7, status: "info" },
  { region: "Latin America", revenue: 31120, growth: -4.2, status: "error" },
];

const columnDefs: ColDef<Row>[] = [
  { field: "region", headerName: "Region" },
  {
    field: "revenue",
    headerName: "Revenue",
    valueFormatter: ({ value }) => `$${Number(value).toLocaleString("en-US")}`,
  },
  {
    field: "growth",
    headerName: "Growth",
    valueFormatter: ({ value }) => `${value}%`,
  },
  {
    field: "status",
    headerName: "Status",
    cellRenderer: ({ value }: { value: Row["status"] }) => (
      <StatusBadge status={value} className="capitalize">
        {value}
      </StatusBadge>
    ),
  },
];

// DataGrid is generic; this fixes TData to Row so stories stay type-safe.
function RegionGrid({ height }: { height?: number }) {
  return <DataGrid<Row> rowData={rowData} columnDefs={columnDefs} height={height} />;
}

const meta = preview.meta({ component: RegionGrid });

export const Default = meta.story({
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText("North America")).toBeVisible());
    await expect(canvas.getByText("$128,400")).toBeVisible();
  },
});

// sort icons: unsorted = up/down chevrons, ascending = chevron-up, descending = chevron-down
export const SortIcons = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() => expect(canvas.getByText("Europe")).toBeVisible());
    const header = () => canvasElement.querySelector<HTMLElement>('[col-id="revenue"]')!;
    // the header holds all three indicators and hides the inactive ones: read the visible icon's paths
    const visible = () =>
      [...header().querySelectorAll<SVGElement>(".ag-sort-indicator-container svg")]
        .filter((el) => el.getClientRects().length > 0)
        .map((el) => [...el.querySelectorAll("path")].map((p) => p.getAttribute("d")).join("|"));
    await waitFor(() => expect(header().querySelector(".ag-sort-indicator-container svg")).not.toBeNull());
    await waitFor(() => expect(visible()).toEqual(["m7 15 5 5 5-5|m7 9 5-5 5 5"])); // unsorted: up/down chevrons
    await userEvent.click(canvas.getByText("Revenue"));
    await waitFor(() => expect(visible()).toEqual(["m18 15-6-6-6 6"])); // ascending: chevron-up
    await userEvent.click(canvas.getByText("Revenue"));
    await waitFor(() => expect(visible()).toEqual(["m6 9 6 6 6-6"])); // descending: chevron-down
  },
});

// every column is filterable by default: the header has a filter button, and the filter narrows the rows
export const Filterable = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await waitFor(() => expect(canvas.getByText("Europe")).toBeVisible());
    const button = canvasElement.querySelector<HTMLElement>('[col-id="region"] .ag-header-cell-filter-button')!;
    await expect(button).not.toBeNull();
    await userEvent.click(button);
    const input = await waitFor(() => {
      const el = document.querySelector<HTMLInputElement>(".ag-filter input.ag-input-field-input");
      expect(el).not.toBeNull();
      return el!;
    });
    await userEvent.type(input, "Europe");
    await waitFor(() => expect(canvas.queryByText("Asia Pacific")).toBeNull());
    await expect(canvas.getByText("Europe")).toBeVisible();
  },
});

export const Sorted = meta.story({
  play: async ({ canvas, userEvent }) => {
    await waitFor(() => expect(canvas.getByText("Europe")).toBeVisible());
    await userEvent.click(canvas.getByText("Revenue"));
    await waitFor(() =>
      expect(
        canvas.getByRole("columnheader", { name: /Revenue/ }),
      ).toHaveAttribute("aria-sort", "ascending"),
    );
  },
});

// no rows: the grid shows an EmptyState instead of a blank body
export const Empty = meta.story({
  render: () => <DataGrid<Row> rowData={[]} columnDefs={columnDefs} height={220} />,
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText("No rows to show")).toBeVisible());
  },
});

export const FixedHeight = meta.story({ args: { height: 220 } });

export const Dark = meta.story({
  globals: { theme: "dark" },
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText("Asia Pacific")).toBeVisible());
  },
});

export const CssCheck = meta.story({
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const root = canvasElement.querySelector(".ag-root-wrapper");
      expect(root).not.toBeNull();
      // bg-surface (stone-50 = #faf9f6) — fails if the token theme did not load.
      expect(getComputedStyle(root as Element).backgroundColor).toBe("rgb(250, 249, 246)");
    });
  },
});
