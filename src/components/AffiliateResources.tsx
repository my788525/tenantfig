import Link from "next/link";
import {
  AFFILIATE_DISCLOSURE_SHORT,
  AFFILIATE_PROGRAMS,
  DISCLOSURE_PATH,
  resolveAffiliateUrl,
} from "./affiliate-config";

export default function AffiliateResources({
  title = "State-Specific DIY Lease & Rental Document Options",
  limit = 2,
}: {
  title?: string;
  limit?: number;
}) {
  const active = AFFILIATE_PROGRAMS.filter((p) => p.status === "active").slice(0, limit);
  if (active.length === 0) return null;

  return (
    <section
      aria-label="Partner rental and lease document resources"
      className="my-8 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            Recommended Resource
          </span>
          <h2 className="mt-1 text-lg font-bold text-slate-900">{title}</h2>
        </div>
        <Link
          href={DISCLOSURE_PATH}
          className="text-xs font-medium text-slate-500 underline hover:text-slate-700"
        >
          Affiliate disclosure
        </Link>
      </div>

      <div className="grid gap-3">
        {active.map((p) => (
          <a
            key={p.id}
            href={resolveAffiliateUrl(p)}
            target="_blank"
            rel="sponsored nofollow noopener noreferrer"
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-emerald-400 hover:shadow-md"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700">
                  {p.name}
                </span>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-600">
                  US &amp; CA · {p.category}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{p.blurb}</p>
            </div>
            <span className="shrink-0 inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition group-hover:bg-emerald-700">
              Create Documents →
            </span>
          </a>
        ))}
      </div>

      <p className="mt-3 text-[11px] text-slate-500 leading-relaxed">
        {AFFILIATE_DISCLOSURE_SHORT}
      </p>
    </section>
  );
}
