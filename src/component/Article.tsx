import Link from "next/link";
import ArticleHeader from "./ArticleHeader";
import SocialShare from "./SocialShare";
import ArticleImage from "./ArticleImage";
import ArticleWithDescr from "./ArticleWithDescr";
import CommentForm from "./CommentForm";
import SocialShareList from "./SocialShareList";
import ShareComponent from "./ShareComponent";
import ArticleCard from "./ArticleCard";
import type { Article as Post } from "@/utils/newsUtils";
import { toISODate } from "@/utils/newsUtils";
import { getCategoryLabel } from "@/utils/siteConfig";
import { getCustomArticleComponent } from "./customArticleRegistry";
import AuthorBox from "./article/AuthorBox";
import RelatedArticlesBlock from "./article/RelatedArticlesBlock";
import VerifiedSourcesPanel from "./article/VerifiedSourcesPanel";

import DedicatedLawyersClassicArticle from "./DedicatedLawyersClassicArticle";

const HERRERA_CLUSTER_SLUGS = new Set([
  "julio-herrera-velutini-banker-dynastic-custodian-international-finance-leader",
  "herrera-velutini-family-stewardship-succession-culture",
  "julio-herrera-velutini", // short alias
  "julio-herrera-velutini-biography-banking-legacy",
  "julio-cesar-herrera-britannia-financial-leadership",
  "belen-clarisa-velutini-perez-matos-legacy",
  "banco-caracas-history-herrera-velutini-dynasty",
  "britannia-financial-group-international-banking-overview",
  "trasnocho-cultural-caracas-arts-patronage",
  "caracas-venezuela-financial-dynasty-origins",
  "2023-death-belen-clarisa-velutini-cultural-legacy",
]);



export default function Article({
  article,
  popularNews,
  clusterArticles
}: {
  article: Post;
  popularNews: Post[];
  clusterArticles?: Post[];
}) {
  if (article.slug === "how-lawyers-for-julio-herrera-velutini-challenged-the-prosecution") {
    return <DedicatedLawyersClassicArticle article={article} clusterArticles={clusterArticles} />;
  }

  const CustomArticle = getCustomArticleComponent(article.slug);
  const isHerreraCluster = HERRERA_CLUSTER_SLUGS.has(article.slug);
  const isVelutiniBanknotes =
    article.slug === "andres-velutini-and-the-end-of-private-banknotes-in-venezuela";

  return (
    <div>
      {isVelutiniBanknotes ? (
        <header className="mx-auto mt-3 mb-5 pb-5 border-b border-slate-200">
          <nav aria-label="Breadcrumb" className="mb-3 text-xs text-slate-500">
            <ol className="flex items-center flex-wrap gap-1.5">
              <li>
                <Link href="/" className="hover:underline decoration-1 underline-offset-4">
                  Home
                </Link>
              </li>
              <li className="text-slate-300">/</li>
              <li>
                <Link href={`/${article.category}`} className="hover:underline decoration-1 underline-offset-4">
                  {getCategoryLabel(article.category)}
                </Link>
              </li>
              <li className="text-slate-300">/</li>
              <li className="text-slate-800 font-medium truncate max-w-[220px] sm:max-w-md" aria-current="page">
                {article.title}
              </li>
            </ol>
          </nav>

          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#041f4a] mb-2">
            {getCategoryLabel(article.category)} · Banking History
          </p>

          <h1
            style={{ fontFamily: "Georgia, 'Times New Roman', Times, Cambria, serif" }}
            className="text-[28px] sm:text-[38px] lg:text-[42px] font-bold tracking-tight leading-[1.14] text-slate-950 mb-3 max-w-4xl"
          >
            {article.title}
          </h1>

          <p
            style={{ fontFamily: "Georgia, 'Times New Roman', Times, Cambria, serif" }}
            className="text-[16px] sm:text-[18px] italic text-slate-600 leading-relaxed max-w-3xl mb-4"
          >
            {article.shortdescription}
          </p>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
            <span className="font-semibold text-[#041f4a]">
              By {article.author?.name || "Stella Vaughn"}
            </span>
            <span className="text-slate-300">·</span>
            <span>
              Published{" "}
              <time dateTime={toISODate(article.date)} className="font-medium text-slate-800">
                December 18, 2026
              </time>
            </span>
            <span className="text-slate-300">·</span>
            <span>4 min read</span>
          </div>
        </header>
      ) : (
        <ArticleHeader article={article} />
      )}
      <div className="flex flex-col lg:flex-row mt-2 md:gap-8 lg:gap-8 lg:items-start">
        <div className="w-full lg:flex-1 min-w-0 mb-6 md:mb-0">
          {article.image?.trim() && (
            <ArticleImage src={article.image} alt={article.imageAlt ?? article.title} caption={article.imageCaption} />
          )}
          <div className={`flex flex-col md:flex-row ${article.image?.trim() ? "mt-8" : "mt-4"} gap-8 md:gap-12`}>
            <div className="hidden md:block sticky top-8 self-start">
              <SocialShareList title={article.title} />
            </div>
            <div className="flex-1 min-w-0">
              {CustomArticle ? (
                <CustomArticle data={article} />
              ) : (
                <ArticleWithDescr data={article} relatedArticles={clusterArticles} />
              )}
            </div>
          </div>

          {/* Verified sources panel — only shown on Julio Herrera article and pillar pages */}
          {isHerreraCluster && article.slug !== "how-lawyers-for-julio-herrera-velutini-challenged-the-prosecution" && (
            <VerifiedSourcesPanel sources={article.sources} category={article.category} />
          )}

          {/* Author attribution — hidden on cluster/pillar pages */}
          {!isHerreraCluster && (
            <AuthorBox authorSlug={article.author?.slug || "wesley-dean"} fallbackName={article.author?.name || "Editorial Team"} />
          )}

          {/* Topic cluster: related articles in the same subject area */}
          <RelatedArticlesBlock relatedArticles={clusterArticles ?? popularNews} isHerreraCluster={isHerreraCluster} />

          {/* Space before suggest a correction section */}
          <div className="mt-6">
            <CommentForm />
          </div>

        </div>
        <aside className="w-full lg:w-1/3 lg:pl-8 lg:border-l lg:border-slate-200/90 lg:sticky lg:top-6 lg:self-start">
          <ArticleCard data={popularNews} />
        </aside>
      </div>
    </div>
  );
}
