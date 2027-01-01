import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Search } from "lucide-react";

export async function LeadsTable() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div className="rounded-xl border bg-white">
      <div className="flex items-center justify-between border-b p-5">
        <div>
          <h2 className="font-semibold">Recent Leads</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your recently discovered companies.
          </p>
        </div>

        <Link
          href="/leads"
          className="text-sm font-medium text-slate-900 hover:underline"
        >
          View all
        </Link>
      </div>

      {leads.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-4 rounded-full bg-slate-100 p-4">
            <Search size={24} className="text-slate-500" />
          </div>

          <h3 className="font-medium">No leads discovered yet</h3>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Start discovering potential buyers and your saved companies
            will appear here.
          </p>

          <Link
            href="/discover"
            className="mt-5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Discover leads
          </Link>
        </div>
      ) : (
        <div className="divide-y">
          {leads.map((lead) => (
            <div
              key={lead.id}
              className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{lead.company}</p>
                <a
                  href={`https://${lead.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:underline"
                >
                  {lead.website}
                </a>
              </div>

              <div className="text-sm text-muted-foreground">
                {lead.emails.length} emails · {lead.phones.length} phones
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}