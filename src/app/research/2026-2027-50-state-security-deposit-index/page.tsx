import type { Metadata } from 'next';
import Link from 'next/link';
import StateDepositIndexClient from '@/components/research/StateDepositIndexClient';
import {
  DepositDeadlineMapSvg,
  MoveOutToSmallClaimsTimelineSvg,
} from '@/components/visuals/DepositVisuals';
import { JsonLd } from '@/components/JsonLd';
import { CiteThisPage } from '@/components/CiteThisPage';

export const metadata: Metadata = {
  title: '2026–2027 50-State Security Deposit Index: Deadlines, Multipliers & Interest | TenantFig',
  description:
    'All 50 states + DC ranked by statutory security deposit return deadline (14d–60d), bad-faith penalty multiplier (2x–3x), small claims court limit, and interest requirements. Includes CSV download.',
  alternates: {
    canonical: 'https://tenantfig.com/research/2026-2027-50-state-security-deposit-index/',
  },
};

export default function FiftyStateDepositIndexPage() {
  const datasetJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: '2026–2027 50-State Security Deposit Statutory Index',
    description:
      'Comprehensive 50-state + DC dataset of residential security deposit return deadlines (14 to 60 days), statutory bad-faith penalty multipliers (1x to 3x), small claims court limits, attorney-fee shifting rules, and statutory interest requirements.',
    url: 'https://tenantfig.com/research/2026-2027-50-state-security-deposit-index/',
    version: '2026.12',
    dateModified: '2026-12-14',
    creator: {
      '@type': 'Organization',
      name: 'TenantFig',
      url: 'https://tenantfig.com',
    },
    license: 'https://creativecommons.org/licenses/by/4.0/',
    keywords: [
      'security deposit return deadline by state',
      'security deposit penalty multiplier',
      'small claims court limit',
      'landlord tenant statute 2026',
    ],
    citation: [
      { '@type': 'CreativeWork', name: 'California Civil Code § 1950.5 — Security Deposits', url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5' },
      { '@type': 'CreativeWork', name: 'New York General Obligations Law § 7-108', url: 'https://www.nysenate.gov/legislation/laws/GOB/7-108' },
      { '@type': 'CreativeWork', name: 'Texas Property Code §§ 92.103–92.109', url: 'https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm' },
      { '@type': 'CreativeWork', name: 'Florida Statutes § 83.49 — Deposit Money or Advance Rent', url: 'https://www.leg.state.fl.us/statutes/' },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <JsonLd data={datasetJsonLd} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-slate-800">Home</Link>
          <span>/</span>
          <span className="text-slate-700 font-medium">2026–2027 50-State Security Deposit Index</span>
        </nav>

        {/* Header */}
        <header className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
              Last Verified: December 2026
            </span>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
              51 Jurisdictions (50 States + DC)
            </span>
            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-800 font-medium">
              Open CSV Dataset
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            2026–2027 50-State Security Deposit Index: Return Deadlines, Statutory Multipliers &amp; Small Claims Limits
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-4xl leading-relaxed">
            Every U.S. state sets a strict statutory window (ranging from <strong>14 days</strong> in states like New York,
            Hawaii, and Alaska to <strong>60 days</strong> in Alabama and Arkansas) for landlords to return a residential
            security deposit or deliver an itemized deduction statement. Missing that deadline—or withholding in bad faith—triggers{' '}
            <strong>2x to 3x statutory damages</strong> and mandatory attorney-fee shifting in over 30 jurisdictions.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/calculators/security-deposit-penalty/"
              className="inline-flex items-center px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
            >
              Calculate Your Exact Penalty →
            </Link>
            <Link
              href="/guides/normal-wear-and-tear-vs-damage-hud-4350-3/"
              className="inline-flex items-center px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 transition"
            >
              HUD 4350.3 Depreciation Audit Guide
            </Link>
          </div>
        </header>

        {/* Interactive Table + CSV Download */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Interactive 50-State + DC Statutory Comparison Table
          </h2>
          <StateDepositIndexClient />
        </section>

        {/* Embeddable Visuals */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Embeddable Statutory Charts &amp; Timelines
          </h2>
          <div className="grid grid-cols-1 gap-6">
            <DepositDeadlineMapSvg />
            <MoveOutToSmallClaimsTimelineSvg />
          </div>
        </section>

        {/* Methodology & Change Log */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Verification Methodology &amp; Change Log</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            All statutory deadlines, penalty multipliers, and small claims court jurisdictional caps are verified against
            official state legislative codes (e.g., Cal. Civ. Code § 1950.5, N.Y. Gen. Oblig. Law § 7-108, Tex. Prop. Code
            § 92.103–92.109, Fla. Stat. § 83.49). Where a state distinguishes between undisputed return deadlines and
            itemized-deduction deadlines, both windows are tracked separately.
          </p>
          <div className="border-t border-slate-200 pt-4">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Change Log</h3>
            <ul className="text-sm text-slate-600 space-y-1.5 list-disc pl-5">
              <li>
                <strong>December 2026:</strong> Published 2026–2027 50-State + DC Index with CSV export, updated small
                claims limits, and embeddable statutory deadline &amp; timeline SVGs.
              </li>
              <li>
                <strong>November 2026:</strong> Verified California Civ. Code § 1950.5(l) 2x bad-faith penalty + actual
                damages (up to 3x total recovery) and New York 14-day forfeiture rule.
              </li>
            </ul>
          </div>
        </section>

        <CiteThisPage
          siteName="TenantFig"
          pageTitle="2026–2027 50-State Security Deposit Statutory Index"
          canonicalUrl="https://tenantfig.com/research/2026-2027-50-state-security-deposit-index/"
          updatedDate="December 26, 2026"
          yearLabel="2026–2027"
          sources={[
            { label: 'California Civil Code § 1950.5 — Security Deposits (leginfo.legislature.ca.gov)', url: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5' },
            { label: 'New York General Obligations Law § 7-108 (nysenate.gov)', url: 'https://www.nysenate.gov/legislation/laws/GOB/7-108' },
            { label: 'Texas Property Code §§ 92.103–92.109 (statutes.capitol.texas.gov)', url: 'https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm' },
            { label: 'Florida Statutes § 83.49 — Deposit Money or Advance Rent (leg.state.fl.us)', url: 'https://www.leg.state.fl.us/statutes/' },
          ]}
        />
      </div>
    </div>
  );
}
