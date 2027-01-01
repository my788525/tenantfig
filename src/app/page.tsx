import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';
import { CITY_RENT_CAPS_2026 } from '@/data/city_rent_caps_2026';
import { CASE_STUDIES_2026, GUIDES_2026 } from '@/data/cases_and_guides';
import { JsonLd, faqJsonLd } from '@/components/JsonLd';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';
import HiddenTrapsCallout from '@/components/HiddenTrapsCallout';
import TenantStatutoryMatrix from '@/components/TenantStatutoryMatrix';
import AffiliateResources from '@/components/AffiliateResources';
import {
  DepositDeadlineMapSvg,
  MoveOutToSmallClaimsTimelineSvg
} from '@/components/visuals/DepositVisuals';

export const metadata: Metadata = {
  title: 'Security Deposit & Tenant Rights Calculator (2026–2027)',
  description:
    'Audit security deposit deductions, 2x/3x bad-faith penalties, and 2026–2027 rent-increase caps across all 51 US jurisdictions. Free, no signup.',
  alternates: {
    canonical: '/'
  }
};

const CALCULATORS = [
  {
    href: '/calculators/security-deposit-penalty/',
    badge: '01 · STATUTORY CLOCK',
    title: 'Security Deposit Penalty Calculator',
    desc: 'Verify 14–60 day return deadlines, forwarding-address triggers, and 2x/3x bad-faith statutory damages across 51 jurisdictions.',
    metric: 'Up to 3x + Fees'
  },
  {
    href: '/calculators/wear-and-tear-deduction/',
    badge: '02 · HUD 4350.3 AUDIT',
    title: 'Wear & Tear Depreciation Auditor',
    desc: 'Prorate carpet (5–7 yr) and interior paint (2–3 yr) useful-life schedules to strike illegal full-replacement charges.',
    metric: '5–7 Yr Carpet / 2–3 Yr Paint'
  },
  {
    href: '/calculators/rent-increase-cap/',
    badge: '03 · 25 METRO CAPS',
    title: 'Rent Increase Cap Auditor',
    desc: 'Audit renewal hikes against CA AB 1482, NYC Good Cause Eviction, LA RSO, SF, Seattle, and 25 major metro ordinances.',
    metric: 'CPI + Cap & Notice'
  },
  {
    href: '/calculators/lease-break-mitigation/',
    badge: '04 · DUTY TO MITIGATE',
    title: 'Lease Break Mitigation Calculator',
    desc: 'Compare early-termination buyout fees against prorated vacancy liability under your state’s landlord mitigation duty.',
    metric: 'Vacancy Proration ROI'
  },
  {
    href: '/calculators/small-claims-roi/',
    badge: '05 · COURT ROI',
    title: 'Small Claims Recovery ROI',
    desc: 'Model net expected recovery: principal + statutory multiplier minus filing fees and executive time opportunity cost.',
    metric: 'Up to $25k Venue Limit'
  },
  {
    href: '/calculators/lease-clause-scanner/',
    badge: '06 · ANTI-WAIVER ENGINE',
    title: 'Lease Red-Flag & Illegal Clause Scanner',
    desc: 'Scan lease text for void non-refundable deposit clauses, wear-and-tear waivers, warrantless entry, and rent-cap traps across 51 states.',
    metric: '0–100% Enforceability'
  },
  {
    href: '/calculators/deduction-invoice-auditor/',
    badge: '07 · RECEIPT & BENCHMARK AUDIT',
    title: 'Itemized Move-Out Deduction & Receipt Auditor',
    desc: 'Audit cleaning, paint, carpet, and blinds charges against state receipt thresholds (e.g. CA $125 rule) and metro market benchmarks.',
    metric: 'Line-by-Line Audit'
  }
];

