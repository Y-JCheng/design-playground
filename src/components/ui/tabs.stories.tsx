import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Tabs, TabsContent } from "./tabs";
import { TabsList, TabsTrigger } from "@/design-system/components/Tabs";

// Tabs are always the design-system TabsList/TabsTrigger (line style, Button-height triggers).
// Only the Tabs root and TabsContent come from the vendor primitive.
const meta = preview.meta({
  component: Tabs,
  render: (args) => (
    <Tabs defaultValue="overview" {...args}>
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="trends">Trends</TabsTrigger>
        <TabsTrigger value="cohorts">Cohorts</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Overview panel</TabsContent>
      <TabsContent value="trends">Trends panel</TabsContent>
      <TabsContent value="cohorts">Cohorts panel</TabsContent>
    </Tabs>
  ),
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
    await userEvent.click(canvas.getByRole("tab", { name: "Trends" }));
    await expect(canvas.getByRole("tab", { name: "Trends" })).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByText("Trends panel")).toBeVisible();
  },
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-col gap-6">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Tabs key={size} defaultValue="overview">
          <TabsList size={size} aria-label={`Sections, ${size}`}>
            <TabsTrigger size={size} value="overview">Overview</TabsTrigger>
            <TabsTrigger size={size} value="trends">Trends</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview panel</TabsContent>
          <TabsContent value="trends">Trends panel</TabsContent>
        </Tabs>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("tab", { name: "Overview" })).toHaveLength(3);
  },
});
