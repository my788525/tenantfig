'use client';

import React, { useState, useMemo, useEffect } from 'react';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';
import { saveProPrefill } from '@/lib/proPrefill';

interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

const STEP1_REGULATOR_ITEMS: ChecklistItem[] = [
  {
    id: 'ag-consumer',
    label: 'File State Attorney General (AG) Consumer Protection Complaint',
    detail:
      'Attach your USPS Certified Mail tracking receipt, expired statutory deadline date, and lease deposit clause. Most state AG offices forward a formal inquiry letter requiring a written response within 14–21 days.'
  },
  {
    id: 'real-estate-board',
    label: 'CC the State Real Estate Commission / Licensing Board (for Property Managers)',
    detail:
      'If a third-party property management company holds your deposit, their broker license is regulated by the state Real Estate Commission. Escrow/trust-account violations trigger license-audit risk—far costlier than your deposit.'
  },
  {
    id: 'municipal-housing',
    label: 'Copy Municipal Housing / Code Enforcement (if local rent-board rules apply)',
    detail:
      'Cities like Los Angeles, San Francisco, NYC, Chicago, and Seattle enforce local administrative penalties and interest-on-deposit rules independent of state court.'
  },
  {
    id: 'final-cc-notice',
    label: 'Send Final 5-Day "Courtesy Copy" Escalation Notice',
    detail:
      'Email and mail a one-page PDF showing the AG & Licensing Board complaint confirmation numbers alongside your Small Claims filing draft. Institutional managers frequently settle before service to avoid a public docket entry.'
  }
];

const STEP3_EVIDENCE_ITEMS: ChecklistItem[] = [
  {
    id: 'binder-lease',
    label: 'Executed Lease Agreement & Deposit Addendum',
    detail:
      'Highlight the security deposit dollar amount, move-out notice clause, and any forwarding-address provision.'
  },
  {
    id: 'binder-certified-mail',
    label: 'USPS Certified Mail Receipt, Green Card & Tracking History',
    detail:
      'Print the full USPS.com tracking log showing delivery date (or "Refused / Unclaimed") plus a copy of your original demand letter.'
  },
  {
    id: 'binder-photos',
    label: 'Timestamped Move-In & Move-Out Photo/Video Index',
    detail:
      'Side-by-side comparison prints of floors, walls, appliances, and bathrooms proving ordinary wear and tear rather than tenant damage.'
  },
  {
    id: 'binder-timeline',
    label: 'Statutory Itemization & Postmark Timeline Sheet',
    detail:
      'One-page chronology: Move-out date -> Key return date -> Forwarding address sent -> State statutory deadline -> Date itemization/refund actually arrived (or "None Received").'
  },
  {
    id: 'binder-receipts',
    label: 'Cleaning / Repair Receipts & HUD Depreciation Audit',
    detail:
      'If the landlord sent partial deductions, attach your move-out cleaning receipt and useful-life depreciation calculation (e.g., 5-year carpet, 3-year paint).'
  },
  {
    id: 'binder-filing-receipt',
    label: 'Small Claims Court Filing Fee & Process Server Receipts',
    detail:
      'Judges award recoverable court costs and service fees in addition to statutory damages when you win—bring the exact payment receipts.'
  }
];

