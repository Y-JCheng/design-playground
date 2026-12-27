import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { FIELD_SIZE_SPECS } from "./field-states";
import { TreeSelect, type TreeSelectNode } from "./TreeSelect";

const NODES: TreeSelectNode[] = [
  {
    value: "asia",
    label: "Asia",
    children: [
      { value: "east", label: "East Asia", children: [{ value: "jp", label: "Japan" }, { value: "tw", label: "Taiwan" }, { value: "kr", label: "Korea" }] },
      { value: "sea", label: "Southeast Asia", children: [{ value: "vn", label: "Vietnam" }, { value: "th", label: "Thailand" }] },
    ],
  },
  { value: "europe", label: "Europe", children: [{ value: "fr", label: "France" }, { value: "de", label: "Germany" }] },
  { value: "other", label: "Other" },
];

const meta = preview.meta({
  component: TreeSelect,
  args: { nodes: NODES, "aria-label": "Regions", placeholder: "Pick regions", onValueChange: fn() },
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="h-96 w-72"><Story /></div>],
});

const rows = () => screen.getAllByRole("treeitem").map((r) => r.querySelector("span.truncate")!.textContent);
const item = (name: string) => screen.getByRole("treeitem", { name: new RegExp(`^(Expand |Collapse )?${name}$`) });
const openTree = async (canvas: { getByRole: (role: string, options: { name: string | RegExp }) => HTMLElement }, userEvent: { click: (e: Element) => Promise<void> }) => {
  await userEvent.click(canvas.getByRole("button", { name: /^Regions/ }));
  await screen.findByRole("tree");
};

// Branches start closed; the chevron opens them; ticking a leaf leaves its ancestors indeterminate.
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await expect(rows()).toEqual(["Asia", "Europe", "Other"]);
    await userEvent.click(screen.getByRole("button", { name: "Expand Asia" }));
    await expect(rows()).toEqual(["Asia", "East Asia", "Southeast Asia", "Europe", "Other"]);
    await userEvent.click(screen.getByRole("button", { name: "Expand East Asia" }));
    await userEvent.click(item("Japan"));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["jp"]);
    await expect(item("Japan")).toHaveAttribute("aria-checked", "true");
    await expect(item("East Asia")).toHaveAttribute("aria-checked", "mixed");
    await expect(item("Asia")).toHaveAttribute("aria-checked", "mixed");
    await expect(item("Europe")).toHaveAttribute("aria-checked", "false");
    await expect(screen.getByRole("tree")).toHaveAttribute("aria-multiselectable", "true");
  },
});

// Ticking a branch ticks every leaf under it (and nothing else); ticking it again clears them.
export const BranchSelectsLeaves = meta.story({
  args: { defaultExpanded: "all" },
  play: async ({ args, canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await userEvent.click(item("Asia"));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["jp", "tw", "kr", "vn", "th"]);
    await expect(item("Asia")).toHaveAttribute("aria-checked", "true");
    await expect(item("East Asia")).toHaveAttribute("aria-checked", "true");
    await expect(item("Europe")).toHaveAttribute("aria-checked", "false");
    await userEvent.click(item("East Asia"));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["vn", "th"]);
    await expect(item("Asia")).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(item("Asia")); // mixed → all
    await expect(item("Asia")).toHaveAttribute("aria-checked", "true");
    await userEvent.click(item("Asia")); // all → none
    await expect(args.onValueChange).toHaveBeenLastCalledWith([]);
  },
});

// The field shows what is selected, collapsing past two into "+N"; the ancestors of a selected leaf start open.
export const SummaryAndExpandedSelection = meta.story({
  args: { defaultValue: ["jp", "fr", "de"] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: /^Regions/ })).toHaveTextContent("Japan, France +1");
    await openTree(canvas, userEvent);
    await expect(rows()).toEqual(["Asia", "East Asia", "Japan", "Taiwan", "Korea", "Southeast Asia", "Europe", "France", "Germany", "Other"]);
  },
});

// single mode: a branch only expands; a leaf is chosen, closes the list and fills the field.
export const Single = meta.story({
  args: { mode: "single", placeholder: "Pick a country" },
  play: async ({ args, canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await expect(screen.queryAllByRole("checkbox")).toHaveLength(0);
    await userEvent.click(item("Europe"));
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await expect(rows()).toEqual(["Asia", "Europe", "France", "Germany", "Other"]);
    await userEvent.click(item("Germany"));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["de"]);
    await waitFor(() => expect(screen.queryByRole("tree")).toBeNull());
    await expect(canvas.getByRole("button", { name: /^Regions/ })).toHaveTextContent("Germany");
  },
});

