import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';

const PAGE_URL =
  'https://tenantfig.com/guides/lease-repair-fee-deductible-legality-checklist/';
const CREEM_VIP_URL =
  'https://mail.lianu.com/api/creem/checkout?pid=prod_11T9tlT3v6WqVnOyHk9Tnb&src=tenantfig_guides&redirect_url=https%3A%2F%2Ftenantfig.com%2Ftoolkits%2F%3Fstatus%3Dsuccess';

export const metadata: Metadata = {
  title:
    'Lease Repair Fee & $100 Deductible Clauses: Legality & Pre-Signing Checklist | TenantFig',
  description:
    'Are $100 per-visit repair deductibles or maintenance fee pass-throughs legal in residential leases? Review state implied warranty of habitability rules, a worked cost scenario, and a pre-signing hidden fee checklist.',
  alternates: {
    canonical: PAGE_URL,
  },
};

export default function LeaseRepairFeeChecklistPage() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline:
      'Lease Repair Fee & $100 Deductible Clauses: Legality & Pre-Signing Hidden Fee Checklist',
    datePublished: '2026-12-16',
    dateModified: '2026-12-16',
    author: {
      '@type': 'Organization',
      name: 'TenantFig Editorial & Statutory Research Team',
      url: 'https://tenantfig.com/about/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'TenantFig',
      url: 'https://tenantfig.com',
    },
    mainEntityOfPage: PAGE_URL,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://tenantfig.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: 'https://tenantfig.com/guides/',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Lease Repair Fee & Deductible Checklist',
        item: PAGE_URL,
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is a $100 per-repair deductible clause legal in a residential lease?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In most U.S. jurisdictions, a landlord cannot shift the cost of repairing essential habitability systems—such as heating, plumbing, electrical, or structural leaks—onto a tenant through a flat $100 deductible, unless the damage was caused by tenant negligence. Even in states that allow minor-repair pass-throughs, strict statutory notice and conspicuousness rules apply.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can a landlord deduct unpaid repair deductibles from my security deposit?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No, if the underlying repair was the landlord’s statutory duty under the implied warranty of habitability or resulted from normal wear and tear. Deducting an unenforceable repair fee from a security deposit can trigger statutory bad-faith penalties of 2x to 3x the withheld amount in many states.',
        },
      },
      {
        '@type': 'Question',
        name: 'What should I do if a lease contains a repair deductible before I sign?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Request a written addendum striking the deductible for all structural, HVAC, plumbing, electrical, and appliance failures not caused by tenant misuse. If the landlord refuses, treat the clause as a recurring hidden cost risk and document the unit’s baseline condition with timestamped photos on move-in day.',
        },
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={faqJsonLd} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-slate-800">
            Home
          </Link>
          <span>/</span>
          <Link href="/guides/" className="hover:text-slate-800">
            Guides
          </Link>
          <span>/</span>
          <span className="text-slate-700 font-medium">
            Lease Repair Fee &amp; Deductible Checklist
          </span>
        </nav>

        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
              Pre-Signing &amp; Habitability Guide
            </span>
            <span>Updated: Dec 16, 2026</span>
            <span>•</span>
            <span>Last Fact-Checked: Dec 16, 2026</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Lease Repair Fee &amp; $100 Deductible Clauses: Legality &amp;
            Pre-Signing Hidden Fee Checklist
          </h1>

          {/* 40-60 word Direct Answer Box */}
          <div className="rounded-xl bg-white border-l-4 border-emerald-600 p-5 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1.5">
              Direct Answer
            </p>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              Across most U.S. states, landlords cannot enforce a flat $100
              repair deductible on essential habitability systems (HVAC,
              plumbing, electrical, or structural leaks) unless tenant
              negligence caused the damage. Before signing, audit your lease
              with our{' '}
              <Link
                href="/calculators/lease-clause-scanner/"
                className="text-emerald-700 font-semibold underline hover:text-emerald-900"
              >
                Lease Clause Scanner
              </Link>{' '}
              and verify deposit protections in the{' '}
              <Link
                href="/calculators/security-deposit-penalty/"
                className="text-emerald-700 font-semibold underline hover:text-emerald-900"
              >
                Security Deposit Penalty Calculator
              </Link>
              .
            </p>
          </div>
        </header>

        {/* Worked Scenario */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Worked Scenario: How a $100 Repair Deductible Compounds Over a 12-Month Lease
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Consider an anonymous renter signing a 12-month lease at $1,950/month
            that includes an addendum stating:{' '}
            <em>
              &ldquo;Tenant shall pay the first $100 of any maintenance or
              repair service call.&rdquo;
            </em>{' '}
            During the lease term, three routine failures occur—none caused by
            tenant misuse:
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-700 font-semibold">
                <tr>
                  <th className="px-4 py-3">Maintenance Event</th>
                  <th className="px-4 py-3">Total Vendor Invoice</th>
                  <th className="px-4 py-3">Clause Demand</th>
                  <th className="px-4 py-3">Statutory Habitability Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-medium">
                    HVAC blower motor failure
                  </td>
                  <td className="px-4 py-3">$480</td>
                  <td className="px-4 py-3">$100</td>
                  <td className="px-4 py-3 text-emerald-700 font-medium">
                    $0 (Essential heating/cooling duty)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">
                    Under-sink P-trap corrosion leak
                  </td>
                  <td className="px-4 py-3">$220</td>
                  <td className="px-4 py-3">$100</td>
                  <td className="px-4 py-3 text-emerald-700 font-medium">
                    $0 (Plumbing &amp; water-tightness duty)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">
                    10-year-old dishwasher pump failure
                  </td>
                  <td className="px-4 py-3">$310</td>
                  <td className="px-4 py-3">$100</td>
                  <td className="px-4 py-3 text-emerald-700 font-medium">
                    $0 (Normal wear &amp; tear)
                  </td>
                </tr>
                <tr className="bg-slate-50 font-bold text-slate-900">
                  <td className="px-4 py-3">12-Month Total</td>
                  <td className="px-4 py-3">$1,010</td>
                  <td className="px-4 py-3 text-rose-700">$300 Hidden Fee</td>
                  <td className="px-4 py-3 text-emerald-700">$0 Tenant Liability</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600">
            Beyond the $300 direct overcharge, repair deductibles create a
            perverse incentive: tenants delay reporting minor leaks to avoid the
            $100 fee, which can escalate into mold or structural damage that the
            landlord later attempts to bill against the security deposit.
          </p>
        </section>

        {/* State Comparison Table */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            State Statutory Comparison: Implied Warranty of Habitability vs. Repair Pass-Throughs
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Residential landlord-tenant law is governed at the state level, but
            nearly all U.S. jurisdictions recognize an{' '}
            <strong>implied warranty of habitability</strong>. Clauses that
            attempt to waive this duty are generally void as against public
            policy.
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-700 font-semibold">
                <tr>
                  <th className="px-4 py-3">Jurisdiction</th>
                  <th className="px-4 py-3">Governing Statute</th>
                  <th className="px-4 py-3">Repair Deductible / Waiver Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-medium">California</td>
                  <td className="px-4 py-3">Cal. Civ. Code §§ 1941.1, 1953</td>
                  <td className="px-4 py-3">
                    Any lease provision waiving or modifying habitability duties
                    is void and unenforceable.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">New York</td>
                  <td className="px-4 py-3">N.Y. Real Prop. Law § 235-b</td>
                  <td className="px-4 py-3">
                    Non-waivable warranty of habitability; repair-deductible
                    clauses for essential services are void.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Washington</td>
                  <td className="px-4 py-3">RCW 59.18.060, 59.18.230</td>
                  <td className="px-4 py-3">
                    Landlord cannot shift statutory maintenance duties onto
                    tenants via boilerplate lease addenda.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Texas</td>
                  <td className="px-4 py-3">Tex. Prop. Code § 92.006(d)–(e)</td>
                  <td className="px-4 py-3">
                    Health/safety repairs cannot be waived; minor non-habitability
                    repairs may be shifted only if specific statutory
                    conspicuousness and consideration rules are met.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">Florida</td>
                  <td className="px-4 py-3">Fla. Stat. § 83.51(1)–(2)</td>
                  <td className="px-4 py-3">
                    Multi-family structural/plumbing/heat duties cannot be
                    waived; single-family/duplex leases allow limited written
                    modifications.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Pre-Signing Checklist */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            6-Point Pre-Signing Hidden Fee &amp; Repair Clause Checklist
          </h2>
          <ul className="space-y-3 bg-white rounded-xl border border-slate-200 p-6 shadow-sm text-slate-700">
            <li className="flex items-start gap-3">
              <span className="text-emerald-600 font-bold">1.</span>
              <span>
                <strong>Flag flat per-visit deductibles ($50–$150):</strong>{' '}
                Request a written strike-through for all HVAC, plumbing,
                electrical, roof, and supplied-appliance failures.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-600 font-bold">2.</span>
              <span>
                <strong>Check &ldquo;as-is&rdquo; or &ldquo;tenant-maintains-appliances&rdquo; language:</strong>{' '}
                Confirm whether existing appliances are included in the lease
                warranty or excluded as &ldquo;courtesy items.&rdquo;
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-600 font-bold">3.</span>
              <span>
                <strong>Audit mandatory &ldquo;resident benefit packages&rdquo;:</strong>{' '}
                Verify whether monthly $25–$65 HVAC filter, portal, or
                renters-insurance admin fees are disclosed in the base rent
                comparison.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-600 font-bold">4.</span>
              <span>
                <strong>Inspect move-out cleaning &amp; carpet fees:</strong>{' '}
                Automatic non-refundable cleaning deductions violate normal
                wear-and-tear statutes in most states.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-600 font-bold">5.</span>
              <span>
                <strong>Confirm emergency repair reimbursement rules:</strong>{' '}
                Verify the exact written notice window required before
                exercising state repair-and-deduct remedies.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-600 font-bold">6.</span>
              <span>
                <strong>Document baseline condition on Day 1:</strong>{' '}
                Photograph every fixture, drain, and appliance serial plate
                before moving furniture in.
              </span>
            </li>
          </ul>
        </section>

        {/* Common Myths vs Official Rules */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">
            Common Myths vs. Statutory Rules
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
                Common Myth
              </p>
              <p className="text-sm text-slate-800">
                &ldquo;If I signed the lease, the $100 repair deductible is
                automatically binding no matter what breaks.&rdquo;
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Statutory Rule
              </p>
              <p className="text-sm text-slate-800">
                Contract clauses that conflict with state habitability statutes
                are void as against public policy. Signing an illegal waiver
                does not make it enforceable.
              </p>
            </div>
          </div>
        </section>

        {/* When to Consult a Professional */}
        <section className="rounded-xl bg-white border border-slate-200 p-6 shadow-sm space-y-3">
          <h2 className="text-xl font-bold text-slate-900">
            When to Consult a Licensed Tenant Attorney &amp; Preparation Checklist
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            If your landlord refuses to repair an essential system unless you
            pay a $100 deductible, or deducts disputed repair fees from your
            security deposit, consult a local legal aid clinic or licensed
            tenant-rights attorney. Bring: (1) your signed lease and addenda,
            (2) timestamped maintenance requests, (3) vendor invoices, and (4)
            your move-in/move-out inspection photos.
          </p>
        </section>

        {/* Bottom Internal Links & VIP CTA */}
        <section className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold">
            Audit Your Lease &amp; Protect Your Security Deposit
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Use TenantFig&apos;s free statutory calculators to flag illegal
            clauses and calculate potential deposit penalties, or download our
            attorney-structured demand letter and evidence templates.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/calculators/lease-clause-scanner/"
              className="px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold text-white transition"
            >
              Lease Clause Scanner →
            </Link>
            <Link
              href="/calculators/security-deposit-penalty/"
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white border border-slate-700 transition"
            >
              Deposit Penalty Calculator →
            </Link>
            <Link
              href="/calculators/deduction-invoice-auditor/"
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-semibold text-white border border-slate-700 transition"
            >
              Deduction Invoice Auditor →
            </Link>
            <Link
              href="/toolkits/"
              className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-sm font-bold text-slate-950 transition"
            >
              VIP Tenant Rights Toolkit ($19) →
            </Link>
            <a
              href={CREEM_VIP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-sm font-bold text-slate-900 transition"
            >
              Instant Checkout (.DOCX / .XLSX) →
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
