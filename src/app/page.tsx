import type { Metadata } from "next";
import FeaturedEditorialGrid from "@/component/FeaturedEditorialGrid";
import HeroSection from "@/component/HeroSection";
import EditorialGrid from "@/component/EditorialGrid";
import SecondSection from "@/component/SecondSection";
import TravelSectionWithSubscribe from "@/component/TravelSectionWithSubscribe";
import LatestNewsWithStickyPromo from "@/component/LatestNewsWithStickyPromo";
import CategorySectionHeader from "@/component/CategorySectionHeader";
import { allArticles } from "@/utils/newsData";
import { getSortedNews, type Article } from "@/utils/newsUtils";
import { SITE_URL } from "@/utils/siteConfig";

/** Strip heavy body/source/section fields before passing articles to homepage Client Components. */
function toHomepageSummary(article: Article): Article {
  const teaser =
    article.shortdescription ||
    (article.description ? article.description.slice(0, 220).trimEnd() : "");
  return {
    category: article.category,
    title: article.title,
    slug: article.slug,
    ...(article.image ? { image: article.image } : {}),
    ...(article.imageAlt ? { imageAlt: article.imageAlt } : {}),
    date: article.date,
    shortdescription: teaser,
    description: teaser,
    author: {
      name: article.author.name,
      role: article.author.role,
      bio: "",
      image: article.author.image,
      slug: article.author.slug,
      email: "",
      twitter: "",
      facebook: "",
      instagram: "",
    },
  };
}

const HOME_DESCRIPTION =
  "Independent analysis, guides, and profiles across public relations, finance, technology, leadership, and research from PR Promotion Hub.";

export const metadata: Metadata = {
  title: "PR Promotion Hub | PR, Finance, Tech & Leadership",
  description: HOME_DESCRIPTION,
  keywords: [
    "public relations",
    "corporate communications",
    "finance",
    "technology",
    "executive leadership",
    "research and guides",
    "business profiles",
    "PR strategy",
    "capital markets",
    "AI governance",
    "reputation management",
    "PR Promotion Hub",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "PR Promotion Hub | PR, Finance, Tech & Leadership",
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PR Promotion Hub | PR, Finance, Tech & Leadership",
    description: HOME_DESCRIPTION,
  },
};
export default function Home() {
  const posts = getSortedNews([allArticles]).map(toHomepageSummary);

  const featuredEditorialArticles = posts.slice(1, 5);
  const heroArticles = posts.slice(5, 19);
  const editorialArticles = posts.slice(19, 23);
  const perspectivesArticles = posts.slice(23, 26);
  const travelArticles = posts.slice(26, 30);
  const moreToExploreArticles = posts.slice(30, 33);
  // Pick 5 distinct non-repeating articles for "MORE TO READ" sidebar
  const sidebarArticles = posts.slice(33, 38);
  // Feed receives the remaining non-repeating articles
  const latestNewsArticles = posts.slice(38);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "PR Promotion Hub",
    url: SITE_URL,
    description: HOME_DESCRIPTION,
  };
  return <main id="main-content">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <FeaturedEditorialGrid data={featuredEditorialArticles} />
      <HeroSection data={heroArticles} />
      <EditorialGrid data={editorialArticles} />
      {perspectivesArticles.length > 0 && (
        <div className="mx-auto mt-8"><CategorySectionHeader title="Leadership & Strategy" /><SecondSection data={perspectivesArticles} /></div>
      )}
      <TravelSectionWithSubscribe data={travelArticles} />
      {moreToExploreArticles.length > 0 && (
        <div className="mx-auto mt-8"><CategorySectionHeader title="Global Finance & Markets" /><SecondSection data={moreToExploreArticles} /></div>
      )}
      <LatestNewsWithStickyPromo data={latestNewsArticles} sidebarArticles={sidebarArticles} />
      {posts.length === 0 && (
        <div className="py-16 text-center text-slate-600">
          <p className="text-lg font-medium">No articles published yet.</p>
        </div>
      )}
    </div>
  </main>;
}

