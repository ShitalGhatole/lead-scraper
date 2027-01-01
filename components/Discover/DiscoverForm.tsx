"use client";
import { useState } from "react";
import { Search, Loader2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Company = {
  domain: string;
  organization: string;
  emails_count: {
    personal: number;
    generic: number;
    total: number;
  };
  contacts: {
    emails: string[];
    phones: string[];
  };
};

export function DiscoverForm() {
  const [keyword, setKeyword] = useState("");
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [error, setError] = useState("");
  const [summary, setSummary] = useState<{
    total: number;
    returned: number;
    saved: number;
  } | null>(null);

  async function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setCompanies([]);
    setSummary(null);

    try {
      const response = await fetch("/api/discover", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ keyword, country }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Search failed");
      }

      setCompanies(result.companies);
      setSummary({
        total: result.total,
        returned: result.returned,
        saved: result.saved,
      });
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Find potential buyers</CardTitle>
          <CardDescription>
            Search for companies based on industry keywords and location.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSearch} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Industry / Keywords
                </label>

                <Input
                  placeholder="e.g. Home decor wholesalers"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Target Country (ISO code)
                </label>

                <Input
                  placeholder="e.g. DE, US, GB"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  maxLength={2}
                  required
                />
              </div>
            </div>

            <Button type="submit" disabled={loading || !keyword.trim() || !country.trim()}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Search className="mr-2 h-4 w-4" />
              )}

              {loading ? "Searching and scraping websites..." : "Discover Companies"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {summary && (
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">Total Found</p>
              <p className="mt-1 text-2xl font-semibold">{summary.total}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">Companies Returned</p>
              <p className="mt-1 text-2xl font-semibold">{summary.returned}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <p className="text-sm text-muted-foreground">Saved / Updated</p>
              <p className="mt-1 text-2xl font-semibold">{summary.saved}</p>
            </CardContent>
          </Card>
        </div>
      )}

      {companies.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>
              Discovered Companies ({companies.length})
            </CardTitle>
            <CardDescription>
              Companies matching your search criteria.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="divide-y">
              {companies.map((company) => (
                <div
                  key={company.domain}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-slate-100 p-2">
                      <Globe size={20} />
                    </div>

                    <div className="space-y-2">
                      <div>
                        <p className="font-medium">{company.organization}</p>

                        <a
                          href={`https://${company.domain}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground hover:underline"
                        >
                          {company.domain}
                        </a>
                      </div>

                      <div className="space-y-1 text-sm">
                        <p className="font-medium">Scraped contacts</p>

                        {company.contacts.emails.length > 0 ? (
                          company.contacts.emails.map((email) => (
                            <p key={email} className="text-muted-foreground">
                              Email: {email}
                            </p>
                          ))
                        ) : (
                          <p className="text-muted-foreground">No emails found</p>
                        )}

                        {company.contacts.phones.length > 0 ? (
                          company.contacts.phones.map((phone, index) => (
                            <p key={`${phone}-${index}`} className="text-muted-foreground">
                              Phone: {phone}
                            </p>
                          ))
                        ) : (
                          <p className="text-muted-foreground">No phone numbers found</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <Badge variant="secondary">
                    {company.contacts.emails.length} emails scraped
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {!loading && !error && summary && companies.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <Search className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
            <h3 className="font-medium">No companies found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a different keyword or country.
            </p>
          </CardContent>
        </Card>
      )}

      {!loading && !error && companies.length === 0 && (
        <p className="text-center text-sm text-muted-foreground">
          Search for companies to see results here.
        </p>
      )}
    </div>
  );
}