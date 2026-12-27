import { Table, TableBody, TableCell, TableHead, TableHeader } from "@/components/ui/table";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import { TableRow } from "@/design-system/components/TableRow";
import { TextLink } from "./TextLink";
import { wipRows } from "./data";

const cols = ["Order", "Risk", "Customer", "Part", "Blocking stage", "Days over", "Fab commit", "Projected", "Gap", "Pre-warned", "Action"];

export function WipMonitoring() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-h5">
          WIP monitoring <StatusBadge size="md" className="ml-2 align-middle">9</StatusBadge>
          <span className="ml-2 text-caption font-normal">
            <span className="text-status-error-text">4 at risk</span> <span className="text-text-secondary">· 2 approaching</span>
          </span>
        </h2>
        <TextLink>View all WIP →</TextLink>
      </div>
      <Table>
        <TableHeader>
          <TableRow>{cols.map((c) => <TableHead key={c}>{c}</TableHead>)}</TableRow>
        </TableHeader>
        <TableBody>
          {wipRows.map((r) => (
            <TableRow key={r.order}>
              <TableCell>{r.order}</TableCell>
              <TableCell className="text-status-error-text"><span className="mr-1">●</span>{r.risk}</TableCell>
              <TableCell>{r.customer}</TableCell>
              <TableCell className="max-w-44 whitespace-normal">{r.part}</TableCell>
              <TableCell>{r.stage}</TableCell>
              <TableCell>{r.daysOver}</TableCell>
              <TableCell>{r.fabCommit}</TableCell>
              <TableCell className="text-status-error-text">{r.projected}</TableCell>
              <TableCell>{r.gap}</TableCell>
              <TableCell>{r.prewarned ?? "—"}</TableCell>
              <TableCell>
                <div className="flex">
                  <TextLink size="xs" className="px-1.5">Open</TextLink>
                  <TextLink size="xs" className="px-1.5">Watch</TextLink>
                  <TextLink size="xs" className="px-1.5">Dismiss</TextLink>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
