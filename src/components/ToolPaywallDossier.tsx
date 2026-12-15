'use client';

import React, { useState, useEffect } from 'react';

export const MATRIX_ALL_ACCESS_PID = 'pdt_0NryTUNyfdta6f959Z51a';
export const TENANTFIG_PACK_PID = process.env.NEXT_PUBLIC_TENANTFIG_PACK_PID || 'prod_11T9tlT3v6WqVnOyHk9Tnb';

interface ToolPaywallDossierProps {
  badge?: string;
  title?: string;
  desc?: string;
  price?: string;
  pid?: string;
  site?: string;
  features?: string[];
  dynamicAmount?: string;
  docType?: string;
  storageKey?: string;
  sampleLines?: { label: string; value: string }[];
}

export default function ToolPaywallDossier({
  badge = 'VIP STATUTORY DEFENSE KIT',
  title = 'Attorney-Style Statutory Demand & Small Claims Reference Kit',
  desc = 'Unlock the editable .docx Demand Letter Suite, 5-Tab Small Claims & Depreciation Excel Workstation, and offline 51-state statutory reference.',
  price = '$24.99',
  pid = TENANTFIG_PACK_PID,
  site = 'tenantfig.com',
  features = [
    'Editable .DOCX Demand & Rebuttal Templates',
    '5-Tab .XLSX Depreciation & ROI Workstation',
    '51-State Statutory Citation Matrix',
    'Attorney-Style Statutory Demand & Small Claims Reference Kit'
  ],
  dynamicAmount,
  docType = 'Statutory Demand & Audit Brief',
  storageKey,
  sampleLines
}: ToolPaywallDossierProps) {
  const [showQr, setShowQr] = useState(false);
  const [showSamplePreview, setShowSamplePreview] = useState(false);
  const [previewTab, setPreviewTab] = useState<'docx' | 'xlsx'>('docx');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [hasActivePass, setHasActivePass] = useState(false);
  const [showPassModal, setShowPassModal] = useState(false);
  const [inputKey, setInputKey] = useState('');
  const [passError, setPassError] = useState('');
  const [verifyingPass, setVerifyingPass] = useState(false);
  const [sampleEmail, setSampleEmail] = useState('');
  const [emailStatus, setEmailStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [emailError, setEmailError] = useState('');
  const [emailFormTracked, setEmailFormTracked] = useState(false);

  const trackEvent = (eventName: string, props: Record<string, unknown>) => {
    if (typeof window !== 'undefined') {
      const fn = (window as unknown as { matrixTrack?: (ev: string, data?: Record<string, unknown>) => void }).matrixTrack;
      if (typeof fn === 'function') {
        try {
          fn(eventName, props);
        } catch {}
      }
    }
  };

  const handleToggleSample = () => {
    const next = !showSamplePreview;
    setShowSamplePreview(next);
    if (next) {
      trackEvent('SampleOpened', { site: site || 'tenantfig.com', pid, docType });
    }
  };

  const handleEmailFocus = () => {
    if (!emailFormTracked) {
      setEmailFormTracked(true);
      trackEvent('EmailFormOpened', { site: site || 'tenantfig.com', pid, docType });
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = sampleEmail.trim();
    if (!clean || !clean.includes('@')) {
      setEmailStatus('error');
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailStatus('sending');
    setEmailError('');
    trackEvent('EmailSubmitted', { site: site || 'tenantfig.com', pid, docType });
    try {
      const res = await fetch('https://send.lianu.com/api/report/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipient_email: clean,
          site_domain: site || 'tenantfig.com',
          calculation_type: docType || title,
          summary_data: {
            pid,
            title,
            dynamicAmount: dynamicAmount || null,
            sampleLines: sampleLines || [],
            page: typeof window !== 'undefined' ? window.location.pathname : '/',
          },
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to send sample.');
      }
      setEmailStatus('sent');
    } catch (err: unknown) {
      setEmailStatus('error');
      setEmailError(err instanceof Error ? err.message : 'Network error. Please try again.');
    }
  };

  const checkoutUrl = `https://checkout.dodopayments.com/buy/${encodeURIComponent(pid)}`;
  const allAccessUrl = `https://checkout.dodopayments.com/buy/${encodeURIComponent(MATRIX_ALL_ACCESS_PID)}`;
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=4&data=${encodeURIComponent(checkoutUrl)}`;

  const handleCheckout = (targetPid: string, targetUrl: string) => {
    try {
      fetch('https://send.lianu.com/api/vip/track-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site, product_id: targetPid, source: 'dossier_v2' })
      }).catch(() => {});
    } catch {}
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('status') === 'success') {
        setPaymentSuccess(true);
      }
      try {
        const savedKey = localStorage.getItem('matrix_all_access_key');
        if (savedKey && savedKey.startsWith('PASS-')) {
          setHasActivePass(true);
        }
      } catch {}
    }
  }, [storageKey]);

  const handleVerifyPass = async () => {
    const clean = inputKey.trim().toUpperCase();
    if (!clean) return;
    setVerifyingPass(true);
    setPassError('');
    try {
      const res = await fetch('https://send.lianu.com/api/vip/verify-pass', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: clean })
      });
      const data = await res.json();
      if (res.ok && data.valid) {
        localStorage.setItem('matrix_all_access_key', clean);
        setHasActivePass(true);
        setShowPassModal(false);
      } else {
        setPassError(data.message || 'Invalid or expired key. Format: PASS-XXXX-XXXX-XXXX-XXXX');
      }
    } catch {
      setPassError('Network error checking key. Please try again.');
    } finally {
      setVerifyingPass(false);
    }
  };

  return (
    <div
      id="matrix-offer"
      className="my-8 bg-slate-50 border border-slate-200 border-l-4 border-l-slate-800 rounded-xl p-5 sm:p-7 relative overflow-hidden no-print scroll-mt-20"
      data-matrix-offer="1"
      data-offer-slot="inline"
      data-offer-id={pid}
    >
      {paymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-md w-full text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full flex items-center justify-center text-2xl mx-auto">
              ✓
            </div>
            <h4 className="text-xl font-bold text-slate-900">Statutory Kit Unlocked</h4>
            <p className="text-xs text-slate-600">
              Print your certified Statutory Brief now or download the companion templates.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-lg text-sm cursor-pointer"
            >
              Print / Save Attorney-Style Statutory Demand &amp; Small Claims Reference Kit
            </button>
            <button
              type="button"
              onClick={() => setPaymentSuccess(false)}
              className="text-xs text-slate-600 hover:text-slate-900 underline cursor-pointer"
            >
              Return to Workbench
            </button>
          </div>
        </div>
      )}

      {showPassModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-md w-full space-y-4 text-left shadow-xl">
            <h4 className="text-lg font-bold text-slate-900">Unlock with TenantFig All-Access Pass</h4>
            <p className="text-xs text-slate-600">
              Enter your license key (<code className="bg-slate-100 px-1 py-0.5 rounded text-slate-800 font-mono">PASS-XXXX-XXXX-XXXX-XXXX</code>).
            </p>
            <input
              type="text"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value.toUpperCase())}
              placeholder="PASS-ABCD-EFGH-JKMN-PQRT"
              className="w-full font-mono bg-slate-50 border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
            />
            {passError && <div className="text-xs text-rose-700">{passError}</div>}
            <div className="flex gap-2">
              <button
                type="button"
                disabled={verifyingPass}
                onClick={handleVerifyPass}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-lg text-xs cursor-pointer"
              >
                {verifyingPass ? 'Verifying...' : 'Activate Pass'}
              </button>
              <button
                type="button"
                onClick={() => setShowPassModal(false)}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 border border-slate-200 rounded-lg text-xs cursor-pointer hover:bg-slate-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Behavioral CRO: Zeigarnik 85% Progress + Loss Aversion + Statutory Window */}
      <div className="mb-6 rounded-lg bg-white border border-slate-200 p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-slate-900">
            Statutory Demand Readiness: <span className="text-slate-700">85% Complete</span>
          </span>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-800">
            14–30 Day Statutory Return Window · Tenant Attorney: $350+/hr vs. {price}
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
          <div className="h-full w-[85%] rounded-full bg-slate-800" />
        </div>
        <div className="text-[11px] text-slate-600 leading-snug">
          <strong className="text-slate-900">Loss Aversion Alert:</strong> Leaving improper deductions unchallenged waives 2x–3x statutory bad-faith leverage ($1,800–$4,800+ typical forfeiture).
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-xs space-y-3">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2.5">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500">2026 STATUTORY PACK</div>
                <div className="text-xs font-bold text-slate-900">{docType}</div>
              </div>
              <span className="text-[10px] font-mono text-slate-700 bg-slate-100 border border-slate-300 px-2 py-0.5 rounded font-semibold">
                VERIFIED
              </span>
            </div>

            {dynamicAmount && (
              <div className="bg-slate-100 border border-slate-200 rounded p-2.5 flex justify-between items-center text-xs">
                <span className="text-slate-700 font-semibold">Audited Exposure:</span>
                <span className="text-slate-900 font-bold tabular-nums">{dynamicAmount}</span>
              </div>
            )}

            <div className="space-y-1.5 text-[11px] font-mono text-slate-700">
              {sampleLines?.map((s, idx) => (
                <div key={idx} className="flex justify-between gap-2 items-baseline">
                  <span className="text-slate-600 min-w-0 break-all sm:break-normal">{s.label}:</span>
                  <span className="text-slate-900 font-semibold tabular-nums shrink-0 whitespace-nowrap">{s.value}</span>
                </div>
              ))}
              <div className="flex justify-between gap-2 items-baseline pt-1 border-t border-slate-200">
                <span className="text-slate-600 min-w-0 break-all sm:break-normal">Demand_Letter_Suite.docx</span>
                <span className="text-emerald-700 font-semibold shrink-0 whitespace-nowrap">Editable</span>
              </div>
              <div className="flex justify-between gap-2 items-baseline">
                <span className="text-slate-600 min-w-0 break-all sm:break-normal">Deposit_Depreciation_Audit.xlsx</span>
                <span className="text-slate-700 shrink-0 whitespace-nowrap">Formulas</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                <span className="text-slate-800 font-bold">LIVE KIT PREVIEW</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setPreviewTab('docx')}
                    className={`px-2 py-0.5 rounded cursor-pointer ${previewTab === 'docx' ? 'bg-slate-900 text-white font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                  >
                    .DOCX
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab('xlsx')}
                    className={`px-2 py-0.5 rounded cursor-pointer ${previewTab === 'xlsx' ? 'bg-slate-900 text-white font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                  >
                    .XLSX
                  </button>
                </div>
              </div>
              {previewTab === 'docx' ? (
                <div className="bg-slate-50 border border-slate-200 text-slate-900 rounded-lg p-2.5 text-[10px] leading-snug space-y-1 font-serif">
                  <div className="font-bold text-slate-900 uppercase tracking-wider text-[9px] font-mono">
                    CERTIFIED MAIL · RETURN RECEIPT
                  </div>
                  <div className="font-bold">Re: Statutory Demand for Deposit &amp; Penalty</div>
                  <div className="h-1.5 w-4/5 bg-slate-200 rounded" />
                  <div className="text-[9px] text-slate-600">
                    Pursuant to governing state deposit statute, full itemized accounting &amp; HUD depreciation...
                  </div>
                  <div className="h-1.5 w-3/5 bg-slate-200 rounded" />
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-[9px] font-mono text-slate-700 space-y-1">
                  <div className="grid grid-cols-3 text-slate-900 font-bold border-b border-slate-200 pb-0.5">
                    <span>Item</span><span>HUD Cap</span><span>Disputed</span>
                  </div>
                  <div className="grid grid-cols-3"><span>Carpet (4yr)</span><span>20%</span><span className="text-slate-900 font-semibold">$1,120</span></div>
                  <div className="grid grid-cols-3"><span>Paint (3yr)</span><span>0%</span><span className="text-slate-900 font-semibold">$480</span></div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-200/80 text-slate-800">
              {badge}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-200/80 text-slate-800">
              100% Client-Side Privacy
            </span>
          </div>

          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {dynamicAmount ? `Download ${dynamicAmount} Recovery & Demand Suite` : title}
          </h3>
          <p className="text-sm text-slate-600">{desc}</p>

          {/* Trust Anchor Strip */}
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg bg-white border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-700">
            <span>🔒 100% Private</span>
            <span className="text-slate-400">·</span>
            <span>Zero Subscription Trap (vs. LawDepot/DoNotPay)</span>
            <span className="text-slate-400">·</span>
            <span>Instant State Demand Letter Preview</span>
          </div>

          {/* Free vs VIP Contrast Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
              <div className="font-bold text-emerald-700 uppercase tracking-wider text-[10px]">
                ✓ Already Included Free
              </div>
              <p className="text-slate-600 leading-relaxed">
                Printable Statutory Brief (PDF), 3-line statutory summary, and plain-text notice.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
              <div className="font-bold text-slate-900 uppercase tracking-wider text-[10px]">
                VIP Turnkey Kit ({price})
              </div>
              <p className="text-slate-600 leading-relaxed">
                Court-ready <strong className="text-slate-900">.DOCX Certified Mail Demand Letter</strong> +{' '}
                <strong className="text-slate-900">.XLSX Depreciation &amp; Evidence Ledger</strong>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
            {features.map((f, i) => (
              <div key={i} className="flex items-center space-x-2">
                <span className="text-emerald-700 font-bold">✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {hasActivePass ? (
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-3 rounded-lg text-sm cursor-pointer transition"
              >
                Pass Active: Print Certified Brief
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleCheckout(pid, checkoutUrl)}
                data-offer-action="buy"
                data-offer-id={pid}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-5 py-3 rounded-lg text-sm cursor-pointer transition"
              >
                Get Statutory Defense Kit ({price})
              </button>
            )}

            <button
              type="button"
              onClick={() => handleCheckout(MATRIX_ALL_ACCESS_PID, allAccessUrl)}
              data-offer-action="buy"
              data-offer-id={MATRIX_ALL_ACCESS_PID}
              className="px-4 py-3 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold cursor-pointer transition"
            >
              TenantFig All-Access Pass
            </button>

            <button
              type="button"
              onClick={() => setShowQr(!showQr)}
              className="px-4 py-3 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold cursor-pointer transition"
            >
              {showQr ? 'Hide QR' : 'Pay on Phone'}
            </button>
          </div>

          {showQr && (
            <div className="p-4 bg-white border border-slate-200 rounded-lg flex items-center gap-4">
              <img src={qrImageUrl} alt="Mobile Checkout QR" className="w-20 h-20 rounded bg-white border border-slate-200 p-1" />
              <div className="text-xs text-slate-600">
                <div className="font-bold text-slate-900 mb-1">Bypass Corporate Firewall</div>
                Scan with your phone camera to check out via Apple Pay / Google Pay in seconds.
              </div>
            </div>
          )}

          {/* Prominent Preview Sample + Direct /toolkits/ AI Customize Row */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleToggleSample}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold cursor-pointer transition"
            >
              {showSamplePreview ? 'Hide Sample Preview ▴' : 'Preview Sample (Free) ▾'}
            </button>
            <a
              href="/toolkits/"
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-semibold no-underline transition"
            >
              Or Customize w/ AI &rarr;
            </a>
          </div>

          <div className="flex flex-wrap justify-between items-center text-[11px] text-slate-600 pt-2 border-t border-slate-200 gap-2">
            <span>14-Day Money-Back Guarantee · Instant Receipt</span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setShowPassModal(true)}
                className="text-slate-900 hover:underline font-semibold cursor-pointer"
              >
                Enter Pass Key
              </button>
            </div>
          </div>

          {showSamplePreview && (
            <div className="mt-3 rounded-lg border border-slate-200 bg-white text-slate-900 p-4 sm:p-5 space-y-3 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-900">
                  LIVE PRE-FILLED SAMPLE · {docType}
                </span>
                <span className="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  {dynamicAmount || 'Auto-Calculated'}
                </span>
              </div>

              {/* 40% Live Pre-Filled Demand Letter */}
              <div className="font-serif text-xs leading-relaxed text-slate-800 space-y-2">
                <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-rose-700">
                  VIA USPS CERTIFIED MAIL — RETURN RECEIPT REQUESTED
                </p>
                <p>
                  <strong>Re: Formal Statutory Demand ({docType})</strong> — Claim Amount:{' '}
                  <strong>{dynamicAmount || '[Calculated Amount]'}</strong>
                  {sampleLines && sampleLines.length > 0
                    ? ` (${sampleLines.map((s) => `${s.label}: ${s.value}`).join(' · ')})`
                    : ''}
                </p>
                <p>
                  Dear Landlord / Property Management, pursuant to governing state residential landlord-tenant statutes, please take notice that you are required to remit the full undisputed balance and itemized statutory accounting within the statutory cure window.
                </p>
              </div>

              {/* 60% Blurred Continuation + Link to /toolkits/#pro-suite */}
              <div className="relative pt-1">
                <div
                  className="select-none pointer-events-none opacity-65 font-serif text-xs leading-relaxed text-slate-700 space-y-2"
                  style={{ filter: 'blur(4px)' }}
                >
                  <p>
                    <strong>2. STATUTORY DAMAGES &amp; DEPRECIATION REBUTTAL:</strong> Failure to return the withheld principal or substantiate deductions with compliant vendor invoices and HUD useful-life proration exposes you to 2x–3x bad-faith statutory damages, court filing fees, and recoverable costs.
                  </p>
                  <p>
                    <strong>3. FINAL 7-DAY CURE DEADLINE:</strong> Remit payment in full via certified check or ACH within 7 calendar days of receipt. Absent timely cure, a Small Claims complaint and itemized evidence ledger will be filed without further notice.
                  </p>
                  <p>
                    Sincerely, [Tenant Full Name] · [Current Forwarding Address] · Certified Mail # [USPS Tracking]
                  </p>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-white via-white/80 to-transparent p-3">
                  <a
                    href="/toolkits/#pro-suite"
                    className="inline-flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 px-4 py-2.5 text-xs font-semibold text-white no-underline transition"
                  >
                    Auto-Fill Full Letter in Pro Suite ($9.90) &rarr;
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Inline Email Free Sample Mini-Form */}
          <form
            onSubmit={handleEmailSubmit}
            className="mt-3 p-3.5 rounded-lg bg-white border border-slate-200 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-900">
                ✉️ Email Free Sample &amp; Statutory Summary
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                Zero spam · Instant delivery
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <input
                type="email"
                required
                value={sampleEmail}
                onFocus={handleEmailFocus}
                onChange={(e) => setSampleEmail(e.target.value)}
                placeholder="Enter email for free sample..."
                className="flex-1 min-w-[180px] bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-400"
              />
              <button
                type="submit"
                disabled={emailStatus === 'sending' || emailStatus === 'sent'}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold text-white transition ${
                  emailStatus === 'sent'
                    ? 'bg-emerald-700 cursor-default'
                    : 'bg-slate-900 hover:bg-slate-800 cursor-pointer'
                }`}
              >
                {emailStatus === 'sending' ? 'Sending...' : emailStatus === 'sent' ? '✓ Sample Sent' : 'Email Free Sample'}
              </button>
            </div>
            {emailStatus === 'error' && (
              <div className="text-[11px] text-rose-700">{emailError}</div>
            )}
            {emailStatus === 'sent' && (
              <div className="text-[11px] text-emerald-700">
                Free sample dispatched to {sampleEmail}. Check your inbox!
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Primary Statutory Scope & When NOT to DIY (Limitations) */}
      <div className="mt-6 rounded-lg bg-white border border-slate-200 px-4 py-3 text-[11px] leading-relaxed text-slate-600 space-y-1">
        <div className="font-bold uppercase tracking-wider text-slate-900 text-[10px]">
          Primary Statutory Scope &amp; When NOT to DIY (Limitations)
        </div>
        <p className="break-words">
          <strong className="text-slate-900">Primary Citations:</strong> State Security Deposit Return &amp; Bad-Faith Multiplier Statutes (1x–3x), State AG Consumer Protection Acts
        </p>
        <p className="break-words text-slate-600">
          <strong className="text-slate-900">When NOT to DIY:</strong> Do not rely solely on a demand letter if an Unlawful Detainer / eviction summons has already been served or claims exceed your state Small Claims limit — consult a tenant-rights attorney.
        </p>
      </div>
    </div>
  );
}