const HOME_FAQS = [
  {
    question: 'How much can I recover if my landlord misses the security deposit return deadline?',
    answer:
      'Depending on your state, missing the statutory return window (14 to 60 days) forfeits the landlord’s right to deduct and triggers 2x to 3x statutory bad-faith damages plus court costs and attorney fees.'
  },
  {
    question: 'Can a landlord charge me full price to replace 5-year-old apartment carpet or paint?',
    answer:
      'No. Under HUD Handbook 4350.3 and state landlord-tenant depreciation standards, normal wear and tear is $0, and even actual damage is capped at depreciated remaining useful life (5–7 years for carpet, 2–3 years for interior paint).'
  },
  {
    question: 'Does TenantFig cover all 50 states and major metro rent control ordinances?',
    answer:
      'Yes. TenantFig indexes all 50 U.S. states plus Washington, D.C. (51 jurisdictions) and 25 major white-collar metro cities with verified 2026 statutory citations and official .gov links.'
  }
];

export default function HomePage() {
  return (
    <div>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />

      {/* Executive Hero */}
      <section className="bg-[#0f2747] text-white border-b border-[#c8a24a]/30">
        <div className="container-page px-5 sm:px-6 py-12 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-full bg-[#09192e] border border-[#c8a24a]/50 text-[11px] font-mono text-[#e2be68] max-w-full">
              <span>51 US JURISDICTIONS</span>
              <span aria-hidden="true">·</span>
              <span>25 METRO RENT CAPS</span>
              <span aria-hidden="true">·</span>
              <span>2026 VERIFIED</span>
            </div>

            <h1 className="mt-6 text-[28px] sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15]">
              U.S. Tenant Statutory Defense &amp; Deposit Recovery Workbench
            </h1>

            <p className="mt-6 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Audit withheld security deposits, prorate HUD carpet &amp; paint depreciation, verify CA AB 1482 &amp; NYC Good Cause rent caps, and generate printable Statutory Briefs with certified demand notices.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3.5 sm:gap-4">
              <Link
                href="/wizard/"
                className="px-5 py-3.5 rounded-xl bg-[#c8a24a] hover:bg-[#e2be68] text-[#09192e] font-extrabold text-sm text-center transition shadow-lg"
              >
                Start 4-Step Action Wizard →
              </Link>
              <Link
                href="/calculators/security-deposit-penalty/"
                className="px-5 py-3.5 rounded-xl bg-[#059669] hover:bg-emerald-500 text-white font-extrabold text-sm text-center transition shadow-lg"
              >
                Launch Deposit Penalty Audit
              </Link>
              <Link
                href="/states/"
                className="px-5 py-3.5 rounded-xl bg-[#09192e] hover:bg-slate-900 text-white border border-white/20 font-bold text-sm text-center transition"
              >
                Browse 51 State Statutes
              </Link>
            </div>
          </div>

          {/* Right: Live Statutory Telemetry Snapshot */}
          <div className="lg:col-span-5 bg-[#09192e] border border-[#c8a24a]/30 rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex justify-between items-center gap-2 border-b border-white/10 pb-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
                2026 STATUTORY BENCHMARKS
              </span>
              <span className="text-[11px] font-mono text-emerald-400 shrink-0">LIVE INDEX</span>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-1.5 border-b border-white/5">
                <span className="text-slate-300">California (Cal. Civ. Code § 1950.5)</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums shrink-0">21 Days · 2x Penalty</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-1.5 border-b border-white/5">
                <span className="text-slate-300">Texas (Tex. Prop. Code § 92.109)</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums shrink-0">30 Days · 3x + $100</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-1.5 border-b border-white/5">
                <span className="text-slate-300">New York (N.Y. Gen. Oblig. § 7-108)</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums shrink-0">14 Days · 2x Forfeiture</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-1.5 border-b border-white/5">
                <span className="text-slate-300">Massachusetts (M.G.L. ch. 186 § 15B)</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums shrink-0">30 Days · 3x + Fees</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-1.5">
                <span className="text-slate-300">Washington (RCW § 59.18.280)</span>
                <span className="font-mono font-bold text-emerald-400 tabular-nums shrink-0">30 Days · 2x + Fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Answer Summary */}
      <section className="container-page pt-8 pb-2">
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 shadow-sm">
          <div className="text-xs font-mono uppercase tracking-widest text-[#92400e] font-bold">
            DIRECT ANSWER · 2026 STATUTORY OVERVIEW
          </div>
          <p className="mt-2 text-sm sm:text-base text-slate-800 leading-relaxed">
            <strong>Most U.S. states require landlords to return your security deposit—or send an itemized deduction list—within 14 to 30 days</strong> of move-out (or forwarding-address delivery). Missing that statutory deadline or charging for normal wear and tear can trigger <strong>2x to 3x bad-faith damages</strong> plus court costs in Small Claims Court. Use our free, 100% browser-based calculators below to verify your exact state deadline and compute your statutory claim.
          </p>
        </div>
      </section>

      {/* 5 Executive Calculators */}
      <section className="container-page py-12 space-y-6">
        <HiddenTrapsCallout variant="home" />
        <div className="flex flex-wrap justify-between items-end gap-2">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#92400e] font-bold">
              PRECISION WORKBENCH
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f2747]">
              7 Executive Statutory Calculators
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/wizard/"
              className="px-3.5 py-2 rounded-xl bg-[#0f2747] hover:bg-[#1a3b68] text-white text-xs font-bold transition"
            >
              Guided 4-Step Wizard →
            </Link>
            <span className="hidden sm:inline text-xs text-slate-500">Pre-filled defaults · 3 presets each · Printable Brief</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CALCULATORS.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group bg-white border border-slate-200 hover:border-[#0f2747] rounded-2xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono font-bold text-[#92400e] uppercase tracking-wider">
                    {c.badge}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-[#059669] bg-emerald-50 px-2 py-0.5 rounded">
                    {c.metric}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0f2747] group-hover:text-[#1a3b68]">
                  {c.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
              <div className="text-xs font-bold text-[#0f2747] pt-2 border-t border-slate-100">
                Open Calculator →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 35-40% Scroll Depth Offer Placement */}
      <section className="container-page pb-4">
        <ToolPaywallDossier />
      </section>

      {/* 2026 10-State Tenant Deposit & Notice Statutory Matrix */}
      <TenantStatutoryMatrix />

      {/* 50-State Security Deposit Return Deadline Map & Escalation Timeline */}
      <section className="container-page py-8 space-y-6">
        <DepositDeadlineMapSvg />
        <MoveOutToSmallClaimsTimelineSvg />
      </section>

      {/* Illustrative Hypothetical Examples */}
      <section className="bg-white border-y border-slate-200 py-12">
        <div className="container-page space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#92400e] font-bold">
                ILLUSTRATIVE HYPOTHETICAL EXAMPLES (NOT REAL CASES)
              </div>
              <h2 className="text-2xl font-extrabold text-[#0f2747]">Illustrative Deposit Scenarios</h2>
            </div>
            <Link href="/cases/" className="text-xs font-bold text-[#0f2747] hover:underline">
              All Examples →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CASE_STUDIES_2026.map((cs) => (
              <Link
                key={cs.slug}
                href={`/cases/${cs.slug}/`}
                className="bg-[#f6f8fb] border border-slate-200 hover:border-[#0f2747] rounded-2xl p-5 space-y-3 transition"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono font-bold text-[#0f2747]">{cs.city}</span>
                  <span className="font-mono font-bold text-[#059669] tabular-nums">
                    ${cs.disputedAmountUsd.toLocaleString()} Disputed
                  </span>
                </div>
                <h3 className="text-sm font-extrabold text-[#0f2747] leading-snug">{cs.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-3">{cs.outcomeSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 51 States & 25 Cities Quick Directory */}
      <section className="container-page py-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-extrabold text-[#0f2747]">51 State Statutory Deadlines</h2>
            <Link href="/states/" className="text-xs font-bold text-[#059669] hover:underline">
              View All 51 →
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TENANT_STATUTES_2026.map((s) => (
              <Link
                key={s.code}
                href={`/states/${s.slug}/`}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] transition"
              >
                {s.code} ({s.itemizedReturnDays}d)
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-extrabold text-[#0f2747]">Top {CITY_RENT_CAPS_2026.length} Metro Rent Caps</h2>
            <Link href="/cities/" className="text-xs font-bold text-[#059669] hover:underline">
              View All {CITY_RENT_CAPS_2026.length} →
            </Link>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CITY_RENT_CAPS_2026.map((c) => (
              <Link
                key={c.slug}
                href={`/cities/${c.slug}/`}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] transition"
              >
                {c.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guides & Paywall */}
      <section className="container-page pb-12 space-y-8">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-extrabold text-[#0f2747]">2026 Statutory Defense Guides</h2>
            <Link href="/guides/" className="text-xs font-bold text-[#0f2747] hover:underline">
              All 6 Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/guides/landlord-ignored-demand-letter/"
              className="bg-white border border-slate-200 hover:border-[#0f2747] rounded-2xl p-5 space-y-2 transition"
            >
              <span className="text-[10px] font-mono uppercase text-[#92400e] font-bold">ESCALATION PLAYBOOK</span>
              <h3 className="text-sm font-extrabold text-[#0f2747]">Landlord Ignored Your Demand Letter? 3-Step Escalation</h3>
              <p className="text-xs text-slate-600 line-clamp-2">
                Copy the State AG &amp; Real Estate Board, calculate 2x–3x Small Claims damages, and pack your court evidence binder.
              </p>
            </Link>
            {GUIDES_2026.slice(0, 2).map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}/`}
                className="bg-white border border-slate-200 hover:border-[#0f2747] rounded-2xl p-5 space-y-2 transition"
              >
                <span className="text-[10px] font-mono uppercase text-[#92400e] font-bold">{g.category}</span>
                <h3 className="text-sm font-extrabold text-[#0f2747]">{g.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">{g.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SSR Citation-Ready Statutory Benchmark Block */}
      <section className="container-page pb-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747]">
              2026 Security Deposit Return Deadlines &amp; Bad-Faith Penalty Benchmarks
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Across all 50 U.S. states and D.C., landlords must return security deposits or provide an itemized deduction statement within <strong>14 to 60 days</strong> of lease termination. Missing the statutory deadline—or making bad-faith deductions for normal wear and tear—forfeits deduction rights and triggers <strong>2x to 3x statutory damages</strong> plus court costs.{' '}
              <Link href="/calculators/security-deposit-penalty/" className="font-bold text-[#0f2747] underline hover:text-[#c8a24a]">
                Calculate your exact state deadline and recovery amount →
              </Link>
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-slate-200 text-[#0f2747]">
                  <th className="py-2.5 pr-4 font-bold">Jurisdiction Tier</th>
                  <th className="py-2.5 pr-4 font-bold">Return Deadline</th>
                  <th className="py-2.5 pr-4 font-bold">Bad-Faith Multiplier</th>
                  <th className="py-2.5 font-bold">Representative States &amp; Statutes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0f2747]">Fast-Track (14 Days)</td>
                  <td className="py-2.5 pr-4">14 days</td>
                  <td className="py-2.5 pr-4">Up to 2x total (varies by state)</td>
                  <td className="py-2.5">AK (AS 34.03.070: 14d w/ notice; 30d otherwise), SD (§ 43-32-24: 14d return/reason; 45d final accounting on request), AZ, HI, NE, VT</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0f2747]">Standard (21 Days)</td>
                  <td className="py-2.5 pr-4">21 days</td>
                  <td className="py-2.5 pr-4">2x total (state-specific caps)</td>
                  <td className="py-2.5">CA (Civ. Code § 1950.5), MN (Stat. § 504B.178: 2x total + 1% interest + up to $500 bad-faith penalty), WI (Wis. Stat. § 100.20(5): 2x pecuniary loss + fees)</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0f2747]">Majority (30 Days)</td>
                  <td className="py-2.5 pr-4">30 days</td>
                  <td className="py-2.5 pr-4">2x–3x total + fees</td>
                  <td className="py-2.5">IL (765 ILCS 710/1: 30d itemized list; 45d full refund), CO (C.R.S. § 38-12-103: 30d default; 60d max if in lease), MI (MCL § 554.613: 2x if no suit in 45d after dispute), TX, FL, NY, MA</td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-semibold text-[#0f2747]">Extended (45–60 Days)</td>
                  <td className="py-2.5 pr-4">45–60 days</td>
                  <td className="py-2.5 pr-4">2x–3x withheld</td>
                  <td className="py-2.5">MD (45d, Real Prop. § 8-203), AL (60d, Ala. Code § 35-9A-201), WV (60d)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
            <p>
              <strong>Statutory Damages Note (No Double-Counting):</strong>{' '}
              Most &ldquo;double damages&rdquo; statutes award <strong>2x total</strong> (withheld principal + an equal penalty), <em>not</em> principal + 2x (which would equal 3x). Always verify your state&apos;s exact statutory structure (e.g., MN § 504B.178 subd. 4 &amp; 7, WI § 100.20(5), MI § 554.613).
            </p>
            <p>
              <strong>HUD Handbook 4350.3 Scope &amp; HOTMA Effective Dates:</strong> Directly governs only HUD-subsidized multifamily housing (e.g., project-based Section 8 / PBRA). For private market-rate rentals, its useful-life schedule is an industry reference only; state law and your lease control. Note that HOTMA Sections 102 &amp; 104 are mandatory Jan 1, 2027 for Public &amp; Indian Housing (HCV/PBV/Public Housing, Notice PIH 2026-15, barring MTW/FRS exceptions), while HUD Multifamily (PBRA/202/811) and HOPWA/ESG/CoC are delayed to Jan 1, 2028 (Notice H 2026-07).
            </p>
            <p>
              <strong>Official &amp; Free Authoritative Sources:</strong>{' '}
              <a href="https://www.hud.gov/program_offices/housing/mfh/presrv/mfh_useful_life" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0f2747]">
                HUD Handbook 4350.3 (.gov)
              </a>
              {' · '}
              <a href="https://www.lawhelp.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0f2747]">
                LawHelp.org
              </a>
              {' · '}
              <a href="https://www.nolo.com/legal-encyclopedia/chart-deadline-returning-security-deposits-29018.html" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0f2747]">
                Nolo Deposit Deadlines
              </a>
              {' · '}
              <a href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0f2747]">
                CA Civ. Code § 1950.5 (.gov)
              </a>
              {' · '}
              <a href="https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#0f2747]">
                TX Prop. Code Ch. 92 (.gov)
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-6">
        <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm">
          <img
            src="/images/charts/chart_tenantfig_deposit_return_days.webp"
            alt="State Security Deposit Return Deadlines in Days After Move-Out"
            width={1548}
            height={810}
            loading="lazy"
            decoding="async"
            className="h-auto w-full max-w-full rounded-lg"
          />
          <figcaption className="mt-2.5 text-center text-xs text-slate-600">
            Statutory security deposit return deadlines by state after lease termination. Source: State landlord-tenant statutes.
          </figcaption>
        </figure>
      </section>

      <AffiliateResources />

      <section className="mx-auto max-w-4xl px-4 sm:px-6 pb-8" aria-label="Free Chrome Extension">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-300 bg-slate-900 px-4 py-3 text-slate-100 shadow-sm">
          <p className="text-xs sm:text-sm font-medium leading-snug text-slate-100">
            Have a PDF lease? Drag &amp; drop to scan red flags 100% locally in Chrome — free, no upload.
          </p>
          <a
            href="https://chromewebstore.google.com/detail/pbcejbnmeonenabbeminmcelhdkpemga?utm_source=tenantfig&utm_medium=banner&utm_campaign=pennypilot_v31"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-slate-900 hover:bg-slate-100 transition whitespace-nowrap no-underline"
          >
            Add Free Chrome Extension
          </a>
        </div>
      </section>
    </div>
  );
}
