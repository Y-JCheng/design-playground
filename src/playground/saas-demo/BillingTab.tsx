"use client";

import { useState } from "react";
import { notifications } from "@/design-system/components/Notification";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/design-system/components/RadioGroup";
import { Table, TableBody, TableCell, TableHead, TableHeader } from "@/components/ui/table";
import { Card } from "@/design-system/components/Card";
import { Checkbox } from "@/design-system/components/Checkbox";
import { RadioGroupItem } from "@/design-system/components/RadioGroupItem";
import { SentimentButton } from "@/design-system/components/SentimentButton";
import { Slider } from "@/design-system/components/Slider";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import { Switch } from "@/design-system/components/Switch";
import { TableRow } from "@/design-system/components/TableRow";
import { Toggle } from "@/design-system/components/Toggle";

const plans = [
  { id: "team", name: "Team", price: 12, blurb: "Up to 50 seats" },
  { id: "business", name: "Business", price: 38, blurb: "SSO, audit log" },
  { id: "enterprise", name: "Enterprise", price: 96, blurb: "Dedicated support" },
];

const invoices = [
  { id: "#1042", date: "Dec 1", amount: "$74,210", status: "success" as const, label: "Paid" },
  { id: "#1041", date: "Nov 1", amount: "$68,030", status: "success" as const, label: "Paid" },
  { id: "#1040", date: "Oct 1", amount: "$61,480", status: "warning" as const, label: "Pending" },
  { id: "#1039", date: "Sep 1", amount: "$57,900", status: "error" as const, label: "Failed" },
];

export function BillingTab() {
  const [plan, setPlan] = useState("business");
  const [seats, setSeats] = useState(40);
  const [annual, setAnnual] = useState(true);
  const [picked, setPicked] = useState<string[]>([]);
  const price = plans.find((p) => p.id === plan)!.price;
  const total = Math.round(price * seats * (annual ? 0.8 : 1));

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
      <Card className="xl:col-span-2">
        <CardHeader>
          <CardTitle>Plan</CardTitle>
          <CardDescription>Pick a plan and seat count.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <RadioGroup value={plan} onValueChange={(v) => setPlan(String(v))} aria-label="Plan" className="grid gap-3 sm:grid-cols-3">
            {plans.map((p) => (
              <Label key={p.id} htmlFor={"plan-" + p.id} className="flex cursor-pointer items-start gap-2 rounded-xl bg-bg-subtle p-4">
                <RadioGroupItem id={"plan-" + p.id} value={p.id} />
                <span className="flex flex-col"><span className="text-body2 font-medium">{p.name} · ${p.price}</span><span className="text-caption text-text-secondary">{p.blurb}</span></span>
              </Label>
            ))}
          </RadioGroup>
          <div className="flex flex-col gap-2">
            <Label htmlFor="seats">Seats: {seats}</Label>
            <Slider id="seats" aria-label="Seats" value={seats} min={5} max={200} onValueChange={(v) => setSeats(Array.isArray(v) ? v[0] : v)} />
          </div>
          <div className="flex items-center gap-3">
            <Switch id="annual" checked={annual} onCheckedChange={setAnnual} />
            <Label htmlFor="annual">Bill annually (save 20%)</Label>
            <Toggle className="ml-auto" pressed={false} onPressedChange={() => notifications.show({ variant: "default", title: "Added to comparison" })} aria-label="Compare plans">Compare</Toggle>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-auto text-h5">${total.toLocaleString("en-US")}<span className="text-caption text-text-secondary"> / month</span></span>
            <SentimentButton sentiment="neutral" variant="subtle">Cancel</SentimentButton>
            <SentimentButton sentiment="info" variant="light" onClick={() => notifications.show({ variant: "default", title: "Quote emailed" })}>Get quote</SentimentButton>
            <SentimentButton sentiment="success" onClick={() => notifications.show({ variant: "success", title: "Plan updated" })}>Confirm</SentimentButton>
            <SentimentButton sentiment="critical" variant="link">Downgrade</SentimentButton>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
          <CardDescription>Select to download.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8"><span className="sr-only">Select</span></TableHead>
                <TableHead>Invoice</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell>
                    <Checkbox
                      aria-label={"Select " + inv.id}
                      checked={picked.includes(inv.id)}
                      onCheckedChange={(c) => setPicked((p) => (c ? [...p, inv.id] : p.filter((x) => x !== inv.id)))}
                    />
                  </TableCell>
                  <TableCell>{inv.id} · {inv.date}</TableCell>
                  <TableCell>{inv.amount}</TableCell>
                  <TableCell><StatusBadge status={inv.status}>{inv.label}</StatusBadge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <SentimentButton className="mt-4" variant="light" disabled={picked.length === 0} onClick={() => notifications.show({ variant: "default", title: `Downloading ${picked.length} invoice(s)` })}>
            Download {picked.length || ""}
          </SentimentButton>
        </CardContent>
      </Card>
    </div>
  );
}
