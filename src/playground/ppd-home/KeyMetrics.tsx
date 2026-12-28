import { AiButton } from "@/design-system/components/AiButton";
import { Button } from "@/design-system/components/Button";
import { Card } from "@/design-system/components/Card";
import { TextLink } from "./TextLink";

function Stat({ value, unit, label, sub, danger }: { value: string; unit?: string; label: string; sub: string; danger?: boolean }) {
  return (
    <div className="flex-1 border-r px-4 py-4 last:border-r-0">
      <div className={danger ? "text-h4 text-status-error-text" : "text-h4"}>
        {value}
        {unit && <span className="ml-0.5 text-caption text-text-secondary">{unit}</span>}
      </div>
      <div className="mt-2 text-body2 font-medium">{label}</div>
      <div className="text-caption text-text-secondary">{sub}</div>
    </div>
  );
}

function Alertline({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 border-t px-4 py-2 text-caption">
      <span className="size-1.5 rounded-full bg-status-error-text" />
      <span className="flex-1">{children}</span>
      <Button variant="ghost" size="xs">Show details ▾</Button>
    </div>
  );
}

function MetricCard({ title, period, children }: { title: string; period: string; children: React.ReactNode }) {
  return (
    <Card className="gap-0 py-0">
      <div className="flex items-center justify-between px-4 pt-4">
        <h3 className="text-subtitle1 font-semibold">{title}</h3>
        <span className="text-caption text-text-secondary">{period}</span>
      </div>
      {children}
    </Card>
  );
}

export function KeyMetrics() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-h5">
          Key metrics <span className="ml-2 text-caption font-normal text-text-secondary">My customers · A, B, C</span>
        </h2>
        <TextLink>See all analytics →</TextLink>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <MetricCard title="New order confirmation" period="Past 90 days">
          <div className="flex">
            <Stat value="9.7" unit="%" label="Unconfirmed" sub="9 of 93 new orders" danger />
            <Stat value="11.4" unit="d" label="Avg. wait" sub="unconfirmed orders" />
            <div className="flex-1 px-4 py-4 text-caption">
              <div className="flex justify-between"><b>Customer B</b><span>3</span></div>
              <div className="flex justify-between text-text-secondary"><span>Customer A</span><span>2</span></div>
              <div className="mt-2 font-medium">Most aging orders</div>
              <div className="text-text-secondary">waiting ≥ 7 d</div>
            </div>
          </div>
          <Alertline><b>2 orders waiting &gt; 14 days</b> · longest OR26B0000930 (Customer B, 23.0 d)</Alertline>
        </MetricCard>
        <MetricCard title="On-time delivery" period="This week · w638">
          <div className="flex">
            <Stat value="8.3" unit="%" label="Missed target" sub="3 of 36 orders missed delivery target this week" danger />
            <Stat value="1" label="Below CVP" sub="target 99%" danger />
            <Stat value="0" label="Below CLIP" sub="target > 98% · all met" />
          </div>
          <Alertline><b>Customer B</b> below CVP target · 92.3%</Alertline>
        </MetricCard>
      </div>
      <AiButton className="w-fit">Dive deeper with CPO Copilot</AiButton>
    </section>
  );
}
