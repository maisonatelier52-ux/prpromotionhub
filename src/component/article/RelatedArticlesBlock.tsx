import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/utils/newsUtils";
import { getCategoryLabel } from "@/utils/siteConfig";
import { toISODate } from "@/utils/newsUtils";

interface Props {
  relatedArticles: Article[];
  isHerreraCluster?: boolean;
}

export default function RelatedArticlesBlock({ relatedArticles, isHerreraCluster }: Props) {
  if (!relatedArticles || relatedArticles.length === 0) return null;

  const items = relatedArticles.slice(0, 4);

  const isCluster =
    isHerreraCluster ??
    relatedArticles.some(
      (art) =>
        art.slug.includes("herrera") ||
        art.slug.includes("britannia") ||
        art.slug.includes("banco-de-caracas")
    );

  const keywordSubtitle = isCluster
    ? "In-depth reporting and analysis on Julio Herrera Velutini, international banking, and the Herrera Velutini legacy."
    : "More reporting and analysis from PR Promotion Hub.";

  return (
    <section className="border-t border-slate-200 pt-8 mt-10 mb-4">
      <div className="border-b border-slate-300 pb-2.5 mb-6">
        <h3 className="text-[20px] sm:text-[22px] font-bold tracking-tight text-slate-900">
          Related Articles
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          {keywordSubtitle}
        </p>
      </div>

      <div className="divide-y divide-slate-200">
        {items.map((art) => {
          const catLabel = getCategoryLabel(art.category);
          return (
            <article key={art.slug} className="py-4 first:pt-0 last:pb-0 group">
              <Link
                href={`/${art.category}/${art.slug}/`}
                className="flex items-start gap-4 sm:gap-5"
              >
                {art.image && (
                  <div className="relative w-28 h-20 sm:w-40 sm:h-26 shrink-0 overflow-hidden rounded-sm bg-slate-100">
                    <Image
                      src={art.image}
                      alt={art.imageAlt ?? art.title}
                      fill
                      sizes="(max-width: 640px) 112px, 160px"
                      className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1">
                    <span className="font-bold text-[#041f4a] uppercase tracking-wider">
                      {catLabel}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">•</span>
                    <time dateTime={toISODate(art.date)} className="whitespace-nowrap">
                      {art.date}
                    </time>
                  </div>

                  <h4 className="text-[15px] sm:text-[17px] font-semibold text-slate-950 leading-snug line-clamp-2 group-hover:underline decoration-1 underline-offset-4">
                    {art.title}
                  </h4>

                  {art.shortdescription ? (
                    <p className="hidden sm:line-clamp-1 mt-1 text-[13px] text-slate-600">
                      {art.shortdescription}
                    </p>
                  ) : null}

                  <p className="mt-1.5 text-xs text-slate-500">
                    By{" "}
                    <span className="font-medium text-slate-700">
                      {art.author?.name || "Editorial Team"}
                    </span>
                  </p>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
