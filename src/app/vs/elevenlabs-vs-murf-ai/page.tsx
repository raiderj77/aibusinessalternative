import type { Metadata } from 'next';
import Link from 'next/link';
import AnswerBlock from '@/components/AnswerBlock';
import Disclaimer from '@/components/Disclaimer';
import FAQ from '@/components/FAQ';

export const revalidate = 86400;
const LAST_UPDATED = '2026-12-02';
const PAGE_URL = 'https://aibusinessalternative.com/vs/elevenlabs-vs-murf-ai';
const TITLE = "ElevenLabs vs Murf AI";
const rows = [["Pricing model", "Subscription plans with a monthly credit allowance shared across products; text to speech uses 1 credit per character.", "Pricing model changed; tracker readings describe usage-based, per-character pricing. ASSERTED (single-source chain); verify live."], ["Free and entry tiers", "Free: $0, 10k credits/mo. Starter: $6/mo, 30k credits (annual billing is $60/yr, which works out to $5/mo).", "Current allowances and charges require live verification; no legacy plan prices are quoted here."], ["Other tiers", "Creator: $22/mo, 121k credits. Pro: $99/mo, 600k credits. Scale: $299/mo, 1.8M credits. Business: $990/mo, 6M credits. Enterprise: custom pricing.", "Compare expected character usage against the current vendor pricing model."]];
const faqItems = [{"question": "How should I compare these prices?", "answer": "Compare ElevenLabs' credit allowances with the reported usage-based model; verify the current model before budgeting. Checked December 2026 — verify current pricing before subscribing. Verify current pricing on the vendor’s pricing page."}, {"question": "Does this page earn a referral commission?", "answer": "Both run PartnerStack programs per tracker reports. This page uses ordinary vendor links and earns no commission. No tracked affiliate link is used."}];
const sources = [{"title": "ElevenLabs pricing", "url": "https://elevenlabs.io/pricing", "detail": "Plan prices and credit allowances read on ElevenLabs' own pricing page on December 2, 2026: Free $0 with 10k credits/mo, Starter $6/mo with 30k credits, Creator $22/mo with 121k, Pro $99/mo with 600k, Scale $299/mo with 1.8M, Business $990/mo with 6M, Enterprise custom pricing."}, {"title": "Murf pricing", "url": "https://murf.ai/pricing", "detail": "Model difference from tracker readings in AFFILIATE-FINDINGS.md, ASSERTED (single-source chain). No Murf dollar figures quoted."}];
const vendors = [{"name": "ElevenLabs", "url": "https://elevenlabs.io"}, {"name": "Murf AI", "url": "https://murf.ai"}];

export const metadata: Metadata = {
  title: TITLE,
  description: 'Compare ElevenLabs and Murf AI pricing and billing models: ElevenLabs plans run from a free tier with 10k credits a month to Pro at $99/mo with 600k credits, checked against ElevenLabs’ own pricing page.',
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
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4"><strong>Commercial status:</strong> {"Both run PartnerStack programs per tracker reports. This page uses ordinary vendor links and earns no commission."} No tracked affiliate link is used.</p>
      </header>
      <section className="border-b border-black/10 py-8">
        <AnswerBlock what={"Compare ElevenLabs' current plan allowances with the reported usage-based model; verify the current model before budgeting."} who="Businesses comparing current plan allowances and billing models." bottomLine="Use the figures above as a research starting point. Confirm current limits, billing period and total cost on the vendor pages before subscribing." lastUpdated={LAST_UPDATED} />
      </section>
      <section aria-labelledby="verified-comparison" className="border-b border-black/10 py-8">
        <h2 id="verified-comparison" className="text-2xl font-bold">Verified comparison</h2>
        <p className="mt-3">ElevenLabs plan prices and credit allowances checked against ElevenLabs&apos; own pricing page on December 2, 2026. The Murf side reflects the supplied research pass; no hands-on test is claimed.</p>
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
        <p className="mt-3">Review date: December 2, 2026. ElevenLabs prices checked against the vendor&apos;s own pricing page on December 2, 2026 — verify current pricing before subscribing.</p>
        <ul className="mt-5 space-y-4">{sources.map((source) => <li key={source.url}>
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">{source.title}</a>
          <p className="mt-1 text-sm leading-6">{source.detail}</p>
        </li>)}</ul>
      </section>
      <section className="py-8"><Disclaimer /><p className="mt-4 text-sm">No result or business outcome is guaranteed. Review current provider terms before purchasing.</p></section>
    </div></article>
  </>;
}
