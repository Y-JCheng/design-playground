import { expect, waitFor, within } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip";

const meta = preview.meta({ title: "ui/Overlays" });

export const DialogExample = meta.story({
  name: "Dialog",
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Delete report</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete report?</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delete report" }));
    const body = within(canvasElement.ownerDocument.body);
    const dialog = await body.findByRole("dialog");
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(body.getByText("This cannot be undone.")).toBeVisible();
  },
});

export const DropdownMenuExample = meta.story({
  name: "Dropdown menu",
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>Actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Report</DropdownMenuLabel>
          <DropdownMenuItem>Duplicate</DropdownMenuItem>
          <DropdownMenuItem>Share</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Actions" }));
    const body = within(canvasElement.ownerDocument.body);
    const item = await body.findByRole("menuitem", { name: "Share" });
    await waitFor(() => expect(item).toBeVisible());
  },
});

export const TooltipExample = meta.story({
  name: "Tooltip",
  render: () => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
      <TooltipContent>Refreshes every 15 minutes</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Hover me" }));
    const body = within(canvasElement.ownerDocument.body);
    const tip = await body.findByText("Refreshes every 15 minutes");
    await waitFor(() => expect(tip).toBeVisible());
  },
});
