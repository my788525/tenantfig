'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { StateStatute } from '@/data/tenant_statutes_2026';

interface Props {
  statutes: StateStatute[];
}

export default function SmallClaimsLimitsTable({ statutes }: Props) {
  const [query, setQuery] = useState('');
  const [multFilter, setMultFilter] = useState<'all' | '2x' | '3x'>('all');
  const [feesOnly, setFeesOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return statutes.filter((s) => {
      const matchQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.statuteCitation.toLowerCase().includes(q);
      const matchM =
        multFilter === 'all' ||
        (multFilter === '2x' && s.penaltyMultiplier === 2) ||
        (multFilter === '3x' && s.penaltyMultiplier >= 3);
      const matchF = !feesOnly || s.attorneyFeesAllowed;
      return matchQ && matchM && matchF;
    });
  }, [statutes, query, multFilter, feesOnly]);

  function handleExportCsv() {
    const headers = [
      'State',
      'Code',
      'Small Claims Cap (USD)',
      'Est. Filing Fee (USD)',
      'Undisputed Return Days',
      'Itemized Return Days',
      'Penalty Multiplier',
      'Fixed Penalty (USD)',
      'Attorney Fee Shifting',
      'Statutory Citation'
    ];
    const esc = (v: string | number | boolean) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [
      headers.map(esc).join(','),
      ...statutes.map((s) =>
        [
          s.name,
          s.code,
          s.smallClaimsLimitUsd,
          s.smallClaimsFilingFeeEstUsd,
          s.undisputedReturnDays,
          s.itemizedReturnDays,
          `${s.penaltyMultiplier}x`,
          s.fixedPenaltyUsd,
          s.attorneyFeesAllowed ? 'Yes' : 'No',
          s.statuteCitation
        ]
          .map(esc)
          .join(',')
      )
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tenantfig-small-claims-limits-2026.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="p-5 md:p-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 flex-1 items-stretch sm:items-center">
          <div className="flex-1 min-w-[220px] max-w-md">
            <label htmlFor="tf-scl-search" className="sr-only">
              Search state, code, or statute
            </label>
            <input
              id="tf-scl-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search state, code (e.g. CA, NY), or statute..."
              className="w-full px-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
            />
          </div>
          <select
            aria-label="Filter by penalty multiplier"
            value={multFilter}
            onChange={(e) => setMultFilter(e.target.value as 'all' | '2x' | '3x')}
            className="px-4 py-2.5 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
          >
            <option value="all">All Multipliers (51)</option>
            <option value="2x">2x Statutory Damages</option>
            <option value="3x">3x+ Treble Damages</option>
          </select>
          <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-[#0f2747] cursor-pointer">
            <input
              type="checkbox"
              checked={feesOnly}
              onChange={(e) => setFeesOnly(e.target.checked)}
              className="rounded border-slate-300 text-[#059669] focus:ring-[#059669]"
            />
            Attorney Fee Shifting Only
          </label>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <span className="text-xs font-mono text-slate-600">
            Showing {filtered.length} of {statutes.length} jurisdictions
          </span>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2.5 rounded-xl bg-[#0f2747] hover:bg-[#1a3b68] text-white text-xs font-bold transition cursor-pointer"
          >
            Export CSV (51 States) ↓
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#0f2747] text-white text-[11px] font-mono uppercase tracking-wider">
              <th scope="col" className="px-4 py-3.5">State / Jurisdiction</th>
              <th scope="col" className="px-4 py-3.5">Small Claims Cap</th>
              <th scope="col" className="px-4 py-3.5">Undisputed / Itemized Days</th>
              <th scope="col" className="px-4 py-3.5">Penalty Multiplier</th>
              <th scope="col" className="px-4 py-3.5">Attorney Fee Shifting</th>
              <th scope="col" className="px-4 py-3.5">Primary Statute</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {filtered.map((s) => (
              <tr key={s.code} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 font-bold text-[#0f2747] whitespace-nowrap">
                  <Link href={`/states/${s.slug}/`} className="hover:text-[#059669] hover:underline">
                    {s.name} ({s.code})
                  </Link>
                </td>
                <td className="px-4 py-3 font-mono font-bold text-[#0f2747] whitespace-nowrap tabular-nums">
                  ${s.smallClaimsLimitUsd.toLocaleString()}
                  <span className="block text-[11px] font-normal text-slate-500">
                    ~${s.smallClaimsFilingFeeEstUsd} filing fee
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-700 whitespace-nowrap font-medium">
                  {s.undisputedReturnDays}d undisputed / {s.itemizedReturnDays}d itemized
                </td>
                <td className="px-4 py-3 font-mono font-bold text-[#059669] whitespace-nowrap">
                  {s.penaltyMultiplier}x{s.fixedPenaltyUsd ? ` + $${s.fixedPenaltyUsd}` : ''}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  {s.attorneyFeesAllowed ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      Yes (Fee Shifting)
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                      No / Costs Only
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-600">
                  {s.statuteCitation}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
