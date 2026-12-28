import Link from "next/link";
import { getCategoryLabel } from "@/utils/siteConfig";

interface NewsData {
  slug: string;
  category: string;
  title: string;
  shortdescription: string;
  description: string;
  date: string;
  image?: string;
  imageAlt?: string;
}

interface Props {
  data: NewsData[];
}

export default function LatestNewsList({data}:Props) {
  const items = (data || []).filter(Boolean);
  if (items.length === 0) return null;
  return (
    <div className="w-full">
      {/* Heading */}
      <div className="border-b border-slate-300 pb-2 mb-2">
        <h2 className="text-[18px] md:text-[20px] font-bold tracking-tight text-slate-900">
          Latest News &amp; Updates
        </h2>
      </div>

      {/* List */}
      <div className="flex flex-col divide-y divide-slate-200">
        {items.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.category}/${item.slug}`}
            title={item.title}
            className="block py-2 group"
          >
            <div className="flex items-center gap-2 text-[10px] mb-0.5">
              <span className="font-bold uppercase tracking-wider text-[#041f4a]">
                {getCategoryLabel(item.category)}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-500">{item.date}</span>
            </div>
            <h3 className="text-[15px] font-semibold leading-snug text-black group-hover:underline">
              {item.title}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
