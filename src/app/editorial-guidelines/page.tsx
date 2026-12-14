import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_NAME, SITE_URL } from "@/utils/siteConfig";

export const metadata: Metadata = {
  title: `Editorial Standards & Review Guidelines | ${BRAND_NAME}`,
  description:
    "How PR Promotion Hub researches, verifies, edits, and updates reporting across public relations, finance, technology, leadership, and research.",
  alternates: {
    canonical: `${SITE_URL}/editorial-guidelines/`,
  },
};

const POLICY_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/authors", label: "Authors & Contributors" },
  { href: "/editorial", label: "Editorial Standards" },
  { href: "/source-methodology", label: "Source Methodology" },
  { href: "/ownership-and-funding", label: "Ownership & Funding" },
  { href: "/corrections", label: "Corrections Policy" },
  { href: "/right-of-reply-policy", label: "Right of Reply Policy" },
  { href: "/advertising-and-sponsored-content-policy", label: "Advertising & Sponsored Policy" },
  { href: "/contact", label: "Contact" },
];

const DOC_SECTIONS = [
  { id: "production", label: "1. How Articles Are Produced" },
  { id: "fact-checking", label: "2. Fact-Checking & Verification" },
  { id: "sourcing", label: "3. Where We Get Our Information" },
  { id: "ai-ethics", label: "4. AI Ethics & Human Oversight" },
  { id: "independence", label: "5. Independence & Corrections" },
  { id: "standards-contact", label: "6. Contact the Standards Desk" },
];

