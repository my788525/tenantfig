import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/JsonLd';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';
import IgnoredDemandEscalationClient from './IgnoredDemandEscalationClient';

export const metadata: Metadata = {
  title: 'Landlord Ignored Demand Letter? 3-Step Guide (2026–2027)',
  description:
    'What to do when your landlord ignores a certified security deposit demand letter: copy the State AG & Real Estate Board, calculate 2x–3x Small Claims damages, and pack your court evidence binder.',
  alternates: {
    canonical: '/guides/landlord-ignored-demand-letter/'
  }
};

const FAQS = [
  {
    question: 'Why do property managers settle faster when the State AG or Real Estate Commission is copied?',
    answer:
      'A Small Claims lawsuit is often treated as routine litigation by large landlords. However, a formal consumer complaint to the State Attorney General or State Real Estate Licensing Board puts the managing broker’s trust-account license and compliance record under regulatory review, prompting immediate settlement outreach.'
  },
  {
    question: 'Can I recover my Small Claims Court filing fee and process server cost?',
    answer:
      'Yes. In virtually all U.S. Small Claims Courts, the prevailing tenant is awarded recoverable court costs—including the filing fee and certified-mail or process-server fees—in addition to the withheld deposit principal and any statutory bad-faith multiplier.'
  },
  {
    question: 'What if the landlord refused or never picked up my Certified Mail demand letter?',
    answer:
      'Keep the unopened envelope or the USPS tracking printout showing "Refused" or "Unclaimed." Judges treat proof of proper mailing to the landlord’s registered or lease address as valid notice, and refusal to accept certified mail can strengthen a bad-faith statutory penalty claim.'
  }
];

