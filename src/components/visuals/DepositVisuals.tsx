'use client';

import React, { useRef, useState } from 'react';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';

export function EmbedCopyBar({
  title,
  canonicalUrl,
  svgRef
}: {
  title: string;
  canonicalUrl: string;
  svgRef: React.RefObject<SVGSVGElement | null>;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const svgMarkup = svgRef.current
      ? svgRef.current.outerHTML
      : `<svg viewBox="0 0 760 150" role="img" aria-label="${title}"><title>${title}</title></svg>`;
    const snippet = `<figure style="margin:0;padding:16px;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;font-family:system-ui,-apple-system,sans-serif;">\n  ${svgMarkup}\n  <figcaption style="margin-top:8px;font-size:12px;color:#475569;">Source: <a href="${canonicalUrl}" rel="canonical" target="_blank" style="color:#0f2747;font-weight:700;">TenantFig — ${title}</a> (Free with Attribution)</figcaption>\n</figure>`;
    navigator.clipboard?.writeText(snippet).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 mt-3">
      <span className="text-[11px] text-slate-500">
        Free to embed on blogs, legal aid sites &amp; tenant portals with attribution.
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f2747] hover:bg-slate-800 text-white px-3 py-1.5 text-xs font-bold transition cursor-pointer"
      >
        {copied ? '✓ Embed Code Copied' : 'Copy Embed Code (Free with Attribution)'}
      </button>
    </div>
  );
}

export function DepositDeadlineMapSvg() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const getTierColor = (days: number) => {
    if (days <= 15) return { fill: '#059669', text: '#ffffff', label: '14–15d' };
    if (days <= 21) return { fill: '#0284c7', text: '#ffffff', label: '21d' };
    if (days <= 30) return { fill: '#d97706', text: '#ffffff', label: '30d' };
    return { fill: '#e11d48', text: '#ffffff', label: '45–60d' };
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
            50-State Statutory Visual
          </div>
          <h3 className="text-base font-extrabold text-[#0f2747]">
            2026–2027 Security Deposit Return Deadline Map (All 50 States + DC)
          </h3>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#059669] inline-block" /> 14–15d</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#0284c7] inline-block" /> 21d</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#d97706] inline-block" /> 30d</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-[#e11d48] inline-block" /> 45–60d</span>
        </div>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 780 310"
        className="w-full h-auto bg-slate-50 rounded-xl border border-slate-200"
        role="img"
        aria-label="50-State Security Deposit Return Deadline SVG Map"
      >
        <title>2026–2027 50-State Security Deposit Return Deadline Map</title>
        {TENANT_STATUTES_2026.slice(0, 51).map((st, idx) => {
          const col = idx % 11;
          const row = Math.floor(idx / 11);
          const x = 14 + col * 69;
          const y = 14 + row * 57;
          const tier = getTierColor(st.itemizedReturnDays);
          return (
            <g key={st.code}>
              <rect x={x} y={y} width="62" height="48" rx="6" fill={tier.fill} />
              <text x={x + 31} y={y + 21} textAnchor="middle" fontSize="13" fontWeight="800" fill={tier.text}>
                {st.code}
              </text>
              <text x={x + 31} y={y + 37} textAnchor="middle" fontSize="10" fontWeight="600" fill={tier.text}>
                {st.itemizedReturnDays}d · {st.penaltyMultiplier}x
              </text>
            </g>
          );
        })}
      </svg>

      <EmbedCopyBar
        title="2026–2027 50-State Security Deposit Return Deadline Map"
        canonicalUrl="https://tenantfig.com/research/2026-2027-50-state-security-deposit-index/"
        svgRef={svgRef}
      />
    </div>
  );
}

export function MoveOutToSmallClaimsTimelineSvg() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const steps = [
    { day: 'Day 0', title: 'Move-Out & Forwarding Addr', desc: 'Send forwarding address via certified mail + photo/video walkthrough.' },
    { day: 'Day 14–60', title: 'Statutory Return Window', desc: 'Landlord must return deposit or mail itemized deductions + receipts.' },
    { day: 'Day +5', title: 'Certified Demand Letter', desc: 'Cite state statute & HUD 4350.3 depreciation; give 5–10d cure window.' },
    { day: 'Day +15', title: 'Small Claims Court Filing', desc: 'File for principal + 2x–3x statutory damages + court costs.' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="mb-3">
        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
          Escalation Workflow
        </div>
        <h3 className="text-base font-extrabold text-[#0f2747]">
          Move-Out to Small Claims Statutory Timeline
        </h3>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 760 150"
        className="w-full h-auto bg-slate-50 rounded-xl border border-slate-200"
        role="img"
        aria-label="Move-Out to Small Claims Statutory Timeline SVG"
      >
        <title>Move-Out to Small Claims Statutory Timeline</title>
        <line x1="70" y1="45" x2="690" y2="45" stroke="#0f2747" strokeWidth="3" />
        {steps.map((step, i) => {
          const cx = 70 + i * 206;
          return (
            <g key={step.day}>
              <circle cx={cx} cy="45" r="14" fill="#059669" stroke="#ffffff" strokeWidth="3" />
              <text x={cx} y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f2747">
                {step.day}
              </text>
              <text x={cx} y="78" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f2747">
                {step.title}
              </text>
              <text x={cx} y="96" textAnchor="middle" fontSize="9.5" fill="#475569">
                {step.desc.slice(0, 34)}
              </text>
              <text x={cx} y="110" textAnchor="middle" fontSize="9.5" fill="#475569">
                {step.desc.slice(34)}
              </text>
            </g>
          );
        })}
      </svg>

      <EmbedCopyBar
        title="Move-Out to Small Claims Statutory Timeline"
        canonicalUrl="https://tenantfig.com/calculators/security-deposit-penalty/"
        svgRef={svgRef}
      />
    </div>
  );
}

