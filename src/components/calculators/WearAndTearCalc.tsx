'use client';

import React, { useState, useMemo, useEffect } from 'react';
import StatutoryBriefBox from '@/components/StatutoryBriefBox';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';
import { saveProPrefill } from '@/lib/proPrefill';

type AssetKey = 'carpet_5' | 'carpet_7' | 'paint_2' | 'paint_3' | 'blinds' | 'appliances' | 'doors_windows';

const ASSET_SCHEDULES: Record<AssetKey, { label: string; usefulLifeMonths: number; basis: string }> = {
  carpet_5: { label: 'Standard Apartment Carpet (5-Yr HUD)', usefulLifeMonths: 60, basis: 'HUD Handbook 4350.3 / 5-Year Useful Life' },
  carpet_7: { label: 'Upgraded / Berber Carpet (7-Yr IRS)', usefulLifeMonths: 84, basis: '7-Year Residential Carpet Depreciation' },
  paint_2: { label: 'Interior Wall Paint (2-Yr Turnover)', usefulLifeMonths: 24, basis: 'Standard 24-Month Paint Useful Life' },
  paint_3: { label: 'Interior Wall Paint (3-Yr Benchmark)', usefulLifeMonths: 36, basis: '36-Month Residential Paint Schedule' },
  blinds: { label: 'Window Blinds & Shades (4-Yr)', usefulLifeMonths: 48, basis: '48-Month Fixture Useful Life' },
  appliances: { label: 'Major Appliances (8-Yr)', usefulLifeMonths: 96, basis: '96-Month Appliance Useful Life' },
  doors_windows: { label: 'Doors, Windows & Major Fixtures (15–20 Yr HUD/NAHB)', usefulLifeMonths: 240, basis: 'HUD 4350.3 / NAHB Exterior Door & Window Useful Life (15–20 Yrs)' }
};

const STATE_OPTIONS = [
  { code: 'WI', name: 'Wisconsin (Wis. Stat. § 704.28 / ATCP 134)' },
  { code: 'CA', name: 'California (Cal. Civ. Code § 1950.5)' },
  { code: 'NY', name: 'New York (N.Y. Gen. Oblig. Law § 7-108)' },
  { code: 'MI', name: 'Michigan (Mich. Comp. Laws § 554.602)' },
  { code: 'IL', name: 'Illinois (765 ILCS 710)' },
  { code: 'TX', name: 'Texas (Tex. Prop. Code § 92.104)' },
  { code: 'OTHER', name: 'Other U.S. State (HUD Benchmark)' },
] as const;

