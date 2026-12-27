import { expect, fn, waitFor, within } from "storybook/test";
import preview from "../../../.storybook/preview";
import { NotificationHost } from "./Notification";
import { Widget } from "./Widget";
import { WidgetBoard } from "./WidgetGuide";

const content = (
  <>
    <p className="text-subtitle2">Revenue</p>
    <p className="text-h5">$74.2k</p>
    <p className="text-body2 text-text-secondary">+9.1% vs last month</p>
  </>
);

const meta = preview.meta({
  component: Widget,
  parameters: { layout: "padded" },
  decorators: [
    (Story) => (
      <div className="bg-bg-canvas p-6">
        <div className="max-w-xs">
          <Story />
        </div>
      </div>
    ),
  ],
  args: { label: "Revenue", children: content },
});

// Tailwind v4 lifts with the `translate` property, not `transform`
const lifted = (el: Element) => parseFloat(getComputedStyle(el).translate.split(" ")[1] ?? "0");
const shadow = (el: Element) => getComputedStyle(el).boxShadow;
const seconds = (el: Element) => parseFloat(getComputedStyle(el).transitionDuration.split(",")[0]);

// not a control: no role beyond the named group, nothing to click
export const Tile = meta.story({
  play: async ({ canvas }) => {
    const w = canvas.getByRole("group", { name: "Revenue" });
    await expect(w).toHaveAttribute("data-slot", "widget");
    await expect(canvas.queryByRole("toolbar")).toBeNull();
    await expect(canvas.queryByRole("button")).toBeNull();
    await expect(lifted(w)).toBe(0);
    await expect(shadow(w)).toBe("none");
  },
});

// 1px up, a shadow, and slow: 400ms
export const HoverLift = meta.story({
  play: async ({ canvas }) => {
    const w = canvas.getByRole("group", { name: "Revenue" });
    await expect(seconds(w)).toBeCloseTo(0.4, 2);
    w.setAttribute("data-state", "hover");
    await waitFor(() => expect(lifted(w)).toBe(-1));
    await waitFor(() => expect(shadow(w)).not.toBe("none"));
    w.removeAttribute("data-state");
    await waitFor(() => expect(lifted(w)).toBe(0));
    await waitFor(() => expect(shadow(w)).toBe("none"));
  },
});

export const EditToolbar = meta.story({
  args: { editing: true, onEdit: fn(), onMove: fn(), onRemove: fn() },
  play: async ({ canvas, args, userEvent }) => {
    const w = canvas.getByRole("group", { name: "Revenue" });
    const bar = canvas.getByRole("toolbar", { name: "Revenue actions" });
    // hidden until you point at the tile, yet in the DOM and the tab order
    await expect(getComputedStyle(bar).opacity).toBe("0");
    w.setAttribute("data-state", "hover");
    await waitFor(() => expect(getComputedStyle(bar).opacity).toBe("1"));

    // the toolbar sits at the top right
    const wr = w.getBoundingClientRect();
    const br = bar.getBoundingClientRect();
    await expect(Math.round(wr.right - br.right)).toBe(8);
    await expect(Math.round(br.top - wr.top)).toBe(8);

    await userEvent.click(canvas.getByRole("button", { name: "Edit Revenue" }));
    await expect(args.onEdit).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByRole("button", { name: "Remove Revenue" }));
    await expect(args.onRemove).toHaveBeenCalledTimes(1);
  },
});

// focus reveals the toolbar and lifts the tile: hover is never the only way
export const FocusReveals = meta.story({
  args: { editing: true, onEdit: fn(), onMove: fn(), onRemove: fn() },
  play: async ({ canvas, userEvent }) => {
    const bar = canvas.getByRole("toolbar", { name: "Revenue actions" });
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Edit Revenue" })).toHaveFocus();
    await waitFor(() => expect(getComputedStyle(bar).opacity).toBe("1"));
    await waitFor(() => expect(lifted(canvas.getByRole("group", { name: "Revenue" }))).toBe(-1));
  },
});

// drag needs a non-drag alternative: the arrow keys on Move
export const MoveWithKeys = meta.story({
  args: { editing: true, onMove: fn() },
  play: async ({ canvas, args, userEvent }) => {
    await userEvent.tab();
    const move = canvas.getByRole("button", { name: "Move Revenue" });
    await expect(move).toHaveFocus();
    await expect(move.getAttribute("aria-keyshortcuts")).toContain("ArrowRight");
    await userEvent.keyboard("{ArrowRight}");
    await expect(args.onMove).toHaveBeenLastCalledWith("next");
    await userEvent.keyboard("{ArrowLeft}");
    await expect(args.onMove).toHaveBeenLastCalledWith("previous");
  },
});

export const Board = meta.story({
  decorators: [
    (Story) => (
      <div className="w-[56rem]">
        <Story />
        <NotificationHost />
      </div>
    ),
  ],
  render: () => <WidgetBoard />,
  play: async ({ canvas, userEvent }) => {
    const names = () => canvas.getAllByRole("group").map((g) => g.getAttribute("aria-label"));
    await expect(names()).toEqual(["Revenue", "Active accounts", "Churn", "Trial to paid"]);

    // arrow keys reorder
    canvas.getByRole("button", { name: "Move Revenue" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(names()).toEqual(["Active accounts", "Revenue", "Churn", "Trial to paid"]);

    // remove, then undo puts it back in the same place
    await userEvent.click(canvas.getByRole("button", { name: "Remove Churn" }));
    await expect(names()).toEqual(["Active accounts", "Revenue", "Trial to paid"]);
    await userEvent.click(await within(document.body).findByRole("button", { name: "Undo" }));
    await expect(names()).toEqual(["Active accounts", "Revenue", "Churn", "Trial to paid"]);

    // turning edit mode off removes every toolbar
    await userEvent.click(canvas.getByRole("switch", { name: "Edit layout" }));
    await expect(canvas.queryAllByRole("toolbar")).toHaveLength(0);
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
  args: { editing: true, onEdit: fn(), onRemove: fn() },
  play: async ({ canvas }) => {
    const w = canvas.getByRole("group", { name: "Revenue" });
    const rest = getComputedStyle(w).backgroundColor;
    w.setAttribute("data-state", "hover");
    await waitFor(() => expect(lifted(w)).toBe(-1));
    // a shadow barely shows on navy, so the lifted tile is also lighter
    await waitFor(() => expect(getComputedStyle(w).backgroundColor).not.toBe(rest));
  },
});
