import { SearchIcon } from "lucide-react";
import { Checkbox } from "@/design-system/components/Checkbox";
import { Button } from "@/design-system/components/Button";
import {
  Combobox,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { InputOTP, InputOTPGroup } from "@/components/ui/input-otp";
import { Field, LABEL_SIZE_SPECS, Label } from "@/design-system/components/Label";
import { RadioGroup } from "@/design-system/components/RadioGroup";
import { RadioGroupItem } from "@/design-system/components/RadioGroupItem";
import { Select, SelectItem, SelectValue } from "@/components/ui/select";
import { ComboboxContent } from "@/design-system/components/ComboboxContent";
import { SelectContent } from "@/design-system/components/SelectContent";
import { SELECTION_SIZES, SELECTION_SIZE_SPECS } from "@/design-system/components/selection-states";
import { Slider } from "@/design-system/components/Slider";
import { Switch } from "@/design-system/components/Switch";
import { TOGGLE_GROUP_SIZES, ToggleGroup, ToggleGroupItem } from "@/design-system/components/Toggle";
import { ComboboxInput } from "@/design-system/components/ComboboxInput";
import { FIELD_SIZES, FIELD_SIZE_SPECS, FIELD_VARIANTS } from "@/design-system/components/field-states";
import { Input } from "@/design-system/components/Input";
import { InputGroup } from "@/design-system/components/InputGroup";
import { InputOTPSlot } from "@/design-system/components/InputOTPSlot";
import { SelectTrigger } from "@/design-system/components/SelectTrigger";
import { Textarea } from "@/design-system/components/Textarea";
import { DemoRow, DemoSection, SizeGuide } from "../Demo";
import { FIELD_GUIDE, OTP_GUIDE, SELECTION_GUIDE, TEXTAREA_GUIDE, TOGGLE_GUIDE, BASIS_FIELD, BASIS_INTERACTIVE } from "../size-guidance";

const FIELD_STATES = ["rest", "hover", "focus", "invalid", "disabled"] as const;

/** Forced state attributes for a field (hover / focus via data-state, invalid via aria-invalid). */
const stateProps = (st: (typeof FIELD_STATES)[number]) => ({
  "data-state": st === "hover" || st === "focus" ? st : undefined,
  "aria-invalid": st === "invalid" ? true : undefined,
  disabled: st === "disabled" ? true : undefined,
});

function SizeSpecTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-border-subtle bg-bg-surface">
      <table className="w-full min-w-[30rem] text-body2 tabular-nums">
        <thead className="text-left text-caption text-text-secondary">
          <tr className="border-b border-border-subtle">
            {["size", "height", "radius", "text", "padding-x"].map((h) => (
              <th key={h} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {FIELD_SIZES.map((sz) => {
            const spec = FIELD_SIZE_SPECS[sz];
            return (
              <tr key={sz} className="border-b border-border-subtle last:border-b-0">
                <td className="px-4 py-2 font-mono">{sz}</td>
                <td className="px-4 py-2">{spec.height}px</td>
                <td className="px-4 py-2">{spec.radius}px</td>
                <td className="px-4 py-2">{spec.text}px</td>
                <td className="px-4 py-2">{spec.paddingX}px</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function InputPanel() {
  return (
    <>
      <SizeGuide rows={FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Sizes" description="Same scale and radius as Button: xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px.">
        <div className="flex flex-col items-start gap-3">
          {FIELD_SIZES.map((sz) => (
            <div key={sz} className="flex items-end gap-3">
              <Field size={sz} label={"Search " + sz}>
                <Input size={sz} className="w-72" placeholder="Search metrics" aria-label={"Input " + sz} />
              </Field>
              <Button size={sz}>Search</Button>
            </div>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Size specs">
        <SizeSpecTable />
      </DemoSection>
      <DemoSection
        label="Variant"
        description="outline (default: surface-coloured fill, control border ≥3:1, also fine on the canvas) · filled (faint ink fill + hairline border, put it on a surface) · unstyled (no chrome, for inline editing; it has no visible boundary at rest, and keyboard focus still shows the ring)."
      >
        <div className="flex flex-wrap items-start gap-3">
          {FIELD_VARIANTS.map((v) => (
            <Input key={v} variant={v} className="w-56" placeholder={`variant="${v}"`} aria-label={"Variant " + v} />
          ))}
        </div>
      </DemoSection>
      <DemoSection
        label="States"
        description="The border is ≥3:1 against the page (WCAG 1.4.11). Hover darkens it, focus swaps it to the focus colour with a soft ring, invalid adds an error border and a light error fill. Forced here so you don't need a mouse."
      >
        <div className="grid w-fit grid-cols-[repeat(5,14rem)] items-center gap-3">
          {FIELD_STATES.map((st) => (
            <span key={st} className="text-overline text-text-secondary">
              {st}
            </span>
          ))}
          {FIELD_STATES.map((st) => (
            <Input key={st} aria-label={"State " + st} defaultValue={st === "invalid" ? "not an email" : "Revenue"} {...stateProps(st)} />
          ))}
        </div>
      </DemoSection>
      <DemoSection label="With label">
        <Field className="w-72" htmlFor="ds-email" label="Email" description="We never share it.">
          <Input id="ds-email" type="email" placeholder="you@company.com" />
        </Field>
      </DemoSection>
    </>
  );
}

export function TextareaPanel() {
  return (
    <>
      <SizeGuide rows={TEXTAREA_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Sizes" description="Size sets the minimum height (48 · 64 · 80 · 96 · 112px) and the radius; it grows with its content.">
        <div className="flex flex-wrap items-start gap-3">
          {FIELD_SIZES.map((sz) => (
            <Field key={sz} size={sz} label={"Textarea " + sz}>
              <Textarea key={sz} size={sz} className="w-44" aria-label={"Textarea " + sz} placeholder={sz} />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Variant" description="outline · filled (default) · unstyled.">
        <div className="flex flex-wrap items-start gap-3">
          {FIELD_VARIANTS.map((v) => (
            <Field key={v} label={"Variant " + v}>
              <Textarea key={v} variant={v} className="w-56" aria-label={"Variant " + v} placeholder={`variant="${v}"`} />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="With label">
        <div className="grid w-72 gap-1.5">
          <Label htmlFor="ds-notes">Notes</Label>
          <Textarea id="ds-notes" placeholder="Add context for this metric" />
        </div>
      </DemoSection>
      <DemoSection label="States">
        <DemoRow>
          {FIELD_STATES.map((st) => (
            <Field key={st} label={"State " + st}>
              <Textarea key={st} className="w-44" aria-label={"State " + st} defaultValue={st} {...stateProps(st)} />
            </Field>
          ))}
        </DemoRow>
      </DemoSection>
    </>
  );
}

export function InputGroupPanel() {
  return (
    <>
      <SizeGuide rows={FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Sizes">
        <div className="flex flex-col items-start gap-3">
          {FIELD_SIZES.map((sz) => (
            <Field key={sz} size={sz} label={"Group " + sz}>
              <InputGroup key={sz} size={sz} className="w-72">
                <InputGroupAddon>
                  <SearchIcon />
                </InputGroupAddon>
                <InputGroupInput aria-label={"Group " + sz} placeholder={"Search models · " + sz} />
              </InputGroup>
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="States">
        <DemoRow>
          {FIELD_STATES.map((st) => (
            <InputGroup key={st} className="w-44" data-state={st === "hover" || st === "focus" ? st : undefined}>
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput aria-label={"State " + st} defaultValue={st} aria-invalid={st === "invalid" ? true : undefined} disabled={st === "disabled"} />
            </InputGroup>
          ))}
        </DemoRow>
      </DemoSection>
    </>
  );
}

export function InputOtpPanel() {
  return (
    <>
      <SizeGuide rows={OTP_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Variant" description="outline · filled (default) · unstyled, same as Input.">
        <div className="flex flex-col items-start gap-3">
          {(["outline", "filled", "unstyled"] as const).map((v) => (
            <div key={v} className="flex items-center gap-3">
              <span className="w-16 font-mono text-caption text-text-secondary">{v}</span>
              <InputOTP maxLength={4} aria-label={"OTP " + v}>
                <InputOTPGroup>
                  {[0, 1, 2, 3].map((i) => (
                    <InputOTPSlot key={i} index={i} variant={v} />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </div>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Sizes" description="Square slots of the field height, each its own cell with a 4px gap.">
        <div className="flex flex-col items-start gap-3">
          {FIELD_SIZES.map((sz) => (
            <Field key={sz} size={sz} label={"OTP " + sz}>
              <InputOTP key={sz} maxLength={4} aria-label={"OTP " + sz}>
                <InputOTPGroup>
                  {[0, 1, 2, 3].map((i) => (
                    <InputOTPSlot key={i} index={i} size={sz} />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            </Field>
          ))}
        </div>
      </DemoSection>
    </>
  );
}

const metrics = [
  { value: "revenue", label: "Revenue" },
  { value: "users", label: "Active users" },
  { value: "churn", label: "Churn" },
];

export function SelectPanel() {
  return (
    <>
      <SizeGuide rows={FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Dropdown width" description="The list is as wide as the field by default (every dropdown: Select, Combobox, MultiSelect, Autocomplete, SelectWithSearchHistory, TreeSelect). For a narrow field with long options set width=&quot;content&quot; (dropdownWidth on the composed fields): the list fits the longest option, never narrower than the field. Open both.">
        <div className="flex flex-wrap items-start gap-6">
          {(["anchor", "content"] as const).map((w) => (
            <div key={w} className="flex flex-col gap-2">
              <span className="font-mono text-caption text-text-secondary">width=&quot;{w}&quot;{w === "anchor" ? " (default)" : ""}</span>
              <Select defaultValue="pro">
                <SelectTrigger className="w-40" aria-label={"Plan, width " + w}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent width={w}>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                  <SelectItem value="enterprise">Enterprise annual contract (custom)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Variant" description="outline · filled (default) · unstyled, same as Input.">
        <div className="flex flex-wrap items-start gap-3">
          {FIELD_VARIANTS.map((v) => (
            <Select key={v} defaultValue="revenue" items={metrics}>
              <SelectTrigger variant={v} className="w-48" aria-label={"Variant " + v}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {metrics.map((m) => (
                  <SelectItem key={m.value} value={m.value}>
                    {m.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Sizes">
        <div className="flex flex-col items-start gap-3">
          {FIELD_SIZES.map((sz) => (
            <Field key={sz} size={sz} label={"Metric " + sz}>
              <Select key={sz} defaultValue="revenue" items={metrics}>
                <SelectTrigger size={sz} className="w-48" aria-label={"Metric " + sz}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {metrics.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="States">
        <DemoRow>
          {FIELD_STATES.map((st) => (
            <Select key={st} defaultValue="revenue" items={metrics} disabled={st === "disabled"}>
              <SelectTrigger className="w-40" aria-label={"State " + st} data-state={st === "hover" || st === "focus" ? st : undefined} aria-invalid={st === "invalid" ? true : undefined}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {metrics.map((m) => (
                  <SelectItem key={m.value} value={m.value}>
                    {m.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          ))}
        </DemoRow>
      </DemoSection>
    </>
  );
}

export function ComboboxPanel() {
  return (
    <>
      <SizeGuide rows={FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Sizes">
        <div className="flex flex-col items-start gap-3">
          {FIELD_SIZES.map((sz) => (
            <Field key={sz} size={sz} label={"Combobox " + sz}>
              <Combobox key={sz} items={["Churn", "Revenue", "Retention"]}>
                <ComboboxInput size={sz} placeholder={"Pick a model · " + sz} aria-label={"Combobox " + sz} className="w-64" />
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
            </Field>
          ))}
        </div>
      </DemoSection>
  
    </>
  );
}


function SelectionSizes({ children }: { children: (size: (typeof SELECTION_SIZES)[number]) => React.ReactNode }) {
  return (
    <div className="grid gap-4">
      {SELECTION_SIZES.map((sz) => (
        <div key={sz} className="flex items-center gap-4">
          <span className="w-24 shrink-0 font-mono text-caption text-text-secondary">
            {sz} · {SELECTION_SIZE_SPECS[sz].box}px
          </span>
          {children(sz)}
        </div>
      ))}
    </div>
  );
}

const selectionStateProps = (st: "rest" | "hover" | "pressed" | "focus" | "invalid" | "disabled") => ({
  "data-state": st === "hover" || st === "pressed" || st === "focus" ? st : undefined,
  "aria-invalid": st === "invalid" ? true : undefined,
  disabled: st === "disabled" ? true : undefined,
});

const SELECTION_STATES = ["rest", "hover", "pressed", "focus", "invalid", "disabled"] as const;

function SelectionStates({ children }: { children: (props: ReturnType<typeof selectionStateProps>, checked: boolean) => React.ReactNode }) {
  return (
    <div className="grid gap-4">
      {[false, true].map((checked) => (
        <div key={String(checked)} className="flex flex-wrap items-center gap-6">
          <span className="w-16 text-caption text-text-secondary">{checked ? "checked" : "unchecked"}</span>
          {SELECTION_STATES.map((st) => (
            <div key={st} className="flex items-center gap-2">
              {children(selectionStateProps(st), checked)}
              <span className="text-caption text-text-secondary">{st}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function CheckboxPanel() {
  return (
    <>
      <SizeGuide rows={SELECTION_GUIDE} basis={BASIS_INTERACTIVE} />
      <DemoSection label="Sizes" description="Box 16 · 20 · 24 (default) · 28 · 32px. The hit area is larger than the box; labels make the whole row clickable.">
        <SelectionSizes>
          {(sz) => (
            <>
              <Checkbox size={sz} aria-label={`checked ${sz}`} defaultChecked />
              <Checkbox size={sz} aria-label={`unchecked ${sz}`} />
              <Checkbox size={sz} aria-label={`mixed ${sz}`} indeterminate />
            </>
          )}
        </SelectionSizes>
      </DemoSection>
      <DemoSection label="States" description="Border ≥3:1 on a surface; checked is the primary (info) fill. hover / pressed / focus are forced here.">
        <SelectionStates>{(props, checked) => <Checkbox aria-label="state" defaultChecked={checked} {...props} />}</SelectionStates>
      </DemoSection>
      <DemoSection label="With label">
        <div className="flex items-center gap-2">
          <Checkbox id="ds-c1" />
          <Label htmlFor="ds-c1">Send me the weekly digest</Label>
        </div>
      </DemoSection>
    </>
  );
}

export function RadioPanel() {
  return (
    <>
      <SizeGuide rows={SELECTION_GUIDE} basis={BASIS_INTERACTIVE} />
      <DemoSection label="Sizes">
        <SelectionSizes>
          {(sz) => (
            <RadioGroup defaultValue="a" className="w-auto grid-flow-col gap-4" aria-label={`Range ${sz}`}>
              <RadioGroupItem value="a" size={sz} aria-label={`on ${sz}`} />
              <RadioGroupItem value="b" size={sz} aria-label={`off ${sz}`} />
            </RadioGroup>
          )}
        </SelectionSizes>
      </DemoSection>
      <DemoSection label="States">
        <SelectionStates>
          {(props, checked) => (
            <RadioGroup defaultValue={checked ? "a" : "b"} className="w-auto" aria-invalid={props["aria-invalid"]}>
              <RadioGroupItem value="a" aria-label="state" data-state={props["data-state"]} disabled={props.disabled} />
            </RadioGroup>
          )}
        </SelectionStates>
      </DemoSection>
      <DemoSection label="Group">
        <RadioGroup defaultValue="week" aria-label="Range">
          {["day", "week", "month"].map((v) => (
            <div key={v} className="flex items-center gap-2">
              <RadioGroupItem value={v} id={"ds-r-" + v} />
              <Label htmlFor={"ds-r-" + v} className="capitalize">
                {v}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </DemoSection>
    </>
  );
}

export function SwitchPanel() {
  return (
    <>
      <SizeGuide rows={SELECTION_GUIDE} basis={BASIS_INTERACTIVE} />
      <DemoSection label="Sizes" description="Track 28×16 · 36×20 · 44×24 (default) · 52×28 · 60×32px.">
        <SelectionSizes>
          {(sz) => (
            <>
              <Switch size={sz} aria-label={`on ${sz}`} defaultChecked />
              <Switch size={sz} aria-label={`off ${sz}`} />
            </>
          )}
        </SelectionSizes>
      </DemoSection>
      <DemoSection label="States">
        <SelectionStates>{(props, checked) => <Switch aria-label="state" defaultChecked={checked} {...props} />}</SelectionStates>
      </DemoSection>
      <DemoSection label="With label">
        <div className="flex items-center gap-2">
          <Switch id="ds-sw" />
          <Label htmlFor="ds-sw">AI insights</Label>
        </div>
      </DemoSection>
    </>
  );
}

export function SliderPanel() {
  return (
    <>
      <DemoSection label="Single value" description="White thumb with a 2px primary border (≥3:1); hover and drag add a soft halo.">
        <Slider defaultValue={[40]} className="w-64" aria-label="Value" />
      </DemoSection>
      <DemoSection label="Range">
        <Slider defaultValue={[20, 70]} className="w-64" aria-label="Range" />
      </DemoSection>
      <DemoSection label="Disabled">
        <Slider defaultValue={[40]} disabled className="w-64" aria-label="Disabled" />
      </DemoSection>
    </>
  );
}

export function ToggleGroupPanel() {
  return (
    <>
      <SizeGuide rows={TOGGLE_GUIDE} basis={BASIS_INTERACTIVE} />
      <DemoSection label="Sizes" description="The tray is as tall as a Button of its size (32 · 40 · 48 · 56px, radius 12 · 12 · 16 · 16px); its items are one Button size smaller, inset by 4px. There is no xs: its items would be 16px, below the 24px WCAG target size. Pressed = the filled primary button, not pressed = the subtle primary button.">
        <div className="grid gap-3">
          {TOGGLE_GROUP_SIZES.map((sz) => (
            <ToggleGroup key={sz} size={sz} defaultValue={["day"]} aria-label={`Range ${sz}`}>
              <ToggleGroupItem value="day">
                Day
              </ToggleGroupItem>
              <ToggleGroupItem value="week">
                Week
              </ToggleGroupItem>
              <ToggleGroupItem value="month">
                Month
              </ToggleGroupItem>
            </ToggleGroup>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Level with other controls" description="Same height as a Button and an Input of the same size, so the tray lines up when they share a row.">
        <div className="grid gap-3">
          {TOGGLE_GROUP_SIZES.map((sz) => (
            <div key={sz} className="flex items-center gap-2">
              <ToggleGroup size={sz} defaultValue={["day"]} aria-label={`Range level ${sz}`}>
                <ToggleGroupItem value="day">Day</ToggleGroupItem>
                <ToggleGroupItem value="week">Week</ToggleGroupItem>
              </ToggleGroup>
              <Input size={sz} aria-label={`Input level ${sz}`} placeholder={sz} className="w-32" />
              <Button size={sz}>{sz}</Button>
            </div>
          ))}
        </div>
      </DemoSection>
    </>
  );
}

export function LabelPanel() {
  return (
    <>
      <DemoSection label="Label size follows the field" description="A label is never larger than its field's text and is weight 600, so it reads as the label at the same size. xs and sm share 12px, md and lg 14px, xl 16px: three label sizes for five field sizes. Only the gap to the field differs between md and lg.">
        <div className="overflow-x-auto rounded-xl bg-bg-surface p-2">
          <table className="w-full text-body2">
            <thead>
              <tr className="text-left text-caption text-text-secondary">
                <th className="p-3 font-medium">Field size</th>
                <th className="p-3 font-medium">Field text</th>
                <th className="p-3 font-medium">Label</th>
                <th className="p-3 font-medium">Gap to field</th>
              </tr>
            </thead>
            <tbody>
              {FIELD_SIZES.map((sz) => (
                <tr key={sz} className="border-t">
                  <td className="p-3 font-mono">{sz}{sz === "md" ? " (default)" : ""}</td>
                  <td className="p-3">{FIELD_SIZE_SPECS[sz].text}px</td>
                  <td className="p-3">{LABEL_SIZE_SPECS[sz].text}px, weight 600</td>
                  <td className="p-3">{LABEL_SIZE_SPECS[sz].gap}px</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DemoSection>
      <DemoSection label="Each size with its field" description="Field and label at the same size, with help text underneath.">
        <div className="flex flex-wrap items-start gap-6">
          {FIELD_SIZES.map((sz) => (
            <Field key={sz} size={sz} htmlFor={"lbl-" + sz} label={"Full name (" + sz + ")"} description="As on your passport." className="w-56">
              <Input id={"lbl-" + sz} size={sz} placeholder="Ada Lovelace" />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Required and error" description="The asterisk is decoration (hidden from screen readers): also set required on the field. An error replaces the help text.">
        <div className="flex flex-wrap items-start gap-6">
          <Field className="w-72" htmlFor="lbl-req" label="Work email" required description="Used for sign-in.">
            <Input id="lbl-req" type="email" required />
          </Field>
          <Field className="w-72" htmlFor="lbl-err" label="Work email" required error="Enter a valid email address.">
            <Input id="lbl-err" defaultValue="not an email" aria-invalid />
          </Field>
        </div>
      </DemoSection>
      <DemoSection label="Invalid" description="An invalid field turns its label red (the error-text colour, ≥4.5:1) as well as its border and fill, and Field shows the message. It works for any aria-invalid control inside a Field, and for a Label placed right after an invalid Checkbox, Radio or Switch. Colour is never the only cue: the control is aria-invalid and the message is text.">
        <div className="flex flex-wrap items-start gap-6">
          <Field className="w-72" htmlFor="lbl-bad" label="Work email" required error="Enter a valid email address.">
            <Input id="lbl-bad" defaultValue="not an email" aria-invalid />
          </Field>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2"><Checkbox id="lbl-cb" aria-invalid /><Label htmlFor="lbl-cb">I accept the terms</Label></div>
            <div className="flex items-center gap-2"><Switch id="lbl-sw" aria-invalid /><Label htmlFor="lbl-sw">Share my data</Label></div>
          </div>
        </div>
      </DemoSection>
      <DemoSection label="Alone">
        <Label>Plain label</Label>
      </DemoSection>
    </>
  );
}
