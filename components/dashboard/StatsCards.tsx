import { prisma } from "@/lib/prisma";
import {
  Users,
  Building2,
  Globe2,
  TrendingUp,
} from "lucide-react";

export async function StatsCards() {
  const [totalLeads, totalCompanies, countries, newThisWeek] =
    await Promise.all([
      prisma.lead.count(),

      prisma.lead.count(),

      prisma.lead.findMany({
        distinct: ["country"],
        select: { country: true },
        where: { country: { not: null } },
      }),

      prisma.lead.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          },
        },
      }),
    ]);

  const stats = [
    {
      title: "Total Leads",
      value: totalLeads,
      description: "All stored leads",
      icon: Users,
    },
    {
      title: "Companies",
      value: totalCompanies,
      description: "Unique companies",
      icon: Building2,
    },
    {
      title: "Countries",
      value: countries.length,
      description: "Countries covered",
      icon: Globe2,
    },
    {
      title: "New This Week",
      value: newThisWeek,
      description: "Recently discovered",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </p>

              <Icon size={19} className="text-muted-foreground" />
            </div>

            <p className="mt-4 text-3xl font-semibold tracking-tight">
              {stat.value}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              {stat.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}