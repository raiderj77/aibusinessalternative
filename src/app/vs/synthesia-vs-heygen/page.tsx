import type { Metadata } from 'next';
import Link from 'next/link';
import AnswerBlock from '@/components/AnswerBlock';
import Disclaimer from '@/components/Disclaimer';
import FAQ from '@/components/FAQ';

export const revalidate = 86400;
const LAST_UPDATED = '2026-12-02';
const PAGE_URL = 'https://aibusinessalternative.com/vs/synthesia-vs-heygen';
const TITLE = "Synthesia vs HeyGen";
const rows = [["Program status", "LIVE", "LIVE — CONFLICTING REPORTS on terms"], ["Network/host", "Rewardful; link issued after approval", "CONFLICTING REPORTS: Rewardful vs in-house social creator program"], ["Commission terms", "Vendor's own page states 25% commission", "CONFLICTING REPORTS: layer3labs.io reports 20% recurring for 12 months via Rewardful; zplatform.ai reports 35% for 3 months in-house. No single rate is asserted."], ["Cookie/attribution", "Vendor's own page states a 60-day cookie", "Not included in the supplied research"], ["Tracked affiliate link on this site", "None", "None"]];
const faqItems = [{"question": "What pricing facts are available?", "answer": "No pricing facts for this pair were included in the supplied research pass — verify current pricing on the vendor's pricing page."}, {"question": "Does this page earn a referral commission?", "answer": "Both vendors run public affiliate programs, but this site holds NO tracked affiliate link for either (stored URLs are \"#\" placeholders that resolve as non-affiliate), applications are pending the owner, and this page earns no commission."}];
const sources = [{"title": "Synthesia affiliate program", "url": "https://www.synthesia.io/partners/affiliates", "detail": "Vendor page reports 25% commission, 60-day cookie, and a Rewardful link after approval."}, {"title": "HeyGen tracker report — layer3labs.io", "url": "https://layer3labs.io", "detail": "Reports 20% recurring for 12 months via Rewardful; conflicts with zplatform.ai."}, {"title": "HeyGen tracker report — zplatform.ai", "url": "https://zplatform.ai", "detail": "Reports 35% for 3 months through an in-house social creator program. CONFLICTING REPORTS; no single rate is asserted."}];
const vendors = [{"name": "Synthesia", "url": "https://www.synthesia.io"}, {"name": "HeyGen", "url": "https://www.heygen.com"}];

export const metadata: Metadata = {
  title: TITLE,
  description: 'Compare Synthesia and HeyGen affiliate program terms: Synthesia states 25% commission and a 60-day cookie on its own affiliate page; HeyGen tracker reports conflict and are labeled as such.',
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
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4"><strong>Commercial status:</strong> {"Both vendors run public affiliate programs, but this site holds NO tracked affiliate link for either (stored URLs are \"#\" placeholders that resolve as non-affiliate), applications are pending the owner, and this page earns no commission."} No tracked affiliate link is used.</p>
      </header>
      <section className="border-b border-black/10 py-8">
        <AnswerBlock what={"Compare the supplied affiliate program findings and unresolved terms."} who="Readers checking affiliate program evidence and commercial disclosures." bottomLine="Confirm current program terms with each vendor. This page holds no tracked affiliate links and earns no commission." lastUpdated={LAST_UPDATED} />
      </section>
      <section aria-labelledby="verified-comparison" className="border-b border-black/10 py-8">
        <h2 id="verified-comparison" className="text-2xl font-bold">Verified comparison</h2>
        <p className="mt-3">Synthesia&apos;s program terms were checked against Synthesia&apos;s own affiliate page on December 2, 2026. HeyGen terms remain conflicting tracker reports and are labeled as such below. No hands-on test is claimed. { "No pricing facts for this pair were included in the supplied research pass \u2014 verify current pricing on the vendor's pricing page." }</p>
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
        <p className="mt-3">Review date: December 2, 2026. Synthesia terms verified on the vendor&apos;s own affiliate page on December 2, 2026; HeyGen attributions below describe the supplied tracker findings.</p>
        <ul className="mt-5 space-y-4">{sources.map((source) => <li key={source.url}>
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">{source.title}</a>
          <p className="mt-1 text-sm leading-6">{source.detail}</p>
        </li>)}</ul>
      </section>
      <section className="py-8"><Disclaimer /><p className="mt-4 text-sm">No result or business outcome is guaranteed. Review current provider terms before purchasing.</p></section>
    </div></article>
  </>;
}
