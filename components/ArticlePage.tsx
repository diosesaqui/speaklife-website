import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DownloadButton from "@/components/DownloadButton";
import RelatedLinks from "@/components/RelatedLinks";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import type { Article, Block } from "@/lib/articles/types";

const ESV_NOTICE =
  "Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.";

const longDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

function Piece({ block }: { block: Block }) {
  if ("h2" in block)
    return <h2 className="serif-display mt-14 mb-5 text-2xl font-bold leading-snug text-[#1A264D] md:text-3xl">{block.h2}</h2>;
  if ("h3" in block) return <h3 className="mt-9 mb-3 text-lg font-bold text-[#1A264D]">{block.h3}</h3>;
  if ("p" in block) return <p className="mb-5">{block.p}</p>;
  if ("quote" in block)
    return (
      <blockquote className="my-7 border-l-4 border-[#c9a84c] pl-5">
        <p className="serif-display text-xl leading-relaxed text-[#1A264D]">{block.quote}</p>
        <cite className="mt-2 block text-sm font-semibold not-italic text-[#1A264D]/70">{block.ref}, ESV</cite>
      </blockquote>
    );
  if ("list" in block)
    return (
      <ul className="mb-6 list-disc space-y-2 pl-6">
        {block.list.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    );
  if ("steps" in block)
    return (
      <ol className="mb-6 list-decimal space-y-3 pl-6 marker:font-bold marker:text-[#1A264D]">
        {block.steps.map((x) => (
          <li key={x} className="pl-1">{x}</li>
        ))}
      </ol>
    );
  if ("table" in block)
    return (
      <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200">
        <table className="w-full text-left text-[15px] leading-snug">
          <thead>
            <tr className="bg-[#1A264D] text-white">
              {block.table.head.map((h, i) => (
                <th key={i} scope="col" className="px-4 py-3 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((r, i) => (
              <tr key={r[0]} className={i % 2 ? "bg-gray-50" : "bg-white"}>
                {r.map((c, j) => (
                  <td key={j} className="px-4 py-3 align-top">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return (
    <div className="my-8 space-y-5">
      {block.declarations.map((d) => (
        <div key={d.topic} className="rounded-2xl bg-[#1A264D] p-6 md:p-7">
          <h3 className="mb-3 text-sm font-semibold text-[#c9a84c]">{d.topic}</h3>
          <p className="serif-display mb-4 text-xl leading-snug text-white">{d.say}</p>
          <p className="text-[15px] leading-relaxed text-white/75">
            {d.verse} <span className="whitespace-nowrap font-semibold text-white/90">{d.ref}</span>
          </p>
        </div>
      ))}
    </div>
  );
}

export default function ArticlePage({ article: a }: { article: Article }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.h1,
    description: a.description,
    image: `${SITE_URL}/og.png`,
    datePublished: a.published,
    dateModified: a.updated,
    author: { "@type": "Person", name: "Franchiz", jobTitle: "Founder, SpeakLife" },
    publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: SITE_NAME, logo: `${SITE_URL}/logo.png` },
    mainEntityOfPage: `${SITE_URL}${a.path}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header />
      <main>
        <section className="hero-water grain relative px-6 pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="relative z-10 mx-auto max-w-2xl">
            <p className="mb-4 text-sm font-semibold text-gold">{a.eyebrow}</p>
            <h1 className="serif-display text-balance text-4xl font-black leading-tight text-white md:text-5xl">{a.h1}</h1>
            <p className="mt-6 text-sm text-white/70">
              By Franchiz, founder of SpeakLife · Updated <time dateTime={a.updated}>{longDate(a.updated)}</time>
            </p>
          </div>
        </section>

        <article className="mx-auto max-w-2xl px-6 py-14 text-[17px] leading-relaxed text-gray-700 md:py-20">
          <p className="mb-8 text-xl leading-relaxed text-[#1A264D]">{a.answer}</p>
          {a.blocks.map((b, i) => (
            <Piece key={i} block={b} />
          ))}

          <h2 className="serif-display mt-14 mb-5 text-2xl font-bold text-[#1A264D] md:text-3xl">Common questions</h2>
          {a.faq.map((f) => (
            <div key={f.q} className="border-t border-gray-200 py-6">
              <h3 className="mb-2 font-bold text-[#1A264D]">{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}

          <div className="mt-12 rounded-3xl bg-[#f4f6fb] p-8 text-center">
            <p className="serif-display mb-2 text-2xl font-bold text-[#1A264D]">Get one like this every morning</p>
            <p className="mx-auto mb-6 max-w-md text-base">
              SpeakLife gives you a declaration for what you’re facing, with the verse it stands on.
            </p>
            <DownloadButton position="web-guide" />
            <p className="mt-4 text-sm text-gray-600">3 days free · Cancel any time</p>
          </div>

          <RelatedLinks links={a.related} />
          {a.note && <p className="mt-10 text-sm leading-relaxed text-gray-600">{a.note}</p>}
          <p className="mt-4 text-xs leading-relaxed text-gray-500">{ESV_NOTICE}</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
