import type { ReactNode } from "react";
import { expect, screen, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Combobox, ComboboxEmpty, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Select, SelectItem, SelectValue } from "@/components/ui/select";
import { Autocomplete } from "./Autocomplete";
import { ComboboxContent } from "./ComboboxContent";
import { ComboboxInput } from "./ComboboxInput";
import type { DropdownWidth } from "./dropdown-width";
import { MultiSelect } from "./MultiSelect";
import { SelectContent } from "./SelectContent";
import { SelectTrigger } from "./SelectTrigger";
import { SelectWithSearchHistory } from "./SelectWithSearchHistory";
import { TreeSelect } from "./TreeSelect";

// Every field's dropdown is as wide as the field by default; `content` fits the longest option instead.
// The fields are 160px wide and one option is much longer than that.
const LONG = "Enterprise annual contract (custom)";
const OPTIONS = ["Free", "Pro", LONG];
const OBJECTS = OPTIONS.map((label) => ({ value: label, label }));
const TREE = [{ value: "plans", label: "Plans", children: OPTIONS.map((label) => ({ value: label, label })) }];

const meta = preview.meta({
  parameters: { layout: "padded" },
});

const FIELD = "w-40";

type Canvas = { getByRole: (role: string, options: { name: string | RegExp }) => HTMLElement };
type User = { click: (el: Element) => Promise<void>; type: (el: Element, text: string) => Promise<void> };

type Kind = {
  name: string;
  /** The field the dropdown opens from, and how to open it. */
  field: (width: DropdownWidth) => ReactNode;
  open: (canvas: Canvas, user: User) => Promise<void>;
  trigger: (canvas: Canvas) => HTMLElement;
  popup: string;
};

