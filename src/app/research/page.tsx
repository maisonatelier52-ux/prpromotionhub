import type { Metadata } from "next";
import CategoryHeader from "@/component/CategoryHeader";
import CategoryContent from "@/component/CategoryContent";
import WhatsHotBar from "@/component/WhatsHotBar";
import { allArticles, newsByCategory } from "@/utils/newsData";
import { getSortedNews } from "@/utils/newsUtils";
import { getCategoryLabel } from "@/utils/siteConfig";
import { siteUrl } from "@/utils/seo";

const category = "research";
const label = getCategoryLabel(category);
const title = `${label} – Articles, Guides & In-Depth Analysis`;
const description = `In-depth ${label.toLowerCase()} articles, guides and explainers with sourced facts, expert context and full citations.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: siteUrl(category) },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: { type: "website", title, description, url: siteUrl(category) },
  twitter: { card: "summary", title, description },
};

export default function ResearchPage() {
  const categoryArticles = newsByCategory[category] || [];
  const data = getSortedNews([categoryArticles]);
  const latest = getSortedNews([allArticles]);
  const popularNews = latest.filter((post) => post.category !== category).slice(0, 4);

  return (
    <main id="main-content">
      <WhatsHotBar data={latest[0]} />
      <CategoryHeader category={category} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {data.length === 0 && (
          <p className="py-6 text-gray-600">There are no posts in this topic yet.</p>
        )}
        <CategoryContent key={category} data={data} popularNews={popularNews} />
      </div>
    </main>
  );
}
