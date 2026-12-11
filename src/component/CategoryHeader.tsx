
import Link from "next/link";
import { getCategoryLabel } from "@/utils/siteConfig";

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "public-relations":
    "Reputation management, crisis communications, media strategy, and corporate affairs.",
  finance:
    "Institutional banking, capital markets, wealth management, and global financial trends.",
  technology:
    "Enterprise software, AI governance, cybersecurity, and digital infrastructure.",
  leadership:
    "Executive strategy, boardroom governance, and insights from business leaders.",
  research:
    "Data-driven reports, policy explainers, and industry methodology briefings.",
  profiles:
    "In-depth profiles of founders, executives, and influential brand builders.",
};

type CategoryHeaderProps = {
  category: string;
};

export default function CategoryHeader({ category }: CategoryHeaderProps) {
  const headerTitle = getCategoryLabel(category);
  const description =
    CATEGORY_DESCRIPTIONS[category] ??
    `Latest reporting, analysis, and briefings in ${headerTitle.toLowerCase()}.`;

  return (
    <header className="bg-white border-b border-slate-200 pt-6 pb-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-3">
          <ol className="flex items-center gap-2">
            <li>
              <Link
                href="/"
                className="hover:underline decoration-1 underline-offset-4 text-slate-600"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              /
            </li>
            <li className="font-medium text-slate-900">{headerTitle}</li>
          </ol>
        </nav>

        {/* Title & Description */}
        <div className="max-w-3xl">
          <h1
            style={{ fontFamily: "Georgia, 'Times New Roman', Times, Cambria, serif" }}
            className="text-[32px] sm:text-[38px] md:text-[44px] font-bold tracking-tight text-[#041f4a] leading-tight"
          >
            {headerTitle}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </header>
  );
}