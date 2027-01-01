import { AppSidebar } from "@/components/layout/AppSidebar";
import { DiscoverForm } from "@/components/Discover/DiscoverForm";

export const dynamic = "force-dynamic";

export default function DiscoverPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <AppSidebar />

      <main className="min-w-0 flex-1 p-6 lg:p-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              Discover Leads
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Find potential buyers and companies across international markets.
            </p>
          </div>

          <DiscoverForm />
        </div>
      </main>
    </div>
  );
}