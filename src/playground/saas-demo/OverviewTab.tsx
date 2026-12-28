"use client";

import { AlertTriangleIcon, TrendingUpIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card } from "@/design-system/components/Card";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/design-system/components/Accordion";
import { Alert } from "@/design-system/components/Alert";
import { Avatar, AvatarFallback } from "@/design-system/components/Avatar";
import { DataChart } from "@/design-system/components/DataChart";
import { Progress } from "@/design-system/components/Progress";
import { SentimentButton } from "@/design-system/components/SentimentButton";
import { Skeleton } from "@/design-system/components/Skeleton";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import { Surface } from "@/design-system/components/Surface";
import { activity, faq, mrrTrend, planMix } from "./data";

const kpis = [
  { label: "MRR", value: "$74.2k", delta: "+9.1%", status: "success" as const },
  { label: "Active accounts", value: "701", delta: "+24", status: "success" as const },
  { label: "Churn", value: "2.8%", delta: "+0.4 pt", status: "warning" as const },
  { label: "Trial → paid", value: "31%", delta: "-2 pt", status: "error" as const },
];

export function OverviewTab() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <Alert status="warning">
        <AlertTriangleIcon />
        <AlertTitle>2 invoices need attention</AlertTitle>
        <AlertDescription>Umbrella Health and Soylent Foods have failed payments for 7+ days.</AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardHeader>
              <CardDescription>{k.label}</CardDescription>
              {loading ? (
                <Skeleton shape="text" className="h-8 w-24" />
              ) : (
                <CardTitle className="text-h4">{k.value}</CardTitle>
              )}
            </CardHeader>
            <CardContent>
              {loading ? <Skeleton shape="text" className="h-5 w-16" /> : <StatusBadge status={k.status} size="sm"><TrendingUpIcon className="size-3" />{k.delta}</StatusBadge>}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card raised className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Recurring revenue</CardTitle>
            <CardDescription>MRR, new and churned, $k</CardDescription>
          </CardHeader>
          <CardContent>
            <DataChart
              height={300}
              options={{
                data: mrrTrend,
                series: [
                  { type: "line", xKey: "month", yKey: "mrr", yName: "MRR" },
                  { type: "bar", xKey: "month", yKey: "newMrr", yName: "New" },
                  { type: "bar", xKey: "month", yKey: "churn", yName: "Churned" },
                ],
              }}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Plan mix</CardTitle>
            <CardDescription>Accounts per plan</CardDescription>
          </CardHeader>
          <CardContent>
            <DataChart height={300} options={{ data: planMix, series: [{ type: "donut", angleKey: "accounts", legendItemKey: "plan" }] }} />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-3">
            {activity.map((a) => (
              <div key={a.what} className="flex items-center gap-3">
                <Avatar size="sm" color={a.status}><AvatarFallback>{a.who.split(" ").map((w) => w[0]).join("")}</AvatarFallback></Avatar>
                <p className="min-w-0 flex-1 text-body2"><strong>{a.who}</strong> {a.what}</p>
                <StatusBadge status={a.status} size="sm">{a.when}</StatusBadge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Surface level="inset" className="flex flex-col gap-4">
          <h2 className="text-subtitle1">Quota</h2>
          {(
            [
              ["API calls", 42, "info"],
              ["Storage", 68, "success"],
              ["Seats", 91, "warning"],
              ["Egress", 103, "error"],
            ] as const
          ).map(([name, v, status]) => (
            <Progress key={name} value={Math.min(v, 100)} status={status} aria-label={name}>
              <ProgressLabel>{name}</ProgressLabel>
              <ProgressValue />
            </Progress>
          ))}
          <SentimentButton sentiment="primary" variant="light">Upgrade quota</SentimentButton>
        </Surface>
      </div>

      <section className="flex flex-col gap-2">
        <h2 className="text-h6">Quick answers</h2>
        <Accordion multiple defaultValue={["0"]} className="w-full max-w-xl">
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
