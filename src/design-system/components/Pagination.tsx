"use client";

import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from "lucide-react";
import { createContext, useContext, type ComponentProps } from "react";
import { Pagination as PaginationPrimitive } from "@/components/ui/pagination";
import { Button, type ButtonSize } from "./Button";

/**
 * Pagination built from our Button, so it shares Button's sizes (24 · 32 · 40 · 48 · 56px) and radius.
 *   current page   → the secondary Button, same as SentimentButton neutral light (soft tint, primary text), aria-current="page"
 *   other pages    → the ghost Button; hover mixes a thin layer of ink into the fill
 *   previous/next  → the ghost Button with an icon and a label
 * Use PaginationContent and PaginationItem from components/ui inside Pagination.
 */
const SizeContext = createContext<ButtonSize>("sm");

export type PaginationProps = ComponentProps<typeof PaginationPrimitive> & { size?: ButtonSize };

export function Pagination({ size = "md", children, ...props }: PaginationProps) {
  return (
    <PaginationPrimitive {...props}>
      <SizeContext.Provider value={size}>{children}</SizeContext.Provider>
    </PaginationPrimitive>
  );
}

export type PaginationLinkProps = Omit<ComponentProps<"a">, "ref" | "href"> & { href: string; isActive?: boolean; iconOnly?: boolean };

/** A page number (square) or, with `iconOnly={false}`, a wider link. */
export function PaginationLink({ isActive, iconOnly = true, className, children, ...props }: PaginationLinkProps) {
  const size = useContext(SizeContext);
  return (
    <Button
      variant={isActive ? "secondary" : "ghost"}
      size={size}
      iconOnly={iconOnly}
      className={className}
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      {...(props as ComponentProps<typeof Button>)}
    >
      {children}
    </Button>
  );
}

export function PaginationPrevious({ text = "Previous", ...props }: Omit<PaginationLinkProps, "iconOnly"> & { text?: string }) {
  return (
    <PaginationLink aria-label="Go to previous page" iconOnly={false} {...props}>
      <ChevronLeftIcon data-icon="inline-start" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  );
}

export function PaginationNext({ text = "Next", ...props }: Omit<PaginationLinkProps, "iconOnly"> & { text?: string }) {
  return (
    <PaginationLink aria-label="Go to next page" iconOnly={false} {...props}>
      <span className="hidden sm:block">{text}</span>
      <ChevronRightIcon data-icon="inline-end" />
    </PaginationLink>
  );
}

const ellipsisSize: Record<ButtonSize, string> = { xs: "size-6", sm: "size-8", md: "size-10", lg: "size-12", xl: "size-14" };

export function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
  const size = useContext(SizeContext);
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={["flex items-center justify-center text-text-secondary [&_svg:not([class*='size-'])]:size-4", ellipsisSize[size], className].filter(Boolean).join(" ")}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More pages</span>
    </span>
  );
}
