"use client";

import { Tabs, TabsContent } from "@/components/ui/tabs";
import { NotificationHost } from "@/design-system/components/Notification";
import { TabsList, TabsTrigger } from "@/design-system/components/Tabs";
import { BillingTab } from "./BillingTab";
import { CustomersTab } from "./CustomersTab";
import { OverviewTab } from "./OverviewTab";
import { SaasSidebar } from "./SaasSidebar";
import { SettingsTab } from "./SettingsTab";
import { SaasTopBar } from "./SaasTopBar";

/**
 * Northwind Cloud: a fictional SaaS admin that uses every design-system component.
 *
 * Branding is kept to a minimum: a 4px brand-red stripe across the very top, plus the logo mark. The brand
 * red is only ΔE 9–13 from the error reds, so nothing that carries state or an action uses it.
 */
export function SaasApp() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-canvas">
      <div aria-hidden className="h-1 bg-brand-accent" />
      <div className="flex flex-1">
        <SaasSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <SaasTopBar />
          <main className="flex flex-col gap-6 px-page py-6">
            <Tabs defaultValue="overview" className="gap-6">
              <TabsList aria-label="Sections">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="customers">Customers</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>
              <TabsContent value="overview"><OverviewTab /></TabsContent>
              <TabsContent value="customers"><CustomersTab /></TabsContent>
              <TabsContent value="billing"><BillingTab /></TabsContent>
              <TabsContent value="settings"><SettingsTab /></TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
      <NotificationHost />
    </div>
  );
}