export default function LandlordIgnoredDemandLetterPage() {
  return (
    <div className="container-page py-10 space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: 'https://tenantfig.com/' },
          { name: 'Guides', url: 'https://tenantfig.com/guides/' },
          {
            name: 'Landlord Ignored Demand Letter',
            url: 'https://tenantfig.com/guides/landlord-ignored-demand-letter/'
          }
        ])}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      {/* Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="uppercase tracking-widest text-[#c8a24a] font-bold">
            STEP-2 ESCALATION PLAYBOOK · 2026
          </span>
          <span className="text-slate-300">·</span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 border border-[#059669]/30 text-[#059669] font-bold">
            100% Private · Zero Subscription Trap · No Signup
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747]">
          3-Step Escalation Roadmap After Landlord Ignores Your Certified Demand Letter
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Your statutory deadline passed and your USPS Certified Mail demand letter went unanswered. Execute this 3-step regulatory, statutory-damages, and Small Claims Court binder roadmap to convert silence into a maximum-leverage settlement or judgment.
        </p>

        {/* Quick-Jump Pills */}
        <div className="flex flex-wrap gap-2 pt-2 no-print">
          <a
            href="#step-1-regulator"
            className="px-3 py-1.5 rounded-full bg-[#0f2747] text-white text-xs font-bold hover:bg-[#1a3b68] transition"
          >
            1. AG &amp; Licensing Board ↓
          </a>
          <a
            href="#step-2-calculator"
            className="px-3 py-1.5 rounded-full bg-white border border-slate-300 text-[#0f2747] text-xs font-bold hover:border-[#0f2747] transition"
          >
            2. Damages &amp; Fee Calculator ↓
          </a>
          <a
            href="#step-3-binder"
            className="px-3 py-1.5 rounded-full bg-white border border-slate-300 text-[#0f2747] text-xs font-bold hover:border-[#0f2747] transition"
          >
            3. Printable Evidence Binder ↓
          </a>
          <a
            href="#matrix-offer"
            className="px-3 py-1.5 rounded-full bg-amber-50 border border-[#c8a24a]/60 text-[#0f2747] text-xs font-bold hover:bg-amber-100 transition"
          >
            Small Claims Kit ↓
          </a>
        </div>
      </div>

      {/* Interactive 3-Step Escalation Client */}
      <IgnoredDemandEscalationClient />

      {/* Email Checklist Strip */}
      <TableExitCaptureStrip
        label="Email yourself this Step-2 Escalation & Small Claims Checklist →"
        calculationType="landlord_ignored_demand_escalation"
        summaryData="3-Step Escalation Roadmap: State AG & Real Estate Licensing Board Complaint, 1x/2x/3x Small Claims Damages Calculator, and Printable Court Evidence Binder Checklist."
      />

      {/* FAQ Section */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          SCENARIO ADD-ON · UCC § 3-310 &amp; GRACE PERIODS
        </div>
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          Lost Rent Check &amp; Late-Fee Waiver Checklist
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          If your landlord misplaces a timely rent check, <strong>UCC § 3-310</strong> suspends the underlying obligation while an uncertified check is held—meaning a landlord cannot claim late fees until a replacement request is documented. Never cancel a check without written acknowledgment of loss and a stop-payment fee waiver offset.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[#0f2747]/15 text-[#0f2747] font-extrabold">
                <th className="py-2 pr-4">Cost Item</th>
                <th className="py-2 pr-4">Typical Range</th>
                <th className="py-2">Who Should Pay?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-2.5 pr-4 font-bold text-[#0f2747]">Bank Stop-Payment Fee</td>
                <td className="py-2.5 pr-4">$30 – $35</td>
                <td className="py-2.5">Offset against replacement check if landlord lost the original.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-bold text-[#0f2747]">Improper Late Fee</td>
                <td className="py-2.5 pr-4">5% – 10% of rent</td>
                <td className="py-2.5">Dispute in writing using check-image/mail-date proof.</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-bold text-[#0f2747]">USPS Certified Mail Proof</td>
                <td className="py-2.5 pr-4">~$9 – $11</td>
                <td className="py-2.5">Required paper trail before issuing any second check.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 space-y-1">
          <li>Request a <strong>written confirmation</strong> from the landlord stating the original check is lost and will be destroyed if found.</li>
          <li>Place a bank stop-payment on the original check number and save the bank confirmation PDF ($30–$35 fee).</li>
          <li>Send the replacement check via <strong>USPS Certified Mail</strong> (or tracked ACH/portal receipt) deducting the stop-payment fee only with written notice.</li>
          <li>Note: This is general statutory education, not legal representation. Consult a local tenant-rights attorney if a 3-day pay-or-quit notice is issued.</li>
        </ul>
        <div className="pt-4 border-t border-slate-100 text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          ESCALATION FREQUENTLY ASKED QUESTIONS
        </div>
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          Common Questions Before Filing in Small Claims Court
        </h2>
        <div className="divide-y divide-slate-100">
          {FAQS.map((f, idx) => (
            <div key={idx} className="py-4 first:pt-2 last:pb-0 space-y-1.5">
              <h3 className="text-sm font-extrabold text-[#0f2747]">{f.question}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
        <div className="pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
          <div className="font-bold text-slate-800">Official Government Housing &amp; Consumer Sources</div>
          <ul className="list-disc pl-5 space-y-1">
            <li><a href="https://www.usa.gov/housing-complaints" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900">USA.gov — Housing Complaints &amp; Tenant Rights</a></li>
            <li><a href="https://www.usa.gov/state-attorney-general" target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-900">USA.gov — Find Your State Attorney General</a></li>
          </ul>
        </div>
        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3 text-xs font-bold">
          <Link href="/calculators/small-claims-roi/" className="text-[#059669] hover:underline">
            Run Full Small Claims ROI Calculator →
          </Link>
          <Link href="/states/" className="text-[#0f2747] hover:underline">
            Verify Your State&apos;s Statutory Limit →
          </Link>
          <Link href="/guides/" className="text-slate-600 hover:underline">
            ← All Tenant Defense Guides
          </Link>
        </div>
      </section>
    </div>
  );
}
