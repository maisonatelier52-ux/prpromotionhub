import { NextResponse } from "next/server";
import { allArticles } from "@/utils/newsData";
import { articleUrl } from "@/utils/seo";
import { BRAND_NAME } from "@/utils/siteConfig";
import { parseDate, toISODate } from "@/utils/newsUtils";

export const dynamic = "force-static";

export async function GET() {
  // Sort articles by date descending
  const sorted = [...allArticles].sort((a, b) => {
    return parseDate(b.date).getTime() - parseDate(a.date).getTime();
  });

  // Google News sitemaps must only include articles published within the last 48 hours
  const fortyEightHoursMs = 48 * 60 * 60 * 1000;
  const timezoneBufferMs = 24 * 60 * 60 * 1000;
  const referenceTime = Date.now();
  const seen = new Set<string>();
  const recentArticles = sorted.filter((article) => {
    const d = parseDate(article.date);
    if (Number.isNaN(d.getTime())) return false;
    const diff = referenceTime - d.getTime();
    if (diff < -timezoneBufferMs || diff > fortyEightHoursMs) return false;
    const loc = articleUrl(article);
    if (seen.has(loc)) return false;
    seen.add(loc);
    return true;
  });

  const escapeXml = (str: string) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");

  const xmlItems = recentArticles.map((article) => {
    const loc = articleUrl(article);
    const pubDate = toISODate(article.date);
    const titleClean = escapeXml(article.title || "");

    return `  <url>
    <loc>${loc}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(BRAND_NAME)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${pubDate}T00:00:00Z</news:publication_date>
      <news:title>${titleClean}</news:title>
    </news:news>
  </url>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${xmlItems}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
