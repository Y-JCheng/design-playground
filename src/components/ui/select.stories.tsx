import { expect, within } from "storybook/test";
import preview from "../../../.storybook/preview";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";

const metrics = [
  { value: "revenue", label: "Revenue" },
  { value: "users", label: "Active users" },
  { value: "churn", label: "Churn" },
];

const meta = preview.meta({ component: Select });

export const Default = meta.story({
  render: () => (
    <Select defaultValue="revenue" items={metrics}>
      <SelectTrigger className="w-48" aria-label="Metric">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="revenue">Revenue</SelectItem>
        <SelectItem value="users">Active users</SelectItem>
        <SelectItem value="churn">Churn</SelectItem>
      </SelectContent>
    </Select>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Metric" }));
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await body.findByRole("option", { name: "Churn" }));
    await expect(canvas.getByRole("combobox", { name: "Metric" })).toHaveTextContent("Churn");
  },
});
