import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { contrast, over, pixel } from "../theme/contrast";
import { BreadcrumbLink, BreadcrumbPage } from "./Breadcrumb";
import { Pagination, PaginationEllipsis, PaginationLink, PaginationNext, PaginationPrevious } from "./Pagination";

const meta = preview.meta({
  component: Pagination,
  parameters: { layout: "padded" },
});

const css = (el: Element) => getComputedStyle(el);
const SIZES = { xs: 24, sm: 32, md: 40, lg: 48, xl: 56 } as const;
const RADII = { xs: 8, sm: 12, md: 12, lg: 16, xl: 16 } as const;

const paginations = () => (
  <div className="grid gap-3 bg-bg-surface p-4">
    {(Object.keys(SIZES) as (keyof typeof SIZES)[]).map((s) => (
      <Pagination key={s} size={s} aria-label={`Pagination, ${s}`} data-testid={`p-${s}`} className="mx-0 justify-start">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    ))}
  </div>
);

async function expectPagination(canvasElement: HTMLElement) {
  const problems: string[] = [];
  const page = pixel(css(canvasElement.querySelector(".bg-bg-surface")!).backgroundColor);
  for (const [s, h] of Object.entries(SIZES)) {
    const nav = canvasElement.querySelector<HTMLElement>(`[data-testid="p-${s}"]`)!;
    const links = Array.from(nav.querySelectorAll<HTMLElement>('[data-slot="pagination-link"]'));
    const active = nav.querySelector<HTMLElement>('[aria-current="page"]')!;
    const idle = links.find((l) => l.textContent === "1")!;
    for (const l of [active, idle]) l.style.transition = "none";
    if (active.offsetHeight !== h || active.offsetWidth !== h) problems.push(`${s} current ${active.offsetWidth}×${active.offsetHeight}`);
    if (parseFloat(css(active).borderTopLeftRadius) !== RADII[s as keyof typeof RADII]) problems.push(`${s} radius`);
    // current page is the soft neutral tint (secondary) with a ≥4.5:1 label, the others have no fill
    if (pixel(css(active).backgroundColor)[3] !== 1) problems.push(`${s} current not filled`);
    const c = contrast(pixel(css(active).backgroundColor), pixel(css(active).color));
    if (c < 4.5) problems.push(`${s} current label ${c.toFixed(2)}`);
    if (pixel(css(idle).backgroundColor)[3] !== 0) problems.push(`${s} idle has a fill`);
    const ic = contrast(page, over(pixel(css(idle).color), page));
    if (ic < 4.5) problems.push(`${s} idle label ${ic.toFixed(2)}`);
  }
  if (problems.length) throw new Error("Pagination problems → " + problems.join(", "));
}

export const PaginationSizes = meta.story({
  render: paginations,
  play: async ({ canvasElement }) => expectPagination(canvasElement),
});

export const PaginationSizesDark = meta.story({
  globals: { theme: "dark" },
  render: paginations,
  play: async ({ canvasElement }) => expectPagination(canvasElement),
});

// ---------------------------------------------------------------- breadcrumb

const crumbs = () => (
  <div className="bg-bg-surface p-4">
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Workspace</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Trend</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  </div>
);

async function expectCrumbs(canvasElement: HTMLElement, canvas: { getByRole: (r: string, o: object) => HTMLElement }) {
  const surface = pixel(css(canvasElement.querySelector(".bg-bg-surface")!).backgroundColor);
  const link = canvas.getByRole("link", { name: "Workspace" });
  const current = canvasElement.querySelector<HTMLElement>('[aria-current="page"]')!;
  await expect(link.offsetHeight).toBe(24); // WCAG 2.5.8 target size
  for (const [name, el] of [["link", link], ["current", current]] as const) {
    const c = contrast(surface, over(pixel(css(el).color), surface));
    if (c < 4.5) throw new Error(`${name} ${c.toFixed(2)}`);
  }
  // the current page reads stronger than the links
  await expect(parseInt(css(current).fontWeight)).toBeGreaterThan(parseInt(css(link).fontWeight));
}

export const BreadcrumbTrail = meta.story({
  render: crumbs,
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expectCrumbs(canvasElement, canvas);
    // keyboard focus shows a ring
    await userEvent.tab();
    await expect(canvas.getByRole("link", { name: "Workspace" })).toHaveFocus();
    await expect(css(canvas.getByRole("link", { name: "Workspace" })).boxShadow).not.toBe("none");
  },
});

export const BreadcrumbTrailDark = meta.story({
  globals: { theme: "dark" },
  render: crumbs,
  play: async ({ canvas, canvasElement }) => expectCrumbs(canvasElement, canvas),
});

// an ancestor looks clickable: primary colour + underline at rest, the current page neither; the click area is the text
export const BreadcrumbLooksClickable = meta.story({
  render: crumbs,
  play: async ({ canvas, canvasElement }) => {
    const link = canvas.getByRole("link", { name: "Workspace" });
    const current = canvasElement.querySelector<HTMLElement>('[aria-current="page"]')!;
    await expect(css(link).textDecorationLine).toBe("underline");
    await expect(css(current).textDecorationLine).toBe("none");
    await expect(css(link).color).not.toBe(css(current).color);
    await expect(css(link).paddingLeft).toBe("0px");
    const rest = css(link).textDecorationThickness;
    link.setAttribute("data-state", "hover");
    await expect(css(link).textDecorationThickness).not.toBe(rest);
  },
});
