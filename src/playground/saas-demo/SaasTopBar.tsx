"use client";

import { BellIcon, HelpCircleIcon, RefreshCwIcon } from "lucide-react";
import { useState } from "react";
import { notifications } from "@/design-system/components/Notification";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Combobox, ComboboxEmpty, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { DropdownMenu, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { HoverCard } from "@/components/ui/hover-card";
import { Popover, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Avatar, AvatarFallback } from "@/design-system/components/Avatar";
import { BreadcrumbLink, BreadcrumbPage } from "@/design-system/components/Breadcrumb";
import { Button } from "@/design-system/components/Button";
import { ComboboxContent } from "@/design-system/components/ComboboxContent";
import { ComboboxInput } from "@/design-system/components/ComboboxInput";
import { DropdownMenuContent, DropdownMenuItem } from "@/design-system/components/DropdownMenu";
import { HoverCardContent } from "@/design-system/components/HoverCardContent";
import { HoverCardTrigger } from "@/design-system/components/HoverCardTrigger";
import { Kbd } from "@/design-system/components/Kbd";
import { PopoverContent } from "@/design-system/components/PopoverContent";
import { Separator } from "@/design-system/components/Separator";
import { Skeleton } from "@/design-system/components/Skeleton";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import { ToggleGroup, ToggleGroupItem } from "@/design-system/components/Toggle";
import { ThemeToggle } from "@/design-system/theme/ThemeToggle";

const searchItems = ["Acme Robotics", "Globex Logistics", "Initech Labs", "Invoice #1042", "Plan: Enterprise"];

export function SaasTopBar() {
  const [syncing, setSyncing] = useState(false);

  function sync() {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      notifications.show({ variant: "success", title: "Synced with billing provider" });
    }, 1500);
  }

  return (
    <header className="flex flex-wrap items-center gap-3 border-b bg-bg-surface px-page py-3">
      <Breadcrumb className="mr-auto">
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="#">Northwind</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="#">Workspace</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>Dashboard</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Combobox items={searchItems}>
        <ComboboxInput placeholder="Search customers, invoices…" aria-label="Search" triggerLabel="Show results" className="w-52" />
        <ComboboxContent>
          <ComboboxEmpty>No match</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => <ComboboxItem key={item} value={item}>{item}</ComboboxItem>}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <span className="hidden items-center gap-1 text-caption text-text-secondary desktop:flex">
        <Kbd size="xs">⌘</Kbd><Kbd size="xs">K</Kbd>
      </span>

      <ToggleGroup defaultValue={["30d"]} aria-label="Date range">
        <ToggleGroupItem value="7d">7d</ToggleGroupItem>
        <ToggleGroupItem value="30d">30d</ToggleGroupItem>
        <ToggleGroupItem value="90d">90d</ToggleGroupItem>
      </ToggleGroup>

      <Button variant="secondary" onClick={sync} disabled={syncing} aria-busy={syncing}>
        {syncing ? <Skeleton shape="circle" className="size-4" /> : <RefreshCwIcon />}
        {syncing ? "Syncing…" : "Sync"}
      </Button>

      <Separator orientation="vertical" className="h-6" />

      <HoverCard>
        <HoverCardTrigger render={<Button variant="ghost" iconOnly aria-label="Help" />}><HelpCircleIcon /></HoverCardTrigger>
        <HoverCardContent>
          <p className="text-body2 font-medium">Need a hand?</p>
          <p className="text-caption text-text-secondary">Docs, status page and support are one click away.</p>
        </HoverCardContent>
      </HoverCard>

      <Popover>
        <PopoverTrigger render={<Button variant="ghost" iconOnly aria-label="Notifications" />}><BellIcon /></PopoverTrigger>
        <PopoverContent align="end">
          <PopoverHeader>
            <PopoverTitle>Notifications</PopoverTitle>
            <PopoverDescription>3 unread</PopoverDescription>
          </PopoverHeader>
          <div className="flex flex-col gap-2 text-body2">
            <span><StatusBadge status="warning" size="sm">Billing</StatusBadge> Umbrella Health payment failed</span>
            <span><StatusBadge status="success" size="sm">Growth</StatusBadge> Acme Robotics upgraded</span>
          </div>
        </PopoverContent>
      </Popover>

      <ThemeToggle />

      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" iconOnly aria-label="MC, account menu" />}>
          <Avatar size="sm" color="ai"><AvatarFallback>MC</AvatarFallback></Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuLabel>mia@northwind.test</DropdownMenuLabel>
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>API keys</DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
