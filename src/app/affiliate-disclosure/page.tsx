import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | AI Business Alternative",
  description:
    "Affiliate Disclosure for AI Business Alternative. Learn how affiliate links may be used, how they are disclosed, and the site's current affiliate status.",
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-indigo-700 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Affiliate Disclosure
          </h1>
          <p className="mt-4 text-indigo-100">Last updated: December 1, 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg prose-indigo max-w-none text-gray-700">
          <p className="text-lg leading-relaxed mb-8">
            AI Business Alternative publishes comparisons and reviews of AI
            tools and business services. This page explains how affiliate
            links may be used on the Site, how they are disclosed, and the
            Site&apos;s current affiliate status.
          </p>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Current status
            </h2>
            <p className="mb-4">
              The Site does not currently use a verified tracked affiliate
              link and does not currently earn a commission from the provider
              links on its pages. The provider links on the published
              comparison are ordinary vendor links. The Fiverr affiliate
              application is pending, and the published comparison page earns
              no commission.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. How affiliate links may be used
            </h2>
            <p className="mb-4">
              The Site may participate in affiliate programs in the future. A
              future affiliate relationship must be approved, use a verified
              tracked destination, and be disclosed beside the relevant
              recommendation.
            </p>
            <p className="mb-4">
              Where an affiliate link is used, it will be a verified tracked
              link disclosed beside the recommendation it supports.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. If you buy through an affiliate link
            </h2>
            <p className="mb-4">
              If a reader buys through an affiliate link, the Site may earn a
              commission at no extra cost to the reader. The price you pay
              does not change because you used an affiliate link. Product
              availability, pricing, and seller terms are controlled by the
              vendor and can change without notice.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Editorial standards still apply
            </h2>
            <p className="mb-4">
              Affiliate participation does not replace the Site&apos;s
              publication requirements. A buying page is published only after
              its material claims are checked against dated primary sources,
              with sourced facts separated from editorial judgment.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