export default function IgnoredDemandEscalationClient() {
  const [regulatorChecked, setRegulatorChecked] = useState<Record<string, boolean>>({
    'ag-consumer': true
  });
  const [binderChecked, setBinderChecked] = useState<Record<string, boolean>>({
    'binder-lease': true,
    'binder-certified-mail': true
  });

  // Step 2 Calculator State
  const [depositWithheld, setDepositWithheld] = useState<number>(2200);
  const [multiplier, setMultiplier] = useState<1 | 2 | 3>(2);
  const [filingFee, setFilingFee] = useState<number>(75);

  const calc = useMemo(() => {
    const safeDeposit = Math.max(0, Number.isFinite(depositWithheld) ? depositWithheld : 0);
    const safeFee = Math.max(0, Number.isFinite(filingFee) ? filingFee : 0);
    const statutoryTotal = Math.round(safeDeposit * multiplier);
    const penaltyPortion = Math.max(0, statutoryTotal - safeDeposit);
    const totalClaimable = statutoryTotal + safeFee;
    return {
      safeDeposit,
      safeFee,
      statutoryTotal,
      penaltyPortion,
      totalClaimable
    };
  }, [depositWithheld, multiplier, filingFee]);

  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  useEffect(() => {
    saveProPrefill({
      amount: fmt(calc.totalClaimable),
      state: 'United States',
      calcTitle: `Ignored Demand Escalation Claim (${multiplier}x Multiplier)`,
      issueSummary: `Landlord ignored certified demand for ${fmt(calc.safeDeposit)} deposit. Claiming ${fmt(calc.statutoryTotal)} (${multiplier}x statutory) + ${fmt(calc.safeFee)} filing fee = ${fmt(calc.totalClaimable)}.`
    });
  }, [calc.totalClaimable, calc.safeDeposit, calc.statutoryTotal, calc.safeFee, multiplier]);

  const toggleRegulator = (id: string) => {
    setRegulatorChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBinder = (id: string) => {
    setBinderChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const regulatorDoneCount = STEP1_REGULATOR_ITEMS.filter((i) => regulatorChecked[i.id]).length;
  const binderDoneCount = STEP3_EVIDENCE_ITEMS.filter((i) => binderChecked[i.id]).length;

  return (
    <div className="space-y-8">
      {/* Step 1: Regulator & AG Pressure Checklist */}
      <section
        id="step-1-regulator"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
              STEP 1 OF 3 · ADMINISTRATIVE LEVERAGE
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747] mt-1">
              State AG &amp; Real Estate Licensing Board Pressure Checklist
            </h2>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-[#0f2747] text-xs font-mono font-bold self-start sm:self-center">
            {regulatorDoneCount} / {STEP1_REGULATOR_ITEMS.length} Completed
          </span>
        </div>

        <div className="bg-amber-50/80 border-l-4 border-[#c8a24a] rounded-r-xl p-4 text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-[#0f2747]">Why Property Managers Settle Fast When Licensed Boards &amp; AGs Are Copied:</strong>{' '}
          An individual Small Claims suit is a routine cost of doing business for large landlords. By contrast, a formal complaint to the{' '}
          <strong>State Attorney General Consumer Protection Division</strong> or the{' '}
          <strong>State Real Estate Commission</strong> creates a permanent regulatory audit trail against the managing broker&apos;s trust-account license. Most regional property managers have internal compliance rules requiring immediate legal review—and rapid settlement—whenever a state licensing board is copied.
        </div>

        <div className="space-y-3">
          {STEP1_REGULATOR_ITEMS.map((item) => {
            const checked = !!regulatorChecked[item.id];
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3.5 p-4 rounded-xl border transition cursor-pointer ${
                  checked
                    ? 'bg-emerald-50/50 border-[#059669]/40'
                    : 'bg-slate-50/60 border-slate-200 hover:border-[#0f2747]/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleRegulator(item.id)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#059669] focus:ring-[#059669] shrink-0"
                />
                <div className="space-y-1">
                  <div className={`text-sm font-bold ${checked ? 'text-[#0f2747]' : 'text-slate-900'}`}>
                    {item.label}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Step 2: Small Claims Statutory Damages & Filing Fee Recovery Calculator */}
      <section
        id="step-2-calculator"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm scroll-mt-20"
      >
        <div className="border-b border-slate-100 pb-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#059669] font-bold">
            STEP 2 OF 3 · QUANTIFY YOUR LAWSUIT
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747] mt-1">
            Small Claims Statutory Damages &amp; Filing Fee Recovery Calculator
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Calculate your total claimable Small Claims Court demand—combining your withheld principal, state bad-faith statutory multiplier (1x, 2x, or 3x), and recoverable court filing fees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Inputs */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <label htmlFor="deposit-withheld" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Security Deposit Withheld ($)
              </label>
              <input
                id="deposit-withheld"
                type="number"
                min={0}
                step={50}
                value={depositWithheld}
                onChange={(e) => setDepositWithheld(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#0f2747] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
              />
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                State Statutory Damages Multiplier
              </span>
              <div className="grid grid-cols-3 gap-2">
                {([1, 2, 3] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMultiplier(m)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                      multiplier === m
                        ? 'bg-[#0f2747] text-white border-[#0f2747]'
                        : 'bg-white text-[#0f2747] border-slate-300 hover:border-[#0f2747]'
                    }`}
                  >
                    {m}x {m === 1 ? '(Principal)' : m === 2 ? '(e.g. TX/NY/IL)' : '(e.g. CA/MA)'}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 mt-1.5">
                Note: California (Civ. Code § 1950.5(l)) allows up to 2x bad-faith damages <em>plus</em> principal (3x total). Massachusetts (M.G.L. c. 186 § 15B) awards 3x damages. Texas, New York &amp; Illinois commonly award 2x–3x.
              </p>
            </div>

            <div>
              <label htmlFor="filing-fee" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Court Filing &amp; Service Fee ($)
              </label>
              <input
                id="filing-fee"
                type="number"
                min={0}
                step={5}
                value={filingFee}
                onChange={(e) => setFilingFee(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#0f2747] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
              />
            </div>
          </div>

          {/* Output Card */}
          <div className="lg:col-span-6 bg-[#0f2747] text-white rounded-2xl p-6 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#e2be68] font-bold">
              TOTAL CLAIMABLE SMALL CLAIMS DEMAND
            </div>
            <div className="text-3xl sm:text-4xl font-extrabold tabular-nums">
              {fmt(calc.totalClaimable)}
            </div>

            <div className="space-y-2 pt-2 border-t border-white/15 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-300">Withheld Deposit Principal</span>
                <span className="font-bold tabular-nums">{fmt(calc.safeDeposit)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Statutory Bad-Faith Penalty ({multiplier}x total)</span>
                <span className="font-bold text-[#e2be68] tabular-nums">+{fmt(calc.penaltyPortion)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Recoverable Court Filing &amp; Service Fee</span>
                <span className="font-bold tabular-nums">+{fmt(calc.safeFee)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/15 text-sm font-extrabold">
                <span>Total Judgment Sought</span>
                <span className="text-emerald-400 tabular-nums">{fmt(calc.totalClaimable)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mid-Page VIP Dossier Offer */}
      <ToolPaywallDossier
        badge="STEP-2 ESCALATION & SMALL CLAIMS KIT"
        title="Ignored Demand Escalation & Small Claims Binder Pack (2026)"
        desc="Get the editable .DOCX State AG & Licensing Board Complaint Templates, Small Claims Damages & Filing Fee Calculator, and Evidence Binder Checklist."
        price="$14.90"
        pid="pdt_0Nt8gtUTwwNEM8ITBvzN9"
        features={[
          '00_START_HERE_AG_&_SMALL_CLAIMS_ESCALATION_PLAYBOOK.pdf',
          '01_State_AG_&_Licensing_Board_Complaint_Templates.docx',
          '02_Small_Claims_Damages_&_Filing_Fee_Calculator.xlsx',
          '03_Small_Claims_Evidence_Binder_Checklist.txt'
        ]}
        dynamicAmount={fmt(calc.totalClaimable)}
        docType="Step-2 Escalation & Small Claims Evidence Dossier"
        storageKey="ignored_demand_escalation"
        sampleLines={[
          { label: 'Withheld Deposit Principal', value: fmt(calc.safeDeposit) },
          { label: 'Statutory Multiplier Applied', value: `${multiplier}x (${fmt(calc.statutoryTotal)})` },
          { label: 'Court Filing & Service Fee', value: fmt(calc.safeFee) },
          { label: 'Total Claimable Amount', value: fmt(calc.totalClaimable) }
        ]}
      />

      {/* Step 3: Printable Small Claims Evidence Binder Checklist */}
      <section
        id="step-3-binder"
        className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm print-brief scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#0f2747] font-bold">
              STEP 3 OF 3 · COURTROOM EXECUTION
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2747] mt-1">
              Printable Small Claims Evidence Binder Checklist
            </h2>
          </div>
          <div className="flex items-center gap-2 no-print">
            <span className="px-3 py-1 rounded-full bg-slate-100 text-[#0f2747] text-xs font-mono font-bold">
              {binderDoneCount} / {STEP3_EVIDENCE_ITEMS.length} Packed
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer"
            >
              Print Evidence Binder Checklist
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600">
          Bring three identical copies of your tabbed binder to Small Claims Court: one for the Judge, one for the Landlord/Defendant, and one for yourself.
        </p>

        <div className="space-y-3">
          {STEP3_EVIDENCE_ITEMS.map((item, idx) => {
            const checked = !!binderChecked[item.id];
            return (
              <label
                key={item.id}
                className={`flex items-start gap-3.5 p-4 rounded-xl border transition cursor-pointer ${
                  checked
                    ? 'bg-emerald-50/50 border-[#059669]/40'
                    : 'bg-slate-50/60 border-slate-200 hover:border-[#0f2747]/40'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBinder(item.id)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#059669] focus:ring-[#059669] shrink-0"
                />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-[#0f2747]">
                    Tab {idx + 1}: {item.label}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </label>
            );
          })}
        </div>
      </section>
    </div>
  );
}
