import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

const meta = preview.meta({
  component: Card,
  render: (args) => (
    <Card className="w-80" {...args}>
      <CardHeader>
        <CardTitle>Monthly revenue</CardTitle>
        <CardDescription>Compared with last month</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Export
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold">$128,400</p>
      </CardContent>
    </Card>
  ),
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("$128,400")).toBeVisible();
  },
});

export const Small = meta.story({ args: { size: "sm" } });

export const WithFooter = meta.story({
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Weekly report</CardTitle>
        <CardDescription>Sent every Monday</CardDescription>
      </CardHeader>
      <CardContent>Includes revenue, users and churn.</CardContent>
      <CardFooter>
        <Button size="sm">Edit schedule</Button>
      </CardFooter>
    </Card>
  ),
});
