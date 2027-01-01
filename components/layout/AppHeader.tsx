import { Search, Bell } from "lucide-react";

export function AppHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h1 className="text-lg font-semibold">Overview</h1>
        <p className="hidden text-xs text-muted-foreground sm:block">
          Manage and discover potential business leads.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-lg p-2 text-muted-foreground hover:bg-slate-100">
          <Search size={19} />
        </button>

        <button className="rounded-lg p-2 text-muted-foreground hover:bg-slate-100">
          <Bell size={19} />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-medium text-white">
          A
        </div>
      </div>
    </header>
  );
}