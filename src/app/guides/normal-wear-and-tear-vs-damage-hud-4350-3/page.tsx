import type { Metadata } from 'next';
import Link from 'next/link';
import { HudUsefulLifeBarChartSvg } from '@/components/visuals/DepositVisuals';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title:
    'Normal Wear & Tear vs. Deductible Damage: Using HUD Handbook 4350.3 Useful-Life Depreciation | TenantFig',
  description:
    'Rebut inflated landlord move-out invoices using HUD Handbook 4350.3 useful-life depreciation for carpet (5–7 yrs), paint (3–5 yrs), and appliances (10 yrs). Includes 3 worked invoice audits.',
  alternates: {
    canonical: 'https://tenantfig.com/guides/normal-wear-and-tear-vs-damage-hud-4350-3/',
  },
};

export default function HudUsefulLifeGuidePage() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline:
      'Normal Wear & Tear vs. Deductible Damage: Using HUD Handbook 4350.3 Useful-Life Depreciation (Carpet, Paint, Appliances) to Rebut Inflated Landlord Invoices',
    datePublished: '2026-12-14',
    dateModified: '2026-12-14',
    author: {
      '@type': 'Organization',
      name: 'TenantFig Editorial & Statutory Research Team',
      url: 'https://tenantfig.com/about/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'TenantFig',
      url: 'https://tenantfig.com',
    },
    mainEntityOfPage:
      'https://tenantfig.com/guides/normal-wear-and-tear-vs-damage-hud-4350-3/',
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Can a landlord charge me full replacement cost for 5-year-old carpet?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Under HUD Handbook 4350.3 useful-life benchmarks and state landlord-tenant law, standard residential carpet has a 5-to-7-year useful life. If the carpet is already at or past its useful life, its remaining depreciated value is $0 (or minimal), and charging full new-carpet replacement is an unlawful betterment.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do you calculate depreciated value on a landlord deduction invoice?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Multiply the actual replacement cost by the remaining useful life fraction: Depreciated Value = Replacement Cost × (Remaining Useful Life ÷ Total Useful Life).',
        },
      },
      {
        '@type': 'Question',
        name: 'Is interior paint considered normal wear and tear?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Minor scuffs, nail holes, and fading over a 2-to-3-year tenancy are normal wear and tear. Under HUD 4350.3 and California/New York small claims practice, interior paint has a 3-to-5-year useful life, meaning a full repaint after 3+ years is generally non-deductible.',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-slate-800">Home</Link>
          <span>/</span>
          <Link href="/guides/" className="hover:text-slate-800">Guides</Link>
          <span>/</span>
          <span className="text-slate-700 font-medium">HUD 4350.3 Useful-Life Depreciation</span>
        </nav>

        {/* Header */}
        <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
              Updated: December 14, 2026
            </span>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
              HUD Handbook 4350.3 Benchmark
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Normal Wear &amp; Tear vs. Deductible Damage: Using HUD Handbook 4350.3 Useful-Life Depreciation (Carpet, Paint, Appliances) to Rebut Inflated Landlord Invoices
          </h1>

          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Landlords routinely deduct <strong>100% of brand-new replacement costs</strong> for worn carpet, faded paint,
            or aging appliances. Across U.S. small claims courts, that is an unlawful <em>betterment</em>. Even where
            actual tenant damage exists, recovery is capped at the item&apos;s{' '}
            <strong>depreciated remaining useful life</strong>.
          </p>
        </header>

        {/* Layer 1: Direct Answer & Formula */}
        <section className="bg-blue-50 border border-blue-200 rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Direct Answer: The Depreciation Formula</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Under <strong>HUD Handbook 4350.3</strong> (Occupancy Requirements of Subsidized Multifamily Housing Programs)
            and state security deposit statutes (such as{' '}
            <a
              href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline"
            >
              Cal. Civ. Code § 1950.5
            </a>
            ), a landlord cannot charge a departing tenant for normal wear and tear, nor can they bill full replacement
            value for an aging asset:
          </p>
          <div className="bg-white border border-blue-200 rounded-xl p-4 font-mono text-sm text-slate-900 text-center">
            Maximum Deductible Amount = Replacement Cost × (Remaining Useful Life ÷ Total Useful Life)
          </div>
          <p className="text-xs text-slate-600">
            Verify your state&apos;s return deadline and bad-faith multiplier in our{' '}
            <Link href="/calculators/security-deposit-penalty/" className="text-blue-700 underline font-medium">
              Security Deposit Penalty Calculator
            </Link>{' '}
            or the{' '}
            <Link
              href="/research/2026-2027-50-state-security-deposit-index/"
              className="text-blue-700 underline font-medium"
            >
              2026–2027 50-State Security Deposit Index
            </Link>
            .
          </p>
        </section>

        {/* Layer 2: Embeddable Visual */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            HUD Useful-Life Benchmarks by Asset Class
          </h2>
          <HudUsefulLifeBarChartSvg />
        </section>

        {/* Layer 3: 3 Worked Invoice Audits */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            3 Worked Landlord Invoice Audits (Step-by-Step Rebuttals)
          </h2>

          {/* Audit 1 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-lg font-bold text-slate-900">
                Audit #1: 4-Year-Old Carpet Replacement ($2,400 Invoice)
              </h3>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold border border-amber-200">
                80% Overcharge
              </span>
            </div>
            <p className="text-sm text-slate-600">
              <strong>Scenario:</strong> Tenant lived in the unit for 4 years. Pet stains damaged the living room carpet.
              Landlord bills <strong>$2,400</strong> for full unit recarpeting.
            </p>
            <ul className="text-sm text-slate-700 space-y-1 list-disc pl-5">
              <li><strong>HUD / Standard Useful Life:</strong> 5 years (60 months).</li>
              <li><strong>Remaining Useful Life:</strong> 5 yrs − 4 yrs = <strong>1 year (20%)</strong>.</li>
              <li><strong>Maximum Lawful Deduction:</strong> $2,400 × (1 ÷ 5) = <strong>$480</strong>.</li>
              <li><strong>Improper Betterment to Rebut:</strong> <strong>$1,920</strong>.</li>
            </ul>
          </div>

          {/* Audit 2 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-lg font-bold text-slate-900">
                Audit #2: Full Interior Repaint After 3-Year Tenancy ($1,500 Invoice)
              </h3>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
                100% Overcharge
              </span>
            </div>
            <p className="text-sm text-slate-600">
              <strong>Scenario:</strong> Tenant occupied the apartment for 36 months. Walls had minor picture-hook holes
              and furniture scuffs. Landlord bills <strong>$1,500</strong> for a full repaint.
            </p>
            <ul className="text-sm text-slate-700 space-y-1 list-disc pl-5">
              <li><strong>HUD / Standard Useful Life:</strong> 3 years (36 months) for standard flat interior paint.</li>
              <li><strong>Remaining Useful Life:</strong> 3 yrs − 3 yrs = <strong>0 years (0%)</strong>.</li>
              <li><strong>Maximum Lawful Deduction:</strong> <strong>$0</strong> (normal wear &amp; tear + zero remaining life).</li>
              <li><strong>Improper Betterment to Rebut:</strong> <strong>$1,500</strong>.</li>
            </ul>
          </div>

          {/* Audit 3 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-lg font-bold text-slate-900">
                Audit #3: 8-Year-Old Refrigerator Replacement ($1,100 Invoice)
              </h3>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold border border-amber-200">
                80% Overcharge
              </span>
            </div>
            <p className="text-sm text-slate-600">
              <strong>Scenario:</strong> Tenant cracked the interior door shelf and compressor failed on an 8-year-old
              refrigerator. Landlord deducts <strong>$1,100</strong> for a brand-new stainless steel unit.
            </p>
            <ul className="text-sm text-slate-700 space-y-1 list-disc pl-5">
              <li><strong>HUD / Standard Useful Life:</strong> 10 years (120 months) for residential refrigerators.</li>
              <li><strong>Remaining Useful Life:</strong> 10 yrs − 8 yrs = <strong>2 years (20%)</strong>.</li>
              <li><strong>Maximum Lawful Deduction:</strong> $1,100 × (2 ÷ 10) = <strong>$220</strong> (or $0 if mechanical failure was not tenant-caused).</li>
              <li><strong>Improper Betterment to Rebut:</strong> <strong>$880–$1,100</strong>.</li>
            </ul>
          </div>
        </section>

        {/* Layer 4: Action Steps */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-900">How to Use This in Your Demand Letter &amp; Small Claims Filing</h2>
          <ol className="text-sm text-slate-700 space-y-2 list-decimal pl-5">
            <li>
              <strong>Request the original installation date &amp; receipt:</strong> Under most state statutes, landlords
              must provide receipts or invoices for deductions above statutory thresholds (e.g., $125 in California).
            </li>
            <li>
              <strong>Attach a line-by-line depreciation table:</strong> Show the court the replacement cost, HUD 4350.3
              useful life, tenancy duration, and exact depreciated balance.
            </li>
            <li>
              <strong>Calculate statutory bad-faith penalties:</strong> If the landlord missed your state&apos;s return
              deadline or withheld in bad faith, run your numbers in the{' '}
              <Link href="/calculators/security-deposit-penalty/" className="text-blue-700 underline font-medium">
                Security Deposit Penalty Calculator
              </Link>
              .
            </li>
          </ol>
        </section>
      </article>
    </div>
  );
}
