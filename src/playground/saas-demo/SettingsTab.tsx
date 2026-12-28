"use client";

import { SaveIcon } from "lucide-react";
import { notifications } from "@/design-system/components/Notification";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InputOTP, InputOTPGroup } from "@/components/ui/input-otp";
import { Label } from "@/design-system/components/Label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/design-system/components/Accordion";
import { Autocomplete } from "@/design-system/components/Autocomplete";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { Checkbox } from "@/design-system/components/Checkbox";
import { Input } from "@/design-system/components/Input";
import { InputOTPSlot } from "@/design-system/components/InputOTPSlot";
import { MultiSelect } from "@/design-system/components/MultiSelect";
import { SelectWithSearchHistory } from "@/design-system/components/SelectWithSearchHistory";
import { Surface } from "@/design-system/components/Surface";
import { Switch } from "@/design-system/components/Switch";
import { Textarea } from "@/design-system/components/Textarea";
import { TreeSelect } from "@/design-system/components/TreeSelect";
import { faq, owners, regions, tags, teams } from "./data";

export function SettingsTab() {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Workspace</CardTitle>
          <CardDescription>Shown on invoices and emails.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Label htmlFor="ws-name">Name</Label>
          <Input id="ws-name" defaultValue="Northwind Cloud" />
          <Label>Billing owner</Label>
          <SelectWithSearchHistory storageKey="saas-demo-billing-owner" options={owners} aria-label="Billing owner" placeholder="Find a teammate" />
          <Label>Workspace tag</Label>
          <Autocomplete options={tags} aria-label="Workspace tag" placeholder="e.g. production" />
          <Label>Data regions</Label>
          <TreeSelect aria-label="Data regions" placeholder="Where is your data stored?" nodes={regions} defaultValue={["tw"]} />
          <Label>Notify teams</Label>
          <MultiSelect aria-label="Notify teams" options={teams} defaultValue={["billing", "ops", "support"]} placeholder="Choose teams" selectAll />
          <Label htmlFor="ws-about">About</Label>
          <Textarea id="ws-about" defaultValue="Fictional SaaS used to exercise the design system." />
          <div className="flex items-center gap-2"><Checkbox id="ws-public" defaultChecked /><Label htmlFor="ws-public">Show workspace in the public directory</Label></div>
          <Button className="w-fit" onClick={() => notifications.show({ variant: "success", title: "Settings saved" })}><SaveIcon />Save changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Two-factor and notifications.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center gap-3"><Switch id="mfa" defaultChecked /><Label htmlFor="mfa">Require two-factor sign-in</Label></div>
          <div className="flex items-center gap-3"><Switch id="digest" /><Label htmlFor="digest">Weekly email digest</Label></div>
          <Surface level="inset" className="flex flex-col gap-2">
            <Label>Verification code</Label>
            <InputOTP maxLength={6} aria-label="Verification code">
              <InputOTPGroup>{[0, 1, 2, 3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup>
            </InputOTP>
          </Surface>
        </CardContent>
      </Card>

      <section className="flex flex-col gap-3 xl:col-span-2">
        <h2 className="text-h6">Help</h2>
        <Accordion variant="separated" defaultValue={["0"]} className="max-w-2xl">
          {faq.map(([q, a], i) => (
            <AccordionItem key={q} value={String(i)}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
