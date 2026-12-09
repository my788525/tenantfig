import type { Metadata } from 'next';
import JunkFeeAuditCalc from '@/components/calculators/JunkFeeAuditCalc';
import ToolPaywallDossier from '@/components/ToolPaywallDossier';
import TableExitCaptureStrip from '@/components/TableExitCaptureStrip';
import StatutoryAuditStamp from '@/components/StatutoryAuditStamp';
import { JsonLd, breadcrumbJsonLd, faqJsonLd, webApplicationJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '2027 Rental Junk-Fee Page-1 Audit',
  description:
    'Audit undisclosed pet, trash, amenity, and move-in rental fees against Illinois HB 3564 (effective Jan 1, 2027) and state junk-fee laws.',
  alternates: { canonical: '/calculators/2027-rental-junk-fee-audit/' }
};

const FAQS = [
  {
    question: 'What does Illinois HB 3564 require starting January 1, 2027?',
    answer:
      'For leases signed or renewed on or after January 1, 2027, Illinois HB 3564 requires landlords to itemize all mandatory recurring and one-time fees (pet, trash, move-in, parking) on the very first page of the lease. Mandatory fees omitted from page one cannot legally be collected.'
  },
  {
    question: 'Are owner-occupied small buildings exempt from HB 3564?',
    answer:
      'Yes. Owner-occupied buildings with six or fewer units are exempt under Illinois HB 3564, whereas larger apartment complexes and corporate property managers must comply in full.'
  },
  {
    question: 'What if my lease is in California, New York, or Colorado?',
    answer:
      'California SB 478 bans hidden mandatory drip fees, New York RPL § 238-a caps application fees at $20, and Colorado HB 23-1095 restricts unlawful lease fee shifting.'
  }
];

export default function JunkFee2027Page() {
  return (
    <div className="container-page py-10 space-y-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', url: 'https://tenantfig.com/' },
            { name: '2027 Rental Junk-Fee Audit', url: 'https://tenantfig.com/calculators/2027-rental-junk-fee-audit/' }
          ]),
          webApplicationJsonLd({
            name: '2027 Rental Junk-Fee Page-1 Audit',
            description: 'Audit undisclosed mandatory rental fees under Illinois HB 3564 (Jan 1, 2027) and state junk-fee statutes.',
            url: 'https://tenantfig.com/calculators/2027-rental-junk-fee-audit/'
          }),
          faqJsonLd(FAQS),
          {
            '@context': 'https://schema.org',
            '@type': 'VideoObject',
            name: '2027 Rental Junk-Fee & Trash Fee Transparency Law (IL HB 3564)',
            description: '60-second briefing on Page-1 lease fee disclosure rules and banned junk fees effective Jan 1, 2027.',
            thumbnailUrl: 'https://i.ytimg.com/vi/7LRaihfLqTA/hqdefault.jpg',
            uploadDate: '2026-12-09T00:00:00Z',
            embedUrl: 'https://www.youtube.com/embed/7LRaihfLqTA'
          }
        ]}
      />

      <div className="space-y-2 border-b border-slate-200 pb-6 no-print">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          2027 STATUTORY TRACKER · EFFECTIVE JAN 1, 2027
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight">
          2027 Rental Junk-Fee &amp; Page-1 Lease Audit
        </h1>
        <p className="text-slate-600 max-w-3xl text-sm sm:text-base">
          Check whether mandatory pet, trash, portal, or move-in fees were omitted from Page 1 of your lease under Illinois HB 3564 (effective Jan 1, 2027) and state junk-fee laws.
        </p>
      </div>

      <StatutoryAuditStamp />

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-1.5 text-xs sm:text-sm text-slate-800">
        <div className="font-extrabold uppercase tracking-wider text-emerald-900 text-xs">Key Takeaways · Illinois HB 3564 (P.A. 104-0479)</div>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>First-Page Rule:</strong> All mandatory recurring or one-time fees must appear on <strong>Page 1 of the lease</strong>; omitted fees are legally uncollectible.</li>
          <li><strong>Hard Caps &amp; Bans:</strong> Application/background check fees are capped at <strong>$50</strong> (unless verified third-party receipts exceed $50), and 11 junk-fee categories (portal, renewal, routine maintenance) are banned.</li>
        </ul>
      </section>

      <JunkFeeAuditCalc />

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col sm:flex-row items-center gap-6 no-print">
        <div className="w-[210px] shrink-0 aspect-[9/16] rounded-xl overflow-hidden bg-slate-900 shadow">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/7LRaihfLqTA"
            title="2027 Rental Junk-Fee Law Breakdown"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase">Jan 1, 2027 Effective · 23-Day Countdown</span>
          <h2 className="text-lg font-extrabold text-[#0f2747]">Page-1 Lease Fee Disclosure &amp; Trash/Portal Fee Ban</h2>
          <p className="text-sm text-slate-600">See how Illinois HB 3564 (P.A. 104-0479) and state junk-fee statutes block undisclosed trash, valet, and portal fees omitted from Page 1 of your 2027 lease.</p>
        </div>
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-extrabold text-[#0f2747]">2027 Rental Junk-Fee FAQs</h2>
        <div className="space-y-3">
          {FAQS.map((f) => (
            <details key={f.question} className="border border-slate-200 rounded-xl p-4">
              <summary className="font-bold text-sm text-[#0f2747] cursor-pointer">{f.question}</summary>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{f.answer}</p>
            </details>
          ))}
        </div>
        <TableExitCaptureStrip
          calculationType="2027 Rental Junk-Fee Page-1 Audit Checklist"
          summaryData="IL HB 3564 / P.A. 104-0479 ($50 app fee cap, Page-1 rule)"
        />
      </section>

      <ToolPaywallDossier
        badge="2027 STARTER KIT · 7-FILE BUNDLE"
        title="21-Day Security Deposit Demand Letter & Itemized Deduction Rebuttal Kit (2027)"
        desc="Everything you need to demand fee refunds & challenge improper deductions for only $9.90: 7-file .DOCX + .XLSX + 50-State DB + .PDF bundle."
        price="$9.90"
        pid="pdt_0NszjPtYBALqTp2fjXLnN"
        docType="21-Day Demand Letter & Deduction Rebuttal Kit (2027)"
        storageKey="junk_fee_2027"
        features={[
          '2x/3x Certified Mail Demand Letter .DOCX',
          'Carpet/Paint Depreciation .XLSX',
          '50-State Statutory DB',
          'Small Claims Playbook .PDF'
        ]}
      />
    </div>
  );
}
