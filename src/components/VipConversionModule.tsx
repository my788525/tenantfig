'use client';

import { useEffect, useRef, useState } from 'react';

// Dodo Payments Checkout URLs
// Tier 1 ($9): Single Demand Letter
export const DODO_TIER1_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_11T9tlT3v6WqVnOyHk9Tnb&src=tenantfig_tier1&redirect_url=https%3A%2F%2Ftenantfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';
// Tier 2 ($19): Complete Small Claims Action Dossier (MOST POPULAR)
// TODO: Replace with $19 Complete Small Claims Action Dossier Dodo link when created
export const DODO_TIER2_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_11T9tlT3v6WqVnOyHk9Tnb&src=tenantfig_tier2_dossier&redirect_url=https%3A%2F%2Ftenantfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';

interface VipConversionModuleProps {
  stateCode: string;
  stateName: string;
  statuteCitation: string;
  deadlineDays: number;
  depositPaid: number;
  principalClaim: number;
  wearAndTearDeduction: number;
  totalClaim: number;
  daysOverdue: number;
  isOverdue: boolean;
  filingFee: number;
  onBeforeCheckout?: () => void;
}

function trackVipEvent(eventName: string, payload: Record<string, unknown>) {
  try {
    const w = window as unknown as {
      matrixAnalytics?: { track?: (name: string, data?: Record<string, unknown>) => void };
      _m?: { track?: (name: string, data?: Record<string, unknown>) => void };
    };
    if (w.matrixAnalytics?.track) {
      w.matrixAnalytics.track(eventName, payload);
    } else if (w._m?.track) {
      w._m.track(eventName, payload);
    }
  } catch {
    // Safe no-op if analytics helper is absent
  }
}

