import { ColorTokens } from "@/design-system/components/ColorTokens";
import { RadiusScale } from "@/design-system/components/RadiusScale";
import { GlassContrast, GlassRules, GlassSamples } from "@/design-system/components/GlassGuide";
import { LayoutSpacing, ProximityDemo, SpacingRules } from "@/design-system/components/SpacingGuide";
import { SpacingScale } from "@/design-system/components/SpacingScale";
import { SurfaceFields, SurfaceLevels, SurfaceNesting, SurfaceRules, SurfaceSpecTable } from "@/design-system/components/SurfaceGuide";
import { TypeScale } from "@/design-system/components/TypeScale";
import { WidgetBoard } from "@/design-system/components/WidgetGuide";
import {
  MixedScriptDemo,
  NumeralsDemo,
  TextContrastMatrix,
  TruncationDemo,
  TypeSpecTable,
} from "@/design-system/components/TypographyGuide";
import { DemoSection } from "../Demo";

export function ColorsPanel() {
  return <ColorTokens />;
}

export function TypographyPanel() {
  return (
    <div className="flex flex-col">
      <DemoSection label="Type scale" description="One utility per variant — size, weight, line-height and tracking together.">
        <TypeScale />
      </DemoSection>
      <DemoSection label="Specs" description="Read live from tokens/typography.css. Headings step up at ≥900px; Chinese content gets its own heading metrics.">
        <TypeSpecTable />
      </DemoSection>
      <DemoSection label="Numerals" description="Figtree has tabular figures: use them wherever numbers are compared or update.">
        <NumeralsDemo />
      </DemoSection>
      <DemoSection label="Chinese & Latin" description="Figtree for Latin and digits; PingFang TC / Noto Sans TC for Chinese.">
        <MixedScriptDemo />
      </DemoSection>
      <DemoSection label="Text colour contrast" description="Each text token on each background, with its WCAG ratio.">
        <TextContrastMatrix />
      </DemoSection>
      <DemoSection label="Truncation & wrapping" description="Patterns for dense tables, cards and IDs.">
        <TruncationDemo />
      </DemoSection>
    </div>
  );
}

export function SpacingPanel() {
  return (
    <div className="flex flex-col">
      <DemoSection label="Scale" description="Tailwind's own 4px scale, the same one shadcn components use. Grouped by what each range is for.">
        <SpacingScale />
      </DemoSection>
      <DemoSection label="Layout values" description="The only named spacing: values that change at 900px.">
        <LayoutSpacing />
      </DemoSection>
      <DemoSection label="Proximity" description="Inner spacing is smaller than outer spacing, so related things read as a group.">
        <ProximityDemo />
      </DemoSection>
      <DemoSection label="Do & don't">
        <SpacingRules />
      </DemoSection>
    </div>
  );
}

export function RadiusPanel() {
  return <RadiusScale />;
}

export function GlassPanel() {
  return (
    <div className="flex flex-col">
      <DemoSection
        label="Glass surface"
        description="A restrained liquid-glass look for non-interactive surfaces only: tooltip, toast, dialog. Shown over a busy backdrop."
      >
        <GlassSamples />
      </DemoSection>
      <DemoSection label="Contrast over the worst backdrop" description="Measured live for the current theme; switch theme to check the other.">
        <GlassContrast />
      </DemoSection>
      <DemoSection label="Where to use it">
        <GlassRules />
      </DemoSection>
    </div>
  );
}

export function SurfacePanel() {
  return (
    <div className="flex flex-col">
      <DemoSection label="Levels" description="canvas → surface → raised, plus an inset well. Use the Surface component or Card.">
        <SurfaceLevels />
      </DemoSection>
      <DemoSection label="Widget" description="A surface tile that settles 1px forward on hover and focus. In edit mode a toolbar (edit, move, remove) appears at the top right; Move also takes the arrow keys. Remove can be undone.">
        <WidgetBoard />
      </DemoSection>
      <DemoSection label="Spec">
        <SurfaceSpecTable />
      </DemoSection>
      <DemoSection label="Fields on surfaces">
        <SurfaceFields />
      </DemoSection>
      <DemoSection label="Nested corners">
        <SurfaceNesting />
      </DemoSection>
      <DemoSection label="Rules">
        <SurfaceRules />
      </DemoSection>
    </div>
  );
}
