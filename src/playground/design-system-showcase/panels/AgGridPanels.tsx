"use client";

import type { ColDef, GridApi, GridReadyEvent } from "ag-grid-community";
import { useMemo, useRef, useState } from "react";
import "@/design-system/components/ag-enterprise";
import { Button } from "@/design-system/components/Button";
import { DataChart } from "@/design-system/components/DataChart";
import { DataGrid, gridTheme } from "@/design-system/components/DataGrid";
import { Input } from "@/design-system/components/Input";
import { DemoSection } from "../Demo";
import { SALES, money, type Sale } from "../enterprise-data";

const text: ColDef<Sale> = { filter: "agTextColumnFilter" };
const revenue: ColDef<Sale> = { field: "revenue", valueFormatter: ({ value }) => money(value), filter: "agNumberColumnFilter" };

/** AG Grid Enterprise needs a licence key for production; see design-system/components/ag-enterprise.ts */
function EnterpriseNote() {
  return (
    <p className="text-body2 text-text-secondary">
      Enterprise feature. Set <code className="font-mono">NEXT_PUBLIC_AG_LICENSE_KEY</code> in <code className="font-mono">.env.local</code> to remove the evaluation watermark.
    </p>
  );
}

/* ------------------------------------------------------------------ Community */

export function GridCommunityPanel() {
  const api = useRef<GridApi<Sale> | null>(null);
  const [quick, setQuick] = useState("");
  const columnDefs = useMemo<ColDef<Sale>[]>(
    () => [
      { field: "region", pinned: "left", checkboxSelection: true, headerCheckboxSelection: true, ...text, width: 180, flex: 0 },
      { field: "country", ...text },
      { field: "product", ...text },
      { field: "units", editable: true, filter: "agNumberColumnFilter" },
      revenue,
    ],
    [],
  );
  return (
    <>
      <DemoSection
        label="Filter, select, edit, page, export"
        description="Floating filters under the headers, a checkbox column pinned to the left, editable Units (double-click), pagination, a quick filter across every column, and CSV export. All Community (free)."
      >
        <div className="flex flex-wrap items-center gap-2">
          <Input className="w-64" placeholder="Quick filter…" aria-label="Quick filter" value={quick} onChange={(e) => setQuick(e.target.value)} />
          <Button variant="secondary" onClick={() => api.current?.exportDataAsCsv()}>
            Export CSV
          </Button>
        </div>
        <DataGrid<Sale>
          rowData={SALES}
          columnDefs={columnDefs}
          height={460}
          rowSelection={{ mode: "multiRow", headerCheckbox: false }}
          defaultColDef={{ floatingFilter: true }}
          pagination
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 25, 50]}
          quickFilterText={quick}
          onGridReady={(e: GridReadyEvent<Sale>) => (api.current = e.api)}
        />
      </DemoSection>
    </>
  );
}

/* ------------------------------------------------------------------ Enterprise */

export function GridGroupingPanel() {
  const columnDefs = useMemo<ColDef<Sale>[]>(
    () => [
      { field: "region", rowGroup: true, hide: true },
      { field: "country", rowGroup: true, hide: true },
      { field: "product", ...text },
      { field: "units", aggFunc: "sum", filter: "agNumberColumnFilter" },
      { ...revenue, aggFunc: "sum", valueFormatter: ({ value }) => (value == null ? "" : money(value)) },
      { field: "margin", aggFunc: "avg", valueFormatter: ({ value }) => (value == null ? "" : Number(value).toFixed(1) + "%") },
    ],
    [],
  );
  return (
    <DemoSection
      label="Row grouping and aggregation"
      description="Drag a column header into the group bar above to group by it; groups sum Units and Revenue and average Margin. The status bar totals the selection."
    >
      <EnterpriseNote />
      <DataGrid<Sale>
        rowData={SALES}
        columnDefs={columnDefs}
        height={520}
        rowGroupPanelShow="always"
        groupDefaultExpanded={1}
        autoGroupColumnDef={{ headerName: "Region / country", minWidth: 240 }}
        cellSelection
        statusBar={{ statusPanels: [{ statusPanel: "agTotalAndFilteredRowCountComponent" }, { statusPanel: "agAggregationComponent" }] }}
      />
    </DemoSection>
  );
}

