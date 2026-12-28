import Image from "next/image";
import Link from "next/link";

export type EditorialCardProps = {
  title: string;
  image?: string;
  imageAlt?: string;
  date: string;
  author: string;
  category: string;
  slug: string;
};

export default function SecondEditorial({
  title,
  image,
  imageAlt,
  date,
  author,
  category,
  slug
}: EditorialCardProps) {
  return (
    <div className="mb-">

      {/* ================= MOBILE + TABLET ================= */}
      <Link
        href={`/${category}/${slug}`}
        title={title}
      >

        <div className="flex gap-4 lg:hidden">
          {/* Text */}
          <div className="flex-1">
            <h3 className="text-[15px] font-semibold leading-snug tracking-tight hover:underline cursor-pointer">
              {title}
            </h3>

            <div className="mt-1.5 text-[12px] text-gray-600">
              <div>{date}</div>
              <div className="mt-1">
                By{" "}
                <span className="text-[#041f4a] font-medium">
                  {author}
                </span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative w-[110px] md:w-[160px] h-[90px] md:h-[110px] flex-shrink-0">
            <Image
              src={image || "/images/prpromotionhub-logo.webp"}
              alt={imageAlt ?? title}
              title={title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Link>

      {/* ================= DESKTOP ================= */}
      <Link
        href={`/${category}/${slug}`}
        title={title}
      >
        <div className="hidden lg:block group">
          {/* Image */}
          <div className="relative w-full h-60 mb-3 overflow-hidden">
            <Image
              src={image || "/images/prpromotionhub-logo.webp"}
              alt={imageAlt ?? title}
              title={title}
              fill
              className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Title */}
          <h3 className="text-[15px] font-semibold leading-snug tracking-tight group-hover:underline cursor-pointer">
            {title}
          </h3>

          {/* Meta */}
          <div className="mt-1.5 text-[12px] text-gray-600">
            <div>{date}</div>
            <div className="mt-0.5">
              By{" "}
              <span className="text-[#041f4a] font-medium">
                {author}
              </span>
            </div>
          </div>
        </div>
      </Link>

    </div>
  );
}
