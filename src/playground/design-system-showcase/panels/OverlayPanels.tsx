import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { DrawerContent } from "@/design-system/components/DrawerContent";
import { Button } from "@/design-system/components/Button";
import { DialogContent } from "@/design-system/components/DialogContent";
import { AlertDialogFooter, DialogFooter } from "@/design-system/components/DialogFooter";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuRadioItem } from "@/design-system/components/DropdownMenu";
import { InfoTooltip } from "@/design-system/components/InfoTooltip";
import { PopoverContent } from "@/design-system/components/PopoverContent";
import { HoverCard } from "@/components/ui/hover-card";
import { HoverCardTrigger } from "@/design-system/components/HoverCardTrigger";
import { HoverCardContent } from "@/design-system/components/HoverCardContent";
import {
  Popover,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipTrigger } from "@/design-system/components/TooltipTrigger";
import { TooltipContent } from "@/design-system/components/TooltipContent";
import { DemoSection, SizeGuide } from "../Demo";
import { DRAWER_GUIDE, BASIS_DISPLAY } from "../size-guidance";

export function DialogPanel() {
  return (
    <DemoSection label="Default">
      <Dialog>
        <DialogTrigger render={<Button variant="destructive" className="w-fit" />}>Delete report</DialogTrigger>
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
    </DemoSection>
  );
}

export function AlertDialogPanel() {
  return (
    <DemoSection label="Default">
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive" className="w-fit" />}>Delete model</AlertDialogTrigger>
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
    </DemoSection>
  );
}

const DRAWER_SIDES = [
  ["left", "Left"],
  ["right", "Right"],
  ["up", "Top"],
  ["down", "Bottom"],
] as const;

function DemoDrawer({ label, side = "right", size = "sm" }: { label: string; side?: "left" | "right" | "up" | "down"; size?: "xs" | "sm" | "md" | "lg" | "xl" }) {
  return (
    <Drawer swipeDirection={side}>
      <DrawerTrigger render={<Button variant="secondary" className="w-fit" />}>{label}</DrawerTrigger>
      <DrawerContent size={size}>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>
            Slides in from the {side === "up" ? "top" : side === "down" ? "bottom" : side}, size {size}.
          </DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  );
}

export function DrawerPanel() {
  return (
    <>
      <SizeGuide rows={DRAWER_GUIDE} basis={BASIS_DISPLAY} />
      <DemoSection label="Positions" description="An opaque surface (it holds controls, so no glass) on shadow-overlay, no border, 16px radius on the free corners.">
        <div className="flex flex-wrap gap-2">
          {DRAWER_SIDES.map(([side, label]) => (
            <DemoDrawer key={side} side={side} label={label} />
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Size" description="Width of a left / right drawer: 20 · 24 · 28 (default) · 36 · 48rem. The maximum height of a top / bottom drawer: 30 · 40 · 50 · 65 · 80dvh.">
        <div className="flex flex-wrap gap-2">
          {(["xs", "sm", "md", "lg", "xl"] as const).map((sz) => (
            <DemoDrawer key={sz} size={sz} label={sz} />
          ))}
        </div>
      </DemoSection>
    </>
  );
}

export function DropdownMenuPanel() {
  return (
    <>
      <DemoSection label="Default" description="Rows are 32px tall with an 8px radius (the menu's 12px minus its 4px padding). Hover and keyboard focus mix a thin layer of ink into the row.">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="secondary" className="w-fit" />}>Actions</DropdownMenuTrigger>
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
      </DemoSection>
      <DemoSection label="Selected rows" description="Checked and selected rows use the soft info tint (selected-bg), the same as a selected nav or list row.">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="secondary" className="w-fit" />}>View</DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Columns</DropdownMenuLabel>
              <DropdownMenuCheckboxItem defaultChecked>Status</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem>Owner</DropdownMenuCheckboxItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuRadioGroup defaultValue="week">
              <DropdownMenuLabel>Range</DropdownMenuLabel>
              <DropdownMenuRadioItem value="day">Day</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="week">Week</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </DemoSection>
    </>
  );
}

export function PopoverPanel() {
  return (
    <>
    <DemoSection label="Positions" description="side: top · right · bottom · left; it flips when there is no room.">
      <div className="flex flex-wrap gap-2 py-16">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Popover key={side}>
            <PopoverTrigger render={<Button variant="secondary" className="w-fit capitalize" />}>{side}</PopoverTrigger>
            <PopoverContent side={side}>
              <PopoverDescription>Positioned at the {side}.</PopoverDescription>
            </PopoverContent>
          </Popover>
        ))}
      </div>
    </DemoSection>
    <DemoSection label="Default">
      <Popover>
        <PopoverTrigger render={<Button variant="secondary" className="w-fit" />}>Details</PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Model details</PopoverTitle>
            <PopoverDescription>Trained last week.</PopoverDescription>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </DemoSection>
    </>
  );
}

export function HoverCardPanel() {
  return (
    <DemoSection label="Default">
      <HoverCard>
        <HoverCardTrigger render={<Button variant="link" className="w-fit" />}>@design-system</HoverCardTrigger>
        <HoverCardContent>Tokens, components and docs.</HoverCardContent>
      </HoverCard>
    </DemoSection>
  );
}

export function TooltipPanel() {
  return (
    <>
    <DemoSection label="Positions" description="side: top · right (default) · bottom · left. It opens with no delay and closes on Escape.">
      <div className="flex flex-wrap gap-2 py-10">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="secondary" className="w-fit capitalize" />}>{side}</TooltipTrigger>
            <TooltipContent side={side}>{side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </DemoSection>
    <DemoSection label="Default">
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" className="w-fit" />}>Hover me</TooltipTrigger>
        <TooltipContent>Refreshes every 15 minutes</TooltipContent>
      </Tooltip>
    </DemoSection>
    </>
  );
}

export function InfoTooltipPanel() {
  return (
    <>
      <DemoSection label="Next to a title" description="A 24px button around a 16px icon: Tab to it, Escape closes. It opens with no delay.">
        <div className="flex items-center gap-1">
          <h3 className="text-h6">Monthly revenue</h3>
          <InfoTooltip label="Recognised revenue, net of refunds, in USD. Updated every 15 minutes." />
        </div>
      </DemoSection>
      <DemoSection label="Sides">
        <div className="flex items-center gap-6 py-8">
          {(["top", "right", "bottom", "left"] as const).map((side) => (
            <span key={side} className="flex items-center gap-1 text-body2 capitalize">
              {side}
              <InfoTooltip side={side} label={"Opens to the " + side} />
            </span>
          ))}
        </div>
      </DemoSection>
    </>
  );
}
