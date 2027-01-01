import * as cheerio from "cheerio";

export type ScrapedContact = {
  emails: string[];
  phones: string[];
};

export async function scrapeWebsite(
  domain: string
): Promise<ScrapedContact> {
  const emptyResult: ScrapedContact = {
    emails: [],
    phones: [],
  };

  try {
    const response = await fetch(`https://${domain}`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; LeadDiscoveryBot/1.0)",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) return emptyResult;

    const html = await response.text();
    const $ = cheerio.load(html);

    const text = $("body").text();

    const emails = new Set<string>();
    const phones = new Set<string>();

    // Extract email addresses from page text and mailto links.
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

    for (const email of text.match(emailRegex) ?? []) {
      emails.add(email.toLowerCase());
    }

    $('a[href^="mailto:"]').each((_, element) => {
      const email = $(element).attr("href")?.replace(/^mailto:/i, "").split("?")[0];
      if (email) emails.add(email.toLowerCase());
    });

    // Extract phone numbers from tel links.
    $('a[href^="tel:"]').each((_, element) => {
      const phone = $(element)
        .attr("href")
        ?.replace(/^tel:/i, "")
        .split("?")[0]
        .trim();

      if (!phone) return;

      const digits = phone.replace(/\D/g, "");

      if (digits.length >= 8 && digits.length <= 15) {
        phones.add(phone);
      }
    });

    return {
      emails: [...emails],
      phones: [...phones],
    };
  } catch (error) {
    console.error(`Failed to scrape ${domain}:`, error);
    return emptyResult;
  }
}