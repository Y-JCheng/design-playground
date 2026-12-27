"use client";

import type { ColDef } from "ag-grid-community";
import { PlusIcon, SearchIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { notifications } from "@/design-system/components/Notification";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Drawer, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { Select, SelectItem, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/design-system/components/Avatar";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { DataGrid } from "@/design-system/components/DataGrid";
import { DialogContent } from "@/design-system/components/DialogContent";
import { AlertDialogFooter, DialogFooter } from "@/design-system/components/DialogFooter";
import { DrawerContent } from "@/design-system/components/DrawerContent";
import { Input } from "@/design-system/components/Input";
import { InputGroup } from "@/design-system/components/InputGroup";
import { Pagination, PaginationLink, PaginationNext, PaginationPrevious } from "@/design-system/components/Pagination";
import { Progress } from "@/design-system/components/Progress";
import { SelectContent } from "@/design-system/components/SelectContent";
import { SelectTrigger } from "@/design-system/components/SelectTrigger";
import { Separator } from "@/design-system/components/Separator";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import { Textarea } from "@/design-system/components/Textarea";
import { customers, type Customer } from "./data";

const planItems = [
  { value: "all", label: "All plans" },
  { value: "Free", label: "Free" },
  { value: "Team", label: "Team" },
  { value: "Business", label: "Business" },
  { value: "Enterprise", label: "Enterprise" },
];

export function CustomersTab() {
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState("all");
  const [open, setOpen] = useState<Customer | null>(null);

  const rows = useMemo(
    () => customers.filter((c) => (plan === "all" || c.plan === plan) && c.company.toLowerCase().includes(query.toLowerCase())),
    [query, plan],
  );

  const columnDefs = useMemo<ColDef<Customer>[]>(
    () => [
      {
        field: "company",
        headerName: "Company",
        flex: 1.4,
        cellRenderer: ({ data }: { data: Customer }) => (
          <span className="flex items-center gap-2">
            <Avatar size="xs" color={data.status}><AvatarFallback>{data.company[0]}</AvatarFallback></Avatar>
            {data.company}
          </span>
        ),
      },
      { field: "owner", headerName: "Owner", flex: 1 },
      { field: "plan", headerName: "Plan", width: 120 },
      { field: "mrr", headerName: "MRR", width: 110, valueFormatter: ({ value }) => "$" + Number(value).toLocaleString("en-US") },
      { field: "seats", headerName: "Seats", width: 90 },
      { field: "state", headerName: "Status", width: 130, cellRenderer: ({ data }: { data: Customer }) => <StatusBadge status={data.status}>{data.state}</StatusBadge> },
      { headerName: "Actions", width: 110, sortable: false, filter: false, cellRenderer: ({ data }: { data: Customer }) => <Button variant="ghost" size="xs" onClick={() => setOpen(data)}>Details</Button> },
    ],
    [],
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <InputGroup className="w-64">
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput aria-label="Search customers" placeholder="Search customers" value={query} onChange={(e) => setQuery(e.target.value)} />
        </InputGroup>
        <Select value={plan} onValueChange={(v) => v && setPlan(v)} items={planItems}>
          <SelectTrigger variant="outline" className="w-40" aria-label="Plan filter"><SelectValue /></SelectTrigger>
          <SelectContent>
            {planItems.map((p) => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
          </SelectContent>
        </Select>

        <Dialog>
          <DialogTrigger render={<Button className="ml-auto" />}><PlusIcon />Add customer</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add customer</DialogTitle>
              <DialogDescription>Creates a trial workspace. Fictional form.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-3">
              <Label htmlFor="new-company">Company</Label>
              <Input id="new-company" placeholder="Acme Inc." />
              <Label htmlFor="new-notes">Notes</Label>
              <Textarea id="new-notes" placeholder="How did they hear about us?" />
            </div>
            <DialogFooter>
              <Button onClick={() => notifications.show({ variant: "success", title: "Customer added" })}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <DataGrid<Customer> rowData={rows} columnDefs={columnDefs} />
      </Card>

      <Pagination className="mx-0 justify-between">
        <span className="text-caption text-text-secondary">Showing {rows.length} of {customers.length}</span>
        <PaginationContent>
          <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
          <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
          <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
          <PaginationItem><PaginationNext href="#" /></PaginationItem>
        </PaginationContent>
      </Pagination>

      <Drawer open={open !== null} onOpenChange={(o) => !o && setOpen(null)} swipeDirection="right">
        <DrawerContent size="md">
          <DrawerHeader>
            <DrawerTitle>{open?.company}</DrawerTitle>
            <DrawerDescription>{open?.plan} plan · owner {open?.owner}</DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-4 px-4">
            <Progress value={open?.health ?? 0} status={(open?.health ?? 0) > 70 ? "success" : (open?.health ?? 0) > 45 ? "warning" : "error"} aria-label="Health score" />
            <p className="text-caption text-text-secondary">Health score {open?.health}/100</p>
            <Separator />
            <Label htmlFor="cust-note">Internal note</Label>
            <Textarea id="cust-note" placeholder="Add a note for the team" />
          </div>
          <DrawerFooter>
            <Button onClick={() => { notifications.show({ variant: "default", title: "Note saved" }); setOpen(null); }}>Save</Button>
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="destructive" />}>Archive customer</AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Archive {open?.company}?</AlertDialogTitle>
                  <AlertDialogDescription>Their workspace becomes read-only.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => { notifications.show({ variant: "default", title: "Customer archived" }); setOpen(null); }}>Archive</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