export function GridPivotPanel() {
  const columnDefs = useMemo<ColDef<Sale>[]>(
    () => [
      { field: "region", rowGroup: true, enableRowGroup: true },
      { field: "country", enableRowGroup: true },
      { field: "product", enableRowGroup: true, enablePivot: true },
      { field: "quarter", pivot: true, enablePivot: true },
      { ...revenue, aggFunc: "sum", enableValue: true },
      { field: "units", aggFunc: "sum", enableValue: true },
    ],
    [],
  );
  return (
    <DemoSection
      label="Pivot and side bar"
      description="Pivot mode: regions down, quarters across, revenue summed. Open the Columns and Filters tabs on the right to regroup, add values or toggle pivot mode."
    >
      <EnterpriseNote />
      <DataGrid<Sale>
        rowData={SALES}
        columnDefs={columnDefs}
        height={520}
        pivotMode
        sideBar
        autoGroupColumnDef={{ minWidth: 200 }}
        defaultColDef={{ minWidth: 110 }}
      />
    </DemoSection>
  );
}

export function GridRangeExportPanel() {
  const api = useRef<GridApi<Sale> | null>(null);
  const columnDefs = useMemo<ColDef<Sale>[]>(
    () => [
      { field: "region", filter: "agSetColumnFilter" },
      { field: "product", filter: "agSetColumnFilter" },
      { field: "rep", filter: "agSetColumnFilter" },
      { field: "quarter", filter: "agMultiColumnFilter" },
      { field: "units", filter: "agNumberColumnFilter" },
      revenue,
    ],
    [],
  );
  return (
    <DemoSection
      label="Range selection, clipboard, set filter, export"
      description="Drag across cells to select a range (it totals in the status bar); Ctrl/Cmd+C copies it; right-click for the context menu. Region, product and rep use the set filter (a checklist of values). Quarter uses the multi filter."
    >
      <EnterpriseNote />
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => api.current?.exportDataAsExcel()}>
          Export Excel
        </Button>
        <Button variant="secondary" onClick={() => api.current?.exportDataAsCsv()}>
          Export CSV
        </Button>
      </div>
      <DataGrid<Sale>
        rowData={SALES}
        columnDefs={columnDefs}
        height={460}
        cellSelection
        statusBar={{ statusPanels: [{ statusPanel: "agTotalAndFilteredRowCountComponent" }, { statusPanel: "agAggregationComponent" }] }}
        onGridReady={(e: GridReadyEvent<Sale>) => (api.current = e.api)}
      />
    </DemoSection>
  );
}

type Country = { country: string; region: string; revenue: number; units: number };

export function GridMasterDetailPanel() {
  const countries = useMemo<Country[]>(() => {
    const map = new Map<string, Country>();
    for (const s of SALES) {
      const c = map.get(s.country) ?? { country: s.country, region: s.region, revenue: 0, units: 0 };
      c.revenue += s.revenue;
      c.units += s.units;
      map.set(s.country, c);
    }
    return [...map.values()];
  }, []);
  const columnDefs = useMemo<ColDef<Country>[]>(
    () => [
      { field: "country", cellRenderer: "agGroupCellRenderer" },
      { field: "region" },
      { field: "units" },
      { field: "revenue", valueFormatter: ({ value }) => money(value) },
    ],
    [],
  );
  return (
    <DemoSection label="Master / detail" description="Expand a country to see its own grid of sales underneath.">
      <EnterpriseNote />
      <DataGrid<Country>
        rowData={countries}
        columnDefs={columnDefs}
        height={520}
        masterDetail
        detailRowAutoHeight
        detailCellRendererParams={{
          detailGridOptions: {
            theme: gridTheme,
            columnDefs: [{ field: "product" }, { field: "quarter" }, { field: "rep" }, { field: "units" }, { field: "revenue", valueFormatter: ({ value }: { value: number }) => money(value) }],
            defaultColDef: { flex: 1, sortable: true, filter: true },
            domLayout: "autoHeight",
          },
          getDetailRowData: (p: { data: Country; successCallback: (rows: Sale[]) => void }) => p.successCallback(SALES.filter((s) => s.country === p.data.country)),
        }}
      />
    </DemoSection>
  );
}

