import type { Metadata } from 'next';
import Link from 'next/link';
import AnswerBlock from '@/components/AnswerBlock';
import Disclaimer from '@/components/Disclaimer';
import FAQ from '@/components/FAQ';

export const revalidate = 86400;
const LAST_UPDATED = '2026-12-02';
const PAGE_URL = 'https://aibusinessalternative.com/vs/semrush-vs-ahrefs';
const TITLE = "Semrush vs Ahrefs";
const rows = [["Entry options", "Free plan: $0, 1 demo project and 10 reports a day. SEO: $139/mo ($117.33/mo billed annually); 5 websites, 500 tracked keywords.", "Starter $29/mo. Lite $129/mo; 5 projects, 750 tracked keywords."], ["Middle tier", "Starter: $199/mo ($165.17/mo billed annually); 5 websites, 500 tracked keywords, plus AI visibility tracking. Pro+: $299/mo ($248.17/mo billed annually); 15 websites, 1,500 tracked keywords; historical data.", "Standard $249/mo; 20 projects, 2,000 tracked keywords."], ["Higher tiers", "Advanced: $549/mo ($455.67/mo billed annually); 40 websites, 5,000 tracked keywords; API access. Enterprise: custom pricing.", "Advanced $449/mo; 50 projects, 5,000 tracked keywords. Enterprise: custom pricing, quoted by sales; no published dollar price."], ["Free access and billing", "Free $0 plan; annual billing saves about 17% versus paying monthly.", "Free tier covers your own site. Prices shown exclude tax; annual payment saves up to 17%."]];
const faqItems = [{"question": "How should I compare these prices?", "answer": "Compare project and tracked-keyword allowances alongside billing commitments. Checked December 2026 — verify current pricing before subscribing. Verify current pricing on the vendor’s pricing page."}, {"question": "Does this page earn a referral commission?", "answer": "Semrush runs an affiliate program via Impact; Ahrefs has NO affiliate program. This page uses ordinary vendor links and earns no commission from either. No tracked affiliate link is used."}];
const sources = [{"title": "Semrush pricing", "url": "https://www.semrush.com/pricing/", "detail": "Current SEO + AI Search lineup read on Semrush's own pricing page on December 2, 2026: SEO $139/mo, Starter $199/mo, Pro+ $299/mo, Advanced $549/mo on monthly billing (annual equivalents $117.33, $165.17, $248.17, $455.67 per month), plus a free $0 plan. The older Pro, Guru, and Business tier names no longer appear."}, {"title": "Ahrefs pricing", "url": "https://ahrefs.com/pricing", "detail": "Plan prices read on Ahrefs' own pricing page on December 2, 2026: Lite $129/mo, Standard $249/mo, Advanced $449/mo, with the limits in the table above. Enterprise is custom-priced ('Talk to us'); no dollar figure is published."}, {"title": "Semrush affiliate program", "url": "https://www.semrush.com/lp/affiliate-program/en/", "detail": "Impact program existence in the supplied research pass."}];
const vendors = [{"name": "Semrush", "url": "https://www.semrush.com"}, {"name": "Ahrefs", "url": "https://ahrefs.com"}];

export const metadata: Metadata = {
  title: TITLE,
  description: 'Compare Semrush and Ahrefs pricing, project limits, and tracked keywords: Semrush SEO starts at $139/mo and Ahrefs Lite at $129/mo, checked against both vendors’ own pricing pages.',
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
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4"><strong>Commercial status:</strong> {"Semrush runs an affiliate program via Impact; Ahrefs has NO affiliate program. This page uses ordinary vendor links and earns no commission from either."} No tracked affiliate link is used.</p>
      </header>
      <section className="border-b border-black/10 py-8">
        <AnswerBlock what={"Compare project and tracked-keyword allowances alongside billing commitments."} who="Businesses comparing current plan allowances and billing models." bottomLine="Use the figures above as a research starting point. Confirm current limits, billing period and total cost on the vendor pages before subscribing." lastUpdated={LAST_UPDATED} />
      </section>
      <section aria-labelledby="verified-comparison" className="border-b border-black/10 py-8">
        <h2 id="verified-comparison" className="text-2xl font-bold">Verified comparison</h2>
        <p className="mt-3">Plan prices, project limits, and tracked-keyword allowances checked against Semrush&apos;s and Ahrefs&apos; own pricing pages on December 2, 2026. No hands-on test is claimed.</p>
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
