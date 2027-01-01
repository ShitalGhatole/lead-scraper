import { NextRequest, NextResponse } from "next/server";
import { scrapeWebsite } from "@/lib/scraper";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const { keyword, country } = await request.json();

    if (!keyword?.trim() || !country?.trim()) {
      return NextResponse.json(
        { error: "Keyword and country are required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.HUNTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Hunter API key is missing" },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://api.hunter.io/v2/discover",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-KEY": apiKey,
        },
        body: JSON.stringify({
          keywords: {
            include: [keyword.trim()],
            match: "any",
          },
          headquarters_location: {
            include: [{ country: country.trim().toUpperCase() }],
          },
          limit: 25,
        }),
        cache: "no-store",
      }
    );

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      console.error("Hunter API error:", result);

      return NextResponse.json(
        {
          error:
            result?.errors?.[0]?.details ||
            "Hunter search failed. Please try again.",
        },
        { status: response.status }
      );
    }

    const companiesWithContacts = await Promise.allSettled(
      result.data.map(async (company: {
        domain: string;
        organization: string;
        emails_count: {
          personal: number;
          generic: number;
          total: number;
        };
      }) => {
        const contacts = await scrapeWebsite(company.domain);

        return {
          ...company,
          contacts,
        };
      })
    );

    const companies = companiesWithContacts.map((settledResult, index) => {
      if (settledResult.status === "fulfilled") {
        return settledResult.value;
      }

      return {
        ...result.data[index],
        contacts: {
          emails: [],
          phones: [],
        },
      };
    });

    await prisma.$transaction(
      companies.map((company) =>
        prisma.lead.upsert({
          where: {
            website: company.domain,
          },
          update: {
            company: company.organization,
            emails: company.contacts.emails,
            phones: company.contacts.phones,
            country: country.trim().toUpperCase(),
          },
          create: {
            company: company.organization,
            website: company.domain,
            emails: company.contacts.emails,
            phones: company.contacts.phones,
            country: country.trim().toUpperCase(),
            source: "Hunter",
          },
        })
      ),
      {
        timeout: 15000,
      }
    );

    return NextResponse.json({
      success: true,
      total: result.meta.results,
      returned: companies.length,
      saved: companies.length,
      companies,
    });
  } catch (error) {
    console.error("Discovery error:", error);

    return NextResponse.json(
      { error: "Something went wrong during discovery" },
      { status: 500 }
    );
  }
}