'use client';

import React, { useEffect, useState } from 'react';

interface SavedCalc {
  stateCode: string;
  stateName: string;
  statuteCitation: string;
  depositPaid: number;
  withheldAmount: number;
  wearAndTearDeduction?: number;
  principalClaim: number;
  statutoryDamages: number;
  totalClaim: number;
  deadlineDays: number;
  daysOverdue: number;
  penaltyMultiplier: number;
  smallClaimsLimitUsd: number;
}

export default function CustomLetterPrintClient() {
  const [calc, setCalc] = useState<SavedCalc>({
    stateCode: 'CA',
    stateName: 'California',
    statuteCitation: 'Cal. Civ. Code § 1950.5',
    depositPaid: 3600,
    withheldAmount: 2800,
    wearAndTearDeduction: 850,
    principalClaim: 2800,
    statutoryDamages: 5600,
    totalClaim: 8400,
    deadlineDays: 21,
    daysOverdue: 5,
    penaltyMultiplier: 2,
    smallClaimsLimitUsd: 12500,
  });

  const [tenantName, setTenantName] = useState('[Your Full Name]');
  const [landlordName, setLandlordName] = useState('[Landlord / Property Management LLC]');
  const [propertyAddress, setPropertyAddress] = useState('[Rental Street Address, City, State, ZIP]');
  const [moveOutDate, setMoveOutDate] = useState(new Date().toISOString().slice(0, 10));

  useEffect(() => {
    try {
      const raw = localStorage.getItem('tenantfig_last_calc');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.stateName && parsed.totalClaim) {
          setCalc(parsed);
        }
      }
    } catch {}
  }, []);

  const fmt = (n: number) => `$${Number(n || 0).toLocaleString('en-US')}`;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-6 space-y-4 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              Order Confirmed · Instant Fulfillment
            </span>
            <h1 className="mt-2 text-2xl font-extrabold text-slate-950">
              Download Your 7-File Suite &amp; Print Custom Demand Letter
            </h1>
            <p className="text-sm text-slate-700 mt-1">
              Pre-loaded with your <strong>{calc.stateName}</strong> calculation (<strong>{fmt(calc.totalClaim)}</strong> statutory claim).
            </p>
          </div>
          <a
            href="/assets/vip/TenantFig-Security-Deposit-Demand-Rebuttal-Kit-2027.zip"
            download
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-3 text-sm font-black text-white no-underline shadow-md"
          >
            Download 7-File ZIP (.DOCX + .XLSX + .PDF) ↓
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          <label className="block text-xs font-bold text-slate-700">
            Your Full Name
            <input
              type="text"
              value={tenantName}
              onChange={(e) => setTenantName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Landlord / Management Name
            <input
              type="text"
              value={landlordName}
              onChange={(e) => setLandlordName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Rental Property Address
            <input
              type="text"
              value={propertyAddress}
              onChange={(e) => setPropertyAddress(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
            />
          </label>
          <label className="block text-xs font-bold text-slate-700">
            Move-Out Date
            <input
              type="date"
              value={moveOutDate}
              onChange={(e) => setMoveOutDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal text-slate-900"
            />
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-sm font-black text-white cursor-pointer shadow-sm"
          >
            🖨️ Print / Save Personalized Demand Letter (PDF)
          </button>
        </div>
      </div>

      {/* Printable Formal Legal Notice */}
      <article className="rounded-2xl border border-slate-300 bg-white p-8 sm:p-12 font-serif text-slate-900 space-y-5 shadow-sm print:border-0 print:shadow-none print:p-0">
        <div className="text-xs font-sans font-bold uppercase tracking-widest text-slate-500">
          VIA USPS CERTIFIED MAIL — RETURN RECEIPT REQUESTED
        </div>
        <div className="text-sm space-y-1">
          <div><strong>Date:</strong> {new Date().toISOString().slice(0, 10)}</div>
          <div><strong>To:</strong> {landlordName}</div>
          <div><strong>Re:</strong> Security Deposit Refund Demand — {propertyAddress} (Move-Out: {moveOutDate})</div>
          <div><strong>Governing Statute:</strong> {calc.stateName} ({calc.statuteCitation})</div>
        </div>
        <hr className="border-slate-200" />
        <p className="text-sm leading-relaxed">
          Dear {landlordName},
        </p>
        <p className="text-sm leading-relaxed">
          This letter constitutes formal statutory notice regarding the residential tenancy at <strong>{propertyAddress}</strong>, vacated on <strong>{moveOutDate}</strong>. Under <strong>{calc.statuteCitation}</strong>, you were legally required to return my <strong>{fmt(calc.depositPaid)}</strong> security deposit or deliver a compliant itemized statement with receipts within <strong>{calc.deadlineDays} days</strong>.
        </p>
        <p className="text-sm leading-relaxed">
          To date, <strong>{fmt(calc.principalClaim)}</strong> remains wrongfully withheld{calc.daysOverdue > 0 ? ` (${calc.daysOverdue} days past the statutory deadline)` : ''}. Under {calc.stateName} law, bad-faith retention or failure to substantiate ordinary wear-and-tear deductions entitles me to recover the <strong>{fmt(calc.principalClaim)}</strong> principal plus <strong>{fmt(calc.statutoryDamages)}</strong> in statutory damages ({calc.penaltyMultiplier}x), for a total Small Claims demand of <strong>{fmt(calc.totalClaim)}</strong> (Small Claims jurisdictional limit: {fmt(calc.smallClaimsLimitUsd)}).
        </p>
        <p className="text-sm leading-relaxed">
          <strong>DEMAND FOR CURE:</strong> Please remit <strong>{fmt(calc.principalClaim)}</strong> payable to <strong>{tenantName}</strong> within seven (7) calendar days of receipt of this notice. If payment is not received, I will file a Small Claims action for the full statutory recovery of <strong>{fmt(calc.totalClaim)}</strong> plus court costs without further notice.
        </p>
        <div className="pt-6 text-sm space-y-2">
          <div>Sincerely,</div>
          <div className="pt-4 font-bold">{tenantName}</div>
        </div>
      </article>
    </div>
  );
}