// WAI-ARIA tree keys: arrows move, → opens / enters, ← closes / goes to the parent, Enter selects.
export const Keyboard = meta.story({
  args: { searchable: false }, // without the search field the first row takes focus on open
  play: async ({ args, canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await waitFor(() => expect(document.activeElement).toBe(item("Asia")));
    await userEvent.keyboard("{ArrowRight}");
    await expect(item("Asia")).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{ArrowRight}"); // into the branch
    await waitFor(() => expect(document.activeElement).toBe(item("East Asia")));
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.activeElement).toBe(item("Southeast Asia")));
    await userEvent.keyboard("{ArrowLeft}"); // closed already → to the parent
    await waitFor(() => expect(document.activeElement).toBe(item("Asia")));
    await userEvent.keyboard("{ArrowLeft}"); // collapse
    await expect(item("Asia")).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{End}");
    await waitFor(() => expect(document.activeElement).toBe(item("Other")));
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["other"]);
    await userEvent.keyboard("{Home}");
    await waitFor(() => expect(document.activeElement).toBe(item("Asia")));
    await userEvent.keyboard(" ");
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["other", "jp", "tw", "kr", "vn", "th"]);
  },
});

// Rows and chevrons are ≥24px targets (WCAG 2.2 AA 2.5.8), and the trigger has the field height.
export const Targets = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("button", { name: /^Regions/ }).getBoundingClientRect().height).toBe(FIELD_SIZE_SPECS.md.height);
    await openTree(canvas, userEvent);
    // offset sizes, not bounding boxes: the panel is still scaling in (zoom-in-95) when it appears
    await expect(item("Asia").offsetHeight).toBeGreaterThanOrEqual(24);
    const chevron = screen.getByRole("button", { name: "Expand Asia" });
    await expect(Math.min(chevron.offsetWidth, chevron.offsetHeight)).toBeGreaterThanOrEqual(24);
  },
});

export const Invalid = meta.story({
  args: { "aria-invalid": true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: /^Regions/ })).toHaveAttribute("aria-invalid", "true");
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: /^Regions/ })).toBeDisabled();
  },
});

const search = () => screen.getByRole("textbox", { name: "Search Regions" });

// Searchable (default): the search field takes focus on open; typing keeps matches with their ancestors, opened.
export const Search = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await waitFor(() => expect(search()).toHaveFocus());
    await userEvent.type(search(), "JAP");
    await expect(rows()).toEqual(["Asia", "East Asia", "Japan"]);
    await expect(item("Asia")).toHaveAttribute("aria-expanded", "true");
    await expect(screen.getByRole("treeitem", { name: "Japan" }).querySelector("strong")).toHaveTextContent("Jap");
    await userEvent.clear(search());
    await expect(rows()).toEqual(["Asia", "Europe", "Other"]); // back to the branches as they were
  },
});

// A row that matches itself shows everything below it.
export const SearchBranchShowsChildren = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await userEvent.type(search(), "southeast");
    await expect(rows()).toEqual(["Asia", "Southeast Asia", "Vietnam", "Thailand"]);
  },
});

// Ticking a branch while searching ticks only the leaves that are showing.
export const SearchTicksVisibleLeaves = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await userEvent.type(search(), "an"); // Japan and Taiwan (under East Asia), Thailand, Germany; not Korea
    await userEvent.click(item("East Asia"));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["jp", "tw"]);
    await expect(item("East Asia")).toHaveAttribute("aria-checked", "true");
    await userEvent.clear(search());
    await expect(item("Asia")).toHaveAttribute("aria-checked", "mixed"); // Korea and the rest are not ticked
  },
});

export const SearchNoMatch = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await userEvent.type(search(), "zzz");
    await expect(screen.queryAllByRole("treeitem")).toHaveLength(0);
    await expect(screen.getByText("No match for “zzz”")).toBeVisible();
  },
});

// ↓ goes from the field into the list, ↑ on the first row comes back; Escape clears the text, then closes.
export const SearchKeyboard = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await waitFor(() => expect(search()).toHaveFocus());
    await userEvent.keyboard("eur");
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(document.activeElement).toBe(item("Europe")));
    await userEvent.keyboard("{ArrowUp}");
    await waitFor(() => expect(search()).toHaveFocus());
    await userEvent.keyboard("{Escape}");
    await expect(search()).toHaveValue("");
    await expect(screen.getByRole("tree")).toBeVisible(); // still open
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("tree")).toBeNull());
  },
});

// Closing clears the search, so the next open starts from the full tree.
export const SearchClearsOnClose = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await userEvent.type(search(), "fra");
    await userEvent.keyboard("{Escape}{Escape}");
    await waitFor(() => expect(screen.queryByRole("tree")).toBeNull());
    await openTree(canvas, userEvent);
    await expect(search()).toHaveValue("");
    await expect(rows()).toEqual(["Asia", "Europe", "Other"]);
  },
});

export const NotSearchable = meta.story({
  args: { searchable: false },
  play: async ({ canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await expect(screen.queryByRole("textbox")).toBeNull();
  },
});

export const SearchDark = meta.story({
  globals: { theme: "dark" },
  play: async ({ canvas, userEvent }) => {
    await openTree(canvas, userEvent);
    await userEvent.type(search(), "ger");
    await expect(rows()).toEqual(["Europe", "Germany"]);
  },
});
