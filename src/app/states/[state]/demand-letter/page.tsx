import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TENANT_STATUTES_2026, getStateBySlug } from '@/data/tenant_statutes_2026';
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import { fitTitle } from '@/lib/seo';

const TOP_10_SLUGS = [
  'california',
  'texas',
  'florida',
  'new-york',
  'illinois',
  'pennsylvania',
  'ohio',
  'georgia',
  'north-carolina',
  'washington'
];

export function generateStaticParams() {
  return TOP_10_SLUGS.map((state) => ({ state }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state } = await params;
  const s = getStateBySlug(state);
  if (!s) return { title: 'State Not Found' };
  const pageTitle = fitTitle(`${s.name} Deposit Demand & Notice (2026)`, 48);
  return {
    title: pageTitle,
    description: `${s.name} (${s.statuteCitation}) security deposit demand letter & notice deadlines: ${s.itemizedReturnDays}-day itemized deadline, ${s.penaltyMultiplier}x penalty, $${s.smallClaimsLimitUsd.toLocaleString()} Small Claims cap.`,
    alternates: {
      canonical: `/states/${s.slug}/demand-letter/`
    }
  };
}

export default async function StateDemandLetterPage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const s = getStateBySlug(state);
  if (!s || !TOP_10_SLUGS.includes(s.slug)) notFound();

  const faqs = [
    {
      question: `What is the statutory notice and return deadline for a security deposit in ${s.name}?`,
      answer: `Under ${s.statuteCitation}, a ${s.name} landlord must return undisputed funds within ${s.undisputedReturnDays} days and deliver a written itemized deduction statement within ${s.itemizedReturnDays} days. ${s.forwardingAddressNote}`
    },
    {
      question: `How much can a tenant recover in ${s.name} if the landlord misses the deposit deadline?`,
      answer: s.penaltySummary
    },
    {
      question: `What is the Small Claims Court limit for deposit demand claims in ${s.name}?`,
      answer: `${s.name} Small Claims Court hears deposit disputes up to $${s.smallClaimsLimitUsd.toLocaleString()} (estimated filing fee: $${s.smallClaimsFilingFeeEstUsd}).`
    }
  ];

  return (
    <div className="container-page py-10 space-y-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', url: 'https://tenantfig.com/' },
            { name: 'States', url: 'https://tenantfig.com/states/' },
            { name: s.name, url: `https://tenantfig.com/states/${s.slug}/` },
            { name: 'Demand & Notice Deadlines', url: `https://tenantfig.com/states/${s.slug}/demand-letter/` }
          ]),
          faqJsonLd(faqs)
        ]}
      />

      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          {s.code} · {s.statuteCitation} · 2026 DEMAND &amp; NOTICE GUIDE
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747]">
          {s.name} Security Deposit Demand Letter &amp; Notice Deadlines (2026)
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          {s.keyExecutiveTakeaway}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/calculators/security-deposit-penalty/"
            className="px-4 py-2.5 rounded-xl bg-[#0f2747] hover:bg-[#1a3b68] text-white text-xs font-bold transition"
          >
            Calculate {s.code} Penalty →
          </Link>
          <Link
            href="/toolkits/"
            className="px-4 py-2.5 rounded-xl bg-[#c8a24a] hover:bg-[#e2be68] text-[#09192e] text-xs font-extrabold transition"
          >
            Get Statutory Demand Toolkit →
          </Link>
          <Link
            href={`/states/${s.slug}/`}
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[#0f2747] text-[#0f2747] text-xs font-bold transition"
          >
            Full {s.code} Statute Profile
          </Link>
        </div>
      </div>

      {/* Native Statutory Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-[#0f2747] text-white px-5 py-3.5 flex items-center justify-between">
          <h2 className="text-sm font-extrabold uppercase tracking-wider">
            {s.name} ({s.code}) Deposit &amp; Notice Statutory Deadlines
          </h2>
          <span className="text-xs font-mono text-[#e2be68]">{s.statuteCitation}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0f2747] bg-slate-50 w-1/3">Undisputed Return Window</th>
                <td className="px-5 py-3 text-slate-800 font-semibold">{s.undisputedReturnDays} Days</td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0f2747] bg-slate-50">Itemized Notice Deadline</th>
                <td className="px-5 py-3 text-slate-800 font-semibold">{s.itemizedReturnDays} Days</td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0f2747] bg-slate-50">Statutory Penalty</th>
                <td className="px-5 py-3 font-mono font-bold text-[#059669]">
                  {s.penaltyMultiplier}x{s.fixedPenaltyUsd ? ` + $${s.fixedPenaltyUsd}` : ''} — {s.penaltySummary}
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0f2747] bg-slate-50">Small Claims Limit &amp; Fee</th>
                <td className="px-5 py-3 text-slate-800">
                  Up to <strong>${s.smallClaimsLimitUsd.toLocaleString()}</strong> (Est. filing fee: ${s.smallClaimsFilingFeeEstUsd})
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-5 py-3 font-bold text-[#0f2747] bg-slate-50">Forwarding Address Rule</th>
                <td className="px-5 py-3 text-slate-700">{s.forwardingAddressNote}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Certified Demand Letter Template */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <h2 className="text-lg font-extrabold text-[#0f2747]">
            {s.name} Certified Mail Demand Letter Template
          </h2>
          <span className="text-xs font-mono text-slate-500">{s.statuteCitation}</span>
        </div>
        <pre className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">{`[Date]
VIA USPS CERTIFIED MAIL – RETURN RECEIPT REQUESTED

[Landlord / Property Manager Name]
[Landlord Mailing Address]

Re: Statutory Demand for Return of Security Deposit – [Property Address & Unit]
Statutory Citation: ${s.statuteCitation}

Dear [Landlord Name],

I vacated [Property Address] on [Move-Out Date], returned all keys, and provided my forwarding address: [Forwarding Address].

Under ${s.name} law (${s.statuteCitation}), you were required to return the full deposit or provide an itemized deduction statement within ${s.itemizedReturnDays} days (${s.undisputedReturnDays} days if undisputed). That statutory deadline has passed.

Please remit $[Amount] within 10 calendar days. Under ${s.statuteCitation}, wrongful retention triggers up to ${s.penaltyMultiplier}x statutory damages${s.fixedPenaltyUsd ? ` plus $${s.fixedPenaltyUsd}` : ''}${s.attorneyFeesAllowed ? ' and reasonable attorney fees' : ''}. If unresolved, I will file in ${s.name} Small Claims Court (limit: $${s.smallClaimsLimitUsd.toLocaleString()}).

Sincerely,
[Your Name]`}</pre>
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">{s.name} Deposit Demand FAQs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {faqs.map((f) => (
            <div key={f.question} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <h3 className="text-sm font-extrabold text-[#0f2747]">{f.question}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
