"use client";

import type { ColDef } from "ag-grid-community";
import { DataChart } from "@/design-system/components/DataChart";
import { DataGrid } from "@/design-system/components/DataGrid";
import { StatusBadge, type StatusBadgeProps } from "@/design-system/components/StatusBadge";
import { DemoSection } from "../Demo";

type Row = { region: string; revenue: number; growth: number; status: NonNullable<StatusBadgeProps["status"]> };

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
    valueFormatter: ({ value }) => "$" + Number(value).toLocaleString("en-US"),
  },
  { field: "growth", headerName: "Growth", valueFormatter: ({ value }) => value + "%" },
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

export function DataGridPanel() {
  return (
    <DemoSection label="Sortable, resizable" description="AG Grid Community themed with design tokens.">
      <DataGrid<Row> rowData={rowData} columnDefs={columnDefs} />
    </DemoSection>
  );
}

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const data = months.map((month, i) => ({
  month,
  revenue: [42, 51, 49, 63, 72, 80][i],
  cost: [30, 33, 36, 40, 44, 47][i],
}));

export function DataChartPanel() {
  return (
    <>
      <DemoSection label="Line">
        <DataChart
          options={{
            title: { text: "Revenue trend" },
            data,
            series: [{ type: "line", xKey: "month", yKey: "revenue", yName: "Revenue" }],
          }}
        />
      </DemoSection>
      <DemoSection label="Bar">
        <DataChart
          options={{
            title: { text: "Revenue vs cost" },
            data,
            series: [
              { type: "bar", xKey: "month", yKey: "revenue", yName: "Revenue" },
              { type: "bar", xKey: "month", yKey: "cost", yName: "Cost" },
            ],
          }}
        />
      </DemoSection>
    </>
  );
}
