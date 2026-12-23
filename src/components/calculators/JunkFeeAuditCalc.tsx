'use client';

import React, { useEffect, useMemo, useState } from 'react';
import IcsDeadlineButton from '@/components/IcsDeadlineButton';
import EmailNumbersButton from '@/components/EmailNumbersButton';
import { saveProPrefill } from '@/lib/proPrefill';

export default function JunkFeeAuditCalc() {
  const [preset, setPreset] = useState<'junk_fee' | 'pre_lease_deposit'>('junk_fee');
  const [state, setState] = useState<'IL' | 'CA' | 'NY' | 'CO' | 'MI' | 'OTHER'>('IL');
  const [monthlyUndisclosed, setMonthlyUndisclosed] = useState(85);
  const [oneTimeUndisclosed, setOneTimeUndisclosed] = useState(250);
  const [leaseMonths, setLeaseMonths] = useState(12);
  const [onPageOne, setOnPageOne] = useState<'no' | 'yes'>('no');
  const [monthlyRent, setMonthlyRent] = useState(1600);
  const [preLeaseAmount, setPreLeaseAmount] = useState(2400);
  const [copied, setCopied] = useState(false);

  const preLease = useMemo(() => {
    const capMultiplier = state === 'MI' ? 1.5 : state === 'CA' || state === 'NY' ? 1.0 : 2.0;
    const capAmount = Math.round(monthlyRent * capMultiplier);
    const excessAmount = Math.max(0, preLeaseAmount - capAmount);
    const capStatute =
      state === 'MI'
        ? 'Mich. Comp. Laws § 554.602 — Security deposit capped at 1.5× monthly rent; itemized inventory required.'
        : state === 'CA'
          ? 'Cal. Civ. Code § 1950.5 (AB 12) — Security deposit capped at 1× monthly rent.'
          : state === 'NY'
            ? 'N.Y. Gen. Oblig. Law § 7-108 — Security deposit capped at 1× monthly rent.'
            : state === 'CO'
              ? 'Colo. Rev. Stat. § 38-12-103 — Written deposit & holding-fee receipt required.'
              : state === 'IL'
                ? 'Illinois Landlord-Tenant / Chicago RLTO — Written receipt & escrow rules apply.'
                : 'State Security Deposit Cap & Anti-Fraud Statutes (verify local cap).';
    return { capMultiplier, capAmount, excessAmount, capStatute };
  }, [state, monthlyRent, preLeaseAmount]);

  const result = useMemo(() => {
    const annualRecurring = monthlyUndisclosed * leaseMonths;
    const totalUndisclosed = annualRecurring + oneTimeUndisclosed;
    const voidable =
      state === 'IL'
        ? onPageOne === 'no'
        : state === 'CA' || state === 'NY' || state === 'CO';
    const recoverable = voidable ? totalUndisclosed : Math.round(totalUndisclosed * 0.5);
    const statute =
      state === 'IL'
        ? 'Illinois HB 3564 (eff. Jan 1, 2027) — Mandatory Page-1 Lease Fee Disclosure'
        : state === 'CA'
          ? 'California SB 478 / Civ. Code § 1770(a)(29) — Hidden Fee Ban & Deposit Cap'
          : state === 'NY'
            ? 'N.Y. Real Prop. Law § 238-a — $20 Application Cap & Fee Restrictions'
            : state === 'CO'
              ? 'Colorado HB 23-1095 / C.R.S. § 38-12-801 — Prohibited Lease Fee Rules'
              : 'State Consumer Fraud & Deceptive Fee Statutes';

    const notice = `STATUTORY FEE OBJECTION & REFUND DEMAND\nGoverning Law: ${statute}\nUndisclosed Monthly Fees: $${monthlyUndisclosed}/mo x ${leaseMonths} mo = $${annualRecurring}\nUndisclosed One-Time Fees: $${oneTimeUndisclosed}\nTotal Disputed Mandatory Fees: $${totalUndisclosed}\nDemand: Pursuant to ${statute}, mandatory fees omitted from page one or prohibited by state cap are legally uncollectible. Please credit or refund $${recoverable.toLocaleString()} within 14 days.`;

    return { annualRecurring, totalUndisclosed, voidable, recoverable, statute, notice };
  }, [state, monthlyUndisclosed, oneTimeUndisclosed, leaseMonths, onPageOne]);

  useEffect(() => {
    saveProPrefill({
      amount: `$${result.recoverable.toLocaleString()}`,
      state: state === 'IL' ? 'Illinois' : state === 'CA' ? 'California' : state === 'NY' ? 'New York' : state === 'CO' ? 'Colorado' : 'United States',
      calcTitle: `2027 Rental Junk-Fee Audit ($${result.totalUndisclosed.toLocaleString()} disputed)`,
      issueSummary: `Undisclosed mandatory fees ($${monthlyUndisclosed}/mo x ${leaseMonths} mo + $${oneTimeUndisclosed} one-time) under ${result.statute}.`,
    });
  }, [result.recoverable, result.totalUndisclosed, result.statute, state, monthlyUndisclosed, leaseMonths, oneTimeUndisclosed]);

  const copyNotice = () => {
    navigator.clipboard?.writeText(result.notice).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 no-print">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">Audit Preset:</span>
        <button
          type="button"
          onClick={() => setPreset('junk_fee')}
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
            preset === 'junk_fee'
              ? 'bg-[#0f2747] text-white border-[#0f2747]'
              : 'bg-white text-[#0f2747] border-slate-300 hover:border-[#0f2747]'
          }`}
        >
          Page-1 Junk Fees
        </button>
        <button
          type="button"
          onClick={() => setPreset('pre_lease_deposit')}
          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
            preset === 'pre_lease_deposit'
              ? 'bg-[#0f2747] text-white border-[#0f2747]'
              : 'bg-white text-[#0f2747] border-slate-300 hover:border-[#0f2747]'
          }`}
        >
          Pre-Lease Deposit / Holding Fee Audit
        </button>
      </div>

      {preset === 'pre_lease_deposit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm no-print">
            <div className="text-xs font-mono uppercase tracking-wider text-[#059669] font-bold">
              PRE-LEASE DEPOSIT / HOLDING FEE INPUTS
            </div>
            <label className="block text-xs font-bold text-[#0f2747]">
              Jurisdiction
              <select
                value={state}
                onChange={(e) => setState(e.target.value as 'IL' | 'CA' | 'NY' | 'CO' | 'MI' | 'OTHER')}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
              >
                <option value="MI">Michigan (MCL § 554.602 · 1.5× Cap)</option>
                <option value="CA">California (AB 12 · 1× Cap)</option>
                <option value="NY">New York (GOL § 7-108 · 1× Cap)</option>
                <option value="IL">Illinois (HB 3564 · Escrow/Receipt)</option>
                <option value="CO">Colorado (CRS § 38-12-103)</option>
                <option value="OTHER">Other U.S. State (2× Benchmark)</option>
              </select>
            </label>
            <label className="block text-xs font-bold text-[#0f2747]">
              Monthly Rent ($)
              <input
                type="number"
                min={0}
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </label>
            <label className="block text-xs font-bold text-[#0f2747]">
              Pre-Lease Deposit / Holding Fee Requested ($)
              <input
                type="number"
                min={0}
                value={preLeaseAmount}
                onChange={(e) => setPreLeaseAmount(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </label>
          </div>
          <div className="lg:col-span-7 bg-[#09192e] text-white border border-[#c8a24a]/40 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#e2be68] font-bold">
                  PRE-LEASE COMPLIANCE VERDICT
                </div>
                <h2 className="text-xl font-extrabold">
                  {preLease.excessAmount > 0 ? 'Requested Amount Exceeds Statutory Cap' : 'Within Statutory Cap — Verify Before Paying'}
                </h2>
              </div>
              <div className="bg-[#059669]/20 border border-[#059669]/50 rounded-xl px-4 py-2 text-right">
                <div className="text-[10px] font-mono text-emerald-300">MAX DEPOSIT CAP ({preLease.capMultiplier}×)</div>
                <div className="text-2xl font-black text-emerald-400 tabular-nums">
                  ${preLease.capAmount.toLocaleString()}
                </div>
              </div>
            </div>
            <div className="text-xs text-slate-300 space-y-1.5">
              <div><strong className="text-white">Statutory Rule:</strong> {preLease.capStatute}</div>
              <div><strong className="text-white">Excess Above Cap:</strong> ${preLease.excessAmount.toLocaleString()}</div>
            </div>
            <div className="rounded-xl bg-[#0f2747]/80 border border-white/10 p-4 text-xs text-slate-200 space-y-1">
              <div className="font-bold text-[#e2be68]">Holding Deposit Conversion Rules</div>
              <p>
                A holding deposit taken before lease signing should be credited in full toward your move-in security deposit or first month&apos;s rent upon signing. If the landlord declines your application, most state consumer statutes require a full refund unless written terms explicitly cover verified screening costs.
              </p>
            </div>
            <div className="rounded-xl bg-amber-950/50 border border-amber-500/40 p-4 text-xs text-amber-100 space-y-1">
              <div className="font-bold text-amber-300">Anti-Scam Verification Checklist Before Sending Money</div>
              <ul className="list-disc pl-4 space-y-1">
                <li>Never pay a security deposit via Zelle, wire transfer, crypto, or gift card before both parties sign the written lease.</li>
                <li>If asked for a holding fee, get a signed receipt stating it converts to your security deposit or is refunded in full if the lease falls through.</li>
                <li>Verify property ownership through county assessor records and inspect the unit in person before releasing funds.</li>
              </ul>
            </div>
            <p className="text-[11px] text-slate-400">
              Scope note: This audit covers pre-lease upfront deposits and holding fees only. It does not cover post-lease move-out deduction disputes.
            </p>
          </div>
        </div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm no-print">
        <div className="text-xs font-mono uppercase tracking-wider text-[#059669] font-bold">
          2027 JUNK-FEE AUDIT INPUTS
        </div>
        <label className="block text-xs font-bold text-[#0f2747]">
          Jurisdiction
          <select
            value={state}
            onChange={(e) => setState(e.target.value as 'IL' | 'CA' | 'NY' | 'CO' | 'OTHER')}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
          >
            <option value="IL">Illinois (HB 3564 · Eff. Jan 1, 2027)</option>
            <option value="CA">California (SB 478 Honest Pricing)</option>
            <option value="NY">New York (RPL § 238-a Fee Caps)</option>
            <option value="CO">Colorado (HB 23-1095 Fee Limits)</option>
            <option value="OTHER">Other U.S. State (UDAP / Consumer Fraud)</option>
          </select>
        </label>
        <label className="block text-xs font-bold text-[#0f2747]">
          Undisclosed Monthly Fees ($/mo — pet, trash, amenity, portal)
          <input
            type="number"
            min={0}
            value={monthlyUndisclosed}
            onChange={(e) => setMonthlyUndisclosed(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
          />
        </label>
        <label className="block text-xs font-bold text-[#0f2747]">
          Undisclosed One-Time Fees ($ — move-in, admin, lockbox)
          <input
            type="number"
            min={0}
            value={oneTimeUndisclosed}
            onChange={(e) => setOneTimeUndisclosed(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
          />
        </label>
        <label className="block text-xs font-bold text-[#0f2747]">
          Lease Term (Months)
          <input
            type="number"
            min={1}
            max={36}
            value={leaseMonths}
            onChange={(e) => setLeaseMonths(Math.max(1, Number(e.target.value) || 12))}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
          />
        </label>
        <label className="block text-xs font-bold text-[#0f2747]">
          Itemized on Page 1 of Your Lease?
          <select
            value={onPageOne}
            onChange={(e) => setOnPageOne(e.target.value as 'no' | 'yes')}
            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
          >
            <option value="no">No — Buried in addendum or billed later</option>
            <option value="yes">Yes — Disclosed on Page 1</option>
          </select>
        </label>
      </div>

      <div className="lg:col-span-7 bg-[#09192e] text-white border border-[#c8a24a]/40 rounded-2xl p-6 space-y-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#e2be68] font-bold">
              2027 STATUTORY JUNK-FEE VERDICT
            </div>
            <h2 className="text-xl font-extrabold">
              {result.voidable ? 'Mandatory Fees Appear Uncollectible' : 'Partial Statutory Challenge Available'}
            </h2>
          </div>
          <div className="bg-[#059669]/20 border border-[#059669]/50 rounded-xl px-4 py-2 text-right">
            <div className="text-[10px] font-mono text-emerald-300">RECOVERABLE / SHIELDED</div>
            <div className="text-2xl font-black text-emerald-400 tabular-nums">
              ${result.recoverable.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="text-xs text-slate-300 space-y-1.5">
          <div><strong className="text-white">Governing Authority:</strong> {result.statute}</div>
          <div><strong className="text-white">Total Disputed Lease-Term Fees:</strong> ${result.totalUndisclosed.toLocaleString()} (${result.annualRecurring.toLocaleString()} recurring + ${oneTimeUndisclosed.toLocaleString()} one-time)</div>
        </div>

        <div className="rounded-xl bg-emerald-950/60 border border-emerald-500/35 px-3 py-2 text-[11px] font-semibold text-emerald-200">
          🔒 100% Private · Zero Subscription Trap (vs. LawDepot/DoNotPay) · Instant State Demand Letter Preview
        </div>

        <pre className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 text-[11px] font-mono text-slate-200 whitespace-pre-wrap leading-relaxed">
          {result.notice}
        </pre>

        <div className="flex flex-wrap items-start gap-3 no-print">
          <button
            type="button"
            onClick={copyNotice}
            className="px-4 py-2.5 rounded-xl bg-[#c8a24a] hover:bg-[#e2be68] text-[#09192e] font-extrabold text-xs cursor-pointer transition"
          >
            {copied ? '✓ Copied Fee Demand' : 'Copy Free Fee Objection Notice'}
          </button>
          <EmailNumbersButton
            title="2027 Rental Junk-Fee Audit"
            jurisdiction={state}
            amount={`$${result.recoverable.toLocaleString()}`}
            summary={result.notice}
            variant="dark"
          />
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl border border-slate-600 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer transition"
          >
            Print Brief
          </button>
          <IcsDeadlineButton
            title="TenantFig 14-Day Junk Fee Refund Deadline"
            description={result.statute}
            daysFromNow={14}
            url="https://tenantfig.com/calculators/2027-rental-junk-fee-audit/"
            label="Add 14-Day Deadline (.ics)"
          />
        </div>

        <div className="rounded-xl bg-[#0f2747] border border-[#c8a24a]/50 p-4 space-y-3 no-print">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#e2be68] font-bold">
                7-FILE STATUTORY RECOVERY BUNDLE · ONLY $9.90
              </div>
              <div className="text-sm font-extrabold text-white">
                21-Day Security Deposit Demand Letter &amp; Itemized Deduction Rebuttal Kit (2027)
              </div>
            </div>
            <a
              href="https://mail.lianu.com/api/creem/checkout?pid=prod_11T9tlT3v6WqVnOyHk9Tnb&src=tenantfig_calculators_JunkFeeAuditCalc&redirect_url=https%3A%2F%2Ftenantfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess"
              target="_blank"
              rel="noopener noreferrer"
              data-offer-action="buy"
              data-offer-id="pdt_0NszjPtYBALqTp2fjXLnN"
              className="inline-flex items-center justify-center rounded-xl bg-[#059669] hover:bg-emerald-500 px-4 py-2.5 text-xs font-black text-white transition no-underline shadow shrink-0"
            >
              Download 7-File Kit ($9.90) →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-200">
            <div>✓ 2x/3x Certified Mail Demand Letter .DOCX</div>
            <div>✓ Carpet/Paint Depreciation .XLSX</div>
            <div>✓ 50-State Statutory DB</div>
            <div>✓ Small Claims Playbook .PDF</div>
          </div>
        </div>
      </div>
      </div>
      )}
    </div>
  );
}
