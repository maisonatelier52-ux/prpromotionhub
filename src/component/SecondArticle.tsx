import Image from "next/image";
import Link from "next/link";

interface Author {
  name: string;
  role: string;
  bio: string;
  image?: string;
  imageAlt?: string;
  email: string;
  twitter: string;
  facebook: string;
  instagram: string;
  substack?: string;
  medium?: string;
}

interface HeroArticleProps {
  image?: string;
  imageAlt?: string;
  category: string;
  title: string;
  author: Author;
  date: string;
  shortdescription: string;
  description?: string;
  slug:string
};

export default function SecondArticle({
  image,
  imageAlt,
  category,
  title,
  author,
  slug,
  date,
  shortdescription,
  description,
}: HeroArticleProps) {
  return (
    <article className="w-full">
              <Link
  href={`/${category}/${slug}`}
  title={title}
>

      {/* Image */}
     <div className="relative w-full h-72 sm:h-96 md:h-[420px] lg:h-[510px]">
            <Image
              src={image || "/images/prpromotionhub-logo.webp"}
              alt={imageAlt ?? title}
                   title={title}
              fill
              priority
              className="object-cover object-top"
            />
          </div>


      <div className="text-left">
        <h3 className="mt-4 text-[22px] sm:text-[26px] md:text-[31px] lg:text-[32px] font-semibold tracking-tight leading-[1.18]">
          {title}
        </h3>
        <p className="hidden lg:line-clamp-3 mt-1.5 text-[14px] md:text-[15px] text-[#666666] leading-snug">
          {description || shortdescription}
        </p>

        <div className="mt-2 text-[12px] text-gray-600">
          <span>{date}</span>
          <span className="mx-2">•</span>
          <span>
            By{" "}
            <span className="font-semibold text-[#041f4a]">
              {author.name}
            </span>
          </span>
        </div>
      </div>
</Link>
    </article>
  );
}
