import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'About TenantFig — U.S. Tenant Defense',
  description:
    'About TenantFig — institutional-grade US tenant statutory defense, 51-state security deposit recovery modeling, and HUD depreciation benchmarks.',
  alternates: {
    canonical: '/about/'
  }
};

export default function AboutPage() {
  return (
    <div className="container-page py-10 space-y-8 max-w-4xl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: 'https://tenantfig.com/' },
          { name: 'About', url: 'https://tenantfig.com/about/' }
        ])}
      />
      <div className="space-y-2 border-b border-slate-200 pb-6">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          INSTITUTIONAL PROFILE · TENANTFIG.COM
        </div>
        <h1 className="text-3xl font-extrabold text-[#0f2747]">About TenantFig</h1>
        <p className="text-sm text-slate-600">
          Quantitative statutory research, 51-jurisdiction deposit recovery modeling, and client-side tenant defense tools.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
        <h2 className="text-xl font-extrabold text-[#0f2747]">Our Mission &amp; Quantitative Approach</h2>
        <p>
          TenantFig is an independent quantitative legal-research and statutory modeling platform built for North American renters navigating security deposit disputes, wear-and-tear depreciation audits, municipal rent increase caps, and early lease exits. Residential landlord-tenant disputes often hinge on technical statutory deadlines—such as 14-to-60-day itemized accounting clocks, forwarding-address triggers, and prorated useful-life schedules—rather than subjective arguments. TenantFig translates primary state statutes and municipal ordinances into transparent, verifiable calculations.
        </p>
        <p>
          Across all 50 U.S. states and the District of Columbia, residential renters lose millions of dollars annually to unlawful move-out deductions for routine repainting, aged carpet replacement, and standard turnover cleaning. Our engineering and statutory research team compiles primary code citations, Attorney General consumer guidance, and Small Claims Court venue rules into interactive workbenches that empower tenants to audit landlord ledgers with institutional precision.
        </p>

        <h2 className="text-xl font-extrabold text-[#0f2747] pt-2">100% Client-Side Privacy Architecture</h2>
        <p>
          Every calculator, clause scanner, and action wizard on TenantFig executes 100% locally inside your web browser. We do not upload, log, or store your lease text, monthly rent, security deposit amount, landlord name, or generated statutory brief on any remote server. When you print a Statutory Brief or copy a Certified Mail notice, your sensitive dispute data remains strictly on your device.
        </p>

        <h2 className="text-xl font-extrabold text-[#0f2747] pt-2">Editorial Independence &amp; Primary Sources</h2>
        <p>
          TenantFig is not a law firm, property management company, or debt collection agency. Our statutory tables are anchored directly to enacted state codes—including California Civil Code § 1950.5, Texas Property Code §§ 92.103–92.109, New York General Obligations Law § 7-108, and Massachusetts General Laws ch. 186 § 15B—alongside HUD Handbook 4350.3 depreciation schedules and IRS residential rental MACRS benchmarks. For full verification details, review our{' '}
          <Link href="/methodology/" className="text-[#059669] font-bold underline">
            Audit Methodology
          </Link>
          ,{' '}
          <Link href="/editorial-policy/" className="text-[#059669] font-bold underline">
            Editorial Policy
          </Link>
          , and{' '}
          <Link href="/disclaimer/" className="text-[#059669] font-bold underline">
            Legal Disclaimer
          </Link>
          .
        </p>

        <h2 className="text-xl font-extrabold text-[#0f2747] pt-2">What We Cover</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>51-Jurisdiction Deposit Clocks:</strong> Itemized return deadlines, forwarding-address rules, and 2x/3x statutory bad-faith penalty multipliers.
          </li>
          <li>
            <strong>HUD Useful-Life Depreciation:</strong> Prorated schedules for residential carpet (5–7 years), interior paint (2–3 years), blinds, and appliances.
          </li>
          <li>
            <strong>25 Metro Rent Caps:</strong> Municipal stabilization ordinances including CA AB 1482, NYC Good Cause Eviction, Los Angeles RSO, San Francisco, Seattle, and Washington HB 1217.
          </li>
          <li>
            <strong>Small Claims Court ROI:</strong> Net expected recovery modeling factoring in court filing fees, statutory multipliers, and executive time cost.
          </li>
        </ul>

        <h2 className="text-xl font-extrabold text-[#0f2747] pt-2">Why Quantitative Modeling Matters for Renters</h2>
        <p>
          In residential housing disputes, property management firms routinely rely on standardized automated billing software that adds full replacement costs for depreciated carpet, interior paint, and routine cleaning. Without a structured statutory rebuttal, many tenants either forfeit their deposit out of convenience or accept pennies on the dollar. TenantFig levels the informational playing field by giving renters instant access to the exact same statutory formulas, HUD useful-life tables, and Small Claims venue thresholds used by housing attorneys and consumer advocates.
        </p>
        <p>
          Whether you are auditing a 21-day California deposit accounting, challenging an above-cap New York Good Cause renewal offer, or calculating whether a $1,900 Texas bad-faith claim justifies a Small Claims filing fee, our workbench provides transparent, reproducible math in seconds—with zero account creation, zero paywalls on statutory calculations, and complete client-side privacy.
        </p>
      </div>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          url: 'https://tenantfig.com/about/',
          dateModified: '2026-12-17',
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
          }
        }}
      />
      <section id="editorial-leadership" className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
            EDITORIAL &amp; STATUTORY REVIEW BOARD
          </div>
          <h2 className="text-xl font-extrabold text-[#0f2747]">Named Analysts &amp; Compliance Reviewers</h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Every calculator, statutory clock, and depreciation model is researched and cross-checked against enacted state codes and federal agency publications by named contributors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700">
          <div id="daniel-brooks" className="p-4 border border-slate-200 rounded-xl bg-slate-50/70 space-y-1.5">
            <div className="text-xs font-mono uppercase text-[#059669] font-bold">Lead Author &amp; Quantitative Analyst</div>
            <h3 className="text-base font-extrabold text-[#0f2747]">Daniel Brooks</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Leads TenantFig&apos;s 51-jurisdiction residential landlord-tenant dataset, HUD Handbook 4350.3 depreciation modeling, and 2026–2027 municipal rent-cap tracking. Specializes in statutory deadline math, forwarding-address triggers, and Small Claims venue thresholds.
            </p>
          </div>

          <div id="elena-alvarez" className="p-4 border border-slate-200 rounded-xl bg-slate-50/70 space-y-1.5">
            <div className="text-xs font-mono uppercase text-[#059669] font-bold">Senior Statutory Data &amp; Compliance Reviewer</div>
            <h3 className="text-base font-extrabold text-[#0f2747]">Elena Alvarez</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Oversees quarterly primary-source audits across state legislative repositories (<code className="text-[11px] bg-white px-1 rounded">.gov</code>), Attorney General tenant handbooks, and CFPB/HUD housing advisories under TenantFig&apos;s{' '}
              <Link href="/editorial-policy/" className="text-[#059669] font-semibold underline">
                Editorial Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600">
          Note: TenantFig contributors publish educational statutory research and do not provide legal advice or legal representation. For statutory corrections or broken <code className="text-[11px] bg-slate-100 px-1 rounded">.gov</code> citations, contact{' '}
          <a href="mailto:editorial@tenantfig.com" className="text-[#059669] font-semibold underline">editorial@tenantfig.com</a>{' '}
          or submit via our{' '}
          <Link href="/contact/" className="text-[#059669] font-semibold underline">
            Contact &amp; Corrections Desk
          </Link>.
        </p>
      </section>
    </div>
  );
}