export function GridIntegratedChartsPanel() {
  const api = useRef<GridApi<Sale> | null>(null);
  const columnDefs = useMemo<ColDef<Sale>[]>(
    () => [
      { field: "country", chartDataType: "category" },
      { field: "product", chartDataType: "category" },
      { field: "units", chartDataType: "series" },
      { ...revenue, chartDataType: "series" },
    ],
    [],
  );
  const chartFirstRows = () =>
    api.current?.createRangeChart({
      chartType: "groupedColumn",
      cellRange: { rowStartIndex: 0, rowEndIndex: 11, columns: ["country", "revenue"] },
    });
  return (
    <DemoSection
      label="Integrated charts"
      description="Select a range of cells (drag), right-click and choose Chart Range, or use the button. The chart is live: edit a cell and it redraws. The chart dialog has its own settings, data and format tabs."
    >
      <EnterpriseNote />
      <div>
        <Button variant="secondary" onClick={chartFirstRows}>
          Chart the first 12 rows
        </Button>
      </div>
      <DataGrid<Sale>
        rowData={SALES}
        columnDefs={columnDefs}
        height={460}
        cellSelection
        enableCharts
        defaultColDef={{ editable: true }}
        onGridReady={(e: GridReadyEvent<Sale>) => (api.current = e.api)}
      />
    </DemoSection>
  );
}

/* ------------------------------------------------------------------ AG Charts Enterprise */

const byRegion = Object.values(
  SALES.reduce<Record<string, { region: string; revenue: number; units: number }>>((acc, s) => {
    const r = (acc[s.region] ??= { region: s.region, revenue: 0, units: 0 });
    r.revenue += s.revenue;
    r.units += s.units;
    return acc;
  }, {}),
);
const byProduct = Object.values(
  SALES.reduce<Record<string, { product: string; revenue: number }>>((acc, s) => {
    const r = (acc[s.product] ??= { product: s.product, revenue: 0 });
    r.revenue += s.revenue;
    return acc;
  }, {}),
);
const heat = Object.values(
  SALES.reduce<Record<string, { product: string; quarter: string; revenue: number }>>((acc, s) => {
    const k = s.product + s.quarter;
    const r = (acc[k] ??= { product: s.product, quarter: s.quarter, revenue: 0 });
    r.revenue += s.revenue;
    return acc;
  }, {}),
);

export function ChartsEnterprisePanel() {
  return (
    <>
      <DemoSection label="Waterfall" description="How revenue builds up from one region to the next.">
        <EnterpriseNote />
        <DataChart
          options={{
            title: { text: "Revenue by region (cumulative)" },
            data: byRegion,
            series: [{ type: "waterfall", xKey: "region", yKey: "revenue", yName: "Revenue", item: { total: { name: "Total" } } }],
          }}
        />
      </DemoSection>
      <DemoSection label="Funnel">
        <DataChart
          options={{
            title: { text: "Revenue by plan" },
            data: [...byProduct].sort((a, b) => b.revenue - a.revenue),
            series: [{ type: "funnel", stageKey: "product", valueKey: "revenue" }],
          }}
        />
      </DemoSection>
      <DemoSection label="Heatmap">
        <DataChart
          options={{
            title: { text: "Revenue: plan by quarter" },
            data: heat,
            series: [{ type: "heatmap", xKey: "quarter", yKey: "product", colorKey: "revenue", colorName: "Revenue" }],
          }}
        />
      </DemoSection>
      <DemoSection label="Radar">
        <DataChart
          options={{
            title: { text: "Units and revenue by region" },
            data: byRegion.map((r) => ({ region: r.region, revenue: r.revenue / 1000, units: r.units })),
            series: [
              { type: "radar-area", angleKey: "region", radiusKey: "revenue", radiusName: "Revenue ($k)" },
              { type: "radar-area", angleKey: "region", radiusKey: "units", radiusName: "Units" },
            ],
          }}
        />
      </DemoSection>
    </>
  );
}
