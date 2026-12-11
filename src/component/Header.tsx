"use client";
import Link from 'next/link';

import {
  FaTwitter,
  FaMediumM,
  FaReddit,
} from 'react-icons/fa';
import { SiSubstack } from 'react-icons/si';
import CategoriesNav from './CategoriesNav';
import MobileHeader from './MobileHeader';


const categories = [
  { name: 'About', href: '/about' },
  { name: 'Authors', href: '/authors' },
  { name: 'Contact', href: '/contact' },
  { name: 'Terms of Use', href: '/terms-and-conditions' }
];

export default function Header() {

  return (
    <header className="w-full">

      {/* ================= MOBILE HEADER ================= */}
      <div className="lg:hidden">
        <MobileHeader />
      </div>

      {/* ================= DESKTOP HEADER ================= */}
      <div className="hidden lg:block bg-white">
        {/* Top Utility Bar */}
        <div className="bg-[#031736] text-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between py-2 text-[11px] font-medium">
            <div className="flex items-center gap-4">
              <span className="tracking-wide text-slate-300">Insights · Guides · Research · Profiles</span>
              <span className="text-slate-500 select-none" aria-hidden="true">|</span>
              <nav aria-label="Quick links" className="flex items-center gap-4">
                {categories.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    title={item.name}
                    className="hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-3.5 text-slate-200">
              <Link href="https://x.com/promotionh77500" title="Twitter" aria-label="Follow us on Twitter" target="_blank" rel="noopener noreferrer">
                <FaTwitter className="text-sm hover:text-white transition-colors" aria-hidden="true" />
              </Link>
              <Link href="https://medium.com/@prpromotionhub" title="Medium" aria-label="Follow us on Medium" target="_blank" rel="noopener noreferrer">
                <FaMediumM className="text-sm hover:text-white transition-colors" aria-hidden="true" />
              </Link>
              <Link href="https://substack.com/@prpromotionhub" title="Substack" aria-label="Follow us on Substack" target="_blank" rel="noopener noreferrer">
                <SiSubstack className="text-sm hover:text-white transition-colors" aria-hidden="true" />
              </Link>
              <Link href="https://www.reddit.com/user/PRPromotionHub3009/" title="Reddit" aria-label="Follow us on Reddit" target="_blank" rel="noopener noreferrer">
                <FaReddit className="text-sm hover:text-white transition-colors" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Masthead Logo Row */}
        <div className="border-b border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex justify-center items-center">
            <Link href="/" title="home" className="select-none text-center">
              <span className="site-logo font-serif font-bold text-[34px] tracking-tight text-[#041f4a] uppercase">
                PR{" "}<span className="font-normal text-slate-900">PROMOTIONHUB</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <CategoriesNav />
          </div>
        </div>
      </div>

    </header>
  );
}