export default function VipConversionModule({
  stateCode,
  stateName,
  statuteCitation,
  deadlineDays,
  depositPaid,
  principalClaim,
  wearAndTearDeduction,
  totalClaim,
  daysOverdue,
  isOverdue,
  filingFee,
  onBeforeCheckout,
}: VipConversionModuleProps) {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [viewedTracked, setViewedTracked] = useState(false);

  const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(n);

  const [todayStr, setTodayStr] = useState('');
  useEffect(() => {
    setTodayStr(
      new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    );
  }, []);

  // [C5] IntersectionObserver for vip_preview_viewed (once)
  useEffect(() => {
    const el = previewRef.current;
    if (!el || viewedTracked || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trackVipEvent('vip_preview_viewed', {
            site: 'tenantfig.com',
            state: stateCode,
            amount: totalClaim,
          });
          setViewedTracked(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [stateCode, totalClaim, viewedTracked]);

  // [C4] Download .ics statutory deadline reminder
  const downloadIcsReminder = () => {
    trackVipEvent('vip_free_checklist_clicked', {
      site: 'tenantfig.com',
      state: stateCode,
      action: 'ics_reminder',
    });
    const target = new Date();
    target.setDate(target.getDate() + Math.max(1, deadlineDays));
    const ymd = target.toISOString().slice(0, 10).replace(/-/g, '');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//TenantFig//Statutory Deadline Reminder//EN',
      'BEGIN:VEVENT',
      `UID:tenantfig-${stateCode}-${ymd}@tenantfig.com`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
      `DTSTART;VALUE=DATE:${ymd}`,
      `SUMMARY:${stateName} Security Deposit Statutory Deadline (${statuteCitation})`,
      `DESCRIPTION:Check Certified Mail receipt & landlord itemized accounting for your ${fmt(totalClaim)} claim. Return to https://tenantfig.com/calculators/security-deposit-penalty/ to generate your Demand Dossier.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${stateCode.toLowerCase()}-deposit-deadline-reminder.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrintChecklist = () => {
    trackVipEvent('vip_free_checklist_clicked', {
      site: 'tenantfig.com',
      state: stateCode,
      action: 'print_checklist',
    });
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <section
      ref={previewRef}
      aria-label="Submission-Ready Statutory Demand Dossier"
      className="space-y-5"
    >
      {/* [C1] DYNAMIC FROSTED-GLASS PRE-FILLED PAGE-1 PREVIEW */}
      <div className="bg-white rounded-2xl border-2 border-slate-300 shadow-md overflow-hidden">
        <div className="bg-slate-900 text-white px-5 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              Page 1 Preview · Auto-Populated From Your Numbers
            </span>
          </div>
          <span className="text-[11px] font-semibold bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 px-2.5 py-0.5 rounded-full">
            Verified 2026 State Statute · Unlike Generic AI Drafts
          </span>
        </div>

        <div className="p-6 font-serif text-slate-900 space-y-4">
          {/* Top ~30% Razor-Sharp */}
          <div className="border-b border-slate-200 pb-3 flex flex-wrap justify-between gap-2 text-xs text-slate-600 font-sans">
            <div>
              <strong className="text-slate-900">VIA USPS CERTIFIED MAIL · RETURN RECEIPT REQUESTED</strong>
              <div>Date: {todayStr} · Jurisdiction: {stateName} ({statuteCitation})</div>
            </div>
            <div className="text-right">
              <div>Statutory Window: <strong>{deadlineDays} Days</strong></div>
              <div>Total Statutory Claim: <strong className="text-emerald-700">{fmt(totalClaim)}</strong></div>
            </div>
          </div>

          <div className="text-xs font-sans font-bold uppercase tracking-wide text-slate-800 bg-slate-100 px-3 py-2 rounded-lg border border-slate-200">
            RE: Formal Statutory Demand for Return of Security Deposit ({fmt(depositPaid)}) &amp; HUD 4350.3 Wear-and-Tear Rebuttal
          </div>

          <p className="text-sm leading-relaxed text-slate-800">
            <strong>Dear [Landlord / Property Management],</strong> Under <strong>{statuteCitation}</strong>, you were required to return my <strong>{fmt(depositPaid)}</strong> security deposit or provide an itemized deduction accounting within <strong>{deadlineDays} days</strong>. To date, <strong>{fmt(principalClaim)}</strong> remains wrongfully withheld{isOverdue ? ` (${daysOverdue} days overdue)` : ''}, exposing you to <strong>{fmt(totalClaim)}</strong> in principal plus statutory damages.
          </p>

          {/* Bottom ~70% Frosted-Glass */}
          <div className="relative pt-2">
            <div
              className="select-none pointer-events-none space-y-3 text-sm leading-relaxed text-slate-700 p-3 rounded-xl bg-slate-50/70"
              style={{ filter: 'blur(5px)' }}
            >
              <p>
                <strong>2. ITEMIZED HUD 4350.3 DEPRECIATION REBUTTAL:</strong> Any deduction of {fmt(wearAndTearDeduction)} for ordinary wear, repainting, or depreciated flooring violates {stateName} useful-life proration rules and must be refunded in full.
              </p>
              <p>
                <strong>3. FINAL CURE DEMAND (7 CALENDAR DAYS):</strong> Remit {fmt(principalClaim)} via check or ACH within 7 calendar days or a Small Claims complaint seeking {fmt(totalClaim)} plus filing fees ({fmt(filingFee)}) will be filed without further notice.
              </p>
              <p>
                <strong>4. PRESERVATION OF EVIDENCE:</strong> Please preserve all move-in/move-out inspection logs, vendor invoices, and ledger entries for statutory audit.
              </p>
              <div className="pt-2 font-mono text-xs border-t border-slate-200">
                Sincerely, [Your Printed Name] · Certified Tracking #: [USPS Label]
              </div>
            </div>

            <div className="mt-3 text-center">
              <span className="inline-block text-[11px] font-sans font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1">
                Cites exact 2026 state security deposit statutes &amp; HUD 4350.3 carpet/paint depreciation tables — avoids hallucinated citations that landlords ignore.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* [C2] 2-TIER ANCHOR PRICING CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tier 1: Impulse Entry */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Tier 1 · Impulse Entry
              </span>
              <span className="text-lg font-black text-slate-900">$9</span>
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              Single Demand Letter
            </h3>
            <p className="text-xs text-slate-600">
              Submission-ready, pre-filled statutory demand letter for {stateName} (Editable DOCX + PDF).
            </p>
            <ul className="text-xs text-slate-700 space-y-1.5 pt-1">
              <li>✓ Pre-filled {stateName} Security Deposit Demand Letter (DOCX + PDF)</li>
              <li>✓ Exact 2026 statutory deadline &amp; penalty citation inserted</li>
              <li>✓ Certified Mail return-receipt addressing checklist</li>
            </ul>
          </div>

          <a
            href={DODO_TIER1_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-offer-action="buy"
            data-offer-tier="tier1"
            onClick={() => {
              onBeforeCheckout?.();
              trackVipEvent('vip_tier_clicked', {
                site: 'tenantfig.com',
                tier: 'tier1',
                state: stateCode,
                amount: totalClaim,
              });
            }}
            className="w-full inline-flex items-center justify-center rounded-xl border-2 border-slate-900 bg-white hover:bg-slate-900 hover:text-white px-4 py-3 text-xs font-black text-slate-900 transition no-underline text-center"
          >
            Get {stateName} Demand Letter ($9) →
          </a>
        </div>

        {/* Tier 2: Complete Action Dossier (MOST POPULAR) */}
        <div className="bg-slate-900 text-white rounded-2xl border-2 border-emerald-500 p-5 shadow-lg flex flex-col justify-between space-y-4 relative">
          <div className="absolute -top-3 right-4 bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow">
            MOST POPULAR
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                Tier 2 · Complete Action Dossier
              </span>
              <span className="text-lg font-black text-white">$19</span>
            </div>
            <h3 className="text-base font-extrabold text-white">
              Complete Small Claims Action Dossier
            </h3>
            <p className="text-xs text-slate-300">
              Attorney-style statutory reference kit &amp; escalation pack for your {fmt(totalClaim)} claim.
            </p>
            <ul className="text-xs text-slate-200 space-y-1.5 pt-1">
              <li>✓ Everything in Tier 1 (Pre-filled DOCX + PDF)</li>
              <li>✓ Itemized HUD 4350.3 Wear-and-Tear Depreciation Rebuttal Worksheet</li>
              <li>✓ USPS Certified Mail + Email Delivery Proof SOP (admissible timeline log)</li>
              <li>✓ Step-2 Small Claims Filing &amp; Bad-Faith Counter-Response Script</li>
            </ul>
          </div>

          <a
            href={DODO_TIER2_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-offer-action="buy"
            data-offer-tier="tier2"
            onClick={() => {
              onBeforeCheckout?.();
              trackVipEvent('vip_tier_clicked', {
                site: 'tenantfig.com',
                tier: 'tier2',
                state: stateCode,
                amount: totalClaim,
              });
            }}
            className="w-full inline-flex items-center justify-center rounded-xl bg-emerald-500 hover:bg-emerald-400 px-4 py-3 text-xs font-black text-slate-950 transition no-underline text-center shadow"
          >
            Download Your {stateName} {fmt(totalClaim)} Demand Dossier ($19) →
          </a>
        </div>
      </div>

      {/* [C3] NORTH AMERICAN CHECKOUT TRUST STRIP */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px] font-semibold text-slate-700">
        <div>✓ Instant PDF + Editable DOCX Download</div>
        <div>✓ No Account or Subscription Required</div>
        <div>✓ Apple Pay · Google Pay · Major Cards (Dodo Payments)</div>
        <div>✓ 14-Day Money-Back Guarantee · support@tenantfig.com</div>
      </div>

      {/* [C4] "NOT READY YET" RETENTION HOOK */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3 print:border-slate-400">
        <div className="space-y-0.5">
          <div className="text-xs font-extrabold text-slate-900">
            Need time to gather receipts or move-out photos first?
          </div>
          <div className="text-[11px] text-slate-600">
            Save a free {stateName} statutory checklist or add your {deadlineDays}-day deadline to your calendar.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <button
            type="button"
            onClick={handlePrintChecklist}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-800 transition cursor-pointer"
          >
            Print Free {stateName} Deposit Deadline &amp; Photo Checklist
          </button>
          <button
            type="button"
            onClick={downloadIcsReminder}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800 transition cursor-pointer"
          >
            + Add {deadlineDays}-Day Deadline (.ics)
          </button>
        </div>
      </div>
    </section>
  );
}
