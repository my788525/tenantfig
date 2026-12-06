'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { TENANT_STATUTES_2026, type StateStatute } from '@/data/tenant_statutes_2026';

const TOP_15_CODES = [
  'CA', 'NY', 'TX', 'FL', 'IL',
  'WA', 'GA', 'MA', 'NJ', 'PA',
  'CO', 'AZ', 'VA', 'NC', 'OH'
] as const;

type TierFilter = 'all' | '14d' | '21d' | '30d' | '45plus' | 'treble';

function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return '';
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '—';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return '—';
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function diffDaysFromToday(targetIso: string, todayIso: string): number | null {
  if (!targetIso || !todayIso) return null;
  const [ty, tm, td] = targetIso.split('-').map(Number);
  const [cy, cm, cd] = todayIso.split('-').map(Number);
  if (!ty || !tm || !td || !cy || !cm || !cd) return null;
  const targetMs = Date.UTC(ty, tm - 1, td);
  const currentMs = Date.UTC(cy, cm - 1, cd);
  return Math.round((targetMs - currentMs) / 86400000);
}

function formatPenaltyBadge(s: StateStatute): string {
  const parts: string[] = [];
  if (s.penaltyMultiplier > 1) {
    parts.push(`${s.penaltyMultiplier}x`);
  } else {
    parts.push('1x + Costs');
  }
  if (s.fixedPenaltyUsd > 0) {
    parts.push(`+$${s.fixedPenaltyUsd}`);
  }
  if (s.attorneyFeesAllowed) {
    parts.push('+ Fees');
  }
  return parts.join(' ');
}

