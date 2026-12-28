import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Checkbox } from "./checkbox";
import { Label } from "./label";
import { RadioGroup, RadioGroupItem } from "./radio-group";
import { Switch } from "./switch";

const meta = preview.meta({ component: Checkbox });

export const Default = meta.story({
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Include forecast</Label>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const box = canvas.getByRole("checkbox", { name: "Include forecast" });
    await expect(box).not.toBeChecked();
    await userEvent.click(box);
    await expect(box).toBeChecked();
  },
});

export const Checked = meta.story({ args: { defaultChecked: true, "aria-label": "Checked option" } });
export const Disabled = meta.story({ args: { disabled: true, "aria-label": "Disabled option" } });

export const SwitchControl = meta.story({
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="ai" />
      <Label htmlFor="ai">AI insights</Label>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "AI insights" });
    await expect(toggle).not.toBeChecked();
    await userEvent.click(toggle);
    await expect(toggle).toBeChecked();
  },
});

export const RadioGroupControl = meta.story({
  render: () => (
    <RadioGroup defaultValue="week" aria-label="Range">
      {["day", "week", "month"].map((value) => (
        <div key={value} className="flex items-center gap-2">
          <RadioGroupItem
            value={value}
            id={`r-${value}`}
            aria-label={value[0].toUpperCase() + value.slice(1)}
          />
          <Label htmlFor={`r-${value}`} className="capitalize">
            {value}
          </Label>
        </div>
      ))}
    </RadioGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("radio", { name: "Week" })).toBeChecked();
    await userEvent.click(canvas.getByRole("radio", { name: "Month" }));
    await expect(canvas.getByRole("radio", { name: "Month" })).toBeChecked();
  },
});
