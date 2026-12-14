import type { MetadataRoute } from "next";
import { allArticles, newsByCategory } from "@/utils/newsData";
import { REVIEW_DATE, CATEGORY_LABELS } from "@/utils/siteConfig";
import { articleUrl, siteUrl } from "@/utils/seo";
import { getSortedNews, toISODate } from "@/utils/newsUtils";
import { AUTHORS_DATA } from "@/utils/authorsData";

export const dynamic = "force-static";

const GOVERNANCE_DATE = "2026-09-11";

/** Only the real editorial category listing pages — not entity pseudo-categories. */
const EDITORIAL_CATEGORIES = Object.keys(CATEGORY_LABELS).filter(
  (cat) => newsByCategory[cat] && newsByCategory[cat].length > 0
);

export default function sitemap(): MetadataRoute.Sitemap {
  const governancePages = [
    "about",
    "contact",
    "editorial",
    "editorial-guidelines",
    "corrections",
    "authors",
    "source-methodology",
    "ownership-and-funding",
    "faq",
    "legal",
    "right-of-reply-policy",
    "advertising-and-sponsored-content-policy",
    "privacy-policy",
    "terms-and-conditions",
  ];

  const latestSorted = getSortedNews([allArticles]);
  const homeLastMod = latestSorted[0]
    ? toISODate(latestSorted[0].updatedAt || latestSorted[0].date)
    : REVIEW_DATE;

  const categoryEntries: MetadataRoute.Sitemap = EDITORIAL_CATEGORIES.map((cat) => {
    const catLatest = getSortedNews([newsByCategory[cat]])[0];
    const lastModified = catLatest
      ? toISODate(catLatest.updatedAt || catLatest.date)
      : REVIEW_DATE;
    return { url: siteUrl(cat), lastModified };
  });

  const authorEntries: MetadataRoute.Sitemap = Object.keys(AUTHORS_DATA).map((slug) => ({
    url: siteUrl(`authors/${slug}`),
    lastModified: "2026-12-10",
  }));

  const seen = new Set<string>();
  const articleEntries: MetadataRoute.Sitemap = [];
  for (const article of allArticles) {
    const url = articleUrl(article);
    if (seen.has(url)) continue;
    seen.add(url);
    const lastModified = toISODate(article.updatedAt || article.date) || REVIEW_DATE;
    articleEntries.push({ url, lastModified });
  }

  return [
    { url: siteUrl(""), lastModified: homeLastMod },
    ...governancePages.map((path) => ({
      url: siteUrl(path),
      lastModified: GOVERNANCE_DATE,
    })),
    ...categoryEntries,
    ...authorEntries,
    ...articleEntries,
  ];
}
