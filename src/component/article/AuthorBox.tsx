import Link from "next/link";
import { FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { getAuthorBySlug } from "@/utils/authorsData";

interface Props {
  authorSlug?: string;
  fallbackName?: string;
}

export default function AuthorBox({ authorSlug, fallbackName }: Props) {
  const author = getAuthorBySlug(authorSlug || "wesley-dean");
  const displayName = fallbackName || author.name;

  return (
    <aside className="my-8 border-y border-slate-200 bg-slate-50/60 px-5 sm:px-6 py-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-1">
            About the Author
          </span>
          <Link href={`/authors/${author.slug}/`} className="group inline-block">
            <h3 className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight group-hover:underline decoration-1 underline-offset-4">
              {displayName}
            </h3>
          </Link>
          <p className="text-xs sm:text-[13px] font-medium text-[#041f4a] mt-0.5">
            {author.role}
          </p>
        </div>

        {(author.linkedin || author.twitter) && (
          <div className="flex items-center gap-2.5 pt-1 shrink-0">
            {author.linkedin && (
              <a
                href={author.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:border-slate-300 flex items-center justify-center text-xs transition-colors"
                aria-label={`${displayName} LinkedIn`}
              >
                <FaLinkedinIn />
              </a>
            )}
            {author.twitter && (
              <a
                href={author.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:border-slate-300 flex items-center justify-center text-xs transition-colors"
                aria-label={`${displayName} Twitter`}
              >
                <FaTwitter />
              </a>
            )}
          </div>
        )}
      </div>

      <p className="mt-3 text-sm text-slate-600 leading-relaxed">
        {author.bio}
      </p>

      <div className="mt-3.5 pt-3 border-t border-slate-200/70 flex items-center justify-end text-xs">
        <Link
          href={`/authors/${author.slug}/`}
          className="font-semibold text-slate-900 hover:underline decoration-1 underline-offset-4"
        >
          View author profile &rarr;
        </Link>
      </div>
    </aside>
  );
}
