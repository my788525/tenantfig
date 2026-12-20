import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';
import TenantRightsIndexClient from '@/components/reports/TenantRightsIndexClient';

const REPORT_URL = 'https://tenantfig.com/reports/2026-us-50-state-tenant-rights-and-notice-index/';
const PUBLISHED = '2026-12-01';
const MODIFIED = '2026-12-20';
const VIDEO_16X9_ID = 'OcYC40S54Yw';
const VIDEO_9X16_ID = '7LRaihfLqTA';
const VIDEO_16X9_TITLE = '2026–2027 U.S. 50-State Tenant Rights & Security Deposit Penalty Guide | TenantFig';
const VIDEO_9X16_TITLE = 'Jan 1, 2027 Tenant Law: Hidden Lease Junk Fees Are Illegal (IL HB 3564)';

export const metadata: Metadata = {
  title: '2026–2027 U.S. 50-State Tenant Rights & Notice Index',
  description:
    'Empirical 51-jurisdiction statutory index auditing deposit return clocks, itemized notice windows, 2x/3x penalty multipliers, rent caps, IL HB 3564 (Jan 1, 2027), and Small Claims ceilings.',
  alternates: {
    canonical: REPORT_URL
  },
  openGraph: {
    title: '2026–2027 U.S. 50-State Tenant Rights & Notice Index | TenantFig',
    description:
      '51-jurisdiction empirical audit of residential tenant statutory clocks, bad-faith multipliers, attorney fee shifting, rent caps, mitigation duties, and Jan 1, 2027 fee bans.',
    url: REPORT_URL,
    type: 'article',
    publishedTime: `${PUBLISHED}T00:00:00Z`,
    modifiedTime: `${MODIFIED}T00:00:00Z`,
    authors: ['https://tenantfig.com/about/#daniel-brooks'],
    images: [
      {
        url: `https://i.ytimg.com/vi/${VIDEO_16X9_ID}/maxresdefault.jpg`,
        width: 1280,
        height: 720,
        alt: '2026–2027 U.S. 50-State Tenant Rights & Notice Index'
      }
    ]
  }
};

const TOP_10_CODES = ['CA', 'TX', 'FL', 'NY', 'IL', 'PA', 'OH', 'GA', 'NC', 'WA'];

const AI_DECISION_QA = [
  {
    q: 'How long does a landlord legally have to return a security deposit in the United States?',
    a: 'Across all 51 U.S. jurisdictions (50 states plus D.C.), the mean statutory deadline is roughly 25 days for undisputed returns and closer to 29 days for itemized deduction notices, ranging from 14 days (e.g., AK, HI, NY, VT) to 60 days (e.g., AL, AR). In split-clock states like Florida (15 days undisputed vs. 30 days certified mail itemized claim), missing the itemized deadline forfeits deduction rights entirely. Always check whether your state requires a written forwarding address before the statutory clock begins ticking.'
  },
  {
    q: 'What changes on January 1, 2027 for residential tenant junk fees?',
    a: 'Illinois HB 3564 (Public Act 104-0479, codified at 765 ILCS 705/35) takes effect January 1, 2027 for new and renewed residential leases, requiring every mandatory one-time or recurring fee to be disclosed on Page 1 of the lease. Omitted mandatory fees are legally uncollectible, screening/application fees are capped at $50 (unless verified third-party receipts exceed $50 and are billed within 14 days), and routine maintenance/portal/renewal junk fees are banned. Owner-occupied properties with six or fewer units are exempt, while stricter municipal rules in Chicago and Cook County still apply.'
  },
  {
    q: 'When can tenants recover 2x or 3x statutory penalties and attorney fees?',
    a: 'Bad-faith withholding triggers 2x to 3x statutory damages in dozens of jurisdictions—for example, 2x bad-faith damages on top of deposit principal under Cal. Civ. Code § 1950.5, and $100 plus 3x the wrongfully withheld amount plus attorney fees under Tex. Prop. Code § 92.109. Most states also shift reasonable attorney fees to prevailing tenants, turning a $2,000 deposit dispute into a $4,000–$6,000 Small Claims claim. Keep dated move-out photos, certified-mail tracking, and written forwarding-address proof to preserve statutory leverage.'
  }
];