export default function EditorialGuidelinesPage() {
  return (
    <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500 mb-6">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="decoration-1 underline-offset-4 hover:underline">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#041f4a] font-semibold" aria-current="page">
            Editorial Guidelines
          </li>
        </ol>
      </nav>

      <header className="border-b border-[#E2E8F0] pb-8 mb-10">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-2">
          PR Promotion Hub · Editorial Governance
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#041f4a] leading-tight">
          Editorial Standards &amp; Review Guidelines
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
          Our commitment to institutional trust, empirical accuracy, transparent attribution, and multi-layered editorial review across every desk.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-10 text-slate-800 leading-relaxed">
          {/* 1. Production lifecycle */}
          <section id="production" className="space-y-4 scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#041f4a]">
              1. How Articles Are Produced
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              Every piece of analysis, market commentary, or strategic guide published on PR Promotion Hub follows a structured, five-stage editorial lifecycle designed to eliminate misinformation and surface reliable context for decision-makers:
            </p>
            <div className="space-y-3 pt-2">
              {[
                {
                  stage: "Stage 1: Topic Origination & Editorial Fit",
                  desc: "Assignments are evaluated for relevance to public relations, finance, technology, executive leadership, empirical research, and corporate profiles. Sensationalism and unverified speculation are rejected.",
                },
                {
                  stage: "Stage 2: Primary Research & Evidence Gathering",
                  desc: "Writers assemble documentary evidence including regulatory filings, court records, empirical survey data, peer-reviewed literature, and official public statements.",
                },
                {
                  stage: "Stage 3: Drafting & Structural Clarity",
                  desc: "Articles are structured with clear executive takeaways, factual background, balanced analysis, and explicit distinction between confirmed facts and interpretation.",
                },
                {
                  stage: "Stage 4: Source & Citation Check",
                  desc: "Articles are checked to ensure cited figures, dates, and external links match the referenced public documents.",
                },
                {
                  stage: "Stage 5: Publication & Revision Dating",
                  desc: "Published articles display original and updated dates. Material corrections are logged on the Corrections page.",
                },
              ].map((item) => (
                <div key={item.stage} className="p-4 bg-[#F8FAFC] border-l-2 border-[#041f4a] rounded-r">
                  <h3 className="font-bold text-sm text-[#041f4a]">{item.stage}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Fact Checking Standards */}
          <section id="fact-checking" className="space-y-4 pt-8 border-t border-slate-200 scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#041f4a]">
              2. Fact-Checking &amp; Verification Protocol
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              Accuracy is non-negotiable. Our verification protocol requires:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-sm text-slate-700">
              <li>
                <strong>Primary Source Verification:</strong> Financial figures, market share metrics, and survey results must trace directly to official filings, audited earnings reports, or established research institutions.
              </li>
              <li>
                <strong>Quote Verification:</strong> On-the-record quotes are verified against transcripts, authorized press releases, or documented written correspondence.
              </li>
              <li>
                <strong>Contextual Integrity:</strong> Quotations and statistics are never excerpted out of context to manufacture misleading conclusions.
              </li>
              <li>
                <strong>Fairness &amp; Right of Reply:</strong> When reporting on legal disputes, regulatory actions, or corporate controversies, allegations are clearly labeled as allegations and affected parties are given fair context.
              </li>
            </ul>
          </section>

          {/* 3. Where We Get Our Information */}
          <section id="sourcing" className="space-y-4 pt-8 border-t border-slate-200 scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#041f4a]">
              3. Where We Get Our Information
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              We rely on clear, verifiable sources and avoid unconfirmed claims:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-sm text-slate-700">
              <li>
                <strong>Official Records &amp; Research:</strong> Government filings, court documents, university studies, and official financial reports. We use these first to confirm facts and numbers.
              </li>
              <li>
                <strong>Official Statements &amp; Interviews:</strong> Direct interviews and official company or agency announcements, always clearly attributed to the person or organization speaking.
              </li>
              <li>
                <strong>Trusted News Organizations:</strong> Established news wires such as Reuters, the Associated Press, and Bloomberg for confirming breaking events and wider context.
              </li>
              <li>
                <strong>What We Never Use:</strong> Anonymous rumor sites, unverified social media posts, and gossip blogs are never used as factual evidence.
              </li>
            </ul>
          </section>

          {/* 4. AI & Automation Policy */}
          <section id="ai-ethics" className="space-y-4 pt-8 border-t border-slate-200 scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#041f4a]">
              4. AI Ethics &amp; Human Editorial Oversight
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              PR Promotion Hub enforces human accountability across all published journalism. While software tools may assist staff with research organization, document indexing, or formatting:
            </p>
            <ul className="list-disc pl-6 space-y-2.5 text-sm text-slate-700">
              <li>
                <strong>Human Review &amp; Sign-Off:</strong> Every published article is reviewed, verified, and attributed to a named desk editor or contributor.
              </li>
              <li>
                <strong>Public Source Attribution:</strong> Claims and figures are linked to publicly accessible reports, filings, or news coverage where available, and speculative context is distinguished from established fact.
              </li>
              <li>
                <strong>Byline Transparency:</strong> Contributors listed on the Authors page serve as editorial desk bylines responsible for their respective coverage areas; see our{" "}
                <Link href="/source-methodology" className="font-medium text-slate-900 underline decoration-1 underline-offset-4">
                  Source Methodology
                </Link>{" "}
                page for full details on how articles are prepared.
              </li>
            </ul>
          </section>

          {/* 5. Independence & Corrections */}
          <section id="independence" className="space-y-4 pt-8 border-t border-slate-200 scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#041f4a]">
              5. Editorial Independence &amp; Corrections
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              Editorial coverage is maintained separately from commercial, advertising, or sponsorship arrangements. When sponsored or partner content appears, it is clearly labeled under our{" "}
              <Link href="/advertising-and-sponsored-content-policy" className="font-medium text-slate-900 underline decoration-1 underline-offset-4">
                Advertising &amp; Sponsored Policy
              </Link>.
            </p>
            <p className="text-sm sm:text-base text-slate-700">
              If a factual error is identified after publication, we correct it promptly and document material changes on our{" "}
              <Link href="/corrections" className="font-medium text-slate-900 underline decoration-1 underline-offset-4">
                Corrections
              </Link>{" "}
              page with the date and nature of the revision.
            </p>
          </section>

          {/* 6. Actionable Feedback */}
          <section id="standards-contact" className="space-y-4 pt-8 border-t border-slate-200 scroll-mt-24">
            <h2 className="font-editorial text-2xl font-bold text-[#041f4a]">
              6. Contact the Standards Desk
            </h2>
            <p className="text-sm sm:text-base text-slate-700">
              Readers, subjects of reporting, or industry professionals who identify potential inaccuracies or ethical concerns are encouraged to contact our Standards Desk directly at{" "}
              <a
                href="mailto:editorial@prpromotionhub.com"
                className="font-semibold text-slate-900 underline decoration-1 underline-offset-4"
              >
                editorial@prpromotionhub.com
              </a>.
            </p>
          </section>
        </div>

        {/* Classic Right Editorial Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-8 space-y-6">
          <div className="border border-slate-200 bg-slate-50/70 p-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#041f4a] border-b border-slate-200 pb-2.5 mb-3">
              In This Document
            </h3>
            <ul className="space-y-2 text-sm">
              {DOC_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="text-slate-600 hover:text-slate-950 hover:underline decoration-1 underline-offset-4 block py-0.5"
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-slate-200 bg-white p-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#041f4a] border-b border-slate-200 pb-2.5 mb-3">
              Editorial &amp; Governance
            </h3>
            <ul className="space-y-2 text-sm">
              {POLICY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 hover:text-slate-950 hover:underline decoration-1 underline-offset-4 block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-[#041f4a] bg-slate-50/70 border-x border-b border-slate-200 p-5">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#041f4a] mb-2">
              Standards Desk
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              Submit correction requests, right-of-reply notices, or sourcing questions to our editorial desk.
            </p>
            <a
              href="mailto:editorial@prpromotionhub.com"
              className="text-sm font-semibold text-slate-900 hover:underline decoration-1 underline-offset-4 break-all"
            >
              editorial@prpromotionhub.com
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
