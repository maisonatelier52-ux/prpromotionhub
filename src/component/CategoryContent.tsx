"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CategoryCard from "./CategoryCard";
import Pagination from "./Pagintation";
import ArticleCard from "./ArticleCard";
import { Article } from "@/utils/newsUtils";
import { getCategoryLabel } from "@/utils/siteConfig";

export interface Props {
  data: Article[];
  popularNews: Article[];
}

const ITEMS_PER_PAGE = 5;

export default function CategoryContent({ data, popularNews }: Props) {
  const leftRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);

  if (!data || data.length === 0) return null;

  const categoryLabel = getCategoryLabel(data[0].category);

  // Left hero: 2-column alternating row (data[0] & data[1]). Right rail: up to 3 articles (data[2..4]).
  const firstArticle = data[0];
  const secondArticle = data.length >= 2 ? data[1] : null;
  const rightCount = data.length >= 5 ? 3 : data.length === 4 ? 2 : data.length === 3 ? 1 : 0;
  const rightTop = rightCount >= 1 ? data[2] : null;
  const rightCompact = rightCount >= 2 ? data.slice(3, 2 + rightCount) : [];

  const heroTotal = 1 + (secondArticle ? 1 : 0) + rightCount;
  const feedArticles = data.slice(heroTotal);

  const totalPages = Math.max(1, Math.ceil(feedArticles.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedData = feedArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="w-full mb-10">
      {/* ================= CATEGORY HERO SECTION (Page 1) ================= */}
      {currentPage === 1 && firstArticle && (
        <section className="pt-6 pb-8 mb-8 border-b border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT SIDE: 2-Grid Alternating Row */}
            <div className={rightTop ? "lg:col-span-8" : "lg:col-span-12"}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* First Article: Image Top -> Headline, Description, Details Below */}
                <article className="group flex flex-col">
                  <Link
                    href={`/${firstArticle.category}/${firstArticle.slug}`}
                    title={firstArticle.title}
                    className="flex flex-col h-full"
                  >
                    {firstArticle.image && (
                      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-sm bg-slate-100 mb-3.5">
                        <Image
                          src={firstArticle.image}
                          alt={firstArticle.imageAlt ?? firstArticle.title}
                          fill
                          priority
                          sizes="(max-width: 640px) 100vw, 33vw"
                          className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>
                    )}

                    <h2 className="text-[19px] sm:text-[21px] font-bold tracking-tight leading-snug text-slate-950 group-hover:underline decoration-1 underline-offset-4">
                      {firstArticle.title}
                    </h2>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {firstArticle.description || firstArticle.shortdescription}
                    </p>

                    <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-500">
                      <span>{firstArticle.date}</span>
                      <span className="text-slate-300" aria-hidden="true">•</span>
                      <span>
                        By{" "}
                        <span className="font-semibold text-[#041f4a]">
                          {firstArticle.author?.name || "Editorial Team"}
                        </span>
                      </span>
                    </div>
                  </Link>
                </article>

                {/* Second Article: Headline, Description, Details Top -> Image Below */}
                {secondArticle && (
                  <article className="group flex flex-col">
                    <Link
                      href={`/${secondArticle.category}/${secondArticle.slug}`}
                      title={secondArticle.title}
                      className="flex flex-col h-full justify-between"
                    >
                      <div className="mb-3.5">
                        <h2 className="text-[19px] sm:text-[21px] font-bold tracking-tight leading-snug text-slate-950 group-hover:underline decoration-1 underline-offset-4">
                          {secondArticle.title}
                        </h2>

                        <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {secondArticle.description || secondArticle.shortdescription}
                        </p>

                        <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-500">
                          <span>{secondArticle.date}</span>
                          <span className="text-slate-300" aria-hidden="true">•</span>
                          <span>
                            By{" "}
                            <span className="font-semibold text-[#041f4a]">
                              {secondArticle.author?.name || "Editorial Team"}
                            </span>
                          </span>
                        </div>
                      </div>

                      {secondArticle.image && (
                        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-sm bg-slate-100">
                          <Image
                            src={secondArticle.image}
                            alt={secondArticle.imageAlt ?? secondArticle.title}
                            fill
                            priority
                            sizes="(max-width: 640px) 100vw, 33vw"
                            className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                      )}
                    </Link>
                  </article>
                )}
              </div>
            </div>

            {/* RIGHT SIDE: Previous Editorial Rail (1 Medium + 2 Compact) */}
            {rightTop && (
              <div className="lg:col-span-4 flex flex-col divide-y divide-slate-200 lg:border-l lg:border-slate-200 lg:pl-7">
                {/* Top Secondary Story */}
                <article className="pb-5 group">
                  <Link
                    href={`/${rightTop.category}/${rightTop.slug}`}
                    title={rightTop.title}
                    className="block"
                  >
                    {rightTop.image && (
                      <div className="relative w-full h-[170px] overflow-hidden rounded-sm bg-slate-100 mb-3">
                        <Image
                          src={rightTop.image}
                          alt={rightTop.imageAlt ?? rightTop.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 30vw"
                          className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>
                    )}
                    <h3 className="text-[17px] font-semibold tracking-tight leading-snug text-slate-950 group-hover:underline decoration-1 underline-offset-4 line-clamp-3">
                      {rightTop.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <span>{rightTop.date}</span>
                      <span className="text-slate-300" aria-hidden="true">•</span>
                      <span>
                        By{" "}
                        <span className="font-medium text-slate-700">
                          {rightTop.author?.name || "Editorial Team"}
                        </span>
                      </span>
                    </div>
                  </Link>
                </article>

                {/* Compact Thumbnail Rows */}
                {rightCompact.map((item) => (
                  <article key={item.slug} className="py-4 last:pb-0 group">
                    <Link
                      href={`/${item.category}/${item.slug}`}
                      title={item.title}
                      className="flex items-start gap-3.5"
                    >
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[15px] font-semibold tracking-tight leading-snug text-slate-950 group-hover:underline decoration-1 underline-offset-4 line-clamp-3">
                          {item.title}
                        </h3>
                        <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                          <span>{item.date}</span>
                          <span className="text-slate-300" aria-hidden="true">•</span>
                          <span className="font-medium text-slate-700">
                            {item.author?.name || "Editorial Team"}
                          </span>
                        </div>
                      </div>
                      {item.image && (
                        <div className="relative w-24 h-18 shrink-0 overflow-hidden rounded-sm bg-slate-100">
                          <Image
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            fill
                            sizes="96px"
                            className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </div>
                      )}
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ================= ARTICLES LIST + MORE TO READ SIDEBAR ================= */}
      {feedArticles.length > 0 && (
        <div className="flex flex-col lg:flex-row gap-8 md:gap-15">
          {/* LEFT SECTION */}
          <div className="relative w-full" ref={leftRef}>
            <div className="border-b border-slate-300 pb-2 mb-5">
              <h2 className="text-[19px] sm:text-[21px] font-bold tracking-tight text-slate-900">
                More in {categoryLabel}
              </h2>
            </div>

            <div>
              {paginatedData.map((item, index) => (
                <div key={item.slug}>
                  <CategoryCard data={item} />
                  {index < paginatedData.length - 1 && (
                    <hr className="my-4 border-gray-300" />
                  )}
                </div>
              ))}

              {/* PAGINATION */}
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="w-full lg:w-1/3">
            <div className="sticky top-10 flex flex-col gap-8">
              <ArticleCard data={popularNews} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
