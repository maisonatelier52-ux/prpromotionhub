import Link from "next/link";
import {
  FaTwitter,
  FaMediumM,
  FaReddit,
} from "react-icons/fa";
import { SiSubstack } from "react-icons/si";


export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#031736] to-[#020e22] text-white border-t-2 border-[#0a2e66] mt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        {/* Top Brand & Social Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-9 mb-9 border-b border-white/10">
          <div className="max-w-lg">
            <Link href="/" title="home" className="inline-block select-none">
              <span className="site-logo font-serif font-bold text-[26px] tracking-tight text-white uppercase">
                PR{" "}<span className="font-normal">PROMOTIONHUB</span>
              </span>
            </Link>
            <p className="mt-2.5 text-sm text-slate-300/90 leading-relaxed">
              Independent journalism, executive intelligence, and in-depth analysis across public relations, finance, technology, and corporate leadership.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="https://x.com/promotionh77500"
              title="Twitter"
              aria-label="Follow us on Twitter"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <FaTwitter className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="https://medium.com/@prpromotionhub"
              title="Medium"
              aria-label="Follow us on Medium"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <FaMediumM className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="https://substack.com/@prpromotionhub"
              title="Substack"
              aria-label="Follow us on Substack"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <SiSubstack className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="https://www.reddit.com/user/PRPromotionHub3009/"
              title="Reddit"
              aria-label="Follow us on Reddit"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <FaReddit className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 4-Column Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          <div className="space-y-2.5">
            <span className="block text-[11px] uppercase tracking-[0.15em] font-bold text-slate-400 mb-3.5 select-none">
              Sections
            </span>
            <Link href="/public-relations" title="Public Relations" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Public Relations
            </Link>
            <Link href="/finance" title="Finance" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Finance
            </Link>
            <Link href="/technology" title="Technology" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Technology
            </Link>
            <Link href="/leadership" title="Leadership" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Leadership
            </Link>
            <Link href="/research" title="Research & Guides" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Research &amp; Guides
            </Link>
            <Link href="/profiles" title="Profiles" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Profiles
            </Link>
          </div>

          <div className="space-y-2.5">
            <span className="block text-[11px] uppercase tracking-[0.15em] font-bold text-slate-400 mb-3.5 select-none">
              Company
            </span>
            <Link href="/about" title="about" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              About Us
            </Link>
            <Link href="/authors" title="Authors" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Authors &amp; Contributors
            </Link>
            <Link href="/contact" title="contact" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Contact
            </Link>
            <Link href="/ownership-and-funding" title="ownership and funding" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Ownership &amp; Funding
            </Link>
            <Link href="/legal" title="legal" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Legal
            </Link>
            <Link href="/faq" title="faq" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              FAQ
            </Link>
          </div>

          <div className="space-y-2.5">
            <span className="block text-[11px] uppercase tracking-[0.15em] font-bold text-slate-400 mb-3.5 select-none">
              Editorial &amp; Policies
            </span>
            <Link href="/editorial" title="editorial" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Editorial Standards
            </Link>
            <Link href="/editorial-guidelines" title="editorial guidelines" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Editorial Guidelines
            </Link>
            <Link href="/source-methodology" title="source-methodology" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Source Methodology
            </Link>
            <Link href="/corrections" title="corrections" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Corrections Policy
            </Link>
            <Link href="/right-of-reply-policy" title="right of reply policy" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Right of Reply Policy
            </Link>
            <Link href="/advertising-and-sponsored-content-policy" title="advertising and sponsored content policy" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Advertising &amp; Sponsored Policy
            </Link>
          </div>

          <div className="space-y-2.5">
            <span className="block text-[11px] uppercase tracking-[0.15em] font-bold text-slate-400 mb-3.5 select-none">
              Newsroom &amp; Legal
            </span>
            <Link href="/privacy-policy" title="privacy-policy" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" title="terms and conditions" className="block text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Terms &amp; Conditions
            </Link>
            <div className="pt-2">
              <span className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-slate-400 mb-1">
                Editorial Desk
              </span>
              <a
                href="mailto:editorial@prpromotionhub.com"
                className="text-sm font-medium text-slate-200 hover:text-white hover:underline decoration-1 underline-offset-4 break-all transition-colors"
              >
                editorial@prpromotionhub.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#010917]/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 PR PROMOTIONHUB. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Privacy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-white hover:underline decoration-1 underline-offset-4 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
