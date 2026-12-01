import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import SmallClaimsLimitsTable from '@/components/SmallClaimsLimitsTable';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';

export const metadata: Metadata = {
  title: '2026 Small Claims Limits & Deposit Deadlines (51 Jurisdictions) | TenantFig',
  description:
    'Interactive 51-jurisdiction directory of 2026 Small Claims Court dollar caps, undisputed/itemized security deposit return days, penalty multipliers, and attorney fee shifting.',
  alternates: {
    canonical: '/small-claims-limits/'
  }
};

const faqs = [
  {
    question: 'What are the Small Claims Court dollar limits for tenant deposit lawsuits in 2026?',
    answer:
      'Across all 50 states and Washington, D.C., Small Claims Court caps range from $2,500 (Kentucky) to $25,000 (Delaware and Tennessee), with major rental states like California ($12,500), Texas ($20,000), Florida ($8,000), and New York ($5,000–$10,000 depending on court) offering streamlined pro se filing.'
  },
  {
    question: 'How do undisputed vs. itemized deposit return windows differ?',
    answer:
      'Several states enforce a shorter clock when no deductions are claimed (for example, 14–15 days for undisputed returns vs. 30 days for itemized damage statements), while others apply a single uniform deadline (such as 21 days in California or 14 days in New York).'
  },
  {
    question: 'Which states allow attorney fee shifting in security deposit disputes?',
    answer:
      'Over 30 jurisdictions authorize mandatory or discretionary attorney fee shifting when a landlord wrongfully withholds a security deposit, increasing leverage even for mid-sized claims.'
  },
  {
    question: 'Do 2x or 3x statutory penalties count toward the Small Claims limit?',
    answer:
      'Yes. Your total prayer for relief—including withheld principal plus statutory bad-faith multipliers—must generally remain at or below your state Small Claims Court dollar cap unless you waive the excess.'
  }
];

const datasetJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: '2026 U.S. 51-Jurisdiction Tenant Small Claims Limits & Deposit Statutory Matrix',
  description:
    'Verified 2026 dataset of Small Claims Court dollar limits, undisputed and itemized deposit return deadlines, statutory penalty multipliers, and attorney fee shifting rules across 51 U.S. jurisdictions.',
  url: 'https://tenantfig.com/small-claims-limits/',
  creator: {
    '@type': 'Organization',
    name: 'TenantFig',
    url: 'https://tenantfig.com'
  },
  license: 'https://creativecommons.org/licenses/by/4.0/',
  variableMeasured: [
    'Small Claims Court Limit (USD)',
    'Undisputed Deposit Return Days',
    'Itemized Deposit Return Days',
    'Statutory Penalty Multiplier',
    'Attorney Fee Shifting'
  ]
};

export default function SmallClaimsLimitsPage() {
  return (
    <div className="container-page py-10 space-y-8">
      <JsonLd
        data={[
          datasetJsonLd,
          breadcrumbJsonLd([
            { name: 'Home', url: 'https://tenantfig.com/' },
            { name: 'Small Claims Limits', url: 'https://tenantfig.com/small-claims-limits/' }
          ]),
          faqJsonLd(faqs)
        ]}
      />

      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          2026 MATRIX DIRECTORY HUB · 51 JURISDICTIONS
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747]">
          2026 Small Claims Court Limits &amp; Tenant Deposit Deadlines
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          Search and export verified 2026 Small Claims Court dollar caps, undisputed vs. itemized deposit return windows, statutory penalty multipliers, and attorney fee-shifting rules across all 50 U.S. states and Washington, D.C.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/calculators/small-claims-roi/"
            className="px-4 py-2.5 rounded-xl bg-[#0f2747] hover:bg-[#1a3b68] text-white text-xs font-bold transition"
          >
            Run Small Claims ROI Calculator →
          </Link>
          <Link
            href="/calculators/security-deposit-penalty/"
            className="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold transition"
          >
            Deposit Penalty Calculator
          </Link>
          <Link
            href="/toolkits/"
            className="px-4 py-2.5 rounded-xl bg-[#c8a24a] hover:bg-[#e2be68] text-[#09192e] text-xs font-extrabold transition"
          >
            Demand Letter Toolkits →
          </Link>
        </div>
      </div>

      <SmallClaimsLimitsTable statutes={TENANT_STATUTES_2026} />

      <TableExitCaptureStrip />

      <div className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0f2747]">
          Small Claims Court &amp; Statutory Penalty FAQs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {faqs.map((f) => (
            <div key={f.question} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <h3 className="text-sm font-extrabold text-[#0f2747]">{f.question}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
