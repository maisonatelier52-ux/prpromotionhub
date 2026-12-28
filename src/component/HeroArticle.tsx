import Image from "next/image";
import BelowHeroArticle from "./BelowHeroArticle";
import Link from "next/link";

interface Author {
  name: string;
  role: string;
  bio: string;
  image?: string;
  email: string;
  twitter: string;
  facebook: string;
  instagram: string;
  substack?: string;
  medium?: string;
}

interface NewsData {
  slug: string;
  category: string;
  title: string;
  shortdescription: string;
  description: string;
  date: string;
  image?: string;
  imageAlt?: string;
  author:Author;
}

interface Props {
  data: NewsData[];
}

export default function HeroArticle({
  data
}: Props) {
  if (!data || data.length === 0 || !data[0]) return null;
  return (
    <article className="w-full">
      <Link
        href={`/${data[0].category}/${data[0].slug}`}
        title={data[0].title}
      >

        <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-100">
          <Image
            src={data[0].image || "/images/prpromotionhub-logo.webp"}
            alt={data[0].imageAlt ?? data[0].title}
            title={data[0].title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="text-left">
          <h1 className="mt-4 text-[22px] sm:text-[26px] md:text-[31px] lg:text-[32px] font-semibold tracking-tight leading-[1.18]">
            {data[0].title}
          </h1>
          <div className="mt-2 text-[12px] text-gray-600">
            <span>{data[0].date}</span>
            <span className="mx-2">•</span>
            <span>
              By{" "}
              <span className="font-semibold text-[#041f4a]">
                {data[0].author.name}
              </span>
            </span>
          </div>
        </div>
      </Link>
      <BelowHeroArticle data={[data[1], data[2], data[3]]} />
    </article>
  );
}
