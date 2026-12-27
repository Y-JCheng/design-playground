"use client";

import { InfoIcon, SearchXIcon, TriangleAlertIcon } from "lucide-react";
import { AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Alert } from "@/design-system/components/Alert";
import { Button } from "@/design-system/components/Button";
import { ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Progress } from "@/design-system/components/Progress";
import { Skeleton } from "@/design-system/components/Skeleton";
import { EmptyState } from "@/design-system/components/EmptyState";
import { NOTIFICATION_VARIANTS, Notification, NotificationHost, notifications } from "@/design-system/components/Notification";
import { DemoSection, SizeGuide } from "../Demo";
import { PROGRESS_GUIDE, BASIS_DISPLAY } from "../size-guidance";

export function AlertPanel() {
  const items = [
    ["info", "New version available", "Reload to get the latest charts."],
    ["success", "Report sent", "It will arrive within a few minutes."],
    ["warning", "Quota almost used", "You have used 90% of this month's queries."],
    ["error", "Sync failed", "Check the warehouse connection and retry."],
  ] as const;
  return (
    <DemoSection label="Statuses" description="A tint of the status colour with its own text colour (≥4.5:1); the icon and the words carry the status too. 16px radius, always raised.">
      <div className="flex flex-col gap-3">
        {items.map(([status, title, desc]) => (
          <Alert key={status} status={status} className="w-96">
            {status === "error" || status === "warning" ? <TriangleAlertIcon /> : <InfoIcon />}
            <AlertTitle>{title}</AlertTitle>
            <AlertDescription>{desc}</AlertDescription>
          </Alert>
        ))}
      </div>
    </DemoSection>
  );
}

export function ProgressPanel() {
  return (
    <>
      <SizeGuide rows={PROGRESS_GUIDE} basis={BASIS_DISPLAY} />
      <DemoSection label="With label" description="A tinted track with an info-coloured bar (≥3:1 on the track).">
        <Progress value={60} className="w-72">
          <ProgressLabel>Uploading</ProgressLabel>
          <ProgressValue />
        </Progress>
      </DemoSection>
      <DemoSection label="Sizes" description="Track height 4 · 6 · 8 · 12 (default) · 16px.">
        <div className="flex w-72 flex-col gap-4">
          {(["xs", "sm", "md", "lg", "xl"] as const).map((sz) => (
            <Progress key={sz} size={sz} value={60} aria-label={sz} />
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Statuses">
        <div className="flex w-72 flex-col gap-4">
          {(["info", "success", "warning", "error"] as const).map((st) => (
            <Progress key={st} status={st} value={70} aria-label={st} />
          ))}
        </div>
      </DemoSection>
    </>
  );
}

export function SkeletonPanel() {
  return (
    <DemoSection
      label="Card placeholder"
      description="Skeleton is the only loading indicator (there is no spinner). A faint ink tint that pulses; still when the user prefers reduced motion. Mark the loading region aria-busy and say what is loading in text."
    >
      <div className="flex items-center gap-4" aria-busy="true">
        <Skeleton shape="circle" className="size-10" />
        <div className="grid gap-2">
          <Skeleton shape="text" className="h-4 w-48" />
          <Skeleton shape="text" className="h-4 w-32" />
        </div>
        <Skeleton className="h-10 w-24" />
      </div>
    </DemoSection>
  );
}

export function NotificationPanel() {
  return (
    <>
      <DemoSection
        label="Raise one"
        description="notifications.show({ variant, title, message, action }) from any handler; one NotificationHost in the app shell. It closes itself after 5 seconds, or with the close button."
      >
        <NotificationHost />
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => notifications.show({ variant: "default", title: "Report queued", message: "It will arrive within a few minutes." })}>
            Default
          </Button>
          <Button variant="secondary" onClick={() => notifications.show({ variant: "success", title: "Settings saved" })}>
            Success
          </Button>
          <Button variant="secondary" onClick={() => notifications.show({ variant: "warning", title: "Quota almost used", message: "You have used 90% of this month's queries." })}>
            Warning
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              notifications.show({
                variant: "error",
                title: "Sync failed",
                message: "The billing provider did not answer.",
                action: { label: "Retry", onClick: () => notifications.show({ variant: "success", title: "Synced" }) },
              })
            }
          >
            Error with action
          </Button>
        </div>
      </DemoSection>
      <DemoSection label="Variants" description="Status shows in the icon tile and its screen-reader label; the text stays text-primary / text-secondary.">
        <div className="grid gap-4 sm:grid-cols-2">
          {NOTIFICATION_VARIANTS.map((v) => (
            <Notification key={v} variant={v} title={v[0].toUpperCase() + v.slice(1)} message="What happened, in a sentence." onClose={() => {}} />
          ))}
        </div>
      </DemoSection>
    </>
  );
}

export function EmptyStatePanel() {
  return (
    <>
      <DemoSection label="Default" description="Centres itself in the space it is given; place it in a Card, a table body or an inset well.">
        <div className="rounded-xl bg-bg-surface">
          <EmptyState />
        </div>
      </DemoSection>
      <DemoSection label="No results, with a way out">
        <div className="rounded-xl bg-bg-surface">
          <EmptyState
            icon={SearchXIcon}
            title="No customers match"
            description="Try a different name, or clear the filters to see everyone."
            action={<Button variant="secondary">Clear filters</Button>}
          />
        </div>
      </DemoSection>
    </>
  );
}
