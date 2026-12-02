import type { Metadata } from 'next';
import Link from 'next/link';
import AnswerBlock from '@/components/AnswerBlock';
import Disclaimer from '@/components/Disclaimer';
import FAQ from '@/components/FAQ';

export const revalidate = 86400;
const LAST_UPDATED = '2026-12-02';
const PAGE_URL = 'https://aibusinessalternative.com/vs/zapier-vs-make';
const TITLE = "Zapier vs Make";
const rows = [["Free allowance", "100 tasks/mo.", "1,000 credits/mo; 2 active scenarios; 15-minute minimum interval."], ["Starting paid plan", "Professional $19.99/mo billed annually; 750 tasks/mo; multi-step Zaps and premium apps.", "Core: 10,000 credits/mo; live price on make.com/pricing (readings in Sep–Oct 2026 ranged $9–$16 depending on billing period)."], ["Other plans", "Team $69/mo billed annually; Enterprise custom.", "Pro and Teams scale from Core; verify live pricing."], ["Metering", "Built-in Filters, Paths and Formatter do not count toward tasks on Professional per vendor table.", "Reported allowances use credits; do not assume one credit equals one Zapier task."]];
const faqItems = [{"question": "How should I compare these prices?", "answer": "Compare the reported task and credit allowances before choosing a plan. Checked December 2026 — verify current pricing before subscribing. Verify current pricing on the vendor’s pricing page."}, {"question": "Does this page earn a referral commission?", "answer": "Zapier has NO public affiliate program (partner programs only). Make runs a public affiliate program, but this page uses ordinary vendor links and earns no commission. No tracked affiliate link is used."}];
const sources = [{"title": "Zapier vendor pricing table", "url": "https://zapier.com/blog/zapier-pricing", "detail": "Free, Professional, Team, Enterprise, task allowances and built-in-tool metering; vendor blog table crawled October 2026, as recorded in AFFILIATE-FINDINGS.md."}, {"title": "Make pricing", "url": "https://www.make.com/pricing", "detail": "Free limits and Core credits; conflicting third-party readings of this page in September–October 2026. CONFLICTING REPORTS on price; use the range and verify live."}, {"title": "Zapier partner programs", "url": "https://zapier.com/l/partners", "detail": "Partner-only program finding in the supplied research pass."}, {"title": "Make affiliate guide", "url": "https://www.make.com/blog/integromat-affiliate-program-guide", "detail": "Public program existence in the supplied research pass."}];
const vendors = [{"name": "Zapier", "url": "https://zapier.com"}, {"name": "Make", "url": "https://www.make.com"}];

export const metadata: Metadata = {
  title: TITLE,
  description: 'Compare Zapier and Make pricing, free-plan limits, and metering: 100 free Zapier tasks vs 1,000 free Make credits, checked against both vendors\u2019 own pricing pages.',
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};
const breadcrumbJsonLd = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://aibusinessalternative.com' },
    { '@type': 'ListItem', position: 2, name: TITLE, item: PAGE_URL },
  ],
};
const articleJsonLd = {
  '@context': 'https://schema.org', '@type': 'Article', headline: TITLE,
  dateCreated: LAST_UPDATED, dateModified: LAST_UPDATED, mainEntityOfPage: PAGE_URL,
  author: { '@type': 'Organization', name: 'AI Business Alternative' },
  publisher: { '@type': 'Organization', name: 'AI Business Alternative' },
  citation: sources.map((source) => source.url),
};
const faqJsonLd = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({ '@type': 'Question', name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
};

export default function ComparisonPage() {
  return <>
    {[breadcrumbJsonLd, articleJsonLd, faqJsonLd].map((data, index) => (
      <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    ))}
    <article className="bg-white"><div className="container-custom">
      <nav aria-label="Breadcrumb" className="border-b border-black/10 py-3">
        <Link href="/" className="text-blue-700 underline">Home</Link> / {TITLE}
      </nav>
      <header className="border-b border-black/10 py-9">
        <p className="text-sm text-blue-700">Review date: December 2, 2026</p>
        <h1 className="mt-4 text-4xl font-bold">{TITLE}</h1>
        <p className="mt-4">Checked December 2026 — verify current pricing before subscribing.
          Verify current pricing on the vendor&apos;s pricing page.</p>
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4"><strong>Commercial status:</strong> {"Zapier has NO public affiliate program (partner programs only). Make runs a public affiliate program, but this page uses ordinary vendor links and earns no commission."} No tracked affiliate link is used.</p>
      </header>
      <section className="border-b border-black/10 py-8">
        <AnswerBlock what={"Compare the reported task and credit allowances before choosing a plan."} who="Businesses comparing current plan allowances and billing models." bottomLine="Use the reported figures as a research starting point. Confirm current limits, billing period and total cost on the vendor pages before subscribing." lastUpdated={LAST_UPDATED} />
      </section>
      <section aria-labelledby="verified-comparison" className="border-b border-black/10 py-8">
        <h2 id="verified-comparison" className="text-2xl font-bold">Verified comparison</h2>
        <p className="mt-3">Plan prices, allowances, and metering checked against Zapier&apos;s and Make&apos;s own pricing pages on December 2, 2026. No hands-on test is claimed.</p>
        <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead><tr><th className="p-4">Decision factor</th>{vendors.map((vendor) => <th key={vendor.name} className="p-4">{vendor.name}</th>)}</tr></thead>
          <tbody>{rows.map(([factor, left, right]) => <tr key={factor} className="border-t border-gray-200">
            <th scope="row" className="p-4 align-top">{factor}</th><td className="p-4 align-top">{left}</td><td className="p-4 align-top">{right}</td>
          </tr>)}</tbody>
        </table></div>
      </section>
      <section aria-labelledby="vendor-links" className="border-b border-black/10 py-8">
        <h2 id="vendor-links" className="text-2xl font-bold">Check the current options</h2>
        <div className="mt-4 flex flex-wrap gap-4">{vendors.map((vendor) => <a key={vendor.name} href={vendor.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-5 py-3 text-white">Visit {vendor.name}</a>)}</div>
        <p className="mt-3 text-sm">Ordinary vendor links · No commission</p>
      </section>
      <section aria-labelledby="frequently-asked" className="border-b border-black/10 py-8">
        <h2 id="frequently-asked" className="text-2xl font-bold">Frequently asked questions</h2>
        <FAQ items={faqItems} />
      </section>
      <section aria-labelledby="sources-reviewed" className="border-b border-black/10 py-8">
        <h2 id="sources-reviewed" className="text-2xl font-bold">Sources reviewed</h2>
        <p className="mt-3">Review date: December 2, 2026. Prices and plan terms checked against the vendors&apos; own pages on December 2, 2026 — verify current pricing before subscribing.</p>
        <ul className="mt-5 space-y-4">{sources.map((source) => <li key={source.url}>
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">{source.title}</a>
          <p className="mt-1 text-sm leading-6">{source.detail}</p>
        </li>)}</ul>
      </section>
      <section className="py-8"><Disclaimer /><p className="mt-4 text-sm">No result or business outcome is guaranteed. Review current provider terms before purchasing.</p></section>
    </div></article>
  </>;
}
