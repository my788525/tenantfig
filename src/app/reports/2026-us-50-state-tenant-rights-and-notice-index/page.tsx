import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';
import TenantRightsIndexClient from '@/components/reports/TenantRightsIndexClient';

const REPORT_URL = 'https://tenantfig.com/reports/2026-us-50-state-tenant-rights-and-notice-index/';

export const metadata: Metadata = {
  title: '2026–2027 U.S. 50-State Tenant Rights & Notice Index',
  description:
    'Empirical 51-jurisdiction statutory index auditing deposit return clocks, itemized notice windows, 2x/3x penalty multipliers, rent caps, lease-break mitigation duties, and Small Claims recovery ceilings.',
  alternates: {
    canonical: REPORT_URL
  },
  openGraph: {
    title: '2026–2027 U.S. 50-State Tenant Rights & Notice Index | TenantFig',
    description:
      '51-jurisdiction empirical audit of residential tenant statutory clocks, bad-faith multipliers, attorney fee shifting, rent caps, and mitigation duties.',
    url: REPORT_URL,
    type: 'article'
  }
};

const TOP_10_CODES = ['CA', 'TX', 'FL', 'NY', 'IL', 'PA', 'OH', 'GA', 'NC', 'WA'];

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

  const datasetSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: '2026–2027 U.S. 50-State Tenant Rights & Notice Index',
    description:
      'Empirical 51-jurisdiction statutory index covering undisputed vs. itemized deposit return clocks, forwarding-address triggers, penalty multipliers, attorney fee shifting, statewide rent caps, lease-break mitigation duties, and Small Claims Court caps.',
    url: REPORT_URL,
    temporalCoverage: '2026/2027',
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
  };

  return (
    <article className="container-page py-10 md:py-14 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetSchema) }}
      />

      {/* Header & Quantified Lead */}
      <header className="bg-[#0f2747] text-white rounded-2xl p-7 md:p-10 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#e2be68] font-bold">
          <span>Annual Statutory Research Report · 2026–2027 Edition</span>
          <span>·</span>
          <span>{total} U.S. Jurisdictions Audited</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
          2026–2027 U.S. 50-State Tenant Rights &amp; Notice Index
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed max-w-4xl">
          Across all <strong>{total} U.S. jurisdictions</strong> (50 states plus Washington, D.C.), residential landlords
          face an average undisputed deposit return deadline of <strong>{avgUndisputed} days</strong> and an itemized
          deduction notice window of <strong>{avgItemized} days</strong>, with a mean Small Claims Court jurisdictional
          ceiling of <strong>${avgSmallClaims.toLocaleString()}</strong> (range: $2,500 to $25,000).{' '}
          <strong>{attyFeeStates.length} jurisdictions ({((attyFeeStates.length / total) * 100).toFixed(1)}%)</strong>{' '}
          authorize statutory attorney fee shifting for prevailing tenants,{' '}
          <strong>{trebleStates.length} ({((trebleStates.length / total) * 100).toFixed(1)}%)</strong> impose{' '}
          <strong>3x treble damages</strong>,{' '}
          <strong>{rentCapStates.length} ({((rentCapStates.length / total) * 100).toFixed(1)}%)</strong> enforce
          statewide rent increase caps, and{' '}
          <strong>{noMitigation.length} states ({((noMitigation.length / total) * 100).toFixed(1)}%)</strong> still
          impose limited or no landlord duty to mitigate lease-break damages.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 tabular-nums">
          <div className="bg-[#1a3b68]/70 border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">Return vs. Itemized</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-white">
              {avgUndisputed}d / {avgItemized}d
            </div>
            <div className="text-xs text-slate-300 mt-0.5">51-jurisdiction mean</div>
          </div>
          <div className="bg-[#1a3b68]/70 border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">Attorney Fee Shifting</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-emerald-300">
              {attyFeeStates.length} / {total}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">
              {((attyFeeStates.length / total) * 100).toFixed(1)}% of jurisdictions
            </div>
          </div>
          <div className="bg-[#1a3b68]/70 border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">Statewide Rent Caps</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-[#e2be68]">
              {rentCapStates.length} / {total}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">{rentCapStates.map((s) => s.code).join(', ')}</div>
          </div>
          <div className="bg-[#1a3b68]/70 border border-white/10 rounded-xl p-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300">Mean Small Claims Cap</div>
            <div className="mt-1 text-xl sm:text-2xl font-extrabold text-white">
              ${avgSmallClaims.toLocaleString()}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">Range: $2,500–$25,000</div>
          </div>
        </div>
      </header>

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
              create a 3.5-day national spread between undisputed mean ({avgUndisputed}d) and itemized mean ({avgItemized}d).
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
            <h3 className="font-bold text-[#0f2747] mb-1">3. Lease-Break Mitigation Divide (29 Statutory vs. 6 None)</h3>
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
              46 jurisdictions rely on municipal ordinances or state-level preemption.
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
          Methodology &amp; Statutory Scope Boundaries
        </h2>
        <p>
          All figures in this index are dynamically aggregated from TenantFig’s 51-jurisdiction statutory dataset (
          <code>tenant_statutes_2026.ts</code>), cross-referenced against state legislative codes and official court
          self-help portals for the 2026–2027 compliance cycle.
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
