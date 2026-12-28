// One list of the site's service, solution and guide pages. It drives the
// sitemap, in-content links (PageLink) and which guides are public.

// The named person who reviews the educational guides. While this is null the
// guides are not published: they stay out of the sitemap, and links to them
// render as plain text.
export const GUIDE_REVIEWER: { name: string; role: string; url?: string } | null = { name: "Ahmed Elhaddad", role: "Marketing Manager, PurpleGuard" };

// `hold` keeps a guide unpublished until its reviewer has read it.
type Route = { updated: string; guide?: true; hold?: true };

const page = (updated = "2026-12-27"): Route => ({ updated });
const guide = (updated = "2026-12-27"): Route => ({ updated, guide: true });
const heldGuide = (): Route => ({ ...guide(), hold: true });

export const ROUTES: Record<string, Route> = {
  "": page(),
  "/free-exposure-report": page(),
  "/contact": page(),
  "/about": page(),
  "/pricing": page(),

  "/services": page(),
  "/services/what-is-an-mssp": guide("2026-12-28"),
  "/services/how-to-choose-an-mssp": guide("2026-12-28"),

  "/services/penetration-testing": page(),
  "/services/penetration-testing/red-teaming": page(),
  "/services/penetration-testing/vapt-cost": page(),
  "/services/penetration-testing/calculator": page(),
  "/services/penetration-testing/what-is-penetration-testing": guide("2026-12-28"),
  "/services/penetration-testing/what-is-vapt": guide("2026-12-28"),
  "/services/penetration-testing/vulnerability-assessment-vs-penetration-testing": guide("2026-12-28"),
  "/services/penetration-testing/red-team-vs-penetration-testing": guide("2026-12-28"),

  "/services/managed-soc": page(),
  "/services/managed-soc/managed-edr": page(),
  "/services/managed-soc/mdr": page(),
  "/services/managed-soc/siem-as-a-service": page(),
  "/services/managed-soc/questionnaire": page(),
  "/services/managed-soc/soc-as-a-service-cost": page(),
  "/services/managed-soc/what-is-a-soc": guide("2026-12-28"),
  "/services/managed-soc/what-is-soc-as-a-service": guide("2026-12-28"),
  "/services/managed-soc/managed-soc-vs-in-house-soc": guide("2026-12-28"),
  "/services/managed-soc/mdr-vs-edr-vs-xdr": guide("2026-12-28"),

  "/services/digital-risk-protection": page(),
  "/services/digital-risk-protection/dark-web-monitoring": page(),
  "/services/digital-risk-protection/brand-protection": page(),
  "/services/digital-risk-protection/attack-surface-management": page(),
  "/services/digital-risk-protection/what-is-dark-web-monitoring": guide("2026-12-28"),

  "/services/managed-infrastructure": page(),
  "/services/managed-infrastructure/endpoint-management": page(),
  "/services/managed-infrastructure/managed-firewall": page(),
  "/services/managed-infrastructure/managed-waf": page(),
  "/services/managed-infrastructure/email-security": page(),
  "/services/managed-infrastructure/backup-disaster-recovery": page(),
  "/services/managed-infrastructure/identity-access-management": page(),
  "/services/managed-infrastructure/sase-ztna": page(),
  "/services/managed-infrastructure/small-office-security": page(),
  "/services/managed-infrastructure/what-is-sase": guide("2026-12-28"),
  "/services/managed-infrastructure/what-is-a-web-application-firewall": guide("2026-12-28"),
  "/services/managed-infrastructure/what-is-a-next-generation-firewall": guide("2026-12-28"),
  "/services/managed-infrastructure/cyber-security-for-small-business": guide("2026-12-28"),

  "/services/security-implementation": page(),

  "/solutions": page(),
  "/solutions/ransomware-defense": page(),
  "/solutions/cloud-saas-security": page(),
  "/solutions/compliance-audit-readiness": page(),
  "/solutions/compliance-audit-readiness/nca-ecc": guide("2026-12-28"),
  "/solutions/compliance-audit-readiness/nca-ccc-cscc": guide("2026-12-28"),
  "/solutions/compliance-audit-readiness/sama-cyber-security-framework": guide("2026-12-28"),
  "/solutions/compliance-audit-readiness/uae-information-assurance-standards": guide("2026-12-28"),
  "/solutions/compliance-audit-readiness/nist-csf": guide("2026-12-28"),
  "/solutions/compliance-audit-readiness/iso-27001": guide("2026-12-28"),
  "/solutions/compliance-audit-readiness/egypt-cybersecurity-regulations": guide("2026-12-28"),
  "/solutions/compliance-audit-readiness/adhics": heldGuide(),

  "/industries": guide("2026-12-28"),
  "/industries/financial-services": guide("2026-12-28"),
  "/industries/healthcare": guide("2026-12-28"),
  "/industries/retail-hospitality": guide("2026-12-28"),

  "/locations/uae": page(),
  "/locations/egypt": page(),
  "/locations/saudi-arabia": page(),

  "/privacy": page(),
  "/terms": page("2026-12-24"),
  "/reports/egypt-threat-report-2026": page("2026-12-24"),
};

export function isPublic(href: string): boolean {
  const path = href.split("#")[0].replace(/\/$/, "");
  const route = ROUTES[path];
  if (!route?.guide) return true;
  return GUIDE_REVIEWER !== null && !route.hold;
}
