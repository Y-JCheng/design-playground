import { SearchIcon } from "lucide-react";
import { expect, userEvent, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "./combobox";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "./input-otp";
import { ComboboxInput } from "@/design-system/components/ComboboxInput";
import { Slider } from "@/design-system/components/Slider";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

const meta = preview.meta({ title: "ui/Inputs extra" });

const models = ["Churn", "Revenue", "Retention"];

export const ComboboxDefault = meta.story({
  name: "Combobox",
  render: () => (
    <Combobox items={models}>
      <ComboboxInput placeholder="Pick a model" className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No match</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByPlaceholderText("Pick a model"));
    const body = canvasElement.ownerDocument.body;
    await waitFor(() => expect(body).toHaveTextContent("Retention"));
  },
});

export const InputGroupDefault = meta.story({
  name: "InputGroup",
  render: () => (
    <InputGroup className="w-72">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput placeholder="Search models" />
    </InputGroup>
  ),
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByPlaceholderText("Search models"), "churn");
    await expect(canvas.getByPlaceholderText("Search models")).toHaveValue("churn");
  },
});

export const InputOTPDefault = meta.story({
  name: "InputOTP",
  render: () => (
    <InputOTP maxLength={4} aria-label="Verification code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox");
    await userEvent.type(input, "1234");
    await expect(input).toHaveValue("1234");
  },
});

export const SliderDefault = meta.story({
  name: "Slider",
  render: () => <Slider aria-label="Volume" defaultValue={[40]} className="w-64" />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("slider")).toHaveValue("40");
  },
});

export const ToggleGroupDefault = meta.story({
  name: "ToggleGroup",
  render: () => (
    <ToggleGroup defaultValue={["day"]}>
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvas }) => {
    const week = canvas.getByRole("button", { name: "Week" });
    await userEvent.click(week);
    await waitFor(() => expect(week).toHaveAttribute("aria-pressed", "true"));
  },
});
