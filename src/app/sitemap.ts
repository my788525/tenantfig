import type { MetadataRoute } from 'next';
import { TENANT_STATUTES_2026 } from '@/data/tenant_statutes_2026';
import { CITY_RENT_CAPS_2026 } from '@/data/city_rent_caps_2026';
import { CASE_STUDIES_2026, GUIDES_2026 } from '@/data/cases_and_guides';

export const dynamic = 'force-static';

const BASE = 'https://tenantfig.com';

const LAST_MODIFIED_MAP: Record<string, string> = {
  '': '2026-12-17',
  '/reports/2026-us-50-state-tenant-rights-and-notice-index/': '2026-12-20',
  '/calculators/security-deposit-penalty/': '2026-12-17',
  '/calculators/rent-increase-cap/': '2026-12-17',
  '/calculators/2027-rental-junk-fee-audit/': '2026-12-17',
  '/about/': '2026-12-17',
  '/guides/lease-repair-fee-deductible-legality-checklist/': '2026-12-16',
  '/guides/normal-wear-and-tear-vs-damage-hud-4350-3/': '2026-12-14',
  '/research/2026-2027-50-state-security-deposit-index/': '2026-12-14',
  '/changelog/': '2026-11-26',
  '/editorial-policy/': '2026-11-26',
  '/pitfalls/': '2026-11-26'
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/wizard/',
    '/toolkits/',
    '/calculators/security-deposit-penalty/',
    '/calculators/wear-and-tear-deduction/',
    '/calculators/rent-increase-cap/',
    '/calculators/lease-break-mitigation/',
    '/calculators/small-claims-roi/',
    '/calculators/lease-clause-scanner/',
    '/calculators/deduction-invoice-auditor/',
    '/calculators/2027-rental-junk-fee-audit/',
    '/states/',
    '/small-claims-limits/',
    '/cities/',
    '/reports/2026-us-50-state-tenant-rights-and-notice-index/',
    '/research/2026-2027-50-state-security-deposit-index/',
    '/cases/',
    '/pitfalls/',
    '/guides/',
    '/guides/landlord-ignored-demand-letter/',
    '/guides/normal-wear-and-tear-vs-damage-hud-4350-3/',
    '/guides/lease-repair-fee-deductible-legality-checklist/',
    '/methodology/',
    '/statutes/',
    '/changelog/',
    '/about/',
    '/contact/',
    '/editorial-policy/'
  ];

  const routes: MetadataRoute.Sitemap = staticRoutes.map((r) => ({
    url: `${BASE}${r}`,
    lastModified: LAST_MODIFIED_MAP[r] ?? '2026-10-25',
    changeFrequency: r === '' ? 'daily' : 'weekly',
    priority: r === '' ? 1.0 : r === '/wizard/' ? 0.95 : r === '/pitfalls/' || r.startsWith('/calculators/') ? 0.9 : 0.8
  }));

  const stateRoutes: MetadataRoute.Sitemap = TENANT_STATUTES_2026.map((s) => ({
    url: `${BASE}/states/${s.slug}/`,
    lastModified: '2026-10-25',
    changeFrequency: 'monthly',
    priority: 0.85
  }));

  const top10DemandSlugs = [
    'california',
    'texas',
    'florida',
    'new-york',
    'illinois',
    'pennsylvania',
    'ohio',
    'georgia',
    'north-carolina',
    'washington'
  ];

  const demandRoutes: MetadataRoute.Sitemap = top10DemandSlugs.map((slug) => ({
    url: `${BASE}/states/${slug}/demand-letter/`,
    lastModified: '2026-11-30',
    changeFrequency: 'monthly',
    priority: 0.85
  }));

  const cityRoutes: MetadataRoute.Sitemap = CITY_RENT_CAPS_2026.map((c) => ({
    url: `${BASE}/cities/${c.slug}/`,
    lastModified: '2026-10-25',
    changeFrequency: 'monthly',
    priority: 0.85
  }));

  const caseRoutes: MetadataRoute.Sitemap = CASE_STUDIES_2026.map((cs) => ({
    url: `${BASE}/cases/${cs.slug}/`,
    lastModified: '2026-10-25',
    changeFrequency: 'monthly',
    priority: 0.8
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDES_2026.map((g) => ({
    url: `${BASE}/guides/${g.slug}/`,
    lastModified: '2026-10-25',
    changeFrequency: 'monthly',
    priority: 0.85
  }));

  return [...routes, ...stateRoutes, ...demandRoutes, ...cityRoutes, ...caseRoutes, ...guideRoutes];
}
