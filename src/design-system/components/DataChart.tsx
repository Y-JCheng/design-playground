"use client";

import { AgCharts } from "ag-charts-react";
import {
  AllCommunityModule,
  ModuleRegistry,
  type AgChartOptions,
} from "ag-charts-community";
import type { ReactNode } from "react";
import { EmptyState } from "./EmptyState";
import { useTokenColors } from "@/design-system/theme/use-token-colors";

ModuleRegistry.registerModules([AllCommunityModule]);

const tokens = [
  "chart-series-1",
  "chart-series-2",
  "chart-series-3",
  "chart-series-4",
  "chart-series-5",
  "bg-surface",
  "text-primary",
  "text-secondary",
  "border-subtle",
] as const;

export type DataChartProps = {
  /** AG Charts options. Theme (palette, background, axis colours) is applied for you. */
  options: AgChartOptions;
  height?: number;
  /** Shown instead of the chart when `options.data` is empty. Default: "No data to chart". */
  emptyState?: ReactNode;
};

/** AG Charts (Community) themed from the chart-series-* and surface tokens, light/dark aware. */
export function DataChart({ options, height = 320, emptyState }: DataChartProps) {
  const c = useTokenColors(tokens);
  if (!c) return <div style={{ height }} />;
  if (Array.isArray(options.data) && options.data.length === 0) {
    return (
      <div style={{ height }} className="flex items-center justify-center">
        {emptyState ?? <EmptyState title="No data to chart" description="Pick a wider date range or different filters." />}
      </div>
    );
  }

  const series = [
    c["chart-series-1"],
    c["chart-series-2"],
    c["chart-series-3"],
    c["chart-series-4"],
    c["chart-series-5"],
  ];

  const themed = {
    ...options,
    background: { fill: c["bg-surface"] },
    theme: {
      baseTheme: "ag-default",
      palette: { fills: series, strokes: series },
      overrides: {
        common: {
          title: { color: c["text-primary"] },
          subtitle: { color: c["text-secondary"] },
          legend: { item: { label: { color: c["text-secondary"] } } },
          axes: {
            category: {
              label: { color: c["text-secondary"] },
              line: { stroke: c["border-subtle"] },
              gridLine: { style: [{ stroke: c["border-subtle"] }] },
            },
            time: {
              label: { color: c["text-secondary"] },
              line: { stroke: c["border-subtle"] },
              gridLine: { style: [{ stroke: c["border-subtle"] }] },
            },
            number: {
              label: { color: c["text-secondary"] },
              line: { stroke: c["border-subtle"] },
              gridLine: { style: [{ stroke: c["border-subtle"] }] },
            },
          },
        },
      },
    },
    height,
  } as AgChartOptions;

  return <AgCharts options={themed} />;
}
