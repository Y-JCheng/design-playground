import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { BreadcrumbLink, BreadcrumbPage } from "@/design-system/components/Breadcrumb";
import {
  Pagination,
  PaginationEllipsis,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/design-system/components/Pagination";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { TabsList, TabsTrigger } from "@/design-system/components/Tabs";
import { DemoSection, SizeGuide } from "../Demo";
import { BUTTON_GUIDE, BASIS_INTERACTIVE } from "../size-guidance";

export function TabsPanel() {
  return (
    <>
      <SizeGuide rows={BUTTON_GUIDE} basis={BASIS_INTERACTIVE} />
      <DemoSection label="Default" description="Line style only: the selected tab has a primary underline and foreground text; idle tabs are secondary text.">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="cohorts">Cohorts</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview panel</TabsContent>
          <TabsContent value="trends">Trends panel</TabsContent>
          <TabsContent value="cohorts">Cohorts panel</TabsContent>
        </Tabs>
      </DemoSection>
      <DemoSection label="Sizes" description="Tab height 24 · 32 · 40 · 48 · 56px, the same scale as Button.">
        <div className="grid gap-3">
          {(["xs", "sm", "md", "lg", "xl"] as const).map((sz) => (
            <Tabs key={sz} defaultValue="a">
              <TabsList size={sz}>
                <TabsTrigger size={sz} value="a">
                  Overview
                </TabsTrigger>
                <TabsTrigger size={sz} value="b">
                  Trends
                </TabsTrigger>
              </TabsList>
            </Tabs>
          ))}
        </div>
      </DemoSection>
    </>
  );
}

export function BreadcrumbPanel() {
  return (
    <DemoSection label="Default">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Models</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Trend</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </DemoSection>
  );
}

export function PaginationPanel() {
  const row = (size: "xs" | "sm" | "md" | "lg" | "xl") => (
    <Pagination key={size} size={size} className="mx-0 justify-start">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        {["1", "2", "3"].map((n) => (
          <PaginationItem key={n}>
            <PaginationLink href="#" isActive={n === "2"}>
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
  return (
    <>
      <SizeGuide rows={BUTTON_GUIDE} basis={BASIS_INTERACTIVE} />
      <DemoSection label="Default" description="Current page = the neutral light (secondary) Button; other pages and previous / next = the ghost Button.">
        {row("sm")}
      </DemoSection>
      <DemoSection label="Sizes" description="Same scale and radius as Button: 24 · 32 · 40 · 48 · 56px.">
        <div className="grid gap-3">{(["xs", "sm", "md", "lg", "xl"] as const).map(row)}</div>
      </DemoSection>
    </>
  );
}
