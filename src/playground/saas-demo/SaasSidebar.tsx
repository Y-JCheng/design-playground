import { BarChart3Icon, CreditCardIcon, HomeIcon, LifeBuoyIcon, SettingsIcon, UsersIcon } from "lucide-react";
import { Avatar, AvatarBadge, AvatarFallback } from "@/design-system/components/Avatar";
import { Button } from "@/design-system/components/Button";
import { Kbd } from "@/design-system/components/Kbd";
import { Progress } from "@/design-system/components/Progress";
import { Separator } from "@/design-system/components/Separator";
import { StatusBadge } from "@/design-system/components/StatusBadge";
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipTrigger } from "@/design-system/components/TooltipTrigger";
import { TooltipContent } from "@/design-system/components/TooltipContent";
import { ProgressLabel, ProgressValue } from "@/components/ui/progress";

const nav = [
  { label: "Dashboard", icon: HomeIcon, active: true, key: "G" },
  { label: "Customers", icon: UsersIcon, key: "C" },
  { label: "Analytics", icon: BarChart3Icon, key: "A" },
  { label: "Billing", icon: CreditCardIcon, key: "B" },
  { label: "Settings", icon: SettingsIcon, key: "S" },
];

export function SaasSidebar() {
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r bg-bg-surface">
      <div className="flex items-center gap-2 px-4 pt-4">
        {/* a 24px logo mark, never near a status */}
        <span aria-hidden className="flex size-6 items-center justify-center rounded-md bg-brand-accent text-caption font-bold text-brand-accent-on">N</span>
        <span className="whitespace-nowrap text-body1 font-semibold">Northwind Cloud</span>
        <StatusBadge status="ai" size="sm">Beta</StatusBadge>
      </div>
      <nav aria-label="Main" className="flex flex-col gap-1 p-2 pt-4 text-body2">
        {nav.map(({ label, icon: Icon, active, key }) => (
          <Button
            key={label}
            variant="ghost"
            href="#"
            aria-current={active ? "page" : undefined}
            className={active ? "w-full justify-start [--btn-bg:var(--selected-bg)] font-medium text-selected-text" : "w-full justify-start text-text-primary"}
          >
            <Icon className={active ? "" : "text-text-secondary"} />
            <span>{label}</span>
            <Kbd size="xs" className="ml-auto">{key}</Kbd>
          </Button>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-4 p-4">
        <Separator />
        <Progress value={72} size="sm" status="warning" aria-label="Seats used">
          <ProgressLabel>Seats used</ProgressLabel>
          <ProgressValue />
        </Progress>
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger render={<span className="inline-flex" tabIndex={0} />}>
              <Avatar size="md" color="ai">
                <AvatarFallback>MC</AvatarFallback>
                <AvatarBadge status="online" aria-label="Online" />
              </Avatar>
            </TooltipTrigger>
            <TooltipContent side="right">Mia Chen · Online</TooltipContent>
          </Tooltip>
          <div className="flex min-w-0 flex-col">
            <span className="text-body2 font-medium">Mia Chen</span>
            <span className="flex items-center gap-1 text-caption text-text-secondary"><LifeBuoyIcon className="size-3" />Workspace admin</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
