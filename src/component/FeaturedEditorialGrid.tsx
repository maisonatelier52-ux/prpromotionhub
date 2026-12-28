import Image from "next/image";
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
  slug?: string;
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
  data: NewsData[];
}



export default function FeaturedEditorialGrid({ data }: Props) {
  if (!data || data.length === 0) return null;
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-5">
        {data.map((item, index) => (
          <article
            key={item.slug}
            className="relative flex py-2"
          >
            <div className="flex gap-4 w-full">
              <div className="relative w-18 h-14 sm:w-22 sm:h-18 md:w-24 md:h-22 lg:w-27 lg:h-28 shrink-0">
                <Link
                  href={`/${item.category}/${item.slug}`}
                  title={item.title}
                  className="flex items-center gap-2 py-3 truncate"
                >
                  <Image
                    src={item.image || "/images/prpromotionhub-logo.webp"}
                    alt={item.imageAlt ?? item.title}
                    title={item.title}
                    fill
                    sizes="(max-width: 640px) 72px, (max-width: 768px) 88px, (max-width: 1024px) 96px, 108px"
                    loading="lazy"
                    className="object-cover object-top"
                  />
                </Link>
              </div>
              <div className="relative flex flex-col gap-2 overflow-hidden">
                <span className="hidden md:block absolute top-3 right-0 text-[30px] md:text-[40px] lg:text-[60px] font-serif font-bold text-black opacity-[0.08] leading-none select-none ">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h2 className="relative z-10 text-[14px] font-semibold leading-snug">
                  <Link href={`/${item.category}/${item.slug}`} className="hover:underline">{item.title}</Link>
                </h2>
                       <div className=" text-[11px] text-gray-600">
            <span>{item.date}</span>
          
          </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
