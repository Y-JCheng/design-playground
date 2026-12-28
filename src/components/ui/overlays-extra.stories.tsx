import { expect, userEvent, waitFor, within } from "storybook/test";
import preview from "../../../.storybook/preview";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./drawer";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";
import { Toaster } from "./sonner";
import { toast } from "sonner";

const meta = preview.meta({ title: "ui/Overlays extra" });

export const AlertDialogDefault = meta.story({
  name: "AlertDialog",
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline">Delete model</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this model?</AlertDialogTitle>
          <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Delete model" }));
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(body.getByText("Delete this model?")).toBeVisible());
  },
});

export const DrawerDefault = meta.story({
  name: "Drawer",
  render: () => (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline">Open drawer</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Narrow the table.</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(body.getByText("Filters")).toBeVisible());
  },
});

export const PopoverDefault = meta.story({
  name: "Popover",
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Details</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Model details</PopoverTitle>
          <PopoverDescription>Trained last week.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Details" }));
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(body.getByText("Model details")).toBeVisible());
  },
});

export const HoverCardDefault = meta.story({
  name: "HoverCard",
  render: () => (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link">@design-system</Button>} />
      <HoverCardContent>Tokens, components and docs.</HoverCardContent>
    </HoverCard>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "@design-system" }));
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(body.getByText("Tokens, components and docs.")).toBeVisible());
  },
});

export const SonnerToast = meta.story({
  name: "Sonner toast",
  render: () => (
    <>
      <Toaster />
      <Button onClick={() => toast("Saved")}>Show toast</Button>
    </>
  ),
  play: async ({ canvas, canvasElement }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Show toast" }));
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(body.getByText("Saved")).toBeVisible());
  },
});
