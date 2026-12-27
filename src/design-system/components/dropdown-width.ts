/**
 * How wide the list of a field's dropdown is (Select, Combobox, MultiSelect, Autocomplete,
 * SelectWithSearchHistory, TreeSelect):
 *
 *   anchor   (default) exactly the width of the field it opens from, so the list lines up with it.
 *            Long options wrap or truncate instead of widening the list.
 *   content  as wide as the longest option, never narrower than the field and never wider than the
 *            space left on screen. For narrow fields holding long options (a 160px filter with
 *            "Enterprise annual contract").
 *
 * `--anchor-width` and `--available-width` are set by the Base UI positioner.
 */
export type DropdownWidth = "anchor" | "content";

export const dropdownWidthClasses: Record<DropdownWidth, string> = {
  anchor: "w-(--anchor-width) min-w-(--anchor-width)",
  content: "w-max min-w-(--anchor-width) max-w-(--available-width)",
};
