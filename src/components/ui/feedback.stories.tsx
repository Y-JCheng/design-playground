import { expect } from "storybook/test";
import { InfoIcon, TriangleAlertIcon } from "lucide-react";
import preview from "../../../.storybook/preview";
import { Alert, AlertDescription, AlertTitle } from "./alert";
import { Badge } from "./badge";
import { Separator } from "./separator";
import { Skeleton } from "./skeleton";

const meta = preview.meta({ title: "ui/Feedback" });

export const AlertDefault = meta.story({
  name: "Alert",
  render: () => (
    <Alert className="w-96">
      <InfoIcon />
      <AlertTitle>Data refreshed</AlertTitle>
      <AlertDescription>Metrics were updated a minute ago.</AlertDescription>
    </Alert>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("alert")).toHaveTextContent("Data refreshed");
  },
});

export const AlertDestructive = meta.story({
  name: "Alert · destructive",
  render: () => (
    <Alert variant="destructive" className="w-96">
      <TriangleAlertIcon />
      <AlertTitle>Sync failed</AlertTitle>
      <AlertDescription>Check the warehouse connection and retry.</AlertDescription>
    </Alert>
  ),
});

export const BadgeVariants = meta.story({
  name: "Badge · variants",
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="ghost">Ghost</Badge>
    </div>
  ),
});

export const SkeletonLoading = meta.story({
  name: "Skeleton",
  render: () => (
    <div className="flex w-72 flex-col gap-2">
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-24 w-full" />
    </div>
  ),
});

export const SeparatorExample = meta.story({
  name: "Separator",
  render: () => (
    <div className="w-64 space-y-3 text-sm">
      <p>Above</p>
      <Separator />
      <p>Below</p>
    </div>
  ),
});
