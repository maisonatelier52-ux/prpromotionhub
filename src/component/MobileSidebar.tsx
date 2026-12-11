import Link from 'next/link';
import CategorySectionHeader from './CategorySectionHeader';
import NewsCard from './NewsCard';
import { FaFacebookF, FaInstagram, FaMediumM, FaReddit, FaTwitter } from 'react-icons/fa';
import { SiSubstack } from 'react-icons/si';

import { allArticles } from '@/utils/newsData';
import { getSortedNews } from '@/utils/newsUtils';

const latestNews = getSortedNews([allArticles]).slice(0, 6);

interface Props {
  onClose: () => void;
}

export default function MobileSidebar({ onClose }: Props) {
  return (
    <aside
      className="
        fixed
        top-[104px]
        left-0
        w-full
        h-[calc(100vh-104px)]
        bg-white
        text-black
        z-50
        overflow-y-auto
        overscroll-contain
      "
    >
      <div className="px-4 py-6 space-y-8">
        {/* Company */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Company</h3>
          <ul className="space-y-2.5 text-[15px] font-semibold text-slate-900">
            {[
              ['/about', 'About Us'],
              ['/authors', 'Authors & Contributors'],
              ['/contact', 'Contact'],
              ['/ownership-and-funding', 'Ownership & Funding'],
              ['/legal', 'Legal'],
              ['/faq', 'FAQ'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} onClick={onClose} className="hover:underline decoration-1 underline-offset-4">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Editorial & Policies */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Editorial &amp; Policies</h3>
          <ul className="space-y-2.5 text-[15px] font-semibold text-slate-900">
            {[
              ['/editorial', 'Editorial Standards'],
              ['/editorial-guidelines', 'Editorial Guidelines'],
              ['/source-methodology', 'Source Methodology'],
              ['/corrections', 'Corrections Policy'],
              ['/right-of-reply-policy', 'Right of Reply Policy'],
              ['/advertising-and-sponsored-content-policy', 'Advertising & Sponsored Policy'],
              ['/privacy-policy', 'Privacy Policy'],
              ['/terms-and-conditions', 'Terms & Conditions'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} onClick={onClose} className="hover:underline decoration-1 underline-offset-4">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Latest Coverage */}
        <section>
          <CategorySectionHeader title="Latest Coverage" />
          <NewsCard data={latestNews} onClose={onClose} />
        </section>

        {/* Socials */}
        <section>
          <CategorySectionHeader title="Socials" />
          <div className="flex items-center gap-4 mt-5">
            <Link href="https://x.com/promotionh77500" title="twitter" target="_blank" rel="noopener noreferrer">
              <FaTwitter className="text-xl hover:opacity-70" />
            </Link>
            <Link href="https://medium.com/@prpromotionhub" title="medium" target="_blank" rel="noopener noreferrer">
              <FaMediumM className="text-xl hover:opacity-70" />
            </Link>
            <Link href="https://substack.com/@prpromotionhub" title="substack" target="_blank" rel="noopener noreferrer">
              <SiSubstack className="text-xl hover:opacity-70" />
            </Link>
            <Link href="https://www.reddit.com/user/PRPromotionHub3009/" title="reddit" target="_blank" rel="noopener noreferrer">
              <FaReddit className="text-xl hover:opacity-70" />
            </Link>
          </div>
        </section>
      </div>
    </aside>
  );
}
