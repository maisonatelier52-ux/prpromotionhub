import Image from "next/image";
import Link from "next/link";
import { getCategoryLabel } from "@/utils/siteConfig";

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
  author: Author;
}

interface Props {
  data: NewsData;
}

export default function HorizontalFeaturedArticle({ data }: Props) {
  return (
    <article className="w-full">

      {/* ================= MOBILE + TABLET ================= */}
      <Link
        href={`/${data.category}/${data.slug}`}
        title={data.title}
      >

        <div className="flex gap-4 lg:hidden">
          {/* Text */}
          <div className="flex-1">
            <h3 className="text-[18px] md:text-[22px] font-semibold tracking-tight leading-[1.1] hover:underline cursor-pointer">
              {data.title}
            </h3>

            <div className="mt-2 text-[12px] text-gray-600">
              <div>{data.date}</div>
              <div className="">
                By{" "}
                <span className="text-[#041f4a] font-medium">
                  {data.author.name}
                </span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative w-[110px] md:w-[160px] h-[90px] md:h-[110px] flex-shrink-0">
            <Image
              src={data.image || "/images/prpromotionhub-logo.webp"}
              alt={data.imageAlt ?? data.title}
              title={data.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Link>

      {/* ================= DESKTOP (UNCHANGED) ================= */}
      <Link
        href={`/${data.category}/${data.slug}`}
        title={data.title}
      >
        <div className="hidden lg:grid grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="relative w-full h-66">
            <Image
              src={data.image || "/images/prpromotionhub-logo.webp"}
              alt={data.imageAlt ?? data.title}
              title={data.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#041f4a] mb-1.5 hidden md:inline-block">
              {getCategoryLabel(data.category)}
            </span>
            <h3 className="text-[18px] font-semibold tracking-tight leading-[1.2]">
              {data.title}
            </h3>
            <p className="mt-1.5 text-[13px] text-[#666666] leading-snug line-clamp-4">
              {data.description || data.shortdescription}
            </p>
            <div className="mt-2 text-[12px] text-gray-600">
              <div>{data.date}</div>
              <div className="mt-1">
                By{" "}
                <span className="text-[#041f4a] font-medium">
                  {data.author.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
