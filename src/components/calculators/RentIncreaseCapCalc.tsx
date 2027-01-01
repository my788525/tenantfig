'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { CITY_RENT_CAPS_2026 } from '@/data/city_rent_caps_2026';

interface SafmrEntry {
  a: string;
  f: [number, number, number, number, number];
}

interface SafmrShard {
  prefix: string;
  zips: Record<string, SafmrEntry>;
}

const BEDROOM_OPTIONS = ['0BR (Studio)', '1BR', '2BR', '3BR', '4BR'] as const;
import StatutoryBriefBox from '@/components/StatutoryBriefBox';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';
import { saveProPrefill } from '@/lib/proPrefill';

export default function RentIncreaseCapCalc() {
  const [mode, setMode] = useState<'quick' | 'pro'>('quick');
  const [citySlug, setCitySlug] = useState('new-york-city');
  const [currentRent, setCurrentRent] = useState(3300);
  const [proposedRent, setProposedRent] = useState(3680);
  const [localCpi, setLocalCpi] = useState(3.45);
  const [noticeDaysGiven, setNoticeDaysGiven] = useState(60);
  const [isCoveredUnit, setIsCoveredUnit] = useState(true);

  const safmrCacheRef = useRef<Map<string, SafmrShard>>(new Map());
  const [benchZip, setBenchZip] = useState('');
  const [benchBedrooms, setBenchBedrooms] = useState(2);
  const [benchStatus, setBenchStatus] = useState<'idle' | 'loading' | 'found' | 'missing' | 'error'>('idle');
  const [benchEntry, setBenchEntry] = useState<SafmrEntry | null>(null);

  const handleFetchSafmr = async () => {
    const clean = benchZip.trim();
    if (!/^\d{5}$/.test(clean)) {
      setBenchStatus('error');
      setBenchEntry(null);
      return;
    }
    setBenchStatus('loading');
    try {
      const prefix = clean.slice(0, 2);
      let shard = safmrCacheRef.current.get(prefix);
      if (!shard) {
        const res = await fetch(`https://voucherfig.com/data/safmr-2027/${prefix}.json`);
        if (!res.ok) {
          setBenchStatus('missing');
          setBenchEntry(null);
          return;
        }
        shard = (await res.json()) as SafmrShard;
        safmrCacheRef.current.set(prefix, shard);
      }
      const entry = shard.zips?.[clean];
      if (!entry) {
        setBenchStatus('missing');
        setBenchEntry(null);
        return;
      }
      setBenchEntry(entry);
      setBenchStatus('found');
    } catch {
      setBenchStatus('error');
      setBenchEntry(null);
    }
  };

  const benchComparison = useMemo(() => {
    if (!benchEntry) return null;
    const safmrRent = benchEntry.f[benchBedrooms];
    const diff = proposedRent - safmrRent;
    const pctDiff = safmrRent > 0 ? (diff / safmrRent) * 100 : 0;
    return { safmrRent, diff, pctDiff };
  }, [benchEntry, benchBedrooms, proposedRent]);

  const city = useMemo(
    () => CITY_RENT_CAPS_2026.find((c) => c.slug === citySlug) || CITY_RENT_CAPS_2026[0],
    [citySlug]
  );

  const applyPreset = (p: 'nyc' | 'la' | 'seattle') => {
    if (p === 'nyc') {
      setCitySlug('new-york-city');
      setCurrentRent(3300);
      setProposedRent(3680);
      setLocalCpi(3.45);
      setNoticeDaysGiven(60);
      setIsCoveredUnit(true);
    } else if (p === 'la') {
      setCitySlug('los-angeles');
      setCurrentRent(3200);
      setProposedRent(3520);
      setLocalCpi(3.2);
      setNoticeDaysGiven(30);
      setIsCoveredUnit(true);
    } else {
      setCitySlug('seattle');
      setCurrentRent(2950);
      setProposedRent(3300);
      setLocalCpi(3.1);
      setNoticeDaysGiven(60);
      setIsCoveredUnit(true);
    }
  };

  const results = useMemo(() => {
    const proposedIncreaseUsd = Math.max(0, proposedRent - currentRent);
    const proposedPct = currentRent > 0 ? (proposedIncreaseUsd / currentRent) * 100 : 0;

    let maxAllowedPct: number | null = null;
    if (isCoveredUnit && city.hasLocalRentCap && city.effectiveMaxCapPct !== null) {
      if (city.slug === 'new-york-city') {
        maxAllowedPct = Math.min(10, localCpi + 5);
      } else if (city.slug === 'san-diego') {
        maxAllowedPct = Math.min(10, 5 + localCpi);
      } else if (city.slug === 'portland' || city.slug === 'seattle') {
        maxAllowedPct = Math.min(10, 7 + localCpi);
      } else {
        maxAllowedPct = city.effectiveMaxCapPct;
      }
    }

    const maxLegalRent =
      maxAllowedPct !== null ? Math.round(currentRent * (1 + maxAllowedPct / 100)) : proposedRent;
    const monthlyExcess = Math.max(0, proposedRent - maxLegalRent);
    const annualOvercharge = monthlyExcess * 12;
    const noticeDefective = noticeDaysGiven < city.noticeDaysRequired;

    return {
      proposedIncreaseUsd,
      proposedPct: proposedPct.toFixed(2),
      maxAllowedPct,
      maxLegalRent,
      monthlyExcess,
      annualOvercharge,
      noticeDefective
    };
  }, [city, currentRent, proposedRent, localCpi, noticeDaysGiven, isCoveredUnit]);

  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  useEffect(() => {
    saveProPrefill({
      amount: fmt(results.annualOvercharge),
      state: `${city.city}, ${city.stateCode}`,
      calcTitle: `${city.city} Rent Increase Cap Audit (+${results.proposedPct}% vs ${results.maxAllowedPct !== null ? `${results.maxAllowedPct.toFixed(2)}%` : 'No Cap'})`,
      issueSummary: `Proposed rent hike from ${fmt(currentRent)} to ${fmt(proposedRent)}/mo exceeds ${city.ordinanceName} cap (${fmt(results.annualOvercharge)}/yr excess).`,
    });
  }, [results.annualOvercharge, results.proposedPct, results.maxAllowedPct, city.city, city.stateCode, city.ordinanceName, currentRent, proposedRent]);

  const noticeText = `STATUTORY OBJECTION TO PROPOSED RENT INCREASE
Jurisdiction: ${city.city}, ${city.stateCode}
Governing Authority: ${city.ordinanceName}
Current Monthly Rent: ${fmt(currentRent)}
Proposed Monthly Rent: ${fmt(proposedRent)} (+${results.proposedPct}%)

Please take notice that the proposed rent increase is non-compliant for the following statutory reasons:
${results.monthlyExcess > 0 ? `1. Exceeds Statutory Cap: Under ${city.ordinanceName}, the maximum allowable increase is ${results.maxAllowedPct?.toFixed(2)}% (${fmt(results.maxLegalRent)}/mo), creating an unlawful excess of ${fmt(results.monthlyExcess)}/mo (${fmt(results.annualOvercharge)}/yr).\n` : ''}${results.noticeDefective ? `2. Defective Notice Period: ${city.city} requires at least ${city.noticeDaysRequired} days written notice; only ${noticeDaysGiven} days were provided.\n` : ''}
Please issue a compliant renewal offer at or below ${fmt(results.maxLegalRent)}/mo with the statutory notice period.`;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl bg-slate-200/80 p-1 border border-slate-300">
          <button
            type="button"
            onClick={() => setMode('quick')}
            className={`px-4 py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
              mode === 'quick'
                ? 'bg-[#0f2747] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0f2747]'
            }`}
          >
            ⚡ Quick Check (30s)
          </button>
          <button
            type="button"
            onClick={() => setMode('pro')}
            className={`px-4 py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
              mode === 'pro'
                ? 'bg-[#0f2747] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0f2747]'
            }`}
          >
            🔬 Forensic Pro Audit
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">Executive Presets:</span>
        <button
          type="button"
          onClick={() => applyPreset('nyc')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          Brooklyn NY (11.5% Good Cause)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('la')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          Los Angeles CA (10% vs LARSO)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('seattle')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          Seattle WA (60d vs 180d Notice)
        </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-extrabold text-[#0f2747]">
              {mode === 'quick' ? 'Quick Check (3 Essential Inputs)' : 'Forensic Pro Audit Inputs'}
            </h2>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
              {mode === 'quick' ? '30s Mode' : 'Full Audit'}
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Metro City (25 Jurisdictions)</label>
            <select
              value={citySlug}
              onChange={(e) => setCitySlug(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              {CITY_RENT_CAPS_2026.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.city}, {c.stateCode} {c.hasLocalRentCap ? '(Capped)' : '(Notice Only)'}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Current Rent ($)</label>
              <input
                type="number"
                value={currentRent}
                onChange={(e) => setCurrentRent(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Proposed Rent ($)</label>
              <input
                type="number"
                value={proposedRent}
                onChange={(e) => setProposedRent(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
              />
            </div>
          </div>

          {mode === 'quick' ? (
            <button
              type="button"
              onClick={() => setMode('pro')}
              className="w-full text-left text-[11px] font-semibold text-[#0f2747] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl p-3 transition cursor-pointer"
            >
              + Unlock Forensic Pro Audit (Local CPI %, notice period compliance &amp; unit exemption check) →
            </button>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Local CPI (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={localCpi}
                    onChange={(e) => setLocalCpi(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Notice Given (Days)</label>
                  <input
                    type="number"
                    value={noticeDaysGiven}
                    onChange={(e) => setNoticeDaysGiven(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>

              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={isCoveredUnit}
                  onChange={(e) => setIsCoveredUnit(e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>Unit covered by local / state cap (not new-construction exempt)</span>
              </label>
            </>
          )}
        </div>

        <div className="lg:col-span-7 bg-[#0f2747] text-white rounded-2xl p-6 shadow-md space-y-5">
          <div className="flex flex-wrap justify-between items-center gap-2 border-b border-white/10 pb-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#c8a24a]">
                {city.ordinanceName}
              </div>
              <div className="text-lg font-extrabold">{city.city}, {city.stateCode} Compliance Check</div>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                results.monthlyExcess > 0 || results.noticeDefective
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-700 text-slate-200'
              }`}
            >
              {results.monthlyExcess > 0 || results.noticeDefective ? 'VIOLATION DETECTED' : 'COMPLIANT HIKE'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#09192e] rounded-xl p-4 border border-white/10">
              <div className="text-xs text-slate-400">Proposed Hike</div>
              <div className="text-2xl font-black tabular-nums mt-1">+{results.proposedPct}%</div>
            </div>
            <div className="bg-[#09192e] rounded-xl p-4 border border-white/10">
              <div className="text-xs text-slate-400">Max Legal Cap</div>
              <div className="text-2xl font-black text-[#c8a24a] tabular-nums mt-1">
                {results.maxAllowedPct !== null ? `${results.maxAllowedPct.toFixed(2)}%` : 'No Cap'}
              </div>
            </div>
            <div className="bg-emerald-950/60 rounded-xl p-4 border border-emerald-500/40">
              <div className="text-xs text-emerald-300 font-semibold">Annual Savings</div>
              <div className="text-2xl font-black text-emerald-400 tabular-nums mt-1">
                {fmt(results.annualOvercharge)}
              </div>
            </div>
          </div>

          <div className="bg-[#09192e]/70 rounded-xl p-4 border border-white/10 text-xs flex flex-wrap justify-between gap-2">
            <span>
              Notice Requirement:{' '}
              <strong className={results.noticeDefective ? 'text-amber-300' : 'text-emerald-400'}>
                {noticeDaysGiven}d given / {city.noticeDaysRequired}d required
              </strong>
            </span>
            <span>Just Cause Eviction: <strong>{city.justCauseEviction ? 'Active' : 'No'}</strong></span>
          </div>
        </div>
      </div>

      <StatutoryBriefBox
        title={`${city.city} Rent Increase Statutory Audit`}
        jurisdiction={`${city.city}, ${city.stateCode}`}
        citation={city.ordinanceName}
        metrics={[
          { label: 'Proposed Rent', value: fmt(proposedRent) },
          { label: 'Max Legal Rent', value: fmt(results.maxLegalRent) },
          { label: 'Annual Overcharge', value: fmt(results.annualOvercharge), highlight: true },
          { label: 'Required Notice', value: `${city.noticeDaysRequired} days` }
        ]}
        verdict={`${city.annualCapFormula}. ${city.exemptionsSummary}`}
        noticeText={noticeText}
      />

      <section
        aria-label="Compare Against Local HUD FY2027 Market Rent"
        className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4"
      >
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#0f2747]/70 font-bold">
            Optional Market Benchmark
          </div>
          <h2 className="text-lg font-extrabold text-[#0f2747] mt-0.5">
            Compare Against Local HUD FY2027 Market Rent (ZIP)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-5">
            <label htmlFor="safmr-zip" className="block text-xs font-bold text-slate-700 mb-1">
              5-Digit ZIP Code
            </label>
            <input
              id="safmr-zip"
              type="text"
              inputMode="numeric"
              maxLength={5}
              placeholder="e.g. 10001"
              value={benchZip}
              onChange={(e) => setBenchZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div className="sm:col-span-4">
            <label htmlFor="safmr-br" className="block text-xs font-bold text-slate-700 mb-1">
              Bedrooms
            </label>
            <select
              id="safmr-br"
              value={benchBedrooms}
              onChange={(e) => setBenchBedrooms(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              {BEDROOM_OPTIONS.map((label, idx) => (
                <option key={label} value={idx}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-3">
            <button
              type="button"
              onClick={handleFetchSafmr}
              disabled={benchStatus === 'loading'}
              className="w-full rounded-xl bg-[#0f2747] hover:bg-[#173660] text-white text-sm font-bold px-4 py-2 transition cursor-pointer disabled:opacity-60"
            >
              {benchStatus === 'loading' ? 'Loading…' : 'Check ZIP'}
            </button>
          </div>
        </div>

        {benchStatus === 'error' && (
          <p className="text-xs text-red-700 font-medium">
            Enter a valid 5-digit U.S. ZIP code to look up the HUD FY2027 SAFMR benchmark.
          </p>
        )}

        {benchStatus === 'missing' && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">
            ZIP {benchZip} is not published in the official HUD FY2027 Small Area FMR table. Rural or non-SAFMR areas use county-level FMR instead.
          </p>
        )}

        {benchStatus === 'found' && benchEntry && benchComparison && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="text-xs text-slate-600">Proposed New Rent</div>
              <div className="text-xl font-black text-[#0f2747] tabular-nums mt-0.5">
                {fmt(proposedRent)}/mo
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="text-xs text-slate-600">
                HUD FY2027 SAFMR ({BEDROOM_OPTIONS[benchBedrooms]})
              </div>
              <div className="text-xl font-black text-[#0f2747] tabular-nums mt-0.5">
                {fmt(benchComparison.safmrRent)}/mo
              </div>
              <div className="text-[11px] text-slate-500 truncate mt-0.5">{benchEntry.a}</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="text-xs text-slate-600">vs. 40th-Percentile Benchmark</div>
              <div
                className={`text-xl font-black tabular-nums mt-0.5 ${
                  benchComparison.diff > 0 ? 'text-amber-700' : 'text-emerald-700'
                }`}
              >
                {benchComparison.diff >= 0 ? '+' : '-'}
                {fmt(Math.abs(benchComparison.diff))}{' '}
                <span className="text-sm font-bold">
                  ({benchComparison.pctDiff >= 0 ? '+' : ''}
                  {benchComparison.pctDiff.toFixed(1)}%)
                </span>
              </div>
            </div>
          </div>
        )}

        <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3 leading-relaxed">
          <strong>Compliance boundary:</strong> HUD SAFMR is a market reference benchmark (40th-percentile benchmark), not a state or municipal statutory rent cap. Use it for renewal negotiation context only; it does not replace statutory cap calculations above.
        </p>

        <p className="text-[11px] text-slate-500">
          Benchmark: HUD FY2027 SAFMR via{' '}
          <a
            href="https://voucherfig.com/"
            target="_blank"
            rel="noopener"
            className="text-[#0f2747] font-semibold underline underline-offset-2"
          >
            VoucherFig
          </a>
        </p>
      </section>

      <ToolPaywallDossier
        dynamicAmount={fmt(results.annualOvercharge)}
        docType={`${city.city} Rent Increase Objection Packet`}
        storageKey="rent_increase_cap"
      />
    </div>
  );
}
