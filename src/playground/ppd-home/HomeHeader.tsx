import { PlusIcon, SparklesIcon, WrenchIcon } from "lucide-react";
import { Button } from "@/design-system/components/Button";
import { Checkbox } from "@/design-system/components/Checkbox";
import { StatusBadge } from "@/design-system/components/StatusBadge";

export function TopBar() {
  return (
    <div className="flex items-center gap-4 border-b bg-bg-surface px-4 py-2 text-caption">
      <span>
        <b className="font-medium">Yu-Ting Lin</b> <span className="text-text-secondary">· APC&nbsp; Assigned: Customers A, B, C</span>
      </span>
      <label className="ml-auto flex items-center gap-2">
        <Checkbox /> Provenance
      </label>
      <Button variant="secondary" size="sm">Inbox <StatusBadge size="xs">4</StatusBadge></Button>
      <Button variant="secondary" size="sm"><WrenchIcon /> Tools</Button>
      <Button size="sm"><SparklesIcon /> CPO Copilot</Button>
    </div>
  );
}

export function HomeHeader() {
  return (
    <header className="flex items-start justify-between">
      <div>
        <h1 className="text-h4">
          Home <span className="text-body2 font-normal text-text-secondary">w638 · Thu 07:05</span>
        </h1>
        <p className="mt-2 text-body1">
          8 need your action <span className="text-text-secondary">·</span>{" "}
          <span className="text-status-error-text">4 WIP at risk</span>
        </p>
      </div>
      <div className="flex items-center gap-4 text-caption">
        <label className="flex items-center gap-2">
          <Checkbox /> Show completed
        </label>
        <Button variant="secondary" size="sm"><PlusIcon /> Quick action</Button>
      </div>
    </header>
  );
}
