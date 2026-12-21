export type AffiliateProgram = {
  id: string;
  name: string;
  blurb: string;
  url: string;
  category: string;
  status: "pending" | "active";
  linkTemplate?: string;
};

export const DISCLOSURE_PATH = "/disclaimer";

export const AFFILIATE_DISCLOSURE_SHORT =
  "Heads up: we may earn a commission if you sign up through some of the links on this page, at no extra cost to you. It never changes what we recommend.";

export const AFFILIATE_IDS: Record<string, string> = {
  lawdepot: "101965054-16995824",
};

export const AFFILIATE_PROGRAMS: AffiliateProgram[] = [
  {
    id: "lawdepot",
    name: "LawDepot",
    blurb: "Create state-specific DIY rental documents—including Residential Lease Agreements, Lease Amendments, Subleases, Move-In Checklists, and Landlord-Tenant Notices—in minutes.",
    url: "https://www.dpbolvw.net/click-101965054-16995824",
    category: "Real Estate & Leases",
    status: "active",
    linkTemplate: "https://www.dpbolvw.net/click-{id}",
  },
];

export function resolveAffiliateUrl(p: AffiliateProgram): string {
  const id = AFFILIATE_IDS[p.id];
  if (!id || p.status !== "active") return p.url;
  return (p.linkTemplate || p.url).replace("{id}", encodeURIComponent(id));
}
