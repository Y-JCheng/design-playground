import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectItem, SelectValue } from "@/components/ui/select";
import { Popover, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { contrast, over, pixel } from "../theme/contrast";
import { Button } from "./Button";
import { DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioItem } from "./DropdownMenu";
import { PopoverContent } from "./PopoverContent";
import { SelectContent } from "./SelectContent";
import { SelectTrigger } from "./SelectTrigger";

const meta = preview.meta({
  component: DropdownMenuItem,
  parameters: { layout: "centered" },
});

const css = (el: Element) => getComputedStyle(el);
const find = async <T extends Element>(sel: string): Promise<T> => {
  let el: T | null = null;
  await waitFor(() => {
    el = document.querySelector<T>(sel);
    expect(el).not.toBeNull();
  });
  return el!;
};

const menu = () => (
  <DropdownMenu defaultOpen>
    <DropdownMenuTrigger render={<Button variant="secondary" />}>View</DropdownMenuTrigger>
    <DropdownMenuContent className="w-48">
      <DropdownMenuGroup>
        <DropdownMenuLabel>Columns</DropdownMenuLabel>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuCheckboxItem defaultChecked>Status</DropdownMenuCheckboxItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup defaultValue="week">
        <DropdownMenuRadioItem value="week">Week</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
);

async function expectMenu() {
  const content = await find<HTMLElement>('[data-slot="dropdown-menu-content"]');
  // floating panel: 12px radius, opaque (no glass on menus)
  await expect(parseFloat(css(content).borderTopLeftRadius)).toBe(12);
  await expect(pixel(css(content).backgroundColor)[3]).toBe(1);
  await expect(css(content).backdropFilter).toBe("none");
  const surface = pixel(css(content).backgroundColor);

  const plain = content.querySelector<HTMLElement>('[data-slot="dropdown-menu-item"]')!;
  const checked = content.querySelector<HTMLElement>('[data-slot="dropdown-menu-checkbox-item"]')!;
  for (const row of [plain, checked]) {
    row.style.transition = "none";
    // 32px rows, 8px radius = 12px − 4px padding (nested-corner rule)
    await expect(row.offsetHeight).toBe(32);
    await expect(parseFloat(css(row).borderTopLeftRadius)).toBe(8);
  }

  const problems: string[] = [];
  const check = (name: string, row: HTMLElement) => {
    const c = contrast(over(pixel(css(row).backgroundColor), surface), pixel(css(row).color));
    if (c < 4.5) problems.push(`${name} ${c.toFixed(2)}`);
  };
  check("rest", plain);
  // checked rows carry the soft info tint, plain rows none
  await expect(pixel(css(plain).backgroundColor)).toEqual(surface);
  await expect(css(checked).backgroundColor).not.toBe(css(plain).backgroundColor);
  check("checked", checked);
  // hover / keyboard highlight mixes ink into the row and darkens it away from the surface
  for (const [name, row] of [["highlight", plain], ["highlight checked", checked]] as const) {
    const before = css(row).backgroundColor;
    row.setAttribute("data-highlighted", "");
    await expect(css(row).backgroundColor).not.toBe(before);
    check(name, row);
    row.removeAttribute("data-highlighted");
  }
  if (problems.length) throw new Error("Menu row contrast → " + problems.join(", "));
}

export const Rows = meta.story({
  render: menu,
  play: async () => expectMenu(),
});

export const RowsDark = meta.story({
  globals: { theme: "dark" },
  render: menu,
  play: async () => expectMenu(),
});

export const PopoverPanel = meta.story({
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger render={<Button variant="secondary" />}>Details</PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Model details</PopoverTitle>
          <PopoverDescription>Trained last week.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
  play: async () => {
    const el = await find<HTMLElement>('[data-slot="popover-content"]');
    await expect(parseFloat(css(el).borderTopLeftRadius)).toBe(12);
    await expect(parseFloat(css(el).paddingTop)).toBe(12);
    await expect(pixel(css(el).backgroundColor)[3]).toBe(1);
    await expect(css(el).backdropFilter).toBe("none");
  },
});

// The list opens right below the trigger and never covers it (shadcn's default lines the selected item up with the trigger).
export const SelectOpensBelowTrigger = meta.story({
  render: () => (
    <div className="h-72 w-64 pt-4">
      <Select defaultValue="pro">
        <SelectTrigger aria-label="Plan">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
          <SelectItem value="team">Team</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Plan" });
    await userEvent.click(trigger);
    const list = await find<HTMLElement>('[data-slot="select-content"]');
    await waitFor(() => expect(list.getBoundingClientRect().top).toBeGreaterThanOrEqual(trigger.getBoundingClientRect().bottom));
    await expect(list.getBoundingClientRect().top - trigger.getBoundingClientRect().bottom).toBeLessThanOrEqual(8);
  },
});