const kinds: Kind[] = [
  {
    name: "Select",
    field: (width) => (
      <Select defaultValue="Pro">
        <SelectTrigger aria-label="Plan" className={FIELD}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent width={width}>
          {OPTIONS.map((o) => (
            <SelectItem key={o} value={o}>
              {o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    ),
    trigger: (c) => c.getByRole("combobox", { name: "Plan" }),
    open: async (c, user) => user.click(c.getByRole("combobox", { name: "Plan" })),
    popup: '[data-slot="select-content"]',
  },
  {
    name: "Combobox",
    field: (width) => (
      <Combobox items={OPTIONS}>
        <ComboboxInput aria-label="Plan" className={FIELD} />
        <ComboboxContent width={width}>
          <ComboboxEmpty>No match</ComboboxEmpty>
          <ComboboxList>{(o: string) => <ComboboxItem key={o} value={o}>{o}</ComboboxItem>}</ComboboxList>
        </ComboboxContent>
      </Combobox>
    ),
    trigger: (c) => c.getByRole("combobox", { name: "Plan" }).closest<HTMLElement>('[data-slot="input-group"]')!,
    open: async (c, user) => user.click(c.getByRole("combobox", { name: "Plan" })),
    popup: '[data-slot="combobox-content"]',
  },
  {
    name: "MultiSelect",
    field: (width) => <MultiSelect className={FIELD} options={OBJECTS} aria-label="Plan" dropdownWidth={width} />,
    trigger: (c) => c.getByRole("combobox", { name: "Plan" }).closest<HTMLElement>('[data-slot="combobox-chips"]')!,
    open: async (c, user) => user.click(c.getByRole("combobox", { name: "Plan" })),
    popup: '[data-slot="combobox-content"]',
  },
  {
    name: "SelectWithSearchHistory",
    field: (width) => <SelectWithSearchHistory className={FIELD} storageKey="story-dropdown-width" options={OBJECTS} aria-label="Plan" dropdownWidth={width} />,
    trigger: (c) => c.getByRole("combobox", { name: "Plan" }).closest<HTMLElement>('[data-slot="input-group"]')!,
    open: async (c, user) => user.click(c.getByRole("combobox", { name: "Plan" })),
    popup: '[data-slot="combobox-content"]',
  },
  {
    name: "Autocomplete",
    field: (width) => <Autocomplete className={FIELD} options={OPTIONS} aria-label="Plan" dropdownWidth={width} />,
    trigger: (c) => c.getByRole("combobox", { name: "Plan" }),
    // suggestions appear as you type
    open: async (c, user) => user.type(c.getByRole("combobox", { name: "Plan" }), "e"),
    popup: '[data-slot="autocomplete-content"]',
  },
  {
    name: "TreeSelect",
    field: (width) => <TreeSelect className={FIELD} nodes={TREE} aria-label="Plan" dropdownWidth={width} defaultExpanded="all" />,
    trigger: (c) => c.getByRole("button", { name: /^Plan/ }),
    open: async (c, user) => user.click(c.getByRole("button", { name: /^Plan/ })),
    popup: '[data-slot="popover-content"]',
  },
];

// offset sizes, not bounding boxes: a popup is still scaling in (zoom-in-95) when it appears
const widthOf = (el: Element) => (el as HTMLElement).offsetWidth;
async function openAndMeasure(kind: Kind, canvas: Canvas, user: User) {
  await kind.open(canvas, user);
  const popup = await waitFor(() => {
    const el = document.querySelector(kind.popup);
    expect(el).not.toBeNull();
    expect(widthOf(el!)).toBeGreaterThan(0); // it can exist a frame before it is laid out (this was the flaky 0)
    return el!;
  });
  await screen.findAllByText(LONG);
  // the positioner is not scaled by the open animation, so its left edge is the list's real start
  const fieldEl = kind.trigger(canvas);
  const anchorEl = fieldEl.closest('[data-slot="input-group"]') ?? fieldEl;
  const left = { field: anchorEl.getBoundingClientRect().left, popup: (popup.parentElement ?? popup).getBoundingClientRect().left };
  return { field: widthOf(fieldEl), popup: widthOf(popup), left };
}

// default: the list is exactly as wide as the field
const matchesField = (kind: Kind) => ({
    name: `${kind.name} · default matches the field`,
    render: () => <div className="h-72">{kind.field("anchor")}</div>,
    play: async ({ canvas, userEvent }: { canvas: Canvas; userEvent: User }) => {
      const { field, popup } = await openAndMeasure(kind, canvas, userEvent);
      await expect(field).toBe(160);
      await expect(popup).toBe(field);
    },
});

// content: as wide as the longest option, and wider than the narrow field
const fitsContent = (kind: Kind) => ({
    name: `${kind.name} · content fits the longest option`,
    // pl-8: keep the field off the viewport edge, where collision padding (5px) would shift any list
    render: () => <div className="h-72 pl-8">{kind.field("content")}</div>,
    play: async ({ canvas, userEvent }: { canvas: Canvas; userEvent: User }) => {
      const { field, popup, left } = await openAndMeasure(kind, canvas, userEvent);
      await expect(popup).toBeGreaterThan(field);
      // a wider list still starts at the field's start edge and grows away from it
      await expect(Math.abs(left.popup - left.field)).toBeLessThanOrEqual(1);
      const longest = screen.getAllByText(LONG).map((el) => el.scrollWidth).reduce((a, b) => Math.max(a, b), 0);
      await expect(popup).toBeGreaterThanOrEqual(longest);
    },
});

export const SelectDefault = meta.story(matchesField(kinds[0]));
export const SelectContentWidth = meta.story(fitsContent(kinds[0]));
export const ComboboxDefault = meta.story(matchesField(kinds[1]));
export const ComboboxContentWidth = meta.story(fitsContent(kinds[1]));
export const MultiSelectDefault = meta.story(matchesField(kinds[2]));
export const MultiSelectContentWidth = meta.story(fitsContent(kinds[2]));
export const SearchHistoryDefault = meta.story(matchesField(kinds[3]));
export const SearchHistoryContentWidth = meta.story(fitsContent(kinds[3]));
export const AutocompleteDefault = meta.story(matchesField(kinds[4]));
export const AutocompleteContentWidth = meta.story(fitsContent(kinds[4]));
export const TreeSelectDefault = meta.story(matchesField(kinds[5]));
export const TreeSelectContentWidth = meta.story(fitsContent(kinds[5]));
