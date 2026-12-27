import { Input } from "./Input";
import { SURFACE_LEVELS, Surface, type SurfaceLevel } from "./Surface";

const LEVEL_SPEC: Record<SurfaceLevel, { fill: string; edge: string; radius: string; use: string }> = {
  canvas: { fill: "bg-canvas", edge: "–", radius: "–", use: "The page itself" },
  surface: { fill: "bg-surface", edge: "none", radius: "16px", use: "Cards, panels, sections — the home of fields" },
  raised: { fill: "bg-surface", edge: "shadow-raised", radius: "16px", use: "A card that lifts off the page: hover, drag, featured" },
  inset: { fill: "bg-subtle", edge: "–", radius: "12px", use: "A well inside a surface: code, previews, read-only grouped rows" },
};

/** The four levels side by side on a canvas, each with a line saying what it is for. */
export function SurfaceLevels() {
  return (
    <Surface level="canvas" padding="lg" className="grid gap-4 rounded-xl border border-border-subtle sm:grid-cols-2">
      {SURFACE_LEVELS.filter((l) => l !== "canvas").map((level) => (
        <Surface key={level} level={level} className="flex flex-col gap-1">
          <p className="font-mono text-caption text-text-secondary">level=&quot;{level}&quot;</p>
          <p className="text-subtitle2">{level === "inset" ? "Inset" : level === "raised" ? "Raised surface" : "Surface"}</p>
          <p className="text-body2 text-text-secondary">{LEVEL_SPEC[level].use}</p>
        </Surface>
      ))}
    </Surface>
  );
}

export function SurfaceSpecTable() {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-subtle bg-bg-surface">
      <table className="w-full min-w-[34rem] text-body2">
        <thead className="text-left text-caption text-text-secondary">
          <tr className="border-b border-border-subtle">
            {["level", "fill", "edge", "radius", "use"].map((h) => (
              <th key={h} className="px-4 py-2 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {SURFACE_LEVELS.map((l) => (
            <tr key={l} className="border-b border-border-subtle align-top last:border-b-0">
              <td className="px-4 py-2 font-mono">{l}</td>
              <td className="px-4 py-2 font-mono">{LEVEL_SPEC[l].fill}</td>
              <td className="px-4 py-2">{LEVEL_SPEC[l].edge}</td>
              <td className="px-4 py-2">{LEVEL_SPEC[l].radius}</td>
              <td className="px-4 py-2 text-text-secondary">{LEVEL_SPEC[l].use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Fields belong on a surface: shown on the right surface, and (greyed note) where they do not belong. */
export function SurfaceFields() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Surface className="flex flex-col gap-2">
        <p className="text-overline text-text-secondary">On surface · ≥3:1 border</p>
        <Input aria-label="Field on surface" placeholder="Search metrics" />
      </Surface>
      <Surface level="canvas" className="flex flex-col gap-2 rounded-xl border border-dashed border-border-subtle">
        <p className="text-overline text-text-secondary">On bare canvas · avoid (≈2.8:1 in light)</p>
        <Input aria-label="Field on canvas" placeholder="Search metrics" />
      </Surface>
    </div>
  );
}

/** Nested corners: a 12px well inside a 16px surface with 16px of padding, and a 8px item inside that. */
export function SurfaceNesting() {
  return (
    <Surface padding="md" className="flex flex-col gap-3">
      <p className="text-caption text-text-secondary">surface · 16px radius · 16px padding</p>
      <Surface level="inset" padding="sm" className="flex flex-col gap-2">
        <p className="text-caption text-text-secondary">inset · 12px radius · 12px padding</p>
        <div className="rounded-md bg-bg-surface px-3 py-2 text-body2">item · 8px radius (inner = outer − padding, min 4px)</div>
      </Surface>
    </Surface>
  );
}

export function SurfaceRules() {
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 text-body2 text-text-secondary">
      <li>Fields and controls live on a surface. Their borders are tuned for 3:1 against bg-surface (WCAG 1.4.11).</li>
      <li>Depth comes from fill and edge first, shadow second — at most one shadowed (raised) surface per region.</li>
      <li>Floating layers (menu, popover) are opaque surfaces with shadow-overlay; dialog, tooltip, hover card and toast use glass.</li>
      <li>Nested corner = outer radius − padding, never below 4px.</li>
      <li>Components carry no outer margin; the parent spaces them with gap.</li>
    </ul>
  );
}
