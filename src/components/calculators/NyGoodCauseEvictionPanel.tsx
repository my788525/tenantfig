'use client';

import React, { useMemo, useState } from 'react';

function fmtUsd(n: number): string {
  return n.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function NyGoodCauseEvictionPanel() {
  const [monthlyRent, setMonthlyRent] = useState('3300');
  const [cpiPct, setCpiPct] = useState('3.45');
  const [landlordUnits, setLandlordUnits] = useState('15');
  const [yearBuilt, setYearBuilt] = useState('1985');

  const result = useMemo(() => {
    const rent = Math.max(0, Number(monthlyRent) || 0);
    const cpi = Math.max(0, Number(cpiPct) || 0);
    const units = Math.max(0, Math.floor(Number(landlordUnits) || 0));
    const built = Math.floor(Number(yearBuilt) || 0);

    const capPct = Math.min(cpi + 5, 10);
    const maxIncrease = rent * (capPct / 100);
    const maxNewRent = rent + maxIncrease;

    const reasons: string[] = [];
    if (units <= 10) {
      reasons.push(
        `Small-landlord exemption may apply (portfolio is ${units} NY unit${units === 1 ? '' : 's'}, threshold is ≤10 units).`
      );
    }
    if (built >= 2009) {
      reasons.push(
        `New-construction exemption may apply (built in ${built}; NY RPL Art. 6-A exempts buildings granted a Certificate of Occupancy on or after Jan 1, 2009 for 30 years).`
      );
    }

    return {
      capPct,
      maxIncrease,
      maxNewRent,
      isLikelyExempt: reasons.length > 0,
      reasons,
    };
  }, [monthlyRent, cpiPct, landlordUnits, yearBuilt]);

  return (
    <section
      id="ny-good-cause-eviction"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5 no-print"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
            PRESET MODULE · NY REAL PROPERTY LAW ART. 6-A
          </div>
          <h2 className="text-xl font-extrabold text-[#0f2747] mt-1">
            NY Good Cause Eviction (2026–2027) Cap &amp; Exemption Checker
          </h2>
        </div>
        <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
          MIN(CPI + 5%, 10%)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label className="block text-xs font-semibold text-slate-700">
          Current Monthly Rent ($)
          <input
            type="number"
            min="0"
            step="50"
            value={monthlyRent}
            onChange={(e) => setMonthlyRent(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-[#0f2747] focus:outline-none focus:ring-2 focus:ring-[#0f2747]/20"
          />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Applicable Regional CPI (%)
          <input
            type="number"
            min="0"
            max="20"
            step="0.05"
            value={cpiPct}
            onChange={(e) => setCpiPct(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-[#0f2747] focus:outline-none focus:ring-2 focus:ring-[#0f2747]/20"
          />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Landlord NY Unit Count
          <input
            type="number"
            min="1"
            step="1"
            value={landlordUnits}
            onChange={(e) => setLandlordUnits(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-[#0f2747] focus:outline-none focus:ring-2 focus:ring-[#0f2747]/20"
          />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Building Year Built / CO Year
          <input
            type="number"
            min="1850"
            max="2027"
            step="1"
            value={yearBuilt}
            onChange={(e) => setYearBuilt(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 tabular-nums focus:border-[#0f2747] focus:outline-none focus:ring-2 focus:ring-[#0f2747]/20"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="text-xs font-medium text-slate-600">Local Rent Standard Cap</div>
          <div className="mt-1 text-2xl font-extrabold text-[#0f2747] tabular-nums">
            {result.capPct.toFixed(2)}%
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            Lower of CPI + 5% or 10.00%
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="text-xs font-medium text-slate-600">Max Presumptive Increase</div>
          <div className="mt-1 text-2xl font-extrabold text-emerald-700 tabular-nums">
            +{fmtUsd(result.maxIncrease)}/mo
          </div>
          <div className="text-xs text-slate-500 mt-0.5">
            New ceiling: {fmtUsd(result.maxNewRent)}/mo
          </div>
        </div>
        <div
          className={`rounded-xl border p-4 ${
            result.isLikelyExempt
              ? 'border-amber-200 bg-amber-50'
              : 'border-emerald-200 bg-emerald-50'
          }`}
        >
          <div className="text-xs font-medium text-slate-700">Coverage Status</div>
          <div
            className={`mt-1 text-base font-extrabold ${
              result.isLikelyExempt ? 'text-amber-900' : 'text-emerald-900'
            }`}
          >
            {result.isLikelyExempt ? 'Potential Exemption Flagged' : 'Likely Covered (Subject to Notice)'}
          </div>
          <div className="text-xs text-slate-700 mt-1">
            {result.isLikelyExempt
              ? result.reasons[0]
              : 'Exceeds small-landlord threshold and predates 2009 CO cutoff.'}
          </div>
        </div>
      </div>

      {result.reasons.length > 1 && (
        <ul className="list-disc pl-5 text-xs text-amber-900 space-y-1">
          {result.reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      )}

      <p className="text-xs text-slate-500 leading-relaxed">
        <strong>Disclaimer:</strong> Informational estimate under NY Real Property Law Article 6-A
        (Good Cause Eviction). Municipalities outside NYC must opt in and may modify unit-count or
        luxury-rent thresholds. Other statutory exemptions (rent-stabilized, co-op/condo, owner-occupied
        ≤10 units) may apply; verify with NY HCR or local legal aid.
      </p>
    </section>
  );
}