export function HudUsefulLifeBarChartSvg() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const items = [
    { label: 'Interior Paint (Standard)', years: 4, max: 12, note: '3–5 yrs (HUD 4350.3)' },
    { label: 'Rental Carpet (Standard)', years: 6, max: 12, note: '5–7 yrs (HUD 4350.3)' },
    { label: 'Window Blinds / Shades', years: 6, max: 12, note: '5–7 yrs' },
    { label: 'Vinyl / Laminate Flooring', years: 10, max: 12, note: '10 yrs' },
    { label: 'Major Appliances', years: 10, max: 12, note: '10 yrs (Range/Fridge)' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="mb-3">
        <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
          HUD Handbook 4350.3 Benchmark
        </div>
        <h3 className="text-base font-extrabold text-[#0f2747]">
          Useful-Life Depreciation Lifespan Chart (Years)
        </h3>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 720 210"
        className="w-full h-auto bg-slate-50 rounded-xl border border-slate-200"
        role="img"
        aria-label="HUD Handbook 4350.3 Useful-Life Lifespan Bar Chart SVG"
      >
        <title>HUD Handbook 4350.3 Useful-Life Depreciation Lifespan Chart</title>
        {items.map((item, i) => {
          const y = 20 + i * 36;
          const barWidth = Math.round((item.years / item.max) * 340);
          return (
            <g key={item.label}>
              <text x="16" y={y + 16} fontSize="11" fontWeight="700" fill="#0f2747">
                {item.label}
              </text>
              <rect x="210" y={y + 3} width="340" height="18" rx="4" fill="#e2e8f0" />
              <rect x="210" y={y + 3} width={barWidth} height="18" rx="4" fill="#0284c7" />
              <text x="562" y={y + 16} fontSize="11" fontWeight="700" fill="#059669">
                {item.note}
              </text>
            </g>
          );
        })}
      </svg>

      <EmbedCopyBar
        title="HUD Handbook 4350.3 Useful-Life Lifespan Chart"
        canonicalUrl="https://tenantfig.com/guides/normal-wear-and-tear-vs-deductible-damage-hud-4350-3/"
        svgRef={svgRef}
      />
    </div>
  );
}

export function PrincipalVsPenaltyBarSvg({
  stateName,
  principalClaim,
  statutoryDamages,
  totalClaim,
  multiplier,
  isAdditive,
  fmt
}: {
  stateName: string;
  principalClaim: number;
  statutoryDamages: number;
  totalClaim: number;
  multiplier: number;
  isAdditive: boolean;
  fmt: (n: number) => string;
}) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const maxVal = Math.max(totalClaim, principalClaim, 1);
  const maxBarWidth = 340;
  const principalW = Math.max(8, Math.round((principalClaim / maxVal) * maxBarWidth));
  const penaltyW = Math.max(0, Math.round((statutoryDamages / maxVal) * maxBarWidth));
  const totalW = Math.max(8, Math.round((totalClaim / maxVal) * maxBarWidth));

  const rows = [
    {
      label: 'Principal Withheld',
      width: principalW,
      fill: '#0284c7',
      value: fmt(principalClaim),
      note: '1x Deposit'
    },
    {
      label: `Bad-Faith Penalty (${multiplier}x)`,
      width: penaltyW,
      fill: '#d97706',
      value: `+${fmt(statutoryDamages)}`,
      note: isAdditive ? 'Additive' : 'Inclusive'
    },
    {
      label: 'Total Statutory Claim',
      width: totalW,
      fill: '#059669',
      value: fmt(totalClaim),
      note: 'Court Max'
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
            Live Statutory Recovery Breakdown
          </div>
          <h4 className="text-sm font-extrabold text-[#0f2747]">
            {stateName}: Principal vs. {multiplier}x Bad-Faith Penalty
          </h4>
        </div>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 640 132"
        className="w-full h-auto bg-slate-50 rounded-xl border border-slate-200"
        role="img"
        aria-label={`${stateName} Principal vs ${multiplier}x Statutory Bad-Faith Penalty Bar Chart`}
      >
        <title>{`${stateName} Principal vs. ${multiplier}x Statutory Bad-Faith Penalty`}</title>
        {rows.map((row, idx) => {
          const y = 18 + idx * 38;
          return (
            <g key={row.label}>
              <text x="14" y={y + 15} fontSize="11" fontWeight="700" fill="#0f2747">
                {row.label}
              </text>
              <rect x="195" y={y + 2} width={maxBarWidth} height="18" rx="4" fill="#e2e8f0" />
              {row.width > 0 && (
                <rect x="195" y={y + 2} width={row.width} height="18" rx="4" fill={row.fill} />
              )}
              <text x="546" y={y + 15} fontSize="11" fontWeight="800" fill="#0f2747">
                {row.value}
              </text>
            </g>
          );
        })}
      </svg>

      <EmbedCopyBar
        title={`${stateName} Principal vs. ${multiplier}x Statutory Bad-Faith Penalty`}
        canonicalUrl="https://tenantfig.com/calculators/security-deposit-penalty/"
        svgRef={svgRef}
      />
    </div>
  );
}
