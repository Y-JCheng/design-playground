import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Avatar, AvatarFallback, AvatarGroup } from "./avatar";
import { Kbd, KbdGroup } from "./kbd";
import { Progress, ProgressLabel, ProgressValue } from "./progress";

const meta = preview.meta({ title: "ui/Data display" });

export const AvatarDefault = meta.story({
  name: "Avatar",
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarFallback>YJ</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>CD</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("YJ")).toBeVisible();
  },
});

export const KbdDefault = meta.story({
  name: "Kbd",
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("K")).toBeVisible();
  },
});

export const ProgressDefault = meta.story({
  name: "Progress",
  render: () => (
    <Progress value={60} className="w-72">
      <ProgressLabel>Uploading</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "60");
  },
});