export default function TenantRightsReportPage() {
  const total = TENANT_STATUTES_2026.length;
  const avgUndisputed = (
    TENANT_STATUTES_2026.reduce((sum, s) => sum + s.undisputedReturnDays, 0) / total
  ).toFixed(1);
  const avgItemized = (
    TENANT_STATUTES_2026.reduce((sum, s) => sum + s.itemizedReturnDays, 0) / total
  ).toFixed(1);
  const avgSmallClaims = Math.round(
    TENANT_STATUTES_2026.reduce((sum, s) => sum + s.smallClaimsLimitUsd, 0) / total
  );

  const trebleStates = TENANT_STATUTES_2026.filter((s) => s.penaltyMultiplier >= 3);
  const rentCapStates = TENANT_STATUTES_2026.filter((s) => s.statewideRentCap);
  const attyFeeStates = TENANT_STATUTES_2026.filter((s) => s.attorneyFeesAllowed);
  const statMitigation = TENANT_STATUTES_2026.filter((s) => s.mitigationDuty === 'Statutory');
  const commonLawMitigation = TENANT_STATUTES_2026.filter((s) => s.mitigationDuty === 'Common Law');
  const noMitigation = TENANT_STATUTES_2026.filter((s) => s.mitigationDuty === 'Limited / None');
  const fwdTriggerCount = TENANT_STATUTES_2026.filter((s) => s.forwardingAddressTrigger).length;

  const top10 = TOP_10_CODES.map((code) => TENANT_STATUTES_2026.find((s) => s.code === code)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s)
  );

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: '2026–2027 U.S. 50-State Tenant Rights & Notice Index',
        description:
          'Empirical 51-jurisdiction statutory index covering deposit return clocks, itemized notice windows, 2x/3x penalties, attorney fee shifting, rent caps, and January 1, 2027 rental junk-fee rules.',
        url: REPORT_URL,
        mainEntityOfPage: REPORT_URL,
        datePublished: PUBLISHED,
        dateModified: MODIFIED,
        author: {
          '@type': 'Person',
          name: 'Daniel Brooks',
          jobTitle: 'Lead Housing Policy & Statutory Research Analyst',
          url: 'https://tenantfig.com/about/#daniel-brooks'
        },
        reviewedBy: {
          '@type': 'Person',
          name: 'Elena Alvarez',
          jobTitle: 'Senior Statutory Data & Compliance Reviewer',
          url: 'https://tenantfig.com/about/#elena-alvarez'
        },
        publisher: {
          '@type': 'Organization',
          name: 'TenantFig',
          url: 'https://tenantfig.com'
        }
      },
      {
        '@type': 'Dataset',
        name: '2026–2027 U.S. 50-State Tenant Rights & Notice Index',
        description:
          'Empirical 51-jurisdiction statutory index covering undisputed vs. itemized deposit return clocks, forwarding-address triggers, penalty multipliers, attorney fee shifting, statewide rent caps, lease-break mitigation duties, and Small Claims Court caps.',
        url: REPORT_URL,
        temporalCoverage: '2026/2027',
        dateModified: MODIFIED,
        spatialCoverage: { '@type': 'Place', name: 'United States' },
        creator: {
          '@type': 'Organization',
          name: 'TenantFig Statutory Research Desk',
          url: 'https://tenantfig.com'
        },
        license: 'https://creativecommons.org/licenses/by/4.0/',
        variableMeasured: [
          'Undisputed Return Window (Days)',
          'Itemized Notice Window (Days)',
          'Statutory Penalty Multiplier',
          'Attorney Fee Shifting Eligibility',
          'Statewide Rent Cap Status',
          'Landlord Duty to Mitigate Damages',
          'Small Claims Court Jurisdictional Limit (USD)'
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: AI_DECISION_QA.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      },
      {
        '@type': 'VideoObject',
        name: VIDEO_16X9_TITLE,
        description:
          'Landlord keeping your security deposit? Learn statutory deadlines, illegal deductions, and 2x–3x recovery claims across all 50 states. Full index: https://tenantfig.com/reports/2026-us-50-state-tenant-rights-and-notice-index/',
        thumbnailUrl: [`https://i.ytimg.com/vi/${VIDEO_16X9_ID}/maxresdefault.jpg`],
        uploadDate: '2026-12-20T08:00:00Z',
        duration: 'PT4M30S',
        embedUrl: `https://www.youtube.com/embed/${VIDEO_16X9_ID}`,
        contentUrl: `https://www.youtube.com/watch?v=${VIDEO_16X9_ID}`,
        publisher: { '@type': 'Organization', name: 'TenantFig', url: 'https://tenantfig.com' }
      },
      {
        '@type': 'VideoObject',
        name: VIDEO_9X16_TITLE,
        description:
          'Starting January 1, 2027, Illinois HB 3564 (P.A. 104-0479) requires mandatory fees on Page 1 of the lease. Full 50-state report: https://tenantfig.com/reports/2026-us-50-state-tenant-rights-and-notice-index/',
        thumbnailUrl: [`https://i.ytimg.com/vi/${VIDEO_9X16_ID}/hqdefault.jpg`],
        uploadDate: '2026-12-20T08:00:00Z',
        duration: 'PT0M58S',
        embedUrl: `https://www.youtube.com/embed/${VIDEO_9X16_ID}`,
        contentUrl: `https://www.youtube.com/watch?v=${VIDEO_9X16_ID}`,
        publisher: { '@type': 'Organization', name: 'TenantFig', url: 'https://tenantfig.com' }
      }
    ]
  };

  return (
    <article className="container-page py-10 md:py-14 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      {/* Header & Quantified Lead */}
      <header className="bg-[#0f2747] text-white rounded-2xl p-7 md:p-10 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#e2be68] font-bold">
          <span>Wave 3 Flagship Report · 2026–2027 Edition</span>
          <span>·</span>
          <span>{total} U.S. Jurisdictions Audited</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
          2026–2027 U.S. 50-State Tenant Rights &amp; Notice Index
        </h1>

        {/* Visible E-E-A-T Byline & Dates */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-200 border-y border-white/15 py-2.5">
          <span>
            By{' '}
            <Link href="/about/#daniel-brooks" className="underline decoration-[#e2be68] underline-offset-2 font-semibold text-white">
              Daniel Brooks
            </Link>
            , Lead Housing Policy Analyst
          </span>
          <span>·</span>
          <span>
            Reviewed by{' '}
            <Link href="/about/#elena-alvarez" className="underline decoration-[#e2be68] underline-offset-2 font-semibold text-white">
              Elena Alvarez
            </Link>
            , Compliance Reviewer
          </span>
          <span>·</span>
          <time dateTime={PUBLISHED}>Published: Dec 1, 2026</time>
          <span>·</span>
          <time dateTime={MODIFIED} className="font-semibold text-emerald-300">Updated: Dec 20, 2026</time>
        </div>

        <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed max-w-4xl">
          Across all <strong>{total} U.S. jurisdictions</strong> (50 states plus Washington, D.C.), residential landlords
          face an average undisputed deposit return deadline of <strong>{avgUndisputed} days</strong> and an itemized
          deduction notice window of <strong>{avgItemized} days</strong>, with a mean Small Claims Court jurisdictional
          ceiling of <strong>${avgSmallClaims.toLocaleString()}</strong> (range: $2,500 to $25,000). Run your state’s
          exact clock using our{' '}
          <Link href="/calculators/security-deposit-penalty/" className="underline decoration-[#e2be68] text-white font-semibold">
            Deposit Penalty Calculator
          </Link>{' '}
          and audit Jan 1, 2027 lease fees with the{' '}
          <Link href="/calculators/2027-rental-junk-fee-audit/" className="underline decoration-[#e2be68] text-white font-semibold">
            2027 Rental Junk-Fee Audit
          </Link>.
        </p>

        {/* 30-Second Comparison Hooks */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 tabular-nums">
          <div className="bg-[#1a3b68]/70 border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">30s Hook #1 · Return Clock</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-white">
              {avgUndisputed}d / {avgItemized}d
            </div>
            <div className="text-xs text-slate-300 mt-0.5">Undisputed vs. itemized mean</div>
          </div>
          <div className="bg-[#1a3b68]/70 border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">30s Hook #2 · Fee Shifting</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-emerald-300">
              {attyFeeStates.length} / {total}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">
              {((attyFeeStates.length / total) * 100).toFixed(1)}% shift atty. fees
            </div>
          </div>
          <div className="bg-[#1a3b68]/70 border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">30s Hook #3 · Rent Caps</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-[#e2be68]">
              {rentCapStates.length} / {total}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">{rentCapStates.map((s) => s.code).join(', ')}</div>
          </div>
          <div className="bg-[#1a3b68]/70 border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">30s Hook #4 · Claims Cap</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-white">
              ${avgSmallClaims.toLocaleString()}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">Range: $2,500–$25,000</div>
          </div>
        </div>
      </header>

      {/* 3-Sentence AI Decision Q&A */}
      <section className="space-y-4" aria-labelledby="ai-qa-heading">
        <h2 id="ai-qa-heading" className="text-2xl font-extrabold text-[#0f2747]">
          3-Sentence AI Decision Q&amp;A (2026–2027 Statutory Answers)
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {AI_DECISION_QA.map((item) => (
            <div key={item.q} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-2">
              <h3 className="font-bold text-[#0f2747] text-base">{item.q}</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Matching Video Briefings: 16:9 + 9:16 */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5" aria-labelledby="video-briefing-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
              MATCHING VIDEO BRIEFINGS · 16:9 DEEP-DIVE + 9:16 SHORT
            </div>
            <h2 id="video-briefing-heading" className="text-xl md:text-2xl font-extrabold text-[#0f2747] mt-0.5">
              Watch: Deposit Penalty Math &amp; Jan 1, 2027 Junk-Fee Law
            </h2>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            First-5s Conclusion Included
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-2">
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900 shadow-sm">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${VIDEO_16X9_ID}`}
                title={VIDEO_16X9_TITLE}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <p className="text-xs text-slate-600">
              <strong>16:9 Deep-Dive:</strong> {VIDEO_16X9_TITLE}
            </p>
          </div>
          <div className="lg:col-span-4 space-y-2 flex flex-col items-center">
            <div className="w-[220px] max-w-full aspect-[9/16] rounded-xl overflow-hidden bg-slate-900 shadow-sm">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${VIDEO_9X16_ID}`}
                title={VIDEO_9X16_TITLE}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <p className="text-xs text-slate-600 text-center">
              <strong>9:16 Short:</strong> {VIDEO_9X16_TITLE}
            </p>
          </div>
        </div>
      </section>

      {/* Jan 1, 2027 Statutory Alert Table */}
      <section className="bg-amber-50/70 border border-amber-200 rounded-2xl p-6 md:p-8 space-y-4" aria-labelledby="jan-2027-heading">
        <div className="text-xs font-mono uppercase tracking-widest text-amber-900 font-bold">
          EFFECTIVE JAN 1, 2027 · MAJOR STATUTORY UPGRADE
        </div>
        <h2 id="jan-2027-heading" className="text-xl md:text-2xl font-extrabold text-[#0f2747]">
          2027 Lease-Fee &amp; Disclosure Compliance Snapshot
        </h2>
        <div className="overflow-x-auto rounded-xl border border-amber-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-amber-100/60 border-b border-amber-200 text-[#0f2747] font-bold">
              <tr>
                <th className="p-3.5">Jurisdiction &amp; Statute</th>
                <th className="p-3.5">Effective</th>
                <th className="p-3.5">Key Tenant Protection</th>
                <th className="p-3.5">Key Exemption / Boundary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="p-3.5 font-semibold text-[#0f2747]">Illinois HB 3564 (P.A. 104-0479 / 765 ILCS 705/35)</td>
                <td className="p-3.5 font-mono text-xs">Jan 1, 2027</td>
                <td className="p-3.5">All mandatory fees must be listed on Lease Page 1; $50 screening cap; bans routine/portal/renewal junk fees.</td>
                <td className="p-3.5 text-xs">Owner-occupied buildings ≤ 6 units exempt.</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#0f2747]">California AB 1482 &amp; Civ. Code § 1950.5</td>
                <td className="p-3.5 font-mono text-xs">Active 2026–2027</td>
                <td className="p-3.5">21-day strict deposit clock; receipts required ≥$125; 2x bad-faith penalty on top of principal.</td>
                <td className="p-3.5 text-xs">Certain newer builds &amp; owner-occupied exempt from rent cap.</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#0f2747]">Texas Prop. Code §§ 92.103–92.109</td>
                <td className="p-3.5 font-mono text-xs">Active 2026–2027</td>
                <td className="p-3.5">$100 + 3x wrongfully withheld deposit + reasonable attorney fees after Day 30.</td>
                <td className="p-3.5 text-xs">Clock paused until written forwarding address delivered (§ 92.107).</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#0f2747]">Florida Stat. § 83.49</td>
                <td className="p-3.5 font-mono text-xs">Active 2026–2027</td>
                <td className="p-3.5">15d undisputed / 30d certified mail itemized claim; missing Day 30 forfeits deduction rights.</td>
                <td className="p-3.5 text-xs">Limited / no statutory lease-break mitigation duty.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Key Findings */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5" aria-labelledby="key-findings-heading">
        <h2 id="key-findings-heading" className="text-2xl font-extrabold text-[#0f2747]">
          Key Empirical Findings (2026–2027 Statutory Audit)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm leading-relaxed text-slate-700">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="font-bold text-[#0f2747] mb-1">1. Bifurcated Undisputed vs. Itemized Notice Clocks</h3>
            <p>
              While most states apply a single deadline, split-clock jurisdictions such as Florida (15 days undisputed vs.
              30 days itemized certified mail under <code>Fla. Stat. § 83.49</code>) and Alaska (14 days vs. 30 days)
              create a national spread between undisputed mean ({avgUndisputed}d) and itemized mean ({avgItemized}d).
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="font-bold text-[#0f2747] mb-1">2. Forwarding-Address Trigger Trap ({fwdTriggerCount} Jurisdictions)</h3>
            <p>
              In <strong>{fwdTriggerCount} jurisdictions</strong>, the statutory return clock does not start until the
              tenant delivers a written forwarding address. Under <code>Tex. Prop. Code § 92.107</code>, failure to
              transmit a written forwarding address suspends the 30-day bad-faith presumption entirely.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="font-bold text-[#0f2747] mb-1">3. Lease-Break Mitigation Divide ({statMitigation.length} Statutory vs. {noMitigation.length} None)</h3>
            <p>
              <strong>{statMitigation.length} jurisdictions</strong> codify a statutory duty to mitigate damages upon
              early lease termination and <strong>{commonLawMitigation.length}</strong> enforce it under common law,
              whereas <strong>{noMitigation.length} states</strong> ({noMitigation.map((s) => s.code).join(', ')})
              impose limited or no re-letting duty on residential landlords.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 className="font-bold text-[#0f2747] mb-1">4. Statewide Rent-Cap Concentration ({rentCapStates.length} Jurisdictions)</h3>
            <p>
              Only <strong>{rentCapStates.map((s) => s.code).join(', ')}</strong> enforce statewide residential rent caps
              (including California AB 1482, New York Good Cause Eviction, and Washington HB 1217), while the remaining
              jurisdictions rely on municipal ordinances or state-level preemption.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 md:col-span-2">
            <h3 className="font-bold text-[#0f2747] mb-1">5. Small Claims Venue Ceilings &amp; Fee-Shifting Leverage</h3>
            <p>
              Small Claims ceilings span a 10x range from <strong>$2,500</strong> to <strong>$25,000</strong> (led by
              DE and TN at $25,000, and MN and TX at $20,000). Combined with attorney fee shifting in{' '}
              <strong>{attyFeeStates.length} jurisdictions</strong> and 3x treble multipliers in{' '}
              <strong>{trebleStates.map((s) => s.code).join(', ')}</strong>, statutory recovery frequently exceeds
              original deposit principal by 200%–300%.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Chart & 51-Jurisdiction Table */}
      <TenantRightsIndexClient
        jurisdictions={TENANT_STATUTES_2026}
        top10={top10}
        reportUrl={REPORT_URL}
      />

      {/* 3 Concrete State-Level Worked Case Studies */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6" aria-labelledby="cases-heading">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
            EMPIRICAL STATUTORY CASE STUDIES
          </div>
          <h2 id="cases-heading" className="mt-1 text-2xl font-extrabold text-[#0f2747]">
            Three State-Level Worked Tenant Notice &amp; Recovery Cases
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm">
          <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/70">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0f2747]">
              Case A · California (AB 1482 + § 1950.5)
            </div>
            <h3 className="font-bold text-slate-900">Cal. Civ. Code § 1950.5 &amp; AB 12</h3>
            <ul className="space-y-1.5 text-slate-700">
              <li><strong>Scenario:</strong> $3,200 deposit withheld for uninvoiced cleaning (&ge;$125) past Day 21; forwarding address not required to start clock.</li>
              <li><strong>Statutory Rule:</strong> Strict 21-day window; receipts mandatory for deductions &ge;$125.</li>
              <li><strong>Recovery Math:</strong> $3,200 principal + up to 2x bad-faith damages ($6,400) = <strong>$9,600</strong>.</li>
              <li><strong>Venue:</strong> CA Small Claims ($12,500 cap; ~$75 filing fee).</li>
            </ul>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/70">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#c8a24a]">
              Case B · Texas (Forwarding Trigger + 3x)
            </div>
            <h3 className="font-bold text-slate-900">Tex. Prop. Code §§ 92.103–92.109</h3>
            <ul className="space-y-1.5 text-slate-700">
              <li><strong>Scenario:</strong> Tenant delivers written forwarding address on move-out; landlord fails to refund or itemize $1,800 deposit within 30 days.</li>
              <li><strong>Statutory Rule:</strong> § 92.107 requires written forwarding address to trigger the 30-day bad-faith presumption.</li>
              <li><strong>Recovery Math:</strong> $100 + (3 × $1,800) = <strong>$5,500</strong> + reasonable attorney fees.</li>
              <li><strong>Venue:</strong> TX Justice Court ($20,000 cap; ~$54 filing fee).</li>
            </ul>
          </div>

          <div className="border border-slate-200 rounded-xl p-5 space-y-3 bg-slate-50/70">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#059669]">
              Case C · Florida (Split Clock + Mitigation)
            </div>
            <h3 className="font-bold text-slate-900">Fla. Stat. § 83.49</h3>
            <ul className="space-y-1.5 text-slate-700">
              <li><strong>Scenario:</strong> Landlord intends to claim $1,500 from a $2,000 deposit but sends notice by regular mail on Day 34 instead of certified mail by Day 30.</li>
              <li><strong>Statutory Rule:</strong> Missing the 30-day certified mail notice forfeits 100% of the landlord’s right to deduct, even for valid damage.</li>
              <li><strong>Recovery Math:</strong> <strong>$2,000</strong> full deposit refund + prevailing party attorney fees.</li>
              <li><strong>Risk Note:</strong> Florida has <em>Limited / None</em> lease-break mitigation duty, requiring careful early-termination negotiation.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Methodology & Scope Boundary Note */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 space-y-3 text-sm text-slate-700" aria-labelledby="methodology-heading">
        <h2 id="methodology-heading" className="text-lg font-extrabold text-[#0f2747]">
          Methodology, Official Sources &amp; Statutory Scope Boundaries
        </h2>
        <p>
          All figures in this index are dynamically aggregated from TenantFig’s 51-jurisdiction statutory dataset (
          <code>tenant_statutes_2026.ts</code>), cross-referenced against{' '}
          <a href="https://leginfo.legislature.ca.gov/" target="_blank" rel="noopener noreferrer" className="underline text-[#0f2747] font-semibold">California Legislative Information</a>,{' '}
          <a href="https://www.ilga.gov/" target="_blank" rel="noopener noreferrer" className="underline text-[#0f2747] font-semibold">Illinois General Assembly (HB 3564)</a>,{' '}
          <a href="https://statutes.capitol.texas.gov/" target="_blank" rel="noopener noreferrer" className="underline text-[#0f2747] font-semibold">Texas Statutes</a>, and{' '}
          <a href="https://www.hud.gov/" target="_blank" rel="noopener noreferrer" className="underline text-[#0f2747] font-semibold">HUD.gov</a>.
        </p>
        <p>
          <strong>Scope Boundaries:</strong> Statewide baselines do not supersede stricter municipal ordinances (such as
          NYC, Chicago, Seattle, Los Angeles, or San Francisco rent-stabilization and relocation-fee rules). Filing fees
          are estimated base Small Claims court fees excluding service-of-process charges. This research index is for
          statutory benchmarking and educational compliance analysis only and does not constitute legal representation.
        </p>
        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/calculators/security-deposit-penalty/"
            className="px-4 py-2 rounded-xl bg-[#0f2747] hover:bg-[#1a3b68] text-white text-xs font-bold transition"
          >
            Run Deposit Penalty Calculator →
          </Link>
          <Link
            href="/calculators/small-claims-roi/"
            className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-[#0f2747] text-xs font-bold transition"
          >
            Model Small Claims ROI
          </Link>
        </div>
      </section>
    </article>
  );
}
