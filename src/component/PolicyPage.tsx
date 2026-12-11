import Link from "next/link";

const POLICY_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/authors", label: "Authors & Contributors" },
  { href: "/editorial", label: "Editorial Standards" },
  { href: "/editorial-guidelines", label: "Editorial Guidelines" },
  { href: "/source-methodology", label: "Source Methodology" },
  { href: "/ownership-and-funding", label: "Ownership & Funding" },
  { href: "/corrections", label: "Corrections Policy" },
  { href: "/right-of-reply-policy", label: "Right of Reply Policy" },
  { href: "/advertising-and-sponsored-content-policy", label: "Advertising & Sponsored Policy" },
  { href: "/contact", label: "Contact" },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function PolicyPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
}) {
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
            {title}
          </li>
        </ol>
      </nav>

      <header className="border-b border-slate-200 pb-8 mb-10">
        <p className="text-xs font-medium uppercase tracking-wider text-slate-400 mb-2">
          PR Promotion Hub · Updated September 11, 2026
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#041f4a] leading-tight">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          {intro}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Main Editorial Content */}
        <div className="lg:col-span-8">
          <div className="article-copy divide-y divide-slate-200">
            {sections.map((section) => {
              const id = slugify(section.heading);
              return (
                <section
                  key={section.heading}
                  id={id}
                  className="py-6 first:pt-0 last:pb-0 scroll-mt-24"
                >
                  <h2 className="mt-0!">{section.heading}</h2>
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </section>
              );
            })}
          </div>
        </div>

        {/* Classic Right Editorial Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-8 space-y-6">
          {sections.length > 1 && (
            <div className="border border-slate-200 bg-slate-50/70 p-5">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#041f4a] border-b border-slate-200 pb-2.5 mb-3">
                In This Document
              </h3>
              <ul className="space-y-2 text-sm">
                {sections.map((section) => (
                  <li key={section.heading}>
                    <a
                      href={`#${slugify(section.heading)}`}
                      className="text-slate-600 hover:text-slate-950 hover:underline decoration-1 underline-offset-4 block py-0.5"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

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
              Editorial Inquiries
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              For corrections, right-of-reply requests, or source documentation, contact our editorial desk.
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
