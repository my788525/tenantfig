'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { StateStatute } from '@/data/tenant_statutes_2026';

interface Props {
  jurisdictions: StateStatute[];
  top10: StateStatute[];
  reportUrl: string;
}

type FilterMode = 'all' | 'treble' | 'rentcap' | 'atty' | 'nomitigation' | 'fwdtrigger';
type SortMode = 'name-asc' | 'undisp-asc' | 'claims-desc' | 'penalty-desc';

export default function TenantRightsIndexClient({ jurisdictions, top10, reportUrl }: Props) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [sort, setSort] = useState<SortMode>('undisp-asc');
  const [embedCopied, setEmbedCopied] = useState(false);
  const [citeCopied, setCiteCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = jurisdictions.filter((s) => {
      const matchesQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.statuteCitation.toLowerCase().includes(q);
      if (!matchesQuery) return false;

      if (filter === 'treble') return s.penaltyMultiplier >= 3;
      if (filter === 'rentcap') return s.statewideRentCap;
      if (filter === 'atty') return s.attorneyFeesAllowed;
      if (filter === 'nomitigation') return s.mitigationDuty === 'Limited / None';
      if (filter === 'fwdtrigger') return s.forwardingAddressTrigger;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === 'undisp-asc') return a.undisputedReturnDays - b.undisputedReturnDays || a.name.localeCompare(b.name);
      if (sort === 'claims-desc') return b.smallClaimsLimitUsd - a.smallClaimsLimitUsd || a.name.localeCompare(b.name);
      if (sort === 'penalty-desc') return b.penaltyMultiplier - a.penaltyMultiplier || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
  }, [jurisdictions, query, filter, sort]);

  const handleExportCsv = () => {
    const headers = [
      'Jurisdiction',
      'Code',
      'Statute Citation',
      'Undisputed Return (Days)',
      'Itemized Notice (Days)',
      'Forwarding Address Trigger',
      'Penalty Multiplier',
      'Fixed Penalty (USD)',
      'Attorney Fees Allowed',
      'Small Claims Cap (USD)',
      'Statewide Rent Cap',
      'Mitigation Duty',
    ];
    const esc = (v: string | number | boolean) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = filtered.map((s) =>
      [
        s.name,
        s.code,
        s.statuteCitation,
        s.undisputedReturnDays,
        s.itemizedReturnDays,
        s.forwardingAddressTrigger ? 'Yes' : 'No',
        `${s.penaltyMultiplier}x`,
        s.fixedPenaltyUsd,
        s.attorneyFeesAllowed ? 'Yes' : 'No',
        s.smallClaimsLimitUsd,
        s.statewideRentCap ? 'Yes' : 'No',
        s.mitigationDuty,
      ]
        .map(esc)
        .join(',')
    );
    const csv = [headers.map(esc).join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '2026-us-50-state-tenant-rights-and-notice-index.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyEmbed = async () => {
    const snippet = `<figure style="font-family:system-ui,sans-serif;border:1px solid #dbe3ed;border-radius:12px;padding:16px;max-width:720px;background:#fff;">
  <figcaption style="font-weight:700;font-size:15px;color:#0f2747;margin-bottom:8px;">2026 U.S. Top-10 State Tenant Return Clocks &amp; Small Claims Recovery Caps</figcaption>
  <iframe src="${reportUrl}#top10-chart" title="2026 U.S. Tenant Rights & Notice Index Chart" width="100%" height="420" style="border:0;" loading="lazy"></iframe>
  <p style="font-size:12px;color:#475569;margin-top:8px;">Source: <a href="${reportUrl}" target="_blank" rel="noopener">TenantFig 2026–2027 U.S. 50-State Tenant Rights &amp; Notice Index</a></p>
</figure>`;
    try {
      await navigator.clipboard.writeText(snippet);
      setEmbedCopied(true);
      setTimeout(() => setEmbedCopied(false), 2500);
    } catch {
      setEmbedCopied(false);
    }
  };

  const handleCopyCitation = async () => {
    const citation = `TenantFig Statutory Research Desk. (2026). 2026–2027 U.S. 50-State Tenant Rights & Notice Index (51 Jurisdictions). TenantFig. ${reportUrl}`;
    try {
      await navigator.clipboard.writeText(citation);
      setCiteCopied(true);
      setTimeout(() => setCiteCopied(false), 2500);
    } catch {
      setCiteCopied(false);
    }
  };

  const maxClaims = 25000;

  return (
    <div className="space-y-10">
      {/* Embeddable Top-10 Comparison Chart */}
      <section
        id="top10-chart"
        className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 md:p-8"
        aria-labelledby="top10-chart-heading"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
              EMBEDDABLE BENCHMARK CHART · TOP 10 RENTAL JURISDICTIONS
            </div>
            <h2 id="top10-chart-heading" className="mt-1 text-xl md:text-2xl font-extrabold text-[#0f2747]">
              Top-10 State Small Claims Recovery Caps vs. Return Deadlines (2026)
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Comparing court venue ceilings ($3,500–$20,000 across Top-10 states) alongside statutory itemized notice windows and fee-shifting eligibility.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmbed}
              className="px-3.5 py-2 text-xs font-bold rounded-xl border border-slate-300 bg-white text-[#0f2747] hover:bg-slate-50 transition cursor-pointer"
            >
              {embedCopied ? 'Copied Embed HTML!' : '<Embed This Chart>'}
            </button>
            <button
              type="button"
              onClick={handleCopyCitation}
              className="px-3.5 py-2 text-xs font-bold rounded-xl bg-[#0f2747] text-white hover:bg-[#1a3b68] transition cursor-pointer"
            >
              {citeCopied ? 'Copied Citation!' : 'Cite Report'}
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-3" role="img" aria-label="Horizontal bar chart comparing Small Claims limits and return deadlines for Top 10 states">
          {top10.map((s) => {
            const pct = Math.min(100, Math.round((s.smallClaimsLimitUsd / maxClaims) * 100));
            return (
              <div key={s.code} className="grid grid-cols-12 items-center gap-3 text-xs sm:text-sm">
                <div className="col-span-4 sm:col-span-3 font-bold text-[#0f2747] truncate">
                  {s.name} ({s.code})
                </div>
                <div className="col-span-5 sm:col-span-6">
                  <div className="w-full bg-slate-100 rounded-full h-5 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${s.penaltyMultiplier >= 3 ? 'bg-[#c8a24a]' : 'bg-[#0f2747]'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 text-right flex items-center justify-end gap-2 tabular-nums">
                  <span className="font-mono font-bold text-slate-900">${s.smallClaimsLimitUsd.toLocaleString()}</span>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-semibold">
                    {s.itemizedReturnDays}d · {s.penaltyMultiplier}x
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Bar scale: $0 to $25,000 (national Small Claims ceiling in dataset).</span>
          <span>Gold = 3x Treble Damages Tier · Navy = 1x–2x Statutory Tier</span>
        </div>
      </section>

      {/* 51-Jurisdiction Interactive Table */}
      <section
        id="jurisdiction-index"
        className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
        aria-labelledby="table-heading"
      >
        <div className="p-6 md:p-8 border-b border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
                COMPLETE STATUTORY INDEX · 51 JURISDICTIONS
              </div>
              <h2 id="table-heading" className="mt-1 text-xl md:text-2xl font-extrabold text-[#0f2747]">
                Searchable 51-Jurisdiction Tenant Rights, Notice &amp; Mitigation Table
              </h2>
            </div>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer shrink-0"
            >
              Export Filtered CSV ({filtered.length} rows)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5">
              <label htmlFor="tenant-search" className="sr-only">Search state, code, or statute</label>
              <input
                id="tenant-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search state, code (e.g. CA), or statute..."
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
              />
            </div>
            <div className="md:col-span-4">
              <label htmlFor="tenant-filter" className="sr-only">Filter jurisdictions</label>
              <select
                id="tenant-filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value as FilterMode)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
              >
                <option value="all">All 51 Jurisdictions</option>
                <option value="treble">3x Treble Penalty Tier (10)</option>
                <option value="rentcap">Statewide Rent Cap Enacted (5)</option>
                <option value="atty">Attorney Fee Shifting Allowed (33)</option>
                <option value="nomitigation">No / Limited Mitigation Duty (6)</option>
                <option value="fwdtrigger">Forwarding Address Trigger Required</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <label htmlFor="tenant-sort" className="sr-only">Sort jurisdictions</label>
              <select
                id="tenant-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
              >
                <option value="undisp-asc">Sort: Shortest Return Clock</option>
                <option value="penalty-desc">Sort: Highest Penalty Multiplier</option>
                <option value="claims-desc">Sort: Highest Small Claims Cap</option>
                <option value="name-asc">Sort: State A–Z</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0f2747] text-white text-[11px] font-mono uppercase tracking-wider">
                <th scope="col" className="px-4 py-3">Jurisdiction</th>
                <th scope="col" className="px-4 py-3">Undisputed / Itemized</th>
                <th scope="col" className="px-4 py-3">Penalty</th>
                <th scope="col" className="px-4 py-3">Atty Fees</th>
                <th scope="col" className="px-4 py-3">Rent Cap</th>
                <th scope="col" className="px-4 py-3">Mitigation</th>
                <th scope="col" className="px-4 py-3">Small Claims</th>
                <th scope="col" className="px-4 py-3">Statute</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 tabular-nums">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-slate-500">
                    No jurisdictions match the current filter criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((s) => (
                  <tr key={s.code} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-[#0f2747] whitespace-nowrap">
                      <Link href={`/states/${s.slug}/`} className="hover:underline">
                        {s.name} ({s.code})
                      </Link>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-slate-800">
                      {s.undisputedReturnDays}d / {s.itemizedReturnDays}d
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-semibold text-emerald-700">
                      {s.penaltyMultiplier}x{s.fixedPenaltyUsd > 0 ? ` + $${s.fixedPenaltyUsd}` : ''}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {s.attorneyFeesAllowed ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-xs font-semibold">Yes</span>
                      ) : (
                        <span className="text-slate-400 text-xs">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {s.statewideRentCap ? (
                        <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-xs font-semibold">Yes</span>
                      ) : (
                        <span className="text-slate-400 text-xs">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-700">{s.mitigationDuty}</td>
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-slate-800">
                      ${s.smallClaimsLimitUsd.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap">{s.statuteCitation}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
