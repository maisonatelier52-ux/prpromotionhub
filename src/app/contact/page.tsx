import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact and corrections",
  description: "Existing publication contacts and what to include with a correction.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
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
            Contact &amp; Corrections
          </li>
        </ol>
      </nav>

      <header className="border-b border-[#E2E8F0] pb-8 mb-10">
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#041f4a] leading-tight">
          Contact and corrections
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          For a correction, include the post URL, the statement at issue, the proposed change, and a supporting source.
        </p>
      </header>

      <div className="max-w-4xl">
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <section className="border border-slate-200 bg-[#F8FAFC] rounded-lg p-6">
            <h2 className="font-bold text-slate-900 mb-2">Editorial inquiries</h2>
            <a
              className="text-sm font-medium text-slate-700 hover:underline decoration-1 underline-offset-4 break-all"
              href="mailto:editorial@prpromotionhub.com"
            >
              editorial@prpromotionhub.com
            </a>
          </section>
          <section className="border border-slate-200 bg-[#F8FAFC] rounded-lg p-6">
            <h2 className="font-bold text-slate-900 mb-2">General inquiries</h2>
            <a
              className="text-sm font-medium text-slate-700 hover:underline decoration-1 underline-offset-4 break-all"
              href="mailto:info@prpromotionhub.com"
            >
              info@prpromotionhub.com
            </a>
          </section>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">
          For correction requests, right-of-reply notices, or source documentation inquiries, email{" "}
          <a className="underline decoration-1 underline-offset-4 text-slate-900" href="mailto:editorial@prpromotionhub.com">
            editorial@prpromotionhub.com
          </a>{" "}
          with the article URL and supporting reference.
        </p>
      </div>
    </main>
  );
}
