import { useState } from "react";
import { Autocomplete } from "@/design-system/components/Autocomplete";
import { FIELD_SIZES } from "@/design-system/components/field-states";
import { MULTI_SELECT_SIZES, MultiSelect } from "@/design-system/components/MultiSelect";
import { SelectWithSearchHistory } from "@/design-system/components/SelectWithSearchHistory";
import { TreeSelect, type TreeSelectNode } from "@/design-system/components/TreeSelect";
import { DemoRow, DemoSection, SizeGuide } from "../Demo";
import { FIELD_GUIDE, MULTI_SELECT_GUIDE, BASIS_FIELD } from "../size-guidance";
import { Field } from "@/design-system/components/Label";

const METRICS = ["Churn", "Revenue", "Retention", "Activation", "Expansion", "Referral", "Net new MRR", "Support tickets"].map((label) => ({
  value: label.toLowerCase(),
  label,
}));
const CUSTOMERS = ["Acme", "Globex", "Initech", "Umbrella", "Hooli", "Stark Industries", "Wayne Enterprises", "Wonka"].map((label) => ({
  value: label.toLowerCase(),
  label,
}));
const TAGS = ["feature", "fix", "docs", "design", "deploy", "data", "dashboard"];
const REGIONS: TreeSelectNode[] = [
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

export function MultiSelectPanel() {
  const [picked, setPicked] = useState<string[]>(["churn", "revenue", "retention"]);
  return (
    <>
      <SizeGuide rows={MULTI_SELECT_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="When to use" description="Several answers from a long list. Short fixed list with one answer: Select. One answer from a long list: Combobox. Several answers: MultiSelect. Free text with hints: Autocomplete. Hierarchical data: TreeSelect.">
        <MultiSelect className="w-80" options={METRICS} aria-label="Metrics" placeholder="Pick metrics" />
      </DemoSection>
      <DemoSection label="Visible chips" description="Chips beyond maxVisible (default 2) collapse into +N, so the field stays one line. Hover +N for the names; maxVisible={Infinity} shows them all.">
        <div className="grid w-80 gap-3">
          <MultiSelect options={METRICS} aria-label="Default, 2 visible" value={picked} onValueChange={setPicked} />
          <MultiSelect options={METRICS} aria-label="One visible" maxVisible={1} defaultValue={["churn", "revenue", "retention"]} />
          <MultiSelect options={METRICS} aria-label="All visible" maxVisible={Infinity} defaultValue={["churn", "revenue", "retention"]} />
        </div>
      </DemoSection>
      <DemoSection label="Select all" description="Off by default (for big lists “all” rarely means anything). On, a Select all row toggles every option.">
        <MultiSelect className="w-80" options={METRICS} aria-label="With select all" selectAll defaultValue={["churn"]} />
      </DemoSection>
      <DemoSection label="Sizes" description="sm 32 · md 40 · lg 48 · xl 56px, chips 24 · 28 · 32 · 36px. No xs: a 16px chip with a remove button is under the 24px WCAG 2.2 target size.">
        <div className="grid w-[28rem] gap-3">
          {MULTI_SELECT_SIZES.map((s) => (
            <Field key={s} size={s} label={"Size " + s}>
              <MultiSelect key={s} size={s} options={METRICS} aria-label={"Size " + s} defaultValue={["churn", "revenue", "retention"]} />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Dropdown width" description="Same as the field by default; dropdownWidth=&quot;content&quot; fits the longest option.">
        <DemoRow>
          <MultiSelect className="w-40" options={[...METRICS, { value: "long", label: "Enterprise annual contract (custom)" }]} aria-label="Width anchor" placeholder="anchor" />
          <MultiSelect className="w-40" dropdownWidth="content" options={[...METRICS, { value: "long", label: "Enterprise annual contract (custom)" }]} aria-label="Width content" placeholder="content" />
        </DemoRow>
      </DemoSection>
      <DemoSection label="Variants & states">
        <div className="grid w-80 gap-3">
          <MultiSelect variant="filled" options={METRICS} aria-label="Filled" defaultValue={["churn"]} />
          <MultiSelect variant="unstyled" options={METRICS} aria-label="Unstyled" defaultValue={["churn"]} />
          <MultiSelect aria-invalid options={METRICS} aria-label="Invalid" defaultValue={["churn"]} />
          <MultiSelect disabled options={METRICS} aria-label="Disabled" defaultValue={["churn"]} />
        </div>
      </DemoSection>
    </>
  );
}

export function AutocompletePanel() {
  return (
    <>
      <SizeGuide rows={FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Free text with suggestions" description="The value is whatever is typed: a suggestion only fills the field in. For an answer that must come from the list use Combobox or MultiSelect.">
        <Autocomplete className="w-72" options={TAGS} aria-label="Tag" placeholder="e.g. feature" />
      </DemoSection>
      <DemoSection label="Sizes">
        <div className="flex flex-col items-start gap-3">
          {FIELD_SIZES.map((s) => (
            <Field key={s} size={s} label={"Size " + s}>
              <Autocomplete key={s} className="w-72" size={s} options={TAGS} aria-label={"Size " + s} placeholder={"Search · " + s} />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Variants & states">
        <DemoRow>
          <Autocomplete className="w-56" variant="filled" options={TAGS} aria-label="Filled" placeholder="Filled" />
          <Autocomplete className="w-56" aria-invalid options={TAGS} aria-label="Invalid" placeholder="Invalid" />
          <Autocomplete className="w-56" disabled options={TAGS} aria-label="Disabled" placeholder="Disabled" />
        </DemoRow>
      </DemoSection>
    </>
  );
}

export function SelectWithSearchHistoryPanel() {
  return (
    <>
      <SizeGuide rows={FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Remembers what you picked" description="The last 5 picks float to the top with a history icon, newest first, and Clear history empties them. Stored in localStorage under storageKey: give each field its own key. Use it for things people pick again and again out of a long list.">
        <SelectWithSearchHistory className="w-72" storageKey="showcase-customer-history" options={CUSTOMERS} aria-label="Customer" placeholder="Find a customer" />
      </DemoSection>
      <DemoSection label="Sizes">
        <div className="flex flex-col items-start gap-3">
          {FIELD_SIZES.map((s) => (
            <Field key={s} size={s} label={"Size " + s}>
              <SelectWithSearchHistory key={s} className="w-72" size={s} storageKey="showcase-customer-history" options={CUSTOMERS} aria-label={"Size " + s} placeholder={"Customer · " + s} />
            </Field>
          ))}
        </div>
      </DemoSection>
    </>
  );
}

export function TreeSelectPanel() {
  return (
    <>
      <SizeGuide rows={FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Multiple (default)" description="Ticking a branch ticks every leaf under it; some ticked shows the indeterminate dash. The search field at the top (on by default, searchable={false} to hide it) keeps the matching rows with their ancestors and bolds the match; ticking a branch while searching ticks only the leaves still showing. Arrow keys move (↓ from the search field into the list), → opens or enters, ← closes or goes to the parent, Enter or Space selects.">
        <TreeSelect className="w-80" nodes={REGIONS} aria-label="Regions" placeholder="Pick regions" defaultValue={["jp"]} />
      </DemoSection>
      <DemoSection label="Single" description="A branch only expands; a leaf is chosen and closes the list.">
        <TreeSelect className="w-80" mode="single" nodes={REGIONS} aria-label="Country" placeholder="Pick a country" defaultExpanded="all" />
      </DemoSection>
      <DemoSection label="Sizes">
        <div className="flex flex-col items-start gap-3">
          {FIELD_SIZES.map((s) => (
            <Field key={s} size={s} label={"Size " + s}>
              <TreeSelect key={s} className="w-80" size={s} nodes={REGIONS} aria-label={"Size " + s} placeholder={"Regions · " + s} />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Variants & states">
        <DemoRow>
          <TreeSelect className="w-56" variant="filled" nodes={REGIONS} aria-label="Filled" placeholder="Filled" />
          <TreeSelect className="w-56" aria-invalid nodes={REGIONS} aria-label="Invalid" placeholder="Invalid" />
          <TreeSelect className="w-56" disabled nodes={REGIONS} aria-label="Disabled" placeholder="Disabled" />
        </DemoRow>
      </DemoSection>
    </>
  );
}
