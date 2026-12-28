import { Tabs } from "@/components/ui/tabs";
import { Card } from "@/design-system/components/Card";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import { TabsList, TabsTrigger } from "@/design-system/components/Tabs";
import { TextLink } from "./TextLink";
import { newOrderRequests, pullInRequests, type Request } from "./data";

function Row({ r }: { r: Request }) {
  return (
    <div className="grid grid-cols-[1fr_1fr_auto] items-start gap-4 border-t py-3 text-caption">
      <div>
        <div className="flex items-center gap-2">
          <b className="text-body2 font-medium">{r.id}</b>
          {r.yourTurn && <StatusBadge size="xs">Your turn</StatusBadge>}
        </div>
        <div className="text-text-secondary">{r.meta}</div>
      </div>
      <div>
        <div className="text-text-secondary">Pending on <b className="font-medium text-text-primary">{r.pendingOn}</b></div>
        {r.note && <div className="text-text-secondary">{r.note}</div>}
        {r.warning && <div className="font-medium text-status-error-text">{r.warning}</div>}
      </div>
      <TextLink>{r.action}</TextLink>
    </div>
  );
}

function Panel({ title, stats, rows }: { title: string; stats: [string, string, string, string]; rows: Request[] }) {
  return (
    <Card className="gap-0 px-4 py-4">
      <h3 className="text-h6">{title}</h3>
      <p className="mt-2 text-body2 text-text-secondary">
        <b className="text-subtitle1 font-medium text-text-primary">{stats[0]}</b> {stats[1]} <span className="mx-2">|</span>
        <b className="text-subtitle1 font-medium text-text-primary"> {stats[2]}</b> {stats[3]}
      </p>
      <p className="mt-4 mb-2 text-overline text-text-secondary">Needs you · most urgent first</p>
      {rows.map((r) => <Row key={r.id} r={r} />)}
      <TextLink className="mt-auto self-end">View all requests →</TextLink>
    </Card>
  );
}

export function PendingTasks() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-h5">Pending tasks <StatusBadge size="md" className="ml-2 align-middle">8</StatusBadge></h2>
      <Tabs defaultValue="tasks">
        <TabsList>
          <TabsTrigger value="tasks">Tasks <StatusBadge size="xs">7</StatusBadge></TabsTrigger>
          <TabsTrigger value="routine">Routine work <StatusBadge size="xs">1</StatusBadge></TabsTrigger>
        </TabsList>
      </Tabs>
      <div className="grid grid-cols-2 gap-4">
        <Panel title="New Order Confirmation" stats={["20", "pending orders", "5", "requests require your action"]} rows={newOrderRequests} />
        <Panel title="Pull-in" stats={["4", "requests", "2", "require your action"]} rows={pullInRequests} />
      </div>
    </section>
  );
}
