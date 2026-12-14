import type { Article } from '@/utils/newsUtils';

export default function ArticleWithDescr({
  data,
  relatedArticles,
}: {
  data: Article;
  relatedArticles?: Article[];
}) {
  return (
    <article className="article-copy">
      {data.editorialNote && <aside className="editorial-note"><strong>About this post</strong><p>{data.editorialNote}</p></aside>}
      {data.sections?.length ? data.sections.map((section, index) => (
        <section key={index} aria-labelledby={`section-${index}`}>
          <h2 id={`section-${index}`}>{section.heading}</h2>
          {section.paragraphs.map((paragraph, i) => (
            // dangerouslySetInnerHTML lets embedded <a> links in JSON paragraphs render as real anchors
            <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }} />
          ))}
        </section>
      )) : (data.description || data.shortdescription || '').split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      {data.sources && data.sources.length > 0 && (
        <section className="article-sources pt-5 mt-8" aria-label="Sources and references">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
            Sources &amp; References
          </h3>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
            {data.sources.map((src, idx) => (
              <li key={idx}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-slate-900 hover:underline decoration-1 underline-offset-4"
                >
                  {src.title}
                </a>
                {src.publisher ? <span className="text-slate-500"> — {src.publisher}</span> : null}
              </li>
            ))}
          </ol>
        </section>
      )}
      {data.source && (
        <p className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500">
          Source:{" "}
          <a
            href={data.source}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-700 hover:underline decoration-1 underline-offset-4"
          >
            {data.source.includes("apnews.com")
              ? "Associated Press (AP News)"
              : data.source.includes("prnewswire.com")
              ? "PR Newswire"
              : data.source.includes("entrepreneur.com")
              ? "Entrepreneur"
              : data.source}
          </a>
        </p>
      )}
    </article>
  );
}
