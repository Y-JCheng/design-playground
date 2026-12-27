import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

const rows = [
  { region: "North America", revenue: "$128,400", status: "success" as const },
  { region: "Europe", revenue: "$96,250", status: "warning" as const },
  { region: "Asia Pacific", revenue: "$74,980", status: "info" as const },
  { region: "Latin America", revenue: "$31,120", status: "error" as const },
];

const meta = preview.meta({
  title: "ui/Table",
  component: Table,
});

export const Default = meta.story({
  render: () => (
    <Table className="w-[32rem]">
      <TableCaption>Revenue by region</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Region</TableHead>
          <TableHead className="text-right">Revenue</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.region}>
            <TableCell className="font-medium">{row.region}</TableCell>
            <TableCell className="text-right">{row.revenue}</TableCell>
            <TableCell>
              <StatusBadge status={row.status} className="capitalize">
                {row.status}
              </StatusBadge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("row")).toHaveLength(rows.length + 1);
    await expect(canvas.getByRole("columnheader", { name: "Revenue" })).toBeVisible();
  },
});
