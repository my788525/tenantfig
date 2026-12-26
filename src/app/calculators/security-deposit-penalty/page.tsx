import type { Metadata } from 'next';
import Link from 'next/link';
import DepositPenaltyCalc from '@/components/calculators/DepositPenaltyCalc';
import { MoveOutToSmallClaimsTimelineSvg } from '@/components/visuals/DepositVisuals';
import CalculatorAuthoritySection from '@/components/CalculatorAuthoritySection';
import StatutoryAuditStamp from '@/components/StatutoryAuditStamp';
import VideoWalkthroughFacade from '@/components/VideoWalkthroughFacade';
import {
  JsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  webApplicationJsonLd
} from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Security Deposit Penalty Calculator (2026)',
  description:
    'Audit landlord security deposit return deadlines, forwarding-address clock triggers, and 2x/3x statutory bad-faith damages across all 51 US jurisdictions.',
  alternates: {
    canonical: '/calculators/security-deposit-penalty/'
  }
};

const DEPOSIT_PENALTY_FAQS = [
  {
    question: 'How many days does a landlord have to return a security deposit in 2026?',
    answer:
      'Statutory return deadlines range from 14 days (New York, Alaska, Hawaii, Vermont, Nebraska) to 21 days (California, Minnesota, Wisconsin) to 30 days (Texas, Illinois, Massachusetts, Ohio, Pennsylvania, New Jersey). Missing the deadline typically forfeits the landlord’s right to withhold any deductions.'
  },
  {
    question: 'When can a tenant sue for 2x or 3x security deposit damages?',
    answer:
      'When a landlord withholds a deposit past the statutory deadline or retains funds in bad faith without an itemized statement and required receipts, states award 2x to 3x statutory damages: California awards up to 2x penalty plus principal (3x total), Texas awards 3x + $100 + attorney fees, and Massachusetts awards mandatory 3x damages.'
  },
  {
    question: 'Does the return deadline start if I didn’t provide a forwarding address?',
    answer:
      'In states like Texas (Tex. Prop. Code § 92.107) and Florida (Fla. Stat. § 83.49), the landlord’s statutory clock or penalty trigger depends on the tenant providing a written forwarding address. In California (Cal. Civ. Code § 1950.5) and New York (GOL § 7-108), the 21-day or 14-day clock runs automatically from move-out and key surrender.'
  },
  {
    question: 'What happens if the landlord sends an itemized list late, after the deadline?',
    answer:
      'Under statutes such as N.Y. Gen. Oblig. Law § 7-108(1-a)(e) and Mass. Gen. Laws ch. 186 § 15B, a late itemized statement completely forfeits the landlord’s right to retain any portion of the deposit—even for legitimate cleaning or repairs.'
  },
  {
    question: 'Can a landlord deduct for damages without attaching vendor receipts?',
    answer:
      'No in strict receipt states. California (Cal. Civ. Code § 1950.5(g)) requires receipts or invoices for deductions totaling $125 or more, and Washington (RCW § 59.18.280) requires documentation for all claimed repairs.'
  }
];

