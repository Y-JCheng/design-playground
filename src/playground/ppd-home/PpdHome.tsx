import { AppSidebar } from "./AppSidebar";
import { HomeHeader, TopBar } from "./HomeHeader";
import { KeyMetrics } from "./KeyMetrics";
import { PendingTasks } from "./PendingTasks";
import { WipMonitoring } from "./WipMonitoring";

/** PPD Workspace · Home (concept prototype, fictional data). */
export function PpdHome() {
  return (
    <div className="flex min-h-screen bg-bg-canvas">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        <main className="flex flex-col gap-10 px-page py-6">
          <HomeHeader />
          <KeyMetrics />
          <PendingTasks />
          <WipMonitoring />
        </main>
      </div>
    </div>
  );
}