export default function DepositStateLookupTimeline() {
  const [selectedCode, setSelectedCode] = useState<string>('CA');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  const [moveOutDate, setMoveOutDate] = useState<string>('2026-10-01');
  const [todayIso, setTodayIso] = useState<string>('2026-10-15');

  useEffect(() => {
    const now = new Date();
    const localIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')}`;
    setTodayIso(localIso);
    // Default move-out date to 14 days ago so users immediately see an active statutory timeline
    setMoveOutDate(addDaysIso(localIso, -14));
  }, []);

  const selectedState = useMemo(
    () => TENANT_STATUTES_2026.find((s) => s.code === selectedCode) ?? TENANT_STATUTES_2026[0],
    [selectedCode]
  );

  const top15States = useMemo(
    () =>
      TOP_15_CODES.map((code) => TENANT_STATUTES_2026.find((s) => s.code === code)).filter(
        (s): s is StateStatute => Boolean(s)
      ),
    []
  );

  const filteredStates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TENANT_STATUTES_2026.filter((s) => {
      if (q) {
        const matchesQuery =
          s.name.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.statuteCitation.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      switch (tierFilter) {
        case '14d':
          return s.itemizedReturnDays <= 15;
        case '21d':
          return s.itemizedReturnDays > 15 && s.itemizedReturnDays <= 21;
        case '30d':
          return s.itemizedReturnDays > 21 && s.itemizedReturnDays <= 31;
        case '45plus':
          return s.itemizedReturnDays >= 45;
        case 'treble':
          return s.penaltyMultiplier >= 3;
        default:
          return true;
      }
    });
  }, [searchQuery, tierFilter]);

  const timeline = useMemo(() => {
    const deadlineIso = addDaysIso(moveOutDate, selectedState.itemizedReturnDays);
    const undisputedIso =
      selectedState.undisputedReturnDays < selectedState.itemizedReturnDays
        ? addDaysIso(moveOutDate, selectedState.undisputedReturnDays)
        : null;
    const cureStartIso = addDaysIso(deadlineIso, 1);
    const cureEndIso = addDaysIso(deadlineIso, 10);
    const filingReadyIso = addDaysIso(deadlineIso, 11);
    const daysUntilDeadline = diffDaysFromToday(deadlineIso, todayIso);
    return {
      deadlineIso,
      undisputedIso,
      cureStartIso,
      cureEndIso,
      filingReadyIso,
      daysUntilDeadline
    };
  }, [moveOutDate, selectedState, todayIso]);

  const deadlineStatusBadge = useMemo(() => {
    const d = timeline.daysUntilDeadline;
    if (d === null) return null;
    if (d < 0) {
      return {
        text: `${Math.abs(d)} day${Math.abs(d) === 1 ? '' : 's'} OVERDUE`,
        cls: 'bg-rose-100 text-rose-800 border-rose-200'
      };
    }
    if (d === 0) {
      return {
        text: 'DEADLINE IS TODAY',
        cls: 'bg-amber-100 text-amber-900 border-amber-300'
      };
    }
    return {
      text: `${d} day${d === 1 ? '' : 's'} remaining`,
      cls: 'bg-emerald-100 text-emerald-800 border-emerald-200'
    };
  }, [timeline.daysUntilDeadline]);

  return (
    <section
      id="state-lookup-timeline"
      className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden scroll-mt-20"
      aria-labelledby="lookup-timeline-heading"
    >
      {/* Header */}
      <div className="bg-[#0f2747] text-white px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#e2be68] font-bold">
            INTERACTIVE 51-JURISDICTION STATUTORY LOOKUP &amp; COUNTDOWN
          </div>
          <h2 id="lookup-timeline-heading" className="mt-1 text-xl sm:text-2xl font-extrabold">
            State Return Deadline Matrix &amp; Move-Out Action Timeline
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-3xl">
            Filter all 50 states + D.C. for statutory return windows and 2x/3x bad-faith penalties, then pick your move-out date to map your exact demand and Small Claims dates.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="#matrix-offer"
            className="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-emerald-600 text-white text-xs font-bold transition shadow-sm"
          >
            Get {selectedState.code} Demand Letter Kit ↓
          </a>
          <Link
            href={`/toolkits/?state=${selectedState.code}`}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition"
          >
            Open {selectedState.name} Toolkit →
          </Link>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Part 1: Quick-Pick Top 15 States + Search & Tier Filters */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#c8a24a] font-bold">
                1. SELECT JURISDICTION (TOP 15 KEY MARKETS OR SEARCH ALL 51)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter state or statute (e.g. CA, Texas, 1950.5)..."
                aria-label="Filter states by name, code, or statute"
                className="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
              />
            </div>
          </div>

          {/* Top 15 Key State Pills */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick-select top 15 states">
            {top15States.map((s) => {
              const active = s.code === selectedState.code;
              return (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setSelectedCode(s.code)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                    active
                      ? 'bg-[#0f2747] text-white border-[#0f2747] shadow-sm'
                      : 'bg-slate-50 text-[#0f2747] border-slate-200 hover:border-[#0f2747] hover:bg-slate-100'
                  }`}
                >
                  {s.code} · {s.itemizedReturnDays}d
                </button>
              );
            })}
          </div>

          {/* Tier Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-mono text-slate-500 uppercase mr-1">Filter Window:</span>
            {(
              [
                ['all', `All (${TENANT_STATUTES_2026.length})`],
                ['14d', '14–15d Strict'],
                ['21d', '21d Fast'],
                ['30d', '30d Standard'],
                ['45plus', '45–60d Extended'],
                ['treble', '3x Treble Penalty']
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTierFilter(key)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${
                  tierFilter === key
                    ? 'bg-[#059669] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Active State Statutory Spotlight + Contextual CTA */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#0f2747] text-white text-[11px] font-mono font-bold">
                  {selectedState.code}
                </span>
                <h3 className="text-lg font-extrabold text-[#0f2747]">
                  {selectedState.name} Statutory Deposit Profile
                </h3>
                <span className="text-xs font-mono text-slate-500">
                  {selectedState.statuteCitation}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700">
                {selectedState.keyExecutiveTakeaway}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                href={`/toolkits/?state=${selectedState.code}`}
                className="px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm whitespace-nowrap"
              >
                Get {selectedState.code} Demand Letter Kit →
              </Link>
              <Link
                href={`/states/${selectedState.slug}/`}
                className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[#0f2747] text-[#0f2747] text-xs font-bold transition whitespace-nowrap"
              >
                {selectedState.code} Statute Page
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-white border border-slate-200 rounded-xl p-3">
              <div className="text-[10px] font-mono uppercase text-slate-500">Itemized Return</div>
              <div className="mt-0.5 text-lg font-extrabold text-[#0f2747] tabular-nums">
                {selectedState.itemizedReturnDays} Days
              </div>
              <div className="text-[11px] text-slate-500">
                {selectedState.undisputedReturnDays < selectedState.itemizedReturnDays
                  ? `${selectedState.undisputedReturnDays}d if undisputed`
                  : 'Same for undisputed'}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3">
              <div className="text-[10px] font-mono uppercase text-slate-500">Bad-Faith Penalty</div>
              <div className="mt-0.5 text-lg font-extrabold text-[#059669] tabular-nums">
                {formatPenaltyBadge(selectedState)}
              </div>
              <div className="text-[11px] text-slate-500 line-clamp-1" title={selectedState.penaltySummary}>
                {selectedState.attorneyFeesAllowed ? 'Attorney fees recoverable' : 'Statutory multiplier'}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3">
              <div className="text-[10px] font-mono uppercase text-slate-500">Forwarding Trigger</div>
              <div className="mt-0.5 text-sm font-extrabold text-[#0f2747]">
                {selectedState.forwardingAddressTrigger ? 'Required to Start Clock' : 'Not Required'}
              </div>
              <div className="text-[11px] text-slate-500 line-clamp-1" title={selectedState.forwardingAddressNote}>
                {selectedState.forwardingAddressTrigger ? 'Send via Certified Mail' : 'Runs from move-out'}
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-3">
              <div className="text-[10px] font-mono uppercase text-slate-500">Small Claims Cap</div>
              <div className="mt-0.5 text-lg font-extrabold text-[#0f2747] tabular-nums">
                ${selectedState.smallClaimsLimitUsd.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-500 tabular-nums">
                Est. filing fee ~${selectedState.smallClaimsFilingFeeEstUsd}
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Move-Out Statutory Countdown Timeline (#3) */}
        <div className="border-t border-slate-200 pt-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#c8a24a] font-bold">
                2. MOVE-OUT STATUTORY COUNTDOWN TIMELINE
              </div>
              <h3 className="mt-1 text-lg font-extrabold text-[#0f2747]">
                3-Step Action Calendar for {selectedState.name}
              </h3>
              <p className="text-xs text-slate-600">
                Enter your move-out / key-surrender date to generate your statutory deadline, cure demand window, and Small Claims filing date.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex flex-col gap-1 text-[11px] font-mono uppercase text-slate-600">
                State
                <select
                  value={selectedState.code}
                  onChange={(e) => setSelectedCode(e.target.value)}
                  aria-label="Select state for move-out countdown"
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-sans font-bold text-[#0f2747] focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
                >
                  {TENANT_STATUTES_2026.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.name} ({s.code}) — {s.itemizedReturnDays}d
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1 text-[11px] font-mono uppercase text-slate-600">
                Move-Out Date
                <input
                  type="date"
                  value={moveOutDate}
                  onChange={(e) => setMoveOutDate(e.target.value || todayIso)}
                  aria-label="Move-out date"
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-sans font-bold text-[#0f2747] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f2747]"
                />
              </label>
            </div>
          </div>

          {/* 3-Step Visual Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Step 1: Deadline Day */}
            <div className="relative bg-white border-2 border-[#0f2747] rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase font-bold text-[#0f2747]">
                  STEP 1 · DEADLINE DAY
                </span>
                {deadlineStatusBadge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${deadlineStatusBadge.cls}`}
                  >
                    {deadlineStatusBadge.text}
                  </span>
                )}
              </div>
              <div className="text-xl font-extrabold text-[#0f2747] tabular-nums">
                {formatReadableDate(timeline.deadlineIso)}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Day {selectedState.itemizedReturnDays} under <span className="font-mono">{selectedState.statuteCitation}</span>. Landlord must postmark full refund or itemized deductions.
                {timeline.undisputedIso && (
                  <> Undisputed portion due earlier by <strong>{formatReadableDate(timeline.undisputedIso)}</strong> ({selectedState.undisputedReturnDays}d).</>
                )}
              </p>
              {selectedState.forwardingAddressTrigger && (
                <div className="text-[11px] bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-2.5 py-1.5 font-medium">
                  Clock trigger: Deliver forwarding address in writing on move-out day.
                </div>
              )}
            </div>

            {/* Step 2: Cure Demand Window */}
            <div className="relative bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase font-bold text-[#c8a24a]">
                  STEP 2 · CURE DEMAND WINDOW
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-mono font-bold">
                  10-DAY CURE
                </span>
              </div>
              <div className="text-lg font-extrabold text-[#0f2747] tabular-nums">
                {formatReadableDate(timeline.cureStartIso)} – {formatReadableDate(timeline.cureEndIso)}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Send your USPS Certified Mail Statutory Demand Letter citing{' '}
                <strong className="text-[#059669]">{formatPenaltyBadge(selectedState)}</strong> bad-faith exposure. Give landlord 10 days to cure before court filing.
              </p>
              <a
                href="#matrix-offer"
                className="inline-block text-xs font-bold text-[#059669] hover:underline"
              >
                Download {selectedState.code} Certified Demand Template ↓
              </a>
            </div>

            {/* Step 3: Small Claims Filing Ready */}
            <div className="relative bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase font-bold text-[#059669]">
                  STEP 3 · SMALL CLAIMS READY
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-mono font-bold">
                  CAP ${selectedState.smallClaimsLimitUsd.toLocaleString()}
                </span>
              </div>
              <div className="text-xl font-extrabold text-[#0f2747] tabular-nums">
                {formatReadableDate(timeline.filingReadyIso)}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                If unpaid after the cure window, file in {selectedState.name} Small Claims Court (est. filing fee ~${selectedState.smallClaimsFilingFeeEstUsd}) with Certified Mail receipt &amp; move-out photos.
              </p>
              <Link
                href="/calculators/security-deposit-penalty/"
                className="inline-block text-xs font-bold text-[#0f2747] hover:text-[#059669] hover:underline"
              >
                Compute exact penalty dollar claim →
              </Link>
            </div>
          </div>
        </div>

        {/* Part 3: Filterable 51-State Comparison Table */}
        <div className="border-t border-slate-200 pt-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
              3. STATUTORY COMPARISON MATRIX ({filteredStates.length} OF {TENANT_STATUTES_2026.length} JURISDICTIONS SHOWN — CLICK ROW TO INSPECT)
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-[#0f2747] text-white font-mono uppercase text-[11px] z-10">
                <tr>
                  <th className="px-3 py-2.5">State</th>
                  <th className="px-3 py-2.5">Undisputed</th>
                  <th className="px-3 py-2.5">Itemized</th>
                  <th className="px-3 py-2.5">Statutory Penalty</th>
                  <th className="px-3 py-2.5">Forwarding Trigger</th>
                  <th className="px-3 py-2.5">Small Claims Cap</th>
                  <th className="px-3 py-2.5">Statute</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStates.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-6 text-center text-slate-500">
                      No jurisdictions match &ldquo;{searchQuery}&rdquo; with the selected filter.
                    </td>
                  </tr>
                ) : (
                  filteredStates.map((s) => {
                    const isSelected = s.code === selectedState.code;
                    return (
                      <tr
                        key={s.code}
                        onClick={() => setSelectedCode(s.code)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-emerald-50/80 font-semibold' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="px-3 py-2.5 font-bold text-[#0f2747] whitespace-nowrap">
                          {s.name} ({s.code})
                        </td>
                        <td className="px-3 py-2.5 tabular-nums text-slate-700 whitespace-nowrap">
                          {s.undisputedReturnDays}d
                        </td>
                        <td className="px-3 py-2.5 tabular-nums font-bold text-[#0f2747] whitespace-nowrap">
                          {s.itemizedReturnDays}d
                        </td>
                        <td className="px-3 py-2.5 font-mono font-bold text-[#059669] whitespace-nowrap">
                          {formatPenaltyBadge(s)}
                        </td>
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              s.forwardingAddressTrigger
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {s.forwardingAddressTrigger ? 'Required' : 'No'}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 tabular-nums text-slate-700 whitespace-nowrap">
                          ${s.smallClaimsLimitUsd.toLocaleString()}
                        </td>
                        <td className="px-3 py-2.5 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                          {s.statuteCitation}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