export default function SecurityDepositPenaltyPage() {
  return (
    <div className="container-page py-10 space-y-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', url: 'https://tenantfig.com/' },
            {
              name: 'Security Deposit Penalty Calculator',
              url: 'https://tenantfig.com/calculators/security-deposit-penalty/'
            }
          ]),
          webApplicationJsonLd({
            name: 'Security Deposit Penalty Calculator 2026–2027',
            description:
              '51-jurisdiction statutory deposit return deadline and 2x/3x bad-faith multiplier calculator.',
            url: 'https://tenantfig.com/calculators/security-deposit-penalty/',
            datePublished: '2026-10-25',
            dateModified: '2026-12-23',
            citation: [
              'https://www.hud.gov/',
              'https://www.consumerfinance.gov/housing/',
              'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5',
              'https://ag.ny.gov/publications/residential-tenants-rights-guide',
              'https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm',
              'https://www.revisor.mn.gov/statutes/cite/504B.178'
            ]
          }),
          faqJsonLd(DEPOSIT_PENALTY_FAQS),
          {
            '@context': 'https://schema.org',
            '@type': 'VideoObject',
            name: 'Late Security Deposit? How Missing the Deadline Costs 2x #Shorts',
            description:
              'Quick 38-second breakdown of how missing a state security deposit return deadline can trigger forfeiture of deductions and statutory 2x bad-faith damages.',
            thumbnailUrl: ['https://i.ytimg.com/vi/127ETa3b7AY/hqdefault.jpg'],
            uploadDate: '2026-12-23T00:00:00Z',
            duration: 'PT38S',
            embedUrl: 'https://www.youtube-nocookie.com/embed/127ETa3b7AY',
            contentUrl: 'https://www.youtube.com/shorts/127ETa3b7AY'
          }
        ]}
      />
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono uppercase tracking-widest">
          <span className="text-[#c8a24a] font-bold">CALCULATOR 01 · 51 JURISDICTIONS VERIFIED</span>
          <span className="text-slate-300">·</span>
          <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold normal-case tracking-normal">
            Updated: Dec 23, 2026
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0f2747] tracking-tight">
          Security Deposit Penalty &amp; Deadline Calculator
        </h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span>
            By{' '}
            <Link href="/about/#daniel-brooks" className="font-semibold text-[#0f2747] underline decoration-[#c8a24a] underline-offset-2">
              Daniel Brooks
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Reviewed by{' '}
            <Link href="/about/#elena-alvarez" className="font-semibold text-[#0f2747] underline decoration-[#c8a24a] underline-offset-2">
              Elena Alvarez
            </Link>
          </span>
          <span aria-hidden="true">·</span>
          <Link href="/editorial-policy/" className="text-[#059669] font-semibold underline">
            Editorial Standards
          </Link>
        </div>
        <p className="text-slate-600 max-w-3xl text-sm sm:text-base leading-relaxed">
          Verify whether your landlord missed the 14-to-60-day statutory return clock, check written forwarding-address triggers, and compute exact 2x/3x bad-faith damages plus fixed penalties. If your move-out statement also includes inflated cleaning, paint, or carpet charges, cross-check vendor receipts with our{' '}
          <Link
            href="/calculators/deduction-invoice-auditor/"
            className="text-[#059669] font-semibold underline underline-offset-2"
          >
            Itemized Move-Out Deduction &amp; Receipt Auditor
          </Link>
          , or flag undisclosed mandatory lease fees under Jan 1, 2027 rules in our{' '}
          <Link
            href="/calculators/2027-rental-junk-fee-audit/"
            className="text-[#059669] font-semibold underline underline-offset-2"
          >
            2027 Rental Junk-Fee Page-1 Audit
          </Link>
          .
        </p>
      </div>
      <StatutoryAuditStamp auditedDate="Updated: Dec 23, 2026" />
      <DepositPenaltyCalc />
      <div className="mt-8">
        <MoveOutToSmallClaimsTimelineSvg />
      </div>
      <VideoWalkthroughFacade
        youtubeId="OcYC40S54Yw"
        title="Landlord Keeping Your Security Deposit? Deadlines, Illegal Deductions & 2x–3x Claims | TenantFig.com"
        durationLabel="04:59"
        thumbnailSrc="/assets/video/security-deposit-law-16x9.webp"
        transcript="Five-minute legal briefing on security deposit return deadlines, normal wear-and-tear depreciation for carpet and paint, California Civil Code 1950.5 21-day rules, Texas 3x treble damages, and live statutory penalty verification on TenantFig.com."
        toolkitsHref="/toolkits/"
        toolkitsLabel="Inspect Paid VIP Toolkit ($19 .DOCX / .XLSX) →"
      />

      {/* Featured YouTube Shorts Walkthrough */}
      <section className="no-print bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="text-center max-w-xl mx-auto mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider mb-2">
            38-Second Video Summary
          </span>
          <h2 className="text-xl font-extrabold text-[#0f2747]">
            Late Security Deposit? How Missing the Deadline Costs 2x
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
            See why missing the statutory return clock can forfeit deductions and expose a landlord to double damages in states with 2x penalty statutes.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[340px] aspect-[9/16] rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 shadow-md">
          <iframe
            className="w-full h-full"
            src="https://www.youtube-nocookie.com/embed/127ETa3b7AY"
            title="Late Security Deposit? How Missing the Deadline Costs 2x #Shorts"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      {/* Worked Verification Math Example */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3 no-print">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
            WORKED VERIFICATION MATH EXAMPLE
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            Prorated Wear-and-Tear + 2x–3x Statutory Penalty
          </span>
        </div>
        <h2 className="text-lg font-extrabold text-[#0f2747]">
          $2,400 Deposit + $900 Carpet Claim (4-Yr-Old Carpet) → $6,660 Statutory Exposure
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1">
            <div className="font-bold text-[#0f2747]">1. Prorated Wear-and-Tear</div>
            <div className="font-mono font-bold text-emerald-700">$900 × (1 − 4/5) = $180</div>
            <p className="text-slate-600">
              Under HUD 5-year carpet useful life, 80% is normal wear ($720 disallowed); max lawful deduction is $180.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1">
            <div className="font-bold text-[#0f2747]">2. Wrongfully Withheld Principal</div>
            <div className="font-mono font-bold text-emerald-700">$2,400 − $180 = $2,220</div>
            <p className="text-slate-600">
              If the landlord missed the 14–30 day return clock, full forfeiture applies ($2,400 principal owed).
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-1">
            <div className="font-bold text-[#0f2747]">3. 2x–3x Statutory Penalty Math</div>
            <div className="font-mono font-bold text-emerald-700">$2,220 + (2 × $2,220) = $6,660</div>
            <p className="text-slate-600">
              CA Civ. Code §1950.5(l) awards up to 2x bad-faith penalty + principal (3x total); MA/TX award 3x damages ($6,660–$7,200).
            </p>
          </div>
        </div>
      </section>

      {/* Minnesota 5-Week Case Study: Late Return + Painting & Cleaning Labor Audit */}
      <section className="bg-amber-50/60 border border-amber-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-mono uppercase tracking-widest text-amber-800 font-bold">
            STATE CASE COMPARISON · MINNESOTA (MINN. STAT. § 504B.178)
          </div>
          <span className="text-[11px] font-mono text-slate-600">
            Researched by TenantFig Editorial &amp; Data Team
          </span>
        </div>
        <h2 className="text-lg font-extrabold text-[#0f2747]">
          5 Weeks Late (35 Days) + $650 Painting &amp; Cleaning Labor After a 3-Year Lease
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Under <strong>Minn. Stat. § 504B.178</strong>, a landlord must return the deposit or mail a written itemized statement within <strong>21 days</strong> after lease termination and receipt of your delivery instructions. Penalty rules vary by state—there is no uniform nationwide double-damages rule. In Minnesota, failing to comply exposes the landlord to repayment of the wrongfully withheld amount (doubled where the statutory remedy applies), <strong>1% simple annual interest</strong> on the deposit, and up to a <strong>$500 bad-faith statutory penalty</strong>.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm border border-amber-200 bg-white rounded-lg">
            <thead className="bg-amber-100/70 text-[#0f2747] text-left">
              <tr>
                <th className="py-2 px-3 font-bold">Audit Metric</th>
                <th className="py-2 px-3 font-bold">Landlord Claim (Example)</th>
                <th className="py-2 px-3 font-bold">Minnesota Statutory / Reference Check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-2 px-3 font-semibold">Return Timeline</td>
                <td className="py-2 px-3">35 days (5 weeks) post move-out</td>
                <td className="py-2 px-3 text-rose-800 font-semibold">14 days past Minn. Stat. § 504B.178 21-day limit</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold">Deposit Interest (3 yrs)</td>
                <td className="py-2 px-3">$0.00 credited</td>
                <td className="py-2 px-3">$1,800 × 1% × 3 yrs = <strong>$54.00</strong> simple interest required</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold">Painting &amp; Cleaning Labor</td>
                <td className="py-2 px-3">$650 withheld (full repaint/turn)</td>
                <td className="py-2 px-3">After 3 yrs, routine interior paint is 100% depreciated under the 3-yr HUD 4350.3 industry reference ($0 ref. deductible)</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold">Bad-Faith Exposure</td>
                <td className="py-2 px-3">Retained past deadline</td>
                <td className="py-2 px-3">Withheld principal + applicable statutory damages + up to <strong>$500</strong> bad-faith penalty</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          <strong>Scope &amp; Disclaimer:</strong> HUD Handbook 4350.3 directly governs only HUD-subsidized housing. For private market-rate rentals, its useful-life schedule is cited solely as an industry reference; actual permitted deductions depend on your state&apos;s security deposit statute and lease terms. This page provides educational calculations by the TenantFig Editorial &amp; Data Team, not legal advice or individual representation.
        </p>
      </section>

      <CalculatorAuthoritySection
        badge="51-STATE DEPOSIT PENALTY LAW"
        formulaTitle="Statutory Bad-Faith Multiplier & Forfeiture Formula"
        formulaExplanation="Once a landlord misses the statutory return deadline or withholds funds without itemized receipts, courts apply the state’s bad-faith multiplier on top of the wrongfully withheld principal:"
        formulaBox="Total Statutory Exposure = Wrongfully Withheld Principal + (Withheld Principal × Bad-Faith Multiplier) + Fixed Statutory Penalty"
        tableTitle="2026–2027 High-Volume State Deposit Deadlines, Caps & Multipliers"
        tableHeaders={['State', 'Return Deadline', 'Bad-Faith Damages', 'Governing Statute']}
        tableRows={[
          {
            item: 'California (CA)',
            standard: '21 Calendar Days (1-Mo Cap)',
            citation: 'Cal. Civ. Code § 1950.5(g),(l) / AB 12',
            impact: 'Principal + up to 2x penalty (3x total)'
          },
          {
            item: 'New York (NY)',
            standard: '14 Calendar Days',
            citation: 'N.Y. Gen. Oblig. Law § 7-108',
            impact: 'Full forfeiture + up to 2x punitive'
          },
          {
            item: 'Texas (TX)',
            standard: '30 Days (w/ Address)',
            citation: 'Tex. Prop. Code §§ 92.103–109',
            impact: '3x withheld + $100 + attorney fees'
          },
          {
            item: 'Massachusetts (MA)',
            standard: '30 Calendar Days',
            citation: 'M.G.L. ch. 186 § 15B',
            impact: 'Mandatory 3x damages + 5% interest + fees'
          },
          {
            item: 'Washington (WA)',
            standard: '30 Calendar Days',
            citation: 'RCW § 59.18.280',
            impact: 'Up to 2x deposit + court costs & fees'
          }
        ]}
        walkthroughTitle="Real-Case Math: $2,500 Deposit Held 28 Days in New York"
        walkthroughScenario="Suppose you vacated your NYC apartment on May 1, surrendered keys, and provided your forwarding address—yet 28 days later you have received neither your $2,500 deposit nor an itemized statement."
        walkthroughSteps={[
          {
            label: 'Verify Statutory Clock Expiration',
            math: '28 Days > 14-Day Limit',
            note: 'Under N.Y. Gen. Oblig. Law § 7-108(1-a)(e), the 14-day window expired on May 15.'
          },
          {
            label: 'Apply Deduction Forfeiture Rule',
            math: '$2,500 Principal Owed',
            note: 'By missing the 14-day clock, the landlord forfeited all rights to deduct cleaning or repair charges.'
          },
          {
            label: 'Add Willful Bad-Faith Multiplier',
            math: '$2,500 + $5,000 = $7,500',
            note: 'Willful retention exposes the landlord to up to 2x punitive damages ($5,000) on top of the $2,500 principal.'
          }
        ]}
        walkthroughResult="Result: A $2,500 deposit dispute escalates to $7,500 in statutory exposure—giving you decisive settlement leverage."
        rebuttalTitle="Landlord Rebuttal Counter-Scripts"
        rebuttals={[
          {
            claim: 'We mailed the itemized list on Day 35 because repairs took longer.',
            statute: 'N.Y. GOL § 7-108 / Cal. Civ. Code § 1950.5',
            script:
              'Statutory deadlines are strict; if final vendor invoices aren’t ready, the landlord must send good-faith estimates within the window or forfeit deductions.'
          },
          {
            claim: 'Our lease gives us 45 days to return security deposits.',
            statute: 'State Anti-Waiver Statutes',
            script:
              'Private lease clauses cannot extend a shorter statutory return deadline; the 14-, 21-, or 30-day state clock governs.'
          }
        ]}
        roiHeadline="Convert a Late Deposit Into 2x–3x Settlement Leverage"
        roiSubhead="Verify your exact deadline for free, or send an Attorney-Style Statutory Demand & Small Claims Reference Kit before filing in Small Claims."
        proRoiExample="300x ROI ($7,500 ÷ $24.99)"
        freeItems={[
          '51-jurisdiction return deadline & forwarding-address check',
          'Exact 2x / 3x bad-faith statutory damages calculation',
          'Free printable Statutory Action Brief & 3-line summary',
          '100% private client-side audit'
        ]}
        proItems={[
          'Editable .DOCX Certified Mail Deposit Demand Letter',
          '5-Tab .XLSX Penalty, Interest & Receipt Audit Workbook',
          '51-State Statutory Citation & Multiplier Reference',
          'Small Claims Filing & Exhibit Cover Checklist'
        ]}
        faqs={DEPOSIT_PENALTY_FAQS}
      />

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-4 text-sm text-slate-700 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-extrabold text-[#0f2747]">
            Texas Pet Deposit Laws vs. Nonrefundable Pet Fees &amp; 2027.1.1 Junk-Fee Rules
          </h2>
          <Link
            href="/calculators/2027-rental-junk-fee-audit/"
            className="text-xs font-bold text-teal-800 underline underline-offset-2"
          >
            Audit 2027.1.1 Rental Junk Fees &rarr;
          </Link>
        </div>
        <p>
          In high-volume states like <strong>Texas (Tex. Prop. Code §§ 92.102–92.109)</strong>, landlords often blur the line between a <strong>refundable pet deposit</strong> and a <strong>nonrefundable pet fee</strong>. Under Texas law, any payment labeled a &ldquo;pet deposit&rdquo; is legally treated as part of the security deposit—meaning the landlord must return it or provide an itemized deduction list within <strong>30 days</strong> after you surrender the unit and provide a written forwarding address, or face <strong>3x damages + $100 + attorney fees</strong>.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm border border-slate-200 bg-white rounded-lg">
            <thead className="bg-slate-100 text-slate-900 text-left">
              <tr>
                <th className="py-2 px-3 font-bold">Charge Type</th>
                <th className="py-2 px-3 font-bold">Refundable?</th>
                <th className="py-2 px-3 font-bold">Statutory Cap / 2027 Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-2 px-3 font-semibold">Texas Refundable Pet Deposit</td>
                <td className="py-2 px-3">Yes (less actual pet damage beyond normal wear)</td>
                <td className="py-2 px-3">Tex. Prop. Code § 92.103: 30-day return clock + 3x bad-faith penalty</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold">Nonrefundable Pet Fee / Pet Rent</td>
                <td className="py-2 px-3">No (unless undisclosed in lease)</td>
                <td className="py-2 px-3">Starting Jan 1, 2027 (IL HB 3564 &amp; state transparency laws), undisclosed mandatory fees are uncollectible</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold">ESA / Service Animal (FHA)</td>
                <td className="py-2 px-3">Pet deposits &amp; pet fees prohibited</td>
                <td className="py-2 px-3">42 U.S.C. § 3604(f): Landlord cannot charge pet deposit/fee for verified assistance animals</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 text-xs sm:text-sm text-slate-700 no-print">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          PRIMARY REGULATORY &amp; STATUTORY CITATIONS (.GOV)
        </div>
        <h2 className="text-lg font-extrabold text-[#0f2747]">
          Official Federal &amp; State Landlord-Tenant Sources (Verified Dec 2026)
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
          <li>
            <a
              href="https://www.hud.gov/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#059669] font-semibold underline"
            >
              U.S. Dept. of Housing and Urban Development (HUD) — Tenant Rights &amp; Handbook 4350.3 ↗
            </a>
          </li>
          <li>
            <a
              href="https://www.consumerfinance.gov/housing/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#059669] font-semibold underline"
            >
              Consumer Financial Protection Bureau (CFPB) — Housing &amp; Renter Protections ↗
            </a>
          </li>
          <li>
            <a
              href="https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1950.5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#059669] font-semibold underline"
            >
              California Legislature — Cal. Civ. Code § 1950.5 (21-Day Return &amp; 2x Penalty) ↗
            </a>
          </li>
          <li>
            <a
              href="https://ag.ny.gov/publications/residential-tenants-rights-guide"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#059669] font-semibold underline"
            >
              New York State Attorney General — Residential Tenants&apos; Rights Guide (GOL § 7-108) ↗
            </a>
          </li>
          <li>
            <a
              href="https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#059669] font-semibold underline"
            >
              Texas Legislature — Tex. Prop. Code Ch. 92 (30-Day Clock &amp; 3x + $100 Damages) ↗
            </a>
          </li>
          <li>
            <a
              href="https://www.mass.gov/info-details/massachusetts-law-about-tenants-security-deposits"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#059669] font-semibold underline"
            >
              Massachusetts Mass.gov — Security Deposit Law (M.G.L. ch. 186 § 15B) ↗
            </a>
          </li>
          <li>
            <a
              href="https://www.revisor.mn.gov/statutes/cite/504B.178"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#059669] font-semibold underline"
            >
              Minnesota Office of the Revisor — Minn. Stat. § 504B.178 (21-Day Return, 1% Interest &amp; $500 Penalty) ↗
            </a>
          </li>
        </ul>
      </section>
    
      <figure className="my-8 mx-auto w-full max-w-4xl">
        <img
          src="/charts/tenantfig_deposit_return_days.webp"
          alt="State security deposit return deadline days chart"
          width={1200}
          height={675}
          loading="lazy"
          className="w-full h-auto rounded-xl border border-slate-200 bg-white"
        />
        <figcaption className="mt-2 text-center text-xs text-slate-500">Statutory landlord security deposit return deadlines across major U.S. states.</figcaption>
      </figure>

      <section data-matrix-offer="1" data-offer-slot="inline" data-offer-id="prod_YREqauhBueVBKVe63h2zt" className="my-8 rounded-xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">Optional Editable Workbook · $14.00 One-Time</p>
        <h2 className="mt-1 text-lg font-bold text-slate-900">Security Deposit &amp; Statutory Penalty Tracker (2027)</h2>
        <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">Document move-out photos, statutory return deadlines, and itemized landlord deductions in an editable log ready for certified-mail follow-up. No Macros · Excel &amp; Google Sheets · Edit Blue Cells Only · One-Time Purchase · 14-day full refund.</p>
        <div className="mt-4">
          <a
            href="https://www.creem.io/product/prod_YREqauhBueVBKVe63h2zt?src=tenantfig_deposit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
          >
            Get 2027 Tracker ($14.00) &rarr;
          </a>
        </div>
        <figure className="mt-4">
          <img
            src="/previews/tenantfig_Security_Deposit_Demand_Calc_2027_preview_1200.webp"
            alt="Preview of the 2027 Security Deposit Demand Calculator and itemized deduction log"
            width={1200}
            height={675}
            loading="lazy"
            className="w-full max-w-2xl h-auto rounded-lg border border-slate-200 bg-white shadow-sm"
          />
          <figcaption className="mt-2 text-xs text-slate-500">
            Preview of the optional editable 2027 workbook. Free .gov forms stay free; optional toolkit includes a 14-day full refund guarantee.
          </figcaption>
        </figure>
      </section>

      <section id="tx-30-day-scenario" className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
        <div className="text-xs font-mono uppercase tracking-widest text-[#c8a24a] font-bold">
          WORKED SCENARIO · TEX. PROP. CODE § 92.109
        </div>
        <h2 className="text-xl font-extrabold text-[#0f2747]">
          Texas 30-Day Security Deposit Bad-Faith Recovery Example
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Under <strong>Texas Property Code § 92.103 &amp; § 92.109</strong>, a landlord must return the deposit or an itemized deduction list within <strong>30 days</strong> after you surrender possession and provide a written forwarding address. If $1,500 is withheld in bad faith (no timely list or unsupported deductions), statutory damages reach <strong>$100 + 3× wrongfully withheld ($4,500) = $4,600</strong> plus reasonable attorney fees in Justice Court (Small Claims).
        </p>
        <p className="text-xs text-slate-500">
          Informational estimate only — not legal representation. Bring your signed lease, move-out photos, USPS Certified Mail forwarding-address receipt, and any late landlord correspondence when consulting a Texas tenant attorney or filing pro se.
        </p>
      </section>

</div>
  );
}
