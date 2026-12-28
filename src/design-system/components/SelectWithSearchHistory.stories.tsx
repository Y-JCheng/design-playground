import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { SelectWithSearchHistory } from "./SelectWithSearchHistory";

const OPTIONS = ["Acme", "Globex", "Initech", "Umbrella", "Hooli", "Stark", "Wayne", "Wonka"].map((label) => ({ value: label.toLowerCase(), label }));
const KEY = "story-search-history";

const meta = preview.meta({
  component: SelectWithSearchHistory,
  args: { options: OPTIONS, storageKey: KEY, "aria-label": "Customer", placeholder: "Find a customer", onValueChange: fn() },
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="h-96 w-72"><Story /></div>],
  beforeEach: () => {
    localStorage.removeItem(KEY);
    return () => localStorage.removeItem(KEY);
  },
});

const labels = () => screen.getAllByRole("option").map((o) => o.textContent);

// A picked option floats to the top next time, with a history icon, newest first.
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Customer" });
    await userEvent.click(input);
    await userEvent.click(await screen.findByRole("option", { name: "Hooli" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith("hooli");
    await expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual(["hooli"]);
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    await userEvent.click(canvas.getByRole("button", { name: "Show options" }));
    await waitFor(() => expect(labels()[0]).toBe("Hooli"));
    await expect(screen.getAllByLabelText("Recent")).toHaveLength(1);
    await userEvent.click(screen.getByRole("option", { name: "Wonka" }));
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
    await userEvent.click(canvas.getByRole("button", { name: "Show options" }));
    await waitFor(() => expect(labels().slice(0, 2)).toEqual(["Wonka", "Hooli"]));
  },
});

// At most maxHistory recent choices are kept, and a repeat moves to the front instead of duplicating.
export const HistoryLimit = meta.story({
  args: { maxHistory: 2 },
  play: async ({ canvas, userEvent }) => {
    for (const name of ["Acme", "Globex", "Initech", "Globex"]) {
      // picking closes the list; wait for that, then reopen it
      await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull());
      await userEvent.click(canvas.getByRole("button", { name: "Show options" }));
      // a recent option's name carries its history icon label ("Recent Globex")
      await userEvent.click(await screen.findByRole("option", { name: new RegExp(`${name}$`) }));
    }
    await expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual(["globex", "initech"]);
  },
});

export const ClearHistory = meta.story({
  beforeEach: () => {
    localStorage.setItem(KEY, JSON.stringify(["acme", "stark"]));
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show options" }));
    await waitFor(() => expect(labels().slice(0, 2)).toEqual(["Acme", "Stark"]));
    await userEvent.click(await screen.findByRole("button", { name: "Clear history" }));
    await expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual([]);
    await waitFor(() => expect(screen.queryByRole("button", { name: "Clear history" })).toBeNull());
    await expect(labels()[0]).toBe("Acme");
    await expect(screen.queryAllByLabelText("Recent")).toHaveLength(0);
  },
});

export const NoHistoryNoClear = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show options" }));
    await screen.findByRole("option", { name: "Acme" });
    await expect(screen.queryByRole("button", { name: "Clear history" })).toBeNull();
  },
});

export const Filtering = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Customer" }), "w");
    await waitFor(() => expect(labels()).toEqual(["Wayne", "Wonka"]));
  },
});
