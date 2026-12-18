import React from "react";
import type { Article } from "@/utils/newsUtils";

function InlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#0f766e]! underline decoration-1 underline-offset-4 hover:text-[#115e59]! transition-colors"
    >
      {children}
    </a>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      style={{ fontFamily: "Georgia, 'Times New Roman', Times, Cambria, serif" }}
      className="mt-6! mb-2! pt-4 border-t border-slate-200 border-b-0! pb-0! text-[20px]! sm:text-[22px]! font-bold tracking-tight text-[#041f4a]! flex items-center gap-2.5"
    >
      <span className="w-1 h-4 bg-[#041f4a] inline-block shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </h2>
  );
}

export default function AndresVelutiniBanknotesArticle({ data }: { data: Article }) {
  return (
    <article className="article-copy velutini-editorial-body">
      <section aria-label="The Central Bank">
        <p>
          The Banco Central de Venezuela celebrated its official inauguration on New Year&rsquo;s Day 1941. Its first 77,988 hundred-bol&iacute;var notes all bear earlier dates.
        </p>

        <p>
          The{" "}
          <InlineLink href="https://www.numismatica.info.ve/es/billetes/bbcv100bs-aa.htm">
            Venezuelan numismatic catalogue
          </InlineLink>{" "}
          lists three batches dated the previous December. The first, on 11 December, comprised 6,000 notes. Another 36,008 followed on Christmas Eve and 35,980 on 30 December.
        </p>

        <p>
          The minutes of the first issue go back a day further. On{" "}
          <InlineLink href="https://www.carmelopaiva.com/biografiaseconcompleto.htm">
            10 December 1940
          </InlineLink>{" "}
          the bank&rsquo;s president, its chief cashier and a group of directors met at the bank in Caracas. Among those present was Andr&eacute;s Velutini Couturier.
        </p>

        <p>
          Almost exactly half a century earlier, on{" "}
          <InlineLink href="https://bibliofep.fundacionempresaspolar.org/dhv/entradas/b/bancos">
            23 August 1890
          </InlineLink>
          , his father, General Jos&eacute; Antonio Velutini, had{" "}
          <InlineLink href="https://bibliofep.fundacionempresaspolar.org/dhv/entradas/v/velutini-jose-antonio/">
            helped found Banco Caracas
          </InlineLink>
          . His{" "}
          <InlineLink href="https://zarazaysuhistoria.blogspot.com/2021/09/rostros-y-personajes-zaracenos-jose.html">
            brother Julio C&eacute;sar
          </InlineLink>{" "}
          had{" "}
          <InlineLink href="https://es.scribd.com/document/425731623/Proceso-de-consolidacion-de-la-banca-en-Venezuela-1890-1940-pdf">
            served as its president
          </InlineLink>
          . For much of the family&rsquo;s time in banking, the words <em>Banco Caracas</em> across the top of a hundred-bol&iacute;var note told the bearer which bank owed the money.
        </p>
      </section>

      <section aria-labelledby="section-six-banks">
        <SectionHeading id="section-six-banks">Six banks, one currency</SectionHeading>

        <p>
          The bol&iacute;var was already Venezuela&rsquo;s currency. What varied from one banknote to the next was the institution that promised to pay the bearer.
        </p>

        <p>
          In 1939 and 1940,{" "}
          <InlineLink href="https://ks7000.net.ve/wp-content/uploads/2019/09/BCV_historia_1940_2010.pdf#page=48">
            six private banks had notes in circulation
          </InlineLink>
          . Together they accounted for about 150 million bol&iacute;vares. One of them, Banco de Venezuela, had issued roughly two-thirds of the total. Banco Caracas shared the balance with Banco Venezolano de Cr&eacute;dito, Banco Mercantil y Agr&iacute;cola and two banks based in Maracaibo.
        </p>

        <p>
          Under the banking law of 1936, each issuer had to exchange its own notes at its head office or branches. The law even specified a minimum number of hours for the service. As Venezuela prepared to give one institution the exclusive right to issue notes, the six banks faced a delicate question. What would become of the gold in their vaults that backed the notes people already held?
        </p>
      </section>

      <section aria-labelledby="section-racecourse">
        <SectionHeading id="section-racecourse">An afternoon at the racecourse</SectionHeading>

        <p>
          On 15 August 1940, an estimated 3,000 to 4,000 people gathered in a pavilion beside the old national racecourse at El Para&iacute;so in Caracas. Shareholders had come to constitute the new bank, approve its statutes and elect its first president.
        </p>

        <p>
          One of the first communications read aloud came from Vicente Lecuna, president of Banco de Venezuela. The country&rsquo;s largest private issuer had accepted the deposit needed to establish the bank that would take over its right to issue money.
        </p>

        <p>
          The shareholders chose Jes&uacute;s Mar&iacute;a Herrera Mendoza as president. Seven years earlier he had{" "}
          <InlineLink href="https://es.scribd.com/document/425731623/Proceso-de-consolidacion-de-la-banca-en-Venezuela-1890-1940-pdf">
            taken over at Banco Mercantil y Agr&iacute;cola
          </InlineLink>{" "}
          after a run on its counters. Now he would lead the institution responsible for the country&rsquo;s paper money.
        </p>

        <p>
          The government appointed several directors and the shareholders elected others. The Banking Council had a seat of its own. A{" "}
          <InlineLink href="https://ks7000.net.ve/wp-content/uploads/2019/09/BCV_historia_1940_2010.pdf#page=90">
            letter read to the assembly
          </InlineLink>{" "}
          announced the council&rsquo;s choice of Andr&eacute;s Velutini.
        </p>
      </section>

      <section aria-labelledby="section-gold">
        <SectionHeading id="section-gold">Where the gold went</SectionHeading>

        <p>
          The bank began work in October, while a senator&rsquo;s legal challenge to its very existence was still before the courts. By the time President Eleazar L&oacute;pez Contreras attended the{" "}
          <InlineLink href="https://ks7000.net.ve/wp-content/uploads/2019/09/BCV_historia_1940_2010.pdf#page=101">
            formal inauguration
          </InlineLink>{" "}
          on New Year&rsquo;s Day, the court had upheld the law creating the bank.
        </p>

        <p>
          Transferring the gold proved harder. The central bank&rsquo;s{" "}
          <InlineLink href="https://ks7000.net.ve/wp-content/uploads/2019/09/BCV_historia_1940_2010.pdf#page=107">
            annual report for 1941
          </InlineLink>{" "}
          recorded that all but one of the private issuers had handed over the reserves backing their notes. Banco Caracas was among those that complied. Banco Venezolano de Cr&eacute;dito contested the obligation, and the dispute went to court.
        </p>

        <p>
          Banco Caracas, meanwhile, had decades of business ahead of it. In 1998 it{" "}
          <InlineLink href="https://www.produccioncientifica.luz.edu.ve/index.php/rvg/article/download/10470/10458/#page=11">
            absorbed two companies
          </InlineLink>{" "}
          bearing the Bancaracas name, Banco de Inversi&oacute;n Bancaracas and Activos L&iacute;quidos Bancaracas. On{" "}
          <InlineLink href="https://www.cnmv.es/webservices/verdocumento/ver?e=55Ws9aN+wzkuvciNvusWzXoVWDfesgkpo6eZDnmbdpma3phc/KDdGHMm7I9fO0VE#page=43">
            17 May 2002
          </InlineLink>
          , Banco Caracas itself merged with Banco de Venezuela.
        </p>

        <p>
          That last transaction brought together two names Venezuelans had once carried side by side in their wallets. Their names had already given way to a single one on the hundred-bol&iacute;var note. That change had begun in a room in Caracas on 10 December 1940, with Andr&eacute;s Velutini at the table.
        </p>
      </section>

      {data.sources && data.sources.length > 0 && (
        <section className="mt-6 pt-4 border-t border-slate-200" aria-label="Sources and archival references">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 mb-2">
            Sources &amp; Archival References
          </h3>
          <ol className="list-decimal pl-4 space-y-1 text-[13px] leading-snug text-slate-600">
            {data.sources.map((src, idx) => (
              <li key={idx} className="mb-0! py-0!">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700! font-normal! hover:text-slate-950! hover:underline! decoration-1 underline-offset-4"
                >
                  {src.title}
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}
    </article>
  );
}
