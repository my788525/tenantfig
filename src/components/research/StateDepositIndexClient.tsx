'use client';

import React, { useMemo, useState } from 'react';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';

export default function StateDepositIndexClient() {
  const [sortBy, setSortBy] = useState<'deadline' | 'multiplier' | 'limit' | 'name'>('deadline');
  const [search, setSearch] = useState('');

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = TENANT_STATUTES_2026.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.statuteCitation.toLowerCase().includes(q)
    );
    return [...filtered].sort((a, b) => {
      if (sortBy === 'deadline') return a.itemizedReturnDays - b.itemizedReturnDays || a.name.localeCompare(b.name);
      if (sortBy === 'multiplier') return b.penaltyMultiplier - a.penaltyMultiplier || a.itemizedReturnDays - b.itemizedReturnDays;
      if (sortBy === 'limit') return b.smallClaimsLimitUsd - a.smallClaimsLimitUsd;
      return a.name.localeCompare(b.name);
    });
  }, [sortBy, search]);

  const downloadCsv = () => {
    const headers = [
      'State',
      'Code',
      'Statute Citation',
      'Undisputed Return (Days)',
      'Itemized Return (Days)',
      'Penalty Multiplier',
      'Attorney Fees Allowed',
      'Small Claims Limit (USD)',
      'Deposit Cap / Interest Note',
      'Official Gov URL',
    ];
    const csvRows = [
      headers.join(','),
      ...rows.map((r) =>
        [
          `"${r.name}"`,
          r.code,
          `"${r.statuteCitation}"`,
          r.undisputedReturnDays,
          r.itemizedReturnDays,
          `${r.penaltyMultiplier}x${r.penaltyAdditive ? ' (Additive)' : ''}`,
          r.attorneyFeesAllowed ? 'Yes' : 'No',
          r.smallClaimsLimitUsd,
          `"${r.depositCapNote.replace(/"/g, '""')}"`,
          `"${r.officialGovUrl}"`,
        ].join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '2026-2027-50-state-security-deposit-index.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter state or statute..."
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'deadline' | 'multiplier' | 'limit' | 'name')}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800"
          >
            <option value="deadline">Sort: Shortest Return Deadline (14d → 60d)</option>
            <option value="multiplier">Sort: Highest Penalty Multiplier (3x → 1x)</option>
            <option value="limit">Sort: Highest Small Claims Limit</option>
            <option value="name">Sort: Alphabetical (A–Z)</option>
          </select>
        </div>
        <button
          type="button"
          onClick={downloadCsv}
          className="inline-flex items-center gap-2 rounded-xl bg-[#059669] hover:bg-emerald-600 text-white px-4 py-2 text-xs font-black transition cursor-pointer shadow-sm"
        >
          ↓ Download 50-State Dataset (.CSV)
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead className="bg-[#0f2747] text-white">
            <tr>
              <th className="p-3 font-bold">State</th>
              <th className="p-3 font-bold">Statute</th>
              <th className="p-3 font-bold">Return Deadline</th>
              <th className="p-3 font-bold">Multiplier</th>
              <th className="p-3 font-bold">Small Claims Cap</th>
              <th className="p-3 font-bold">Deposit Cap &amp; Interest</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((s) => (
              <tr key={s.code} className="hover:bg-slate-50">
                <td className="p-3 font-bold text-[#0f2747]">
                  <a href={`/states/${s.slug}/`} className="hover:underline">
                    {s.name} ({s.code})
                  </a>
                </td>
                <td className="p-3 font-mono text-xs text-slate-600">{s.statuteCitation}</td>
                <td className="p-3 font-semibold tabular-nums">
                  {s.undisputedReturnDays === s.itemizedReturnDays
                    ? `${s.itemizedReturnDays} days`
                    : `${s.undisputedReturnDays}d / ${s.itemizedReturnDays}d`}
                </td>
                <td className="p-3 font-bold text-emerald-700 tabular-nums">
                  {s.penaltyMultiplier}x{s.penaltyAdditive ? ' (Additive)' : ''}
                  {s.attorneyFeesAllowed ? ' + Fees' : ''}
                </td>
                <td className="p-3 tabular-nums font-semibold">
                  ${s.smallClaimsLimitUsd.toLocaleString('en-US')}
                </td>
                <td className="p-3 text-xs text-slate-600 max-w-xs">{s.depositCapNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
