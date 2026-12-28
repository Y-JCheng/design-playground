import {
  BarChart3Icon,
  ChevronRightIcon,
  HomeIcon,
  LayoutGridIcon,
  LifeBuoyIcon,
  PanelLeftCloseIcon,
  StarIcon,
  TruckIcon,
  UsersIcon,
  FileTextIcon,
} from "lucide-react";
import { Button } from "@/design-system/components/Button";
import { StatusBadge } from "@/design-system/components/StatusBadge";

const main = [
  { label: "Home", icon: HomeIcon, active: true },
  { label: "Order Management", icon: FileTextIcon, chevron: true },
  { label: "Delivery Management", icon: TruckIcon, chevron: true },
  { label: "Customer", icon: UsersIcon, chevron: true },
  { label: "Applications", icon: LayoutGridIcon },
];
const footer = [
  { label: "Data Dashboard", icon: BarChart3Icon },
  { label: "My Favorites", icon: StarIcon },
  { label: "Help Desk", icon: LifeBuoyIcon },
];

function Item({ label, icon: Icon, active, chevron }: { label: string; icon: typeof HomeIcon; active?: boolean; chevron?: boolean }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      href="#"
      aria-current={active ? "page" : undefined}
      // the current page is the soft info tint, like any selected nav row
      className={active ? "w-full justify-start [--btn-bg:var(--selected-bg)] font-medium text-selected-text" : "w-full justify-start text-text-primary"}
    >
      <Icon className={active ? "" : "text-text-secondary"} />
      <span>{label}</span>
      {chevron && <ChevronRightIcon className="ml-auto text-text-secondary" />}
    </Button>
  );
}

export function AppSidebar() {
  return (
    <aside className="flex w-56 shrink-0 flex-col border-r bg-bg-surface">
      <div className="flex items-center justify-between px-4 pt-4">
        <span className="text-subtitle1 font-semibold">PPD Workspace</span>
        <PanelLeftCloseIcon className="size-4 text-text-secondary" />
      </div>
      <div className="px-4 py-4">
        <StatusBadge size="md">APC (IC)</StatusBadge>
      </div>
      <nav className="flex flex-col gap-1 border-t p-2 text-body2">
        {main.map((i) => (
          <Item key={i.label} {...i} />
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-1 border-t p-2 text-body2">
        {footer.map((i) => (
          <Item key={i.label} {...i} />
        ))}
        <p className="px-4 pt-4 text-caption text-text-secondary">
          Concept prototype · PPD Workspace · Home option C · fictional planning data
        </p>
      </div>
    </aside>
  );
}
