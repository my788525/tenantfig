'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { PrincipalVsPenaltyBarSvg } from '@/components/visuals/DepositVisuals';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';
import StatutoryBriefBox from '@/components/StatutoryBriefBox';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';
import VipConversionModule from '@/components/VipConversionModule';
import { saveProPrefill } from '@/lib/proPrefill';

export default function DepositPenaltyCalc() {
  const [mode, setMode] = useState<'quick' | 'pro'>('quick');
  const [stateCode, setStateCode] = useState('CA');
  const [depositPaid, setDepositPaid] = useState(3600);
  const [withheldAmount, setWithheldAmount] = useState(2800);
  const [daysSinceMoveOut, setDaysSinceMoveOut] = useState(26);
  const [forwardingSentDay, setForwardingSentDay] = useState(0);
  const [itemizedReceived, setItemizedReceived] = useState<'none' | 'late' | 'timely'>('late');
  const [wearAndTearDeduction, setWearAndTearDeduction] = useState(850);
  const [moveOutDate, setMoveOutDate] = useState('2026-11-01');
  const [statementDate, setStatementDate] = useState('2026-12-06');
  const [paintingCleaningLabor, setPaintingCleaningLabor] = useState(650);
  const [tenancyLengthYears, setTenancyLengthYears] = useState(3);
  const [badFaith, setBadFaith] = useState(true);
  const [showSampleModal, setShowSampleModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Hydrate shareable URL state on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const st = params.get('state');
    const dep = Number(params.get('deposit'));
    const wh = Number(params.get('withheld'));
    const d = Number(params.get('days'));
    const fwd = Number(params.get('fwd'));
    const itm = params.get('itemized');
    if (st && TENANT_STATUTES_2026.some((s) => s.code === st.toUpperCase())) {
      setStateCode(st.toUpperCase());
    }
    if (!Number.isNaN(dep) && dep > 0) setDepositPaid(dep);
    if (!Number.isNaN(wh) && wh >= 0) setWithheldAmount(wh);
    if (!Number.isNaN(d) && d >= 0) setDaysSinceMoveOut(d);
    if (!Number.isNaN(fwd) && fwd >= 0) setForwardingSentDay(fwd);
    if (itm === 'none' || itm === 'late' || itm === 'timely') setItemizedReceived(itm);
  }, []);

  const copyShareableLink = () => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('state', stateCode);
    url.searchParams.set('deposit', String(depositPaid));
    url.searchParams.set('withheld', String(withheldAmount));
    url.searchParams.set('days', String(daysSinceMoveOut));
    url.searchParams.set('fwd', String(forwardingSentDay));
    url.searchParams.set('itemized', itemizedReceived);
    navigator.clipboard?.writeText(url.toString());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const statute = useMemo(
    () => TENANT_STATUTES_2026.find((s) => s.code === stateCode) || TENANT_STATUTES_2026[4],
    [stateCode]
  );

  const applyPreset = (preset: 'oakland' | 'austin' | 'brooklyn' | 'mn_late_labor') => {
    if (preset === 'oakland') {
      setStateCode('CA');
      setDepositPaid(3600);
      setWithheldAmount(2800);
      setDaysSinceMoveOut(26);
      setForwardingSentDay(0);
      setItemizedReceived('late');
      setBadFaith(true);
    } else if (preset === 'austin') {
      setStateCode('TX');
      setDepositPaid(2400);
      setWithheldAmount(1900);
      setDaysSinceMoveOut(34);
      setForwardingSentDay(0);
      setItemizedReceived('none');
      setBadFaith(true);
    } else if (preset === 'mn_late_labor') {
      setMode('pro');
      setStateCode('MN');
      setDepositPaid(1800);
      setWithheldAmount(650);
      setMoveOutDate('2026-11-01');
      setStatementDate('2026-12-06');
      setDaysSinceMoveOut(35);
      setForwardingSentDay(0);
      setItemizedReceived('late');
      setPaintingCleaningLabor(650);
      setWearAndTearDeduction(650);
      setTenancyLengthYears(3);
      setBadFaith(true);
    } else {
      setStateCode('NY');
      setDepositPaid(3400);
      setWithheldAmount(3400);
      setDaysSinceMoveOut(18);
      setForwardingSentDay(0);
      setItemizedReceived('none');
      setBadFaith(true);
    }
  };

  const laborAudit = useMemo(() => {
    const parseUtc = (iso: string) => {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
      if (!m) return null;
      return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    };
    const startMs = parseUtc(moveOutDate);
    const endMs = parseUtc(statementDate);
    const dateDiffDays =
      startMs !== null && endMs !== null && endMs >= startMs
        ? Math.round((endMs - startMs) / 86400000)
        : daysSinceMoveOut;
    const clampedYears = Math.max(0, Math.min(20, Number.isFinite(tenancyLengthYears) ? tenancyLengthYears : 0));
    const paintUsefulLifeYrs = 3; // HUD 4350.3 industry reference only (not binding on private leases)
    const depreciationRatio = Math.min(1, clampedYears / paintUsefulLifeYrs);
    const remainingValueRatio = Math.max(0, 1 - depreciationRatio);
    const safeLabor = Math.max(0, Number.isFinite(paintingCleaningLabor) ? paintingCleaningLabor : 0);
    const referenceDeductibleBalance = Math.round(safeLabor * remainingValueRatio);
    const disallowedWearShare = Math.max(0, safeLabor - referenceDeductibleBalance);
    const mnSimpleInterest = Math.round(depositPaid * 0.01 * Math.max(1, clampedYears) * 100) / 100;
    return {
      dateDiffDays,
      depreciationPct: Math.round(depreciationRatio * 100),
      referenceDeductibleBalance,
      disallowedWearShare,
      mnSimpleInterest
    };
  }, [moveOutDate, statementDate, daysSinceMoveOut, paintingCleaningLabor, tenancyLengthYears, depositPaid]);

  const results = useMemo(() => {
    const effectiveDaysElapsed = statute.forwardingAddressTrigger
      ? Math.max(0, daysSinceMoveOut - forwardingSentDay)
      : daysSinceMoveOut;
    const deadlineDays = itemizedReceived === 'none' ? statute.undisputedReturnDays : statute.itemizedReturnDays;
    const isOverdue = effectiveDaysElapsed > deadlineDays || (mode !== 'quick' && itemizedReceived === 'late');
    const daysOverdue = Math.max(0, effectiveDaysElapsed - deadlineDays);

    const principalClaim = withheldAmount;
    let potentialDamages = 0;
    if (statute.penaltyAdditive && statute.penaltyMultiplier >= 1) {
      // Additive states (e.g., CA Cal. Civ. Code § 1950.5(l)): up to 2x statutory damages ON TOP of actual damages (3x total)
      potentialDamages = Math.round(withheldAmount * statute.penaltyMultiplier) + statute.fixedPenaltyUsd;
    } else if (statute.penaltyMultiplier > 1) {
      // Inclusive cap states (e.g., 2x total = 1x principal + 1x statutory penalty)
      potentialDamages = Math.round(withheldAmount * (statute.penaltyMultiplier - 1)) + statute.fixedPenaltyUsd;
    } else {
      potentialDamages = statute.fixedPenaltyUsd;
    }
    const statutoryDamages = isOverdue ? potentialDamages : 0;
    const projectedDamages = isOverdue ? 0 : potentialDamages;
    const totalClaim = principalClaim + statutoryDamages;
    const withinSmallClaims = totalClaim <= statute.smallClaimsLimitUsd;
    const filingFee = statute.smallClaimsFilingFeeEstUsd || 75;
    const netRecoveryAfterFee = Math.max(0, totalClaim - filingFee);
    const filingRoiMultiple = filingFee > 0 ? (totalClaim / filingFee).toFixed(1) : '0.0';

    return {
      effectiveDaysElapsed,
      deadlineDays,
      isOverdue,
      daysOverdue,
      principalClaim,
      statutoryDamages,
      projectedDamages,
      totalClaim,
      withinSmallClaims,
      filingFee,
      netRecoveryAfterFee,
      filingRoiMultiple
    };
  }, [statute, withheldAmount, daysSinceMoveOut, forwardingSentDay, itemizedReceived, badFaith]);

  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  useEffect(() => {
    saveProPrefill({
      amount: fmt(results.totalClaim),
      state: statute.name,
      calcTitle: `${statute.name} Security Deposit Penalty (${statute.penaltyMultiplier}x · ${results.daysOverdue}d overdue)`,
      issueSummary: `Landlord withheld ${fmt(withheldAmount)} of ${fmt(depositPaid)} security deposit (${results.isOverdue ? `${results.daysOverdue} days past ${results.deadlineDays}-day statutory deadline` : 'improper deduction'}).`,
    });
  }, [results.totalClaim, results.daysOverdue, results.isOverdue, results.deadlineDays, statute.name, statute.penaltyMultiplier, withheldAmount, depositPaid]);

  const noticeText = `STATUTORY NOTICE & DEMAND FOR RETURN OF SECURITY DEPOSIT
Date: ${new Date().toISOString().slice(0, 10)}
Jurisdiction: ${statute.name} (${statute.statuteCitation})
Via: Email & USPS Certified Mail

Dear Landlord / Property Management,

I vacated the premises ${daysSinceMoveOut} days ago${statute.forwardingAddressTrigger ? ` and delivered my written forwarding address on Day ${forwardingSentDay}` : ''}. Under ${statute.statuteCitation}, you were required to return my ${fmt(depositPaid)} security deposit or provide a compliant itemized accounting within ${results.deadlineDays} days.

To date, ${fmt(withheldAmount)} remains wrongfully withheld${results.isOverdue ? ` (${results.daysOverdue} days past the statutory deadline)` : ''}. Under ${statute.name} law, failure to comply entitles me to recover the ${fmt(results.principalClaim)} principal plus ${fmt(results.statutoryDamages)} in statutory bad-faith damages (${statute.penaltyMultiplier}x multiplier${statute.fixedPenaltyUsd ? ` + $${statute.fixedPenaltyUsd}` : ''}), totaling ${fmt(results.totalClaim)}${statute.attorneyFeesAllowed ? ' plus court costs and attorney fees' : ''}.

Please remit ${fmt(results.principalClaim)} within 5 business days to avoid immediate filing in ${statute.name} Small Claims Court (jurisdictional limit: ${fmt(statute.smallClaimsLimitUsd)}).

Sincerely,
[Tenant Name]`;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-2.5 text-xs text-emerald-900">
        <span className="inline-flex items-center gap-2 font-bold">
          <svg className="h-4 w-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0110 0v4" />
          </svg>
          100% Client-Side Math — Your deposit &amp; address details never leave your browser (No Sign-Up)
        </span>
        <span className="text-[11px] font-medium text-emerald-700">Zero Landlord Tracking</span>
      </div>
      {/* Dual-Mode Toggle + Presets */}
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
          onClick={() => applyPreset('oakland')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          Oakland, CA ($2,800 · 21d)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('austin')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          Austin, TX ($1,900 · 3x+$100)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('brooklyn')}
          className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#0f2747] text-xs font-semibold text-[#0f2747] cursor-pointer"
        >
          Brooklyn, NY ($3,400 · 14d)
        </button>
        <button
          type="button"
          onClick={() => applyPreset('mn_late_labor')}
          className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-400 hover:border-amber-600 text-xs font-bold text-amber-950 cursor-pointer"
        >
          MN Late + Paint/Clean Audit (35d vs 21d)
        </button>
        </div>
      </div>

      {/* 2-Column Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Inputs */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-extrabold text-[#0f2747]">
              {mode === 'quick' ? 'Quick Check (3 Essential Inputs)' : 'Forensic Pro Audit Parameters'}
            </h2>
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
              {mode === 'quick' ? '30s Mode' : 'Full Audit'}
            </span>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">1. Jurisdiction (51 States + DC)</label>
            <select
              value={stateCode}
              onChange={(e) => setStateCode(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white text-slate-900"
            >
              {TENANT_STATUTES_2026.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code}) — {s.itemizedReturnDays}d / {s.penaltyMultiplier}x
                </option>
              ))}
            </select>
          </div>

          {mode === 'quick' ? (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">2. Deposit Withheld ($)</label>
                <input
                  type="number"
                  value={withheldAmount}
                  onChange={(e) => {
                    const val = Math.max(0, Number(e.target.value));
                    setWithheldAmount(val);
                    if (val > depositPaid) setDepositPaid(val);
                  }}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">3. Days Since Move-Out</label>
                <input
                  type="number"
                  value={daysSinceMoveOut}
                  onChange={(e) => setDaysSinceMoveOut(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <button
                type="button"
                onClick={() => setMode('pro')}
                className="w-full text-left text-[11px] font-semibold text-[#0f2747] bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl p-3 transition cursor-pointer"
              >
                + Unlock Forensic Pro Audit (forwarding address date, itemized status, carpet/paint wear deductions &amp; Small Claims ROI) →
              </button>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Total Deposit ($)</label>
                  <input
                    type="number"
                    value={depositPaid}
                    onChange={(e) => setDepositPaid(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Wrongfully Withheld ($)</label>
                  <input
                    type="number"
                    value={withheldAmount}
                    onChange={(e) => setWithheldAmount(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Days Since Move-Out</label>
                  <input
                    type="number"
                    value={daysSinceMoveOut}
                    onChange={(e) => setDaysSinceMoveOut(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Forwarding Addr Day</label>
                  <input
                    type="number"
                    value={forwardingSentDay}
                    onChange={(e) => setForwardingSentDay(Math.max(0, Number(e.target.value)))}
                    disabled={!statute.forwardingAddressTrigger}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums disabled:bg-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Itemized Statement</label>
                  <select
                    value={itemizedReceived}
                    onChange={(e) => setItemizedReceived(e.target.value as 'none' | 'late' | 'timely')}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    <option value="none">None Received</option>
                    <option value="late">Received Late</option>
                    <option value="timely">Timely (Disputed)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Carpet/Paint Wear ($)</label>
                  <input
                    type="number"
                    value={wearAndTearDeduction}
                    onChange={(e) => setWearAndTearDeduction(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Move-out Date</label>
                  <input
                    type="date"
                    value={moveOutDate}
                    onChange={(e) => {
                      const next = e.target.value;
                      setMoveOutDate(next);
                      const s = Date.parse(`${next}T00:00:00Z`);
                      const t = Date.parse(`${statementDate}T00:00:00Z`);
                      if (!Number.isNaN(s) && !Number.isNaN(t) && t >= s) {
                        setDaysSinceMoveOut(Math.round((t - s) / 86400000));
                      }
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs tabular-nums bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Itemized Statement Date</label>
                  <input
                    type="date"
                    value={statementDate}
                    onChange={(e) => {
                      const next = e.target.value;
                      setStatementDate(next);
                      const s = Date.parse(`${moveOutDate}T00:00:00Z`);
                      const t = Date.parse(`${next}T00:00:00Z`);
                      if (!Number.isNaN(s) && !Number.isNaN(t) && t >= s) {
                        setDaysSinceMoveOut(Math.round((t - s) / 86400000));
                      }
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs tabular-nums bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Painting &amp; Cleaning Labor ($)</label>
                  <input
                    type="number"
                    value={paintingCleaningLabor}
                    onChange={(e) => {
                      const val = Math.max(0, Number(e.target.value));
                      setPaintingCleaningLabor(val);
                      setWearAndTearDeduction(val);
                    }}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tenancy Length (yrs)</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    value={tenancyLengthYears}
                    onChange={(e) => setTenancyLengthYears(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-[11px] text-slate-700 space-y-1">
                <div className="font-bold text-[#0f2747]">
                  Labor &amp; Deadline Snapshot ({laborAudit.dateDiffDays}d elapsed vs. {results.deadlineDays}d {statute.code} limit)
                </div>
                <div className="flex flex-wrap justify-between gap-2 tabular-nums">
                  <span>Ref. deductible after 3-yr paint wear ({laborAudit.depreciationPct}%):</span>
                  <strong className="text-emerald-800">{fmt(laborAudit.referenceDeductibleBalance)}</strong>
                </div>
                <div className="flex flex-wrap justify-between gap-2 tabular-nums">
                  <span>Disallowed normal wear share:</span>
                  <strong className="text-rose-800">{fmt(laborAudit.disallowedWearShare)}</strong>
                </div>
                {statute.code === 'MN' && (
                  <div className="flex flex-wrap justify-between gap-2 tabular-nums border-t border-amber-200/80 pt-1">
                    <span>MN 1% simple annual interest est. ({tenancyLengthYears || 1}y):</span>
                    <strong className="text-[#0f2747]">${laborAudit.mnSimpleInterest.toFixed(2)}</strong>
                  </div>
                )}
                <p className="text-[10px] text-slate-600 pt-1 leading-snug">
                  HUD Handbook 4350.3 useful-life schedules directly govern only HUD-subsidized housing. For private market-rate rentals, this proration is an industry reference only—final deductions depend on state deposit statutes and lease terms.
                </p>
              </div>

              <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={badFaith}
                  onChange={(e) => setBadFaith(e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span>Bad-faith retention / missing receipts ({statute.penaltyMultiplier}x eligible)</span>
              </label>
            </>
          )}
        </div>

        {/* Right: Live Statutory Output */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[#0f2747] text-white rounded-2xl p-6 shadow-md space-y-5">
            <div className="flex flex-wrap justify-between items-center gap-2 border-b border-white/10 pb-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#c8a24a]">
                  {statute.statuteCitation}
                </div>
                <div className="text-lg font-extrabold">{statute.name} Statutory Recovery Model</div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  results.isOverdue
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-sky-500/20 text-sky-200 border border-sky-500/40'
                }`}
              >
                {results.isOverdue
                  ? `DEADLINE BREACHED (+${results.daysOverdue}d)`
                  : `WITHIN STATUTORY WINDOW (${Math.max(0, results.deadlineDays - results.effectiveDaysElapsed)}d remaining)`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#09192e] rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400">Principal Recovery</div>
                <div className="text-2xl font-black tabular-nums mt-1">{fmt(results.principalClaim)}</div>
              </div>
              <div className="bg-[#09192e] rounded-xl p-4 border border-white/10">
                <div className="text-xs text-slate-400">
                  Statutory Penalty ({statute.penaltyAdditive ? `Up to ${statute.penaltyMultiplier}x Additive = ${statute.penaltyMultiplier + 1}x Total` : `${statute.penaltyMultiplier}x Inclusive`})
                </div>
                <div className="text-2xl font-black text-[#c8a24a] tabular-nums mt-1">
                  +{fmt(results.statutoryDamages)}
                </div>
                {!results.isOverdue && results.projectedDamages > 0 && (
                  <div className="text-[11px] text-slate-300 mt-1 italic">
                    If landlord misses the Day {results.deadlineDays} deadline: +{fmt(results.projectedDamages)}
                  </div>
                )}
              </div>
              <div className="bg-emerald-950/60 rounded-xl p-4 border border-emerald-500/40">
                <div className="text-xs text-emerald-300 font-semibold">Total Statutory Claim</div>
                <div className="text-2xl font-black text-emerald-400 tabular-nums mt-1">
                  {fmt(results.totalClaim)}
                </div>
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
                href="https://mail.lianu.com/api/creem/checkout?pid=prod_11T9tlT3v6WqVnOyHk9Tnb&src=tenantfig_deposit_penalty_bar&redirect_url=https%3A%2F%2Ftenantfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess"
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
              TenantFig.com &middot; Free 1-Page Security Deposit Summary &middot; For educational evaluation only, not legal advice.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#09192e]/70 p-4 rounded-xl border border-white/10">
              <div>
                <span className="text-slate-400">Return Clock:</span>{' '}
                <strong className="text-white">{results.deadlineDays} days</strong>{' '}
                ({statute.forwardingAddressTrigger ? 'Forwarding Addr Triggered' : 'Surrender Triggered'})
              </div>
              <div>
                <span className="text-slate-400">Small Claims Limit:</span>{' '}
                <strong className={results.withinSmallClaims ? 'text-emerald-400' : 'text-amber-300'}>
                  {fmt(statute.smallClaimsLimitUsd)} ({results.withinSmallClaims ? 'Eligible' : 'Exceeds Limit'})
                </strong>
              </div>
              {mode === 'pro' && (
                <>
                  <div>
                    <span className="text-slate-400">Small Claims Filing ROI:</span>{' '}
                    <strong className="text-emerald-400 tabular-nums">
                      {results.filingRoiMultiple}x (Est. Fee {fmt(results.filingFee)} → Net {fmt(results.netRecoveryAfterFee)})
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400">Carpet/Paint Wear Disputed:</span>{' '}
                    <strong className="text-[#c8a24a] tabular-nums">{fmt(wearAndTearDeduction)}</strong>
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://mail.lianu.com/api/creem/checkout?pid=prod_11T9tlT3v6WqVnOyHk9Tnb&src=tenantfig_calculators_DepositPenaltyCalc&redirect_url=https%3A%2F%2Ftenantfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-offer-action="buy"
                  data-offer-id="pdt_0NszjPtYBALqTp2fjXLnN"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#059669] hover:bg-emerald-500 px-4 py-2 text-xs font-black text-white transition no-underline shadow"
                >
                  {results.isOverdue
                    ? `Send ${statute.name} ${results.deadlineDays}-Day Demand & Rebuttal Kit — $9.90 →`
                    : `Prepare ${statute.name} Demand & Rebuttal Kit — $9.90 →`}
                </a>
                <button
                  type="button"
                  onClick={() => setShowSampleModal(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 px-4 py-2 text-xs font-black text-slate-950 transition cursor-pointer"
                >
                  Preview Sample .DOCX &amp; .XLSX →
                </button>
                <button
                  type="button"
                  onClick={copyShareableLink}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-bold text-white transition cursor-pointer border border-white/20"
                >
                  {copiedLink ? '✓ Link Copied' : 'Share Calculation URL'}
                </button>
              </div>
              <span className="text-[11px] text-slate-300">
                7-File Bundle: 2x/3x Demand .DOCX · Depreciation .XLSX · 50-State DB · Playbook .PDF
              </span>
            </div>
          </div>

          {/* 3-Part Action Dashboard: (a) Statutory Countdown / Overdue Penalty Meter + Live SVG */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  Action Dashboard · Part 1 of 3
                </div>
                <h3 className="text-base font-extrabold text-[#0f2747]">
                  Statutory Countdown &amp; Overdue Penalty Meter
                </h3>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${results.isOverdue ? 'bg-rose-100 text-rose-800' : 'bg-sky-100 text-sky-800'}`}>
                Day {results.effectiveDaysElapsed} of {results.deadlineDays}
              </span>
            </div>

            {/* Live SVG Penalty Escalation Chart */}
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
              <svg viewBox="0 0 480 110" className="w-full h-auto" role="img" aria-label="Statutory deposit return timeline and penalty escalation meter">
                <rect x="10" y="38" width="460" height="12" rx="6" fill="#e2e8f0" />
                {(() => {
                  const maxDays = Math.max(results.deadlineDays * 1.5, results.effectiveDaysElapsed + 5, 30);
                  const deadlineX = 10 + Math.min(460, Math.round((results.deadlineDays / maxDays) * 460));
                  const currentX = 10 + Math.min(460, Math.round((results.effectiveDaysElapsed / maxDays) * 460));
                  return (
                    <>
                      <rect
                        x="10"
                        y="38"
                        width={Math.max(8, currentX - 10)}
                        height="12"
                        rx="6"
                        fill={results.isOverdue ? '#e11d48' : '#0284c7'}
                      />
                      <line x1={deadlineX} y1="22" x2={deadlineX} y2="64" stroke="#0f2747" strokeWidth="2" strokeDasharray="3 3" />
                      <text x={deadlineX} y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f2747">
                        Day {results.deadlineDays} Deadline
                      </text>
                      <circle cx={currentX} cy="44" r="7" fill={results.isOverdue ? '#be123c' : '#0369a1'} stroke="#ffffff" strokeWidth="2" />
                      <text x={Math.min(440, Math.max(40, currentX))} y="78" textAnchor="middle" fontSize="10" fontWeight="700" fill={results.isOverdue ? '#be123c' : '#0369a1'}>
                        You: Day {results.effectiveDaysElapsed}
                      </text>
                      <text x="10" y="98" fontSize="10" fill="#475569">
                        Day 0: Principal Only ({fmt(results.principalClaim)})
                      </text>
                      <text x="470" y="98" textAnchor="end" fontSize="10" fontWeight="700" fill="#059669">
                        Post-Deadline: {fmt(results.principalClaim + (results.isOverdue ? results.statutoryDamages : results.projectedDamages))} ({statute.penaltyMultiplier}x)
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>

            <PrincipalVsPenaltyBarSvg
              stateName={statute.name}
              principalClaim={results.principalClaim}
              statutoryDamages={results.statutoryDamages}
              totalClaim={results.totalClaim}
              multiplier={statute.penaltyMultiplier}
              isAdditive={Boolean(statute.penaltyAdditive)}
              fmt={fmt}
            />

            {/* Part 2: Small Claims Court Eligibility Check */}
            <div className="border-t border-slate-100 pt-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                Action Dashboard · Part 2 of 3
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                <h3 className="text-base font-extrabold text-[#0f2747]">
                  {statute.name} Small Claims Court Eligibility Check
                </h3>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${results.withinSmallClaims ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  {results.withinSmallClaims ? '✓ Eligible for Small Claims' : '⚠ Exceeds Small Claims Cap'}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                {results.withinSmallClaims
                  ? `Your total statutory claim of ${fmt(results.totalClaim)} is within ${statute.name}'s ${fmt(statute.smallClaimsLimitUsd)} small claims limit. Estimated filing fee is ${fmt(results.filingFee)} (${results.filingRoiMultiple}x gross ROI).`
                  : `Your total statutory claim of ${fmt(results.totalClaim)} exceeds ${statute.name}'s ${fmt(statute.smallClaimsLimitUsd)} small claims cap. You may waive the excess to file in small claims or file in limited civil court.`}
              </p>
            </div>

            {/* Part 3: Next-Step Decision Cards */}
            <div className="border-t border-slate-100 pt-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2">
                Action Dashboard · Part 3 of 3 — Next-Step Decision Cards
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href="/calculators/wear-and-tear-deduction/"
                  className="block rounded-xl border border-slate-200 bg-slate-50 hover:border-[#0f2747] p-3 transition no-underline"
                >
                  <div className="text-xs font-extrabold text-[#0f2747]">1. Audit Deductions</div>
                  <div className="text-[11px] text-slate-600 mt-1">
                    Apply HUD 4350.3 useful-life depreciation to carpet &amp; paint charges.
                  </div>
                </a>
                <a
                  href="/calculators/small-claims-roi/"
                  className="block rounded-xl border border-slate-200 bg-slate-50 hover:border-[#0f2747] p-3 transition no-underline"
                >
                  <div className="text-xs font-extrabold text-[#0f2747]">2. Check Filing ROI</div>
                  <div className="text-[11px] text-slate-600 mt-1">
                    Model court fees, service costs, and net recovery in {statute.name}.
                  </div>
                </a>
                <a
                  href="/research/2026-2027-50-state-security-deposit-index/"
                  className="block rounded-xl border border-slate-200 bg-slate-50 hover:border-[#0f2747] p-3 transition no-underline"
                >
                  <div className="text-xs font-extrabold text-[#0f2747]">3. 50-State Index</div>
                  <div className="text-[11px] text-slate-600 mt-1">
                    Compare {statute.name} ({results.deadlineDays}d / {statute.penaltyMultiplier}x) against all 50 states.
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showSampleModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Redacted Statutory Demand Sample"
          onClick={() => setShowSampleModal(false)}
        >
          <div
            className="max-w-lg w-full rounded-2xl bg-white border-2 border-[#c8a24a] shadow-2xl p-6 space-y-4 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <div className="text-[11px] font-black uppercase tracking-wider text-amber-700">Redacted 1-Page Sample Preview</div>
                <h4 className="text-lg font-extrabold text-[#0f2747]">USPS Certified Mail Demand &amp; HUD Ledger (.DOCX / .XLSX)</h4>
              </div>
              <button
                type="button"
                onClick={() => setShowSampleModal(false)}
                className="rounded-lg px-2.5 py-1 text-sm font-bold text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Close sample preview"
              >
                ✕
              </button>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-700 space-y-2 leading-relaxed">
              <div className="font-bold text-slate-900">VIA USPS CERTIFIED MAIL — RETURN RECEIPT REQUESTED</div>
              <div>RE: Statutory Demand for Return of Security Deposit ({statute.statuteCitation})</div>
              <div className="border-t border-slate-200 pt-2">
                • Principal Withheld: {fmt(results.principalClaim)} | Statutory Penalty ({statute.penaltyMultiplier}x): +{fmt(results.statutoryDamages)}<br />
                • Total Statutory Exposure: <strong>{fmt(results.totalClaim)}</strong><br />
                • Demand Cure Window: 10 Calendar Days Prior to Small Claims Filing
              </div>
              <div className="text-emerald-700 font-bold pt-1">+ Includes .XLSX HUD 5-Yr Carpet &amp; 3-Yr Paint Proration Sheet</div>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowSampleModal(false)}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
              <a
                href="/toolkits/?src=calc_sample_modal"
                className="rounded-lg bg-[#0f2747] hover:bg-slate-800 px-4 py-2 text-xs font-black text-white no-underline"
              >
                Inspect Full Defense Suite →
              </a>
            </div>
          </div>
        </div>
      )}

      <StatutoryBriefBox
        title={`${statute.name} Security Deposit Statutory Audit`}
        jurisdiction={statute.name}
        citation={statute.statuteCitation}
        metrics={[
          { label: 'Principal Withheld', value: fmt(results.principalClaim) },
          { label: 'Statutory Penalty', value: fmt(results.statutoryDamages) },
          { label: 'Total Claim', value: fmt(results.totalClaim), highlight: true },
          { label: 'Statutory Clock', value: `${results.effectiveDaysElapsed} / ${results.deadlineDays} days` }
        ]}
        verdict={statute.keyExecutiveTakeaway}
        noticeText={noticeText}
      />

      {/* Live Personalized A4 Demand Letter Preview (Sharp Top + Blurred Bottom) */}
      <div className="rounded-2xl border-2 border-slate-300 bg-white shadow-lg overflow-hidden">
        <div className="bg-slate-900 px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-white">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>Live Personalized Draft · Ready for {statute.name}</span>
          </div>
          <span className="text-[11px] font-mono text-slate-300">{statute.statuteCitation}</span>
        </div>

        <div className="p-6 sm:p-8 font-serif text-slate-800 space-y-4">
          {/* Sharp Top Half */}
          <div className="border-b border-slate-200 pb-4 space-y-2">
            <div className="text-[11px] font-sans font-bold uppercase tracking-widest text-rose-700">
              VIA USPS CERTIFIED MAIL — RETURN RECEIPT REQUESTED
            </div>
            <h4 className="text-lg font-extrabold text-slate-950 font-sans">
              FORMAL STATUTORY DEMAND FOR SECURITY DEPOSIT REFUND ({statute.name.toUpperCase()})
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-sans">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                <div className="text-slate-500">Deposit Withheld</div>
                <div className="font-extrabold text-slate-900 text-sm tabular-nums">{fmt(results.principalClaim)}</div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                <div className="text-slate-500">Statutory Penalty ({statute.penaltyMultiplier}x)</div>
                <div className="font-extrabold text-emerald-700 text-sm tabular-nums">+{fmt(results.statutoryDamages)}</div>
              </div>
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5">
                <div className="text-emerald-800 font-semibold">Total Demand Claim</div>
                <div className="font-extrabold text-emerald-900 text-sm tabular-nums">{fmt(results.totalClaim)}</div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                <div className="text-slate-500">Statutory Clock</div>
                <div className="font-extrabold text-slate-900 text-sm tabular-nums">{results.effectiveDaysElapsed} / {results.deadlineDays}d</div>
              </div>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-800">
            <strong>Dear [Landlord / Property Management],</strong> Under <strong>{statute.statuteCitation}</strong>, you were legally required to return my <strong>{fmt(depositPaid)}</strong> security deposit or provide an itemized deduction accounting within <strong>{results.deadlineDays} days</strong>. To date, <strong>{fmt(results.principalClaim)}</strong> remains wrongfully withheld{results.isOverdue ? ` (${results.daysOverdue} days overdue)` : ''}, exposing you to <strong>{fmt(results.totalClaim)}</strong> in principal plus statutory damages.
          </p>

          {/* Blurred Bottom Half with Floating Unlock CTA */}
          <div className="relative pt-2">
            <div className="select-none pointer-events-none blur-[3.5px] opacity-65 space-y-3 text-sm leading-relaxed text-slate-700">
              <p>
                <strong>2. ITEMIZED WEAR-AND-TEAR &amp; DEPRECIATION REBUTTAL:</strong> Any deduction of {fmt(wearAndTearDeduction)} for ordinary wear, repainting, or depreciated flooring violates {statute.name} statutory useful-life proration rules and must be refunded in full.
              </p>
              <p>
                <strong>3. FINAL CURE DEMAND (7 CALENDAR DAYS):</strong> Remit {fmt(results.principalClaim)} via check or ACH within 7 calendar days or a Small Claims complaint seeking {fmt(results.totalClaim)} plus filing fees ({fmt(results.filingFee)}) will be filed immediately.
              </p>
              <div className="pt-2 font-mono text-xs border-t border-slate-200">
                Sincerely, [Your Printed Name] · Certified Tracking #: [USPS Label]
              </div>
            </div>

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-white via-white/85 to-transparent p-4 text-center">
              <a
                href={`https://mail.lianu.com/api/creem/checkout?pid=prod_11T9tlT3v6WqVnOyHk9Tnb`}
                data-offer-id="pdt_0NszjPtYBALqTp2fjXLnN"
                onClick={() => {
                  try {
                    localStorage.setItem('tenantfig_last_calc', JSON.stringify({
                      stateCode,
                      stateName: statute.name,
                      statuteCitation: statute.statuteCitation,
                      depositPaid,
                      withheldAmount,
                      wearAndTearDeduction,
                      principalClaim: results.principalClaim,
                      statutoryDamages: results.statutoryDamages,
                      totalClaim: results.totalClaim,
                      deadlineDays: results.deadlineDays,
                      daysOverdue: results.daysOverdue,
                      penaltyMultiplier: statute.penaltyMultiplier,
                      smallClaimsLimitUsd: statute.smallClaimsLimitUsd,
                      savedAt: new Date().toISOString(),
                    }));
                  } catch {}
                }}
                className="inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-500 px-6 py-3.5 text-sm font-black text-white shadow-lg transition no-underline font-sans"
              >
                Unlock Your Custom {statute.name} Demand Letter + 7-File Kit ($9.90) →
              </a>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] font-sans text-slate-600">
                <span>✓ Pre-filled with your {fmt(results.totalClaim)} claim</span>
                <span>✓ Instant .DOCX + .XLSX + Printable PDF</span>
              </div>
              <div className="mt-1.5 text-[10px] font-sans font-semibold text-emerald-800 bg-emerald-100/80 border border-emerald-300 rounded-full px-3 py-0.5">
                100% Private · Zero Subscription Trap (vs. LawDepot/DoNotPay) · Instant State Demand Letter Preview
              </div>
            </div>
          </div>
        </div>
      </div>

      <VipConversionModule
        stateCode={stateCode}
        stateName={statute.name}
        statuteCitation={statute.statuteCitation}
        deadlineDays={results.deadlineDays}
        depositPaid={depositPaid}
        principalClaim={results.principalClaim}
        wearAndTearDeduction={wearAndTearDeduction}
        totalClaim={results.totalClaim}
        daysOverdue={results.daysOverdue}
        isOverdue={results.isOverdue}
        filingFee={results.filingFee}
        onBeforeCheckout={() => {
          try {
            localStorage.setItem('tenantfig_last_calc', JSON.stringify({
              stateCode,
              stateName: statute.name,
              statuteCitation: statute.statuteCitation,
              depositPaid,
              withheldAmount,
              wearAndTearDeduction,
              principalClaim: results.principalClaim,
              statutoryDamages: results.statutoryDamages,
              totalClaim: results.totalClaim,
              deadlineDays: results.deadlineDays,
              daysOverdue: results.daysOverdue,
              penaltyMultiplier: statute.penaltyMultiplier,
              smallClaimsLimitUsd: statute.smallClaimsLimitUsd,
              savedAt: new Date().toISOString(),
            }));
          } catch {}
        }}
      />

      <ToolPaywallDossier
        badge="2027 STARTER KIT · 7-FILE BUNDLE"
        title="21-Day Security Deposit Demand Letter & Itemized Deduction Rebuttal Kit (2027)"
        desc="Everything you need to recover your deposit for only $9.90: 7-file .DOCX + .XLSX + 50-State DB + .PDF bundle."
        price="$9.90"
        pid="pdt_0NszjPtYBALqTp2fjXLnN"
        features={[
          '2x/3x Certified Mail Demand Letter .DOCX',
          'Carpet/Paint Depreciation .XLSX',
          '50-State Statutory DB',
          'Small Claims Playbook .PDF'
        ]}
        dynamicAmount={fmt(results.totalClaim)}
        docType="21-Day Security Deposit Demand & Rebuttal Kit (2027)"
        storageKey="deposit_penalty"
        sampleLines={[
          { label: 'Jurisdiction', value: statute.name },
          { label: 'Principal + Penalty', value: fmt(results.totalClaim) },
          { label: 'Small Claims Limit', value: fmt(statute.smallClaimsLimitUsd) }
        ]}
      />
    </div>
  );
}
