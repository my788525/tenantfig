import React from 'react';
import Link from 'next/link';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';

const TOP_10_CODES = ['CA', 'TX', 'FL', 'NY', 'IL', 'PA', 'OH', 'GA', 'NC', 'WA'];

export default function TenantStatutoryMatrix() {
  const rows = TOP_10_CODES.map((code) => TENANT_STATUTES_2026.find((s) => s.code === code)).filter(
    (s): s is NonNullable<typeof s> => Boolean(s)
  );

  return (
    <section className="container-page py-8" aria-labelledby="tenant-matrix-heading">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
              2026 STATUTORY MATRIX · TOP 10 STATES
            </div>
            <h2 id="tenant-matrix-heading" className="mt-1 text-2xl font-extrabold text-[#0f2747]">
              2026 10-State Tenant Deposit &amp; Notice Statutory Matrix
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-3xl">
              Compare statutory return windows, itemized notice deadlines, bad-faith penalty multipliers, and Small Claims Court caps across the 10 largest U.S. rental markets.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/reports/2026-us-50-state-tenant-rights-and-notice-index/"
              className="px-4 py-2 rounded-xl bg-[#059669] hover:bg-emerald-700 text-white text-xs font-bold transition"
            >
              2026–2027 50-State Index Report →
            </Link>
            <Link
              href="/small-claims-limits/"
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f2747] text-xs font-bold transition"
            >
              51-State Small Claims Limits
            </Link>
            <Link
              href="/calculators/security-deposit-penalty/"
              className="px-4 py-2 rounded-xl bg-[#0f2747] hover:bg-[#1a3b68] text-white text-xs font-bold transition"
            >
              Penalty Calculator
            </Link>
            <Link
              href="/toolkits/"
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0f2747] text-xs font-bold transition"
            >
              Demand Toolkits
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0f2747] text-white text-[11px] font-mono uppercase tracking-wider">
                <th scope="col" className="px-4 py-3">State</th>
                <th scope="col" className="px-4 py-3">Return / Notice Deadline</th>
                <th scope="col" className="px-4 py-3">Statutory Penalty</th>
                <th scope="col" className="px-4 py-3">Small Claims Cap</th>
                <th scope="col" className="px-4 py-3">Primary Statute</th>
                <th scope="col" className="px-4 py-3 text-right">Demand &amp; Notice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {rows.map((s) => (
                <tr key={s.code} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-bold text-[#0f2747] whitespace-nowrap">
                    {s.name} ({s.code})
                  </td>
                  <td className="px-4 py-3 text-slate-700 whitespace-nowrap font-medium">
                    {s.itemizedReturnDays}d itemized ({s.undisputedReturnDays}d undisputed)
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-[#059669] whitespace-nowrap">
                    {s.penaltyMultiplier}x{s.fixedPenaltyUsd ? ` + $${s.fixedPenaltyUsd}` : ''}
                    {s.attorneyFeesAllowed ? ' + Fees' : ''}
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-700 whitespace-nowrap">
                    ${s.smallClaimsLimitUsd.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">
                    {s.statuteCitation}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <Link
                      href={`/states/${s.slug}/demand-letter/`}
                      className="text-xs font-bold text-[#0f2747] hover:text-[#059669] hover:underline"
                    >
                      {s.code} Demand Guide →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-4">
        <TableExitCaptureStrip />
      </div>
    </section>
  );
}