export default function WearAndTearCalc() {
  const [mode, setMode] = useState<'quick' | 'pro'>('quick');
  const [assetKey, setAssetKey] = useState<AssetKey>('carpet_5');
  const [stateCode, setStateCode] = useState('WI');
  const [billedCost, setBilledCost] = useState(1650);
  const [itemAgeMonths, setItemAgeMonths] = useState(72);
  const [customLifeYears, setCustomLifeYears] = useState<number>(5);
  const [occupancyMonths, setOccupancyMonths] = useState(38);
  const [isNormalWear, setIsNormalWear] = useState(true);
  const [hasMoveInPhotos, setHasMoveInPhotos] = useState(true);

  const schedule = ASSET_SCHEDULES[assetKey];
  const effectiveLifeMonths =
    assetKey === 'doors_windows' ? Math.max(12, Math.round(customLifeYears * 12)) : schedule.usefulLifeMonths;

  const applyPreset = (p: 'carpet' | 'paint' | 'pet' | 'door') => {
    if (p === 'carpet') {
      setAssetKey('carpet_5');
      setCustomLifeYears(5);
      setBilledCost(1650);
      setItemAgeMonths(72);
      setOccupancyMonths(38);
      setIsNormalWear(true);
    } else if (p === 'paint') {
      setAssetKey('paint_3');
      setCustomLifeYears(3);
      setBilledCost(950);
      setItemAgeMonths(38);
      setOccupancyMonths(38);
      setIsNormalWear(true);
    } else if (p === 'door') {
      setAssetKey('doors_windows');
      setCustomLifeYears(20);
      setStateCode('WI');
      setBilledCost(1000);
      setItemAgeMonths(120);
      setOccupancyMonths(24);
      setIsNormalWear(false);
      setHasMoveInPhotos(true);
      setMode('pro');
    } else {
      setAssetKey('carpet_5');
      setCustomLifeYears(5);
      setBilledCost(2200);
      setItemAgeMonths(24);
      setOccupancyMonths(24);
      setIsNormalWear(false);
    }
  };

  const results = useMemo(() => {
    const remainingMonths = Math.max(0, effectiveLifeMonths - itemAgeMonths);
    const remainingRatio = remainingMonths / effectiveLifeMonths;
    const depreciatedCap = Math.round(billedCost * remainingRatio);
    const legalAllowed = isNormalWear ? 0 : depreciatedCap;
    const illegalOvercharge = Math.max(0, billedCost - legalAllowed);

    return {
      remainingMonths,
      remainingPct: Math.round(remainingRatio * 100),
      depreciatedCap,
      legalAllowed,
      illegalOvercharge
    };
  }, [effectiveLifeMonths, billedCost, itemAgeMonths, isNormalWear]);

  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  useEffect(() => {
    const selectedState = STATE_OPTIONS.find((s) => s.code === stateCode)?.name ?? 'United States';
    saveProPrefill({
      amount: fmt(results.illegalOvercharge),
      state: selectedState,
      calcTitle: `Wear & Tear Depreciation Audit (${schedule.label})`,
      issueSummary: `Landlord billed ${fmt(billedCost)} for ${itemAgeMonths}-month-old ${schedule.label}; legal max is ${fmt(results.legalAllowed)} (${fmt(results.illegalOvercharge)} illegal overcharge).`,
    });
  }, [results.illegalOvercharge, results.legalAllowed, schedule.label, billedCost, itemAgeMonths, stateCode]);

  const noticeText = `LINE-ITEM DEPRECIATION REBUTTAL (NORMAL WEAR & TEAR)
Asset Audited: ${schedule.label}
Standard Basis: ${schedule.basis}
Landlord Billed Replacement Cost: ${fmt(billedCost)}
Item Age at Move-Out: ${itemAgeMonths} months (Tenant Occupancy: ${occupancyMonths} months)

Under established landlord-tenant depreciation principles, a tenant cannot be billed for brand-new replacement value or normal wear and tear.
- Total Useful Life: ${effectiveLifeMonths} months
- Remaining Useful Life: ${results.remainingMonths} months (${results.remainingPct}%)
- Maximum Allowable Charge: ${fmt(results.legalAllowed)} (${isNormalWear ? 'Normal wear & tear is $0' : 'Prorated remaining life'})
- Unlawful Overcharge to Refund: ${fmt(results.illegalOvercharge)}

Please remove the ${fmt(results.illegalOvercharge)} overcharge and refund the balance immediately.`;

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
          onClick={() => applyPreset('carpet')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          6-Yr Carpet ($1,650)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('paint')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          38-Mo Repaint ($950)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('pet')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          2-Yr Carpet Damage ($2,200)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('door')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          Patio Door / Fixture ($1,000)
        </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-extrabold text-[#0f2747]">
              {mode === 'quick' ? 'Quick Check (3 Essential Inputs)' : 'Forensic Depreciation Audit'}
            </h2>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
              {mode === 'quick' ? '30s Mode' : 'Full Audit'}
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Asset Category &amp; Useful Life</label>
            <select
              value={assetKey}
              onChange={(e) => {
                const next = e.target.value as AssetKey;
                setAssetKey(next);
                setCustomLifeYears(Math.round(ASSET_SCHEDULES[next].usefulLifeMonths / 12));
              }}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
            >
              {Object.entries(ASSET_SCHEDULES).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
          </div>

          {assetKey === 'doors_windows' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Expected Useful Life (Yrs)</label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={customLifeYears}
                  onChange={(e) => setCustomLifeYears(Math.max(1, Number(e.target.value) || 20))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">State Jurisdiction</label>
                <select
                  value={stateCode}
                  onChange={(e) => setStateCode(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                >
                  {STATE_OPTIONS.map((s) => (
                    <option key={s.code} value={s.code}>
                      {s.code} — {s.name.split(' (')[0]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Replacement Cost Billed by Landlord ($)</label>
            <input
              type="number"
              value={billedCost}
              onChange={(e) => setBilledCost(Math.max(0, Number(e.target.value)))}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
            />
          </div>

          <div className={mode === 'pro' ? 'grid grid-cols-2 gap-3' : ''}>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Item Age (Months)</label>
              <input
                type="number"
                value={itemAgeMonths}
                onChange={(e) => setItemAgeMonths(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
              />
            </div>
            {mode === 'pro' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Your Occupancy (Mo)</label>
                <input
                  type="number"
                  value={occupancyMonths}
                  onChange={(e) => setOccupancyMonths(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                />
              </div>
            )}
          </div>

          {mode === 'quick' ? (
            <button
              type="button"
              onClick={() => setMode('pro')}
              className="w-full text-left text-[11px] font-semibold text-[#0f2747] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl p-3 transition cursor-pointer"
            >
              + Unlock Forensic Pro Audit (occupancy proration &amp; normal wear vs. damage toggle) →
            </button>
          ) : (
            <div className="space-y-2 pt-1">
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isNormalWear}
                  onChange={(e) => setIsNormalWear(e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>Condition reflects Normal Wear &amp; Tear ($0 legal liability)</span>
              </label>
              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasMoveInPhotos}
                  onChange={(e) => setHasMoveInPhotos(e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>Have timestamped move-in / move-out photos</span>
              </label>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-[#0f2747] text-white rounded-2xl p-6 shadow-md space-y-5">
          <div className="border-b border-white/10 pb-3">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#c8a24a]">
              {schedule.basis}
            </div>
            <div className="text-lg font-extrabold">Prorated Depreciation Audit</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#09192e] rounded-xl p-4 border border-white/10">
              <div className="text-xs text-slate-400">Landlord Billed</div>
              <div className="text-2xl font-black tabular-nums mt-1">{fmt(billedCost)}</div>
            </div>
            <div className="bg-[#09192e] rounded-xl p-4 border border-white/10">
              <div className="text-xs text-slate-400">Max Legal Charge</div>
              <div className="text-2xl font-black text-[#c8a24a] tabular-nums mt-1">{fmt(results.legalAllowed)}</div>
            </div>
            <div className="bg-emerald-950/60 rounded-xl p-4 border border-emerald-500/40">
              <div className="text-xs text-emerald-300 font-semibold">Illegal Overcharge</div>
              <div className="text-2xl font-black text-emerald-400 tabular-nums mt-1">{fmt(results.illegalOvercharge)}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-2.5 text-xs font-bold text-white transition cursor-pointer"
            >
              Print Free 1-Page Summary (PDF)
            </button>
            <a
              href="https://mail.lianu.com/api/creem/checkout?pid=prod_11T9tlT3v6WqVnOyHk9Tnb&src=tenantfig_wear_and_tear_bar&redirect_url=https%3A%2F%2Ftenantfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess"
              target="_blank"
              rel="noopener noreferrer"
              data-matrix-offer="1"
              data-offer-action="buy"
              className="w-full inline-flex items-center justify-center rounded-xl bg-[#059669] hover:bg-emerald-500 px-4 py-2.5 text-xs font-black text-white transition no-underline shadow text-center"
            >
              Get Editable Demand Letter &amp; Evidence Pack ($19)
            </a>
          </div>
          <div className="hidden print-only text-[10px] text-slate-600 border-t border-slate-300 pt-2">
            TenantFig.com &middot; Free 1-Page Depreciation Summary &middot; For educational evaluation only, not legal advice.
          </div>

          <div className="bg-[#09192e]/70 rounded-xl p-4 border border-white/10 text-xs flex justify-between">
            <span className="text-slate-400">Remaining Useful Life:</span>
            <strong className="text-white tabular-nums">
              {results.remainingMonths} / {effectiveLifeMonths} months ({results.remainingPct}%)
            </strong>
          </div>

          <div className="bg-[#09192e]/70 rounded-xl p-4 border border-white/10 text-xs flex flex-wrap justify-between gap-2">
            <span className="text-slate-400">Small Claims Evidence Strength:</span>
            <strong className={hasMoveInPhotos ? 'text-emerald-400' : 'text-amber-300'}>
              {hasMoveInPhotos
                ? 'Strong — Timestamped photos help establish baseline'
                : 'Moderate — Request original invoice & prior inspection'}
            </strong>
          </div>

          {assetKey === 'doors_windows' && (
            <div className="bg-[#09192e]/70 rounded-xl p-4 border border-white/10 text-xs space-y-1.5">
              <div className="font-bold text-[#e2be68]">Small Claims Evidence Checklist (Objective Assessment Only)</div>
              <ul className="list-disc pl-4 space-y-1 text-slate-300">
                <li>Original installation invoice or vendor receipt proving age &amp; cost of the door, window, or fixture.</li>
                <li>Timestamped move-in / move-out photos comparing frame, glass, and track condition.</li>
                <li>Itemized contractor repair quote showing repair vs. full replacement necessity.</li>
              </ul>
              <p className="text-[11px] text-slate-400 pt-1">
                Not legal advice or a guarantee of any case outcome. Rules vary by jurisdiction (e.g.,{' '}
                {STATE_OPTIONS.find((s) => s.code === stateCode)?.name ?? 'state deposit law'}).
              </p>
            </div>
          )}
        </div>
      </div>

      <StatutoryBriefBox
        title="Wear & Tear Depreciation Audit Brief"
        jurisdiction="US Federal / HUD 4350.3 Benchmark"
        citation={schedule.basis}
        metrics={[
          { label: 'Billed Replacement', value: fmt(billedCost) },
          { label: 'Remaining Life', value: `${results.remainingPct}%` },
          { label: 'Legal Allowed', value: fmt(results.legalAllowed) },
          { label: 'Illegal Overcharge', value: fmt(results.illegalOvercharge), highlight: true }
        ]}
        verdict={
          results.illegalOvercharge > 0
            ? `Landlord overcharged ${fmt(results.illegalOvercharge)} above depreciated useful life.`
            : 'Billed amount is within depreciated useful life.'
        }
        noticeText={noticeText}
      />

      <ToolPaywallDossier
        dynamicAmount={fmt(results.illegalOvercharge)}
        docType="Wear & Tear Depreciation Rebuttal Kit"
        storageKey="wear_and_tear"
      />
    </div>
  );
}
