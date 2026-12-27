import type { ColDef } from "ag-grid-community";
import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { SALES, money, type Sale } from "../../playground/design-system-showcase/enterprise-data";
import "./ag-enterprise";
import { DataGrid } from "./DataGrid";

const columnDefs: ColDef<Sale>[] = [
  { field: "region", rowGroup: true, hide: true },
  { field: "product" },
  { field: "revenue", aggFunc: "sum", valueFormatter: ({ value }) => (value == null ? "" : money(value)) },
];

function Grouped() {
  return <DataGrid<Sale> rowData={SALES} columnDefs={columnDefs} height={360} groupDefaultExpanded={0} rowGroupPanelShow="always" autoGroupColumnDef={{ headerName: "Region" }} />;
}

const meta = preview.meta({ component: Grouped });

// Enterprise: rows group by region, with the revenue summed on each group row
export const Grouping = meta.story({
  play: async ({ canvas }) => {
    await waitFor(() => expect(canvas.getByText(/Americas/)).toBeVisible());
    await expect(canvas.getByText(/Europe/)).toBeVisible();
    // a group row sums its children: the three regions' totals are shown as money
    await waitFor(() => expect(canvas.getAllByText(/^\$[\d,]+$/).length).toBeGreaterThanOrEqual(3));
  },
});

export const GroupingDark = meta.story({ globals: { theme: "dark" }, play: Grouping.input.play });
