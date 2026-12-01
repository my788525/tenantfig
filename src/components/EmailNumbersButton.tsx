'use client';

import React, { useState } from 'react';

interface EmailNumbersButtonProps {
  title: string;
  jurisdiction?: string;
  summary: string;
  amount?: string;
  variant?: 'light' | 'dark';
}

export default function EmailNumbersButton({
  title,
  jurisdiction = '',
  summary,
  amount = '',
  variant = 'light',
}: EmailNumbersButtonProps) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean || !clean.includes('@')) {
      setErr('Enter a valid email address.');
      return;
    }
    setSending(true);
    setErr('');
    try {
      const res = await fetch('https://send.lianu.com/api/report/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: clean,
          site: 'tenantfig.com',
          title,
          state: jurisdiction,
          amount,
          summary,
          url: typeof window !== 'undefined' ? window.location.href : 'https://tenantfig.com',
        }),
      });
      if (!res.ok) {
        throw new Error('Failed to send report.');
      }
      setSent(true);
    } catch {
      setErr('Unable to send right now. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const isDark = variant === 'dark';

  return (
    <div className="no-print inline-flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setSent(false);
          setErr('');
        }}
        className={
          isDark
            ? 'px-4 py-2.5 rounded-xl border border-emerald-500/50 bg-emerald-950/60 hover:bg-emerald-900/70 text-emerald-300 font-bold text-xs cursor-pointer transition'
            : 'px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-[#0f2747] border border-slate-300 text-xs font-bold transition cursor-pointer'
        }
      >
        {open ? 'Close Email Form ✕' : 'Email My Numbers (Free)'}
      </button>

      {open && (
        <form
          onSubmit={handleSubmit}
          className={`flex flex-wrap items-center gap-2 rounded-xl border p-2.5 ${
            isDark
              ? 'bg-slate-950/90 border-slate-700 text-white'
              : 'bg-slate-50 border-slate-200 text-slate-900'
          }`}
        >
          {sent ? (
            <span className="text-xs font-semibold text-emerald-600">
              ✓ Sent! Check your inbox for your TenantFig numbers.
            </span>
          ) : (
            <>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`rounded-lg border px-2.5 py-1.5 text-xs min-w-[190px] ${
                  isDark
                    ? 'bg-slate-900 border-slate-700 text-white placeholder:text-slate-400'
                    : 'bg-white border-slate-300 text-slate-900'
                }`}
              />
              <button
                type="submit"
                disabled={sending}
                className="rounded-lg bg-[#059669] hover:bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Send Free Copy'}
              </button>
              {err && <span className="text-[11px] text-rose-500">{err}</span>}
            </>
          )}
        </form>
      )}
    </div>
  );
}
