import { prisma } from "@/lib/prisma";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AppSidebar } from "@/components/layout/AppSidebar";

export const dynamic = "force-dynamic";

export default async function LeadsPage() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden md:block">
        <AppSidebar />
      </div>

      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold">All Leads</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your discovered companies and contacts.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Leads ({leads.length})
            </CardTitle>
          </CardHeader>

          <CardContent>
            {leads.length === 0 ? (
              <div className="py-12 text-center text-sm text-muted-foreground">
                No leads found. Start discovering companies to populate this table.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Website</TableHead>
                    <TableHead>Emails</TableHead>
                    <TableHead>Phones</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Source</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {leads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-medium">
                        {lead.company}
                      </TableCell>

                      <TableCell>
                        <a
                          href={`https://${lead.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          {lead.website}
                        </a>
                      </TableCell>

                      <TableCell>
                        {lead.emails.length > 0 ? (
                          <div className="space-y-1">
                            {lead.emails.map((email) => (
                              <p key={email}>{email}</p>
                            ))}
                          </div>
                        ) : (
                          "—"
                        )}
                      </TableCell>

                      <TableCell>
                        {lead.phones.length > 0 ? (
                          <div className="space-y-1">
                            {lead.phones.map((phone, index) => (
                              <p key={`${phone}-${index}`}>{phone}</p>
                            ))}
                          </div>
                        ) : (
                          "—"
                        )}
                      </TableCell>

                      <TableCell>{lead.country || "—"}</TableCell>

                      <TableCell>
                        <Badge variant="secondary">
                          {lead.source}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}