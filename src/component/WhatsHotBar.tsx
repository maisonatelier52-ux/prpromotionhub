"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getCategoryLabel } from '@/utils/siteConfig';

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
  data: NewsData;
  fallback?: NewsData;
}

export default function WhatsHotBar({ data, fallback }: Props) {
  const pathname = (usePathname() || '').replace(/\/$/, '');
  const activeItem =
    data && pathname === `/${data.category}/${data.slug}` && fallback
      ? fallback
      : data;

  if (!activeItem) return null;

  return (
    <div className="w-full bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${activeItem.category}/${activeItem.slug}`}
          title={activeItem.title}
          className="flex items-center gap-3 py-2.5 min-w-0 group"
        >
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#041f4a] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-xs shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            Latest
          </span>

          <span className="hidden md:inline-block text-[11px] font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap shrink-0">
            {getCategoryLabel(activeItem.category)}
          </span>

          <span className="hidden md:inline-block text-slate-300 select-none" aria-hidden="true">|</span>

          <span className="truncate text-[13px] sm:text-[14px] font-semibold text-slate-900 decoration-1 underline-offset-4 group-hover:underline">
            {activeItem.title}
          </span>
        </Link>
      </div>
    </div>
  );
}
