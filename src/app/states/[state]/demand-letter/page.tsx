import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TENANT_STATUTES_2026, getStateBySlug } from '@/data/tenant_statutes_2026';
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import { fitTitle } from '@/lib/seo';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';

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

  const ex1Total = 1500 * s.penaltyMultiplier + s.fixedPenaltyUsd;
  const ex2Penalty = 650 * s.penaltyMultiplier + s.fixedPenaltyUsd;
  const ex2Total = 2150 + ex2Penalty;
  const ex3Raw = 4500 * s.penaltyMultiplier + s.fixedPenaltyUsd;
  const ex3Capped = Math.min(ex3Raw, s.smallClaimsLimitUsd);

  const workedExamples = [
    {
      title: `Example 1: $1,500 Deposit Held Past ${s.itemizedReturnDays}-Day Window`,
      scenario: `Landlord fails to send an itemized statement within ${s.itemizedReturnDays} days (${s.undisputedReturnDays}d undisputed) under ${s.statuteCitation}.`,
      math: `$1,500 × ${s.penaltyMultiplier}x${s.fixedPenaltyUsd ? ` + $${s.fixedPenaltyUsd}` : ''} = $${ex1Total.toLocaleString()}`,
      outcome: `Net after ~$${s.smallClaimsFilingFeeEstUsd} filing fee: $${(ex1Total - s.smallClaimsFilingFeeEstUsd).toLocaleString()} (${ex1Total <= s.smallClaimsLimitUsd ? 'within' : 'exceeds'} $${s.smallClaimsLimitUsd.toLocaleString()} Small Claims cap).`
    },
    {
      title: `Example 2: $2,800 Deposit With $650 Disputed Deduction`,
      scenario: `Landlord refunds $2,150 but withholds $650 for normal wear and tear without valid receipts.`,
      math: `$2,150 undisputed + ($650 × ${s.penaltyMultiplier}x${s.fixedPenaltyUsd ? ` + $${s.fixedPenaltyUsd}` : ''}) = $${ex2Total.toLocaleString()}`,
      outcome: `Disputed $650 generates $${ex2Penalty.toLocaleString()} in statutory recovery${s.attorneyFeesAllowed ? ' plus attorney fees' : ''}.`
    },
    {
      title: `Example 3: $4,500 Deposit vs. ${s.code} Small Claims Ceiling`,
      scenario: `Tenant tests a $4,500 deposit claim against ${s.name}'s $${s.smallClaimsLimitUsd.toLocaleString()} Small Claims Court limit.`,
      math: `Raw statutory claim: $${ex3Raw.toLocaleString()} vs. Cap: $${s.smallClaimsLimitUsd.toLocaleString()}`,
      outcome: `Small Claims filing ceiling: $${ex3Capped.toLocaleString()} (est. filing fee: $${s.smallClaimsFilingFeeEstUsd}).`
    }
  ];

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

      {/* 1. Key Takeaways */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          1. KEY TAKEAWAYS · {s.name} ({s.code})
        </div>
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          {s.name} Security Deposit Key Takeaways
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 list-disc pl-5">
          <li><strong>Return Windows:</strong> {s.undisputedReturnDays} days (undisputed) / {s.itemizedReturnDays} days (itemized) under <span className="font-mono">{s.statuteCitation}</span>.</li>
          <li><strong>Statutory Penalty:</strong> {s.penaltyMultiplier}x{s.fixedPenaltyUsd ? ` + $${s.fixedPenaltyUsd}` : ''} — {s.penaltySummary}</li>
          <li><strong>Small Claims Cap:</strong> Up to <strong>${s.smallClaimsLimitUsd.toLocaleString()}</strong> (est. filing fee: ${s.smallClaimsFilingFeeEstUsd}).</li>
          <li><strong>Attorney Fee Shifting:</strong> {s.attorneyFeesAllowed ? 'Authorized for prevailing tenants.' : 'Court costs recoverable; attorney fees limited.'}</li>
        </ul>
      </div>

      {/* 2. At-a-Glance Statutory Data Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="bg-[#0f2747] text-white px-5 py-3.5 flex items-center justify-between">
          <h2 className="text-sm font-extrabold uppercase tracking-wider">
            2. At-a-Glance Statutory Data: {s.name} ({s.code})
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

      {/* 3. 3 Concrete Dollar Worked Examples */}
      <div className="space-y-4">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
            3. WORKED STATUTORY CALCULATIONS · {s.code}
          </div>
          <h2 className="text-xl font-extrabold text-[#0f2747] mt-1">
            3 Concrete Dollar Worked Examples ({s.name})
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {workedExamples.map((ex) => (
            <div key={ex.title} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2.5">
              <h3 className="text-sm font-extrabold text-[#0f2747]">{ex.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{ex.scenario}</p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 font-mono text-xs font-bold text-[#059669]">
                {ex.math}
              </div>
              <p className="text-xs font-semibold text-slate-800">{ex.outcome}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Frequently Asked Questions */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">4. Frequently Asked Questions ({s.name})</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {faqs.map((f) => (
            <div key={f.question} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
              <h3 className="text-sm font-extrabold text-[#0f2747]">{f.question}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <TableExitCaptureStrip
        label={`Export this ${s.name} checklist / Email your state deposit guide →`}
        calculationType={`${s.code.toLowerCase()}_tenant_demand_checklist`}
        summaryData={`${s.name} (${s.statuteCitation}): ${s.itemizedReturnDays}d itemized / ${s.undisputedReturnDays}d undisputed, ${s.penaltyMultiplier}x penalty, Small Claims Cap $${s.smallClaimsLimitUsd.toLocaleString()}`}
      />
    </div>
  );
}
