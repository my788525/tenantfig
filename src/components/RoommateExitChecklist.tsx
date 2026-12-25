'use client';

import { useState } from 'react';

const ROOMMATE_NOTICE_TEMPLATE = `Subject: Written Record of Shared Lease Status — [Property Address]

Hi [Landlord / Property Manager Name],

I am writing to document the status of our joint lease for [Property Address], signed by [Your Name] and [Departing Co-Tenant Name].

[Departing Co-Tenant Name] vacated the unit on [Date] without a signed lease modification or written release from all parties. I am not consenting to a verbal release of their obligations under the lease. Please confirm in writing:
1. Whether the unit has received any notice of termination or sublease request from [Departing Co-Tenant Name].
2. How any partial rent payments or future security deposit accounting will be documented and returned.

Please send all lease notices, balance statements, and deposit itemizations to me in writing at [Your Email / Mailing Address]. This message is for documentation purposes only and is not legal advice.

Thank you,
[Your Name]
[Date]`;

const CHECKLIST_STEPS = [
  {
    step: '01',
    title: 'Check the lease clause first',
    body: 'Read the exact wording for joint and several liability, early departure, subletting, and unauthorized occupants. A co-tenant moving out does not automatically change the signed lease.'
  },
  {
    step: '02',
    title: 'Keep all agreements in writing',
    body: 'Never agree verbally to release a departing roommate from unpaid rent or future charges. Save text threads, emails, rent transfer receipts, and move-out photos with dates.'
  },
  {
    step: '03',
    title: 'Separate deposit math & contribution claims',
    body: 'Landlords typically issue one joint deposit accounting after everyone moves out. If you cover a missing share to avoid eviction, track every dollar—you may later seek reimbursement through a state small claims contribution claim.'
  }
];

export default function RoommateExitChecklist() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ROOMMATE_NOTICE_TEMPLATE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="roommate-exit-liability"
      aria-labelledby="roommate-exit-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6"
    >
      <div className="space-y-2 border-b border-slate-200 pb-4">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          Shared Lease Guide · Not Legal Advice
        </div>
        <h2
          id="roommate-exit-heading"
          className="text-2xl sm:text-3xl font-extrabold text-[#0f2747] tracking-tight"
        >
          Co-Tenant &amp; Roommate Exit Liability Checklist
        </h2>
        <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">
          When two or more roommates sign the same lease, most US leases include{' '}
          <strong className="text-slate-900">joint and several liability</strong>. That means the
          landlord can pursue any remaining co-tenant for the full unpaid rent—even if one roommate
          moves out early without paying their share.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CHECKLIST_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2"
          >
            <div className="text-xs font-mono font-bold text-[#c8a24a]">STEP {item.step}</div>
            <h3 className="text-base font-bold text-[#0f2747]">{item.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#0f2747]">
              Copyable Written Documentation Template
            </h3>
            <p className="text-xs text-slate-500">
              Neutral wording to create a paper trail with your landlord. Not a substitute for an
              attorney.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-lg bg-[#0f2747] text-white text-xs font-semibold hover:bg-[#1a3a66] transition-colors cursor-pointer"
          >
            {copied ? 'Copied' : 'Copy Template'}
          </button>
        </div>
        <pre className="whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-white p-4 text-xs sm:text-sm font-mono text-slate-700 leading-relaxed overflow-x-auto">
          {ROOMMATE_NOTICE_TEMPLATE}
        </pre>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
        <strong>Disclaimer:</strong> TenantFig is not a law firm and does not provide legal
        advice. Lease enforcement, contribution claims, and security deposit rules vary by state
        and city. If you receive a demand letter or eviction notice, consider speaking with a local
        tenant-rights clinic or licensed attorney.
      </p>
    </section>
  );
}
