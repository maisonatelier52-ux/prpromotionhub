import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { newsByCategory, findArticle } from "@/utils/newsData";
import ArticlePage, {
  generateMetadata as generateArticleMetadata,
} from "@/app/[category]/[slug]/page";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (newsByCategory["research"] || []).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle("research", slug);
  if (!article) return {};
  return generateArticleMetadata({
    params: Promise.resolve({ category: "research", slug }),
  });
}

export default async function ResearchArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = findArticle("research", slug);
  if (!article) notFound();
  return <ArticlePage params={Promise.resolve({ category: "research", slug })} />;
}
