'use client';

import React, { useState } from 'react';

interface Props {
  label?: string;
  calculationType?: string;
  summaryData?: string;
}

export default function TableExitCaptureStrip({
  label = 'Export this 50-state table / Email your state checklist →',
  calculationType = '50_state_tenant_checklist',
  summaryData = '2026 U.S. 50-State Tenant Deposit Deadlines, Penalty Multipliers & Small Claims Limits'
}: Props) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setStatus('sending');
    try {
      const res = await fetch('https://send.lianu.com/api/report/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipient_email: trimmed,
          site_domain: 'tenantfig.com',
          calculation_type: calculationType,
          summary_data: summaryData
        })
      });
      if (!res.ok) throw new Error('Request failed');
      const mt = (window as unknown as { matrixTrack?: (ev: string, props?: Record<string, unknown>) => void }).matrixTrack;
      if (typeof mt === 'function') {
        mt('EmailSubmitted', { source: 'table_exit_strip' });
      }
      setEmail('');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="space-y-0.5">
        <p className="text-sm font-extrabold text-[#0f2747]">{label}</p>
        <p className="text-xs text-slate-500">
          Free 2026 statutory deadline &amp; Small Claims Court checklist delivered to your inbox.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          aria-label="Email address for state checklist"
          className="px-3.5 py-2 text-sm border border-slate-300 rounded-lg bg-white text-[#0f2747] focus:outline-none focus:ring-2 focus:ring-[#0f2747] min-w-[220px]"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-4 py-2 rounded-lg bg-[#0f2747] hover:bg-[#1a3b68] text-white text-xs font-bold transition whitespace-nowrap cursor-pointer disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending...' : 'Email Checklist →'}
        </button>
        {status === 'sent' && (
          <span className="text-xs font-bold text-[#059669]">Sent! Check your inbox.</span>
        )}
        {status === 'error' && (
          <span className="text-xs font-bold text-rose-600">Could not send. Try again.</span>
        )}
      </form>
    </div>
  );
}
