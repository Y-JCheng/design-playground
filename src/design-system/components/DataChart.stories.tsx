import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { DataChart } from "./DataChart";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const data = months.map((month, i) => ({
  month,
  revenue: [42, 51, 49, 63, 72, 80][i],
  cost: [30, 33, 36, 40, 44, 47][i],
  forecast: [38, 45, 52, 58, 66, 74][i],
}));

const meta = preview.meta({
  component: DataChart,
});

export const Line = meta.story({
  args: {
    options: {
      title: { text: "Revenue trend" },
      data,
      series: [
        { type: "line", xKey: "month", yKey: "revenue", yName: "Revenue" },
        { type: "line", xKey: "month", yKey: "forecast", yName: "Forecast" },
      ],
    },
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector("canvas")).not.toBeNull());
  },
});

export const Bar = meta.story({
  args: {
    options: {
      title: { text: "Revenue vs cost" },
      data,
      series: [
        { type: "bar", xKey: "month", yKey: "revenue", yName: "Revenue" },
        { type: "bar", xKey: "month", yKey: "cost", yName: "Cost" },
      ],
    },
  },
});

export const Area = meta.story({
  args: {
    options: {
      title: { text: "Cumulative growth" },
      data,
      series: [{ type: "area", xKey: "month", yKey: "revenue", yName: "Revenue" }],
    },
  },
});

export const Empty = meta.story({
  args: { options: { data: [], series: [{ type: "line", xKey: "month", yKey: "revenue" }] } },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText("No data to chart")).toBeVisible();
    await expect(canvasElement.querySelector("canvas")).toBeNull();
  },
});

// a time axis with zoom (drag to select, or scroll) and a crosshair
const days = Array.from({ length: 60 }, (_, i) => ({
  date: new Date(2026, 0, 1 + i),
  price: 20 + Math.sin(i / 6) * 4 + i * 0.1,
  baseline: 22 + i * 0.05,
}));

export const TimeAxisZoom = meta.story({
  args: {
    options: {
      title: { text: "Instance price over time" },
      data: days,
      series: [
        { type: "line", xKey: "date", yKey: "price", yName: "Price" },
        { type: "line", xKey: "date", yKey: "baseline", yName: "Baseline" },
      ],
      axes: {
        x: { type: "time", crosshair: { enabled: true } },
        y: { type: "number", title: { text: "Price (USD)" } },
      },
      zoom: { enabled: true, anchorPointX: "pointer" },
    },
  },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector("canvas")).not.toBeNull());
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
  args: Line.input.args,
});
