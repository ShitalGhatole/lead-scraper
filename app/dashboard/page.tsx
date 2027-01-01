import { AppSidebar } from "@/components/layout/AppSidebar";
import { AppHeader } from "@/components/layout/AppHeader";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { LeadsTable } from "@/components/leads/LeadsTable";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />

      <main className="min-w-0 flex-1">
        <AppHeader />

        <div className="mx-auto max-w-7xl space-y-8 p-6 lg:p-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Dashboard
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Here&apos;s an overview of your lead discovery activity.
            </p>
          </div>

          <StatsCards />

          <LeadsTable />
        </div>
      </main>
    </div>
  );
}