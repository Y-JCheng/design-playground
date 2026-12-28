import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const PAGE_CONTAINER_SIZES = ["sm", "md", "lg", "xl", "full"] as const;
export type PageContainerSize = (typeof PAGE_CONTAINER_SIZES)[number];

/** Max content width per size; `full` has none. */
export const pageContainerClasses: Record<PageContainerSize, string> = {
  sm: "mx-auto max-w-2xl",
  md: "mx-auto max-w-4xl",
  lg: "mx-auto max-w-6xl",
  xl: "mx-auto max-w-7xl",
  full: "",
};

export type PageContainerProps = ComponentProps<"div"> & {
  /** Max width of the content: sm 672 · md 896 · lg 1152 · xl 1280px (centred), or `full` (default) to fill the parent. */
  size?: PageContainerSize;
};

/**
 * The content column of a page. It fills the width and the height left by its parent
 * (`flex w-full flex-1 flex-col`), stacks its children top to bottom with the responsive section gap
 * (`gap-section`), and keeps the page side margin (`px-page`). `size` caps the width and centres it for
 * readable pages; leave it at `full` for dashboards and tables. Put it in a flex column (the app shell
 * or `<main>`) so `flex-1` has something to fill.
 */
export function PageContainer({ size = "full", className, ...props }: PageContainerProps) {
  return (
    <div
      data-slot="page-container"
      data-size={size}
      className={cn("flex w-full flex-1 flex-col gap-section px-page", pageContainerClasses[size], className)}
      {...props}
    />
  );
}
