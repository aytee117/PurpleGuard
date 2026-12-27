// Menu and footer links. Guides are left out: they can be unpublished.
export type MenuItem = { name: string; tagline?: string; href: string };
export type MenuGroup = { name: string; href?: string; items: MenuItem[] };

export const serviceGroups: MenuGroup[] = [
  {
    name: "Managed SOC",
    href: "/services/managed-soc",
    items: [
      { name: "PurpleSOC packages", tagline: "Managed SOC", href: "/services/managed-soc" },
      { name: "Managed EDR", tagline: "PurpleSOC Endpoint", href: "/services/managed-soc/managed-edr" },
      { name: "MDR", tagline: "Managed detection and response", href: "/services/managed-soc/mdr" },
      { name: "SIEM as a service", tagline: "Log collection and detection", href: "/services/managed-soc/siem-as-a-service" },
    ],
  },
  {
    name: "Penetration testing",
    href: "/services/penetration-testing",
    items: [
      { name: "Penetration testing and VAPT", tagline: "PurpleVAPT", href: "/services/penetration-testing" },
      { name: "Red teaming", tagline: "Test detection and response", href: "/services/penetration-testing/red-teaming" },
    ],
  },
  {
    name: "Digital risk protection",
    href: "/services/digital-risk-protection",
    items: [
      { name: "Digital risk protection", tagline: "PurpleSentry", href: "/services/digital-risk-protection" },
      { name: "Dark web monitoring", tagline: "Leaked credentials and mentions", href: "/services/digital-risk-protection/dark-web-monitoring" },
      { name: "Brand protection", tagline: "Look-alikes and impersonation", href: "/services/digital-risk-protection/brand-protection" },
      { name: "Attack surface management", tagline: "Internet-facing assets", href: "/services/digital-risk-protection/attack-surface-management" },
    ],
  },
  {
    name: "Managed infrastructure",
    href: "/services/managed-infrastructure",
    items: [
      { name: "Managed firewall", href: "/services/managed-infrastructure/managed-firewall" },
      { name: "Managed WAF", href: "/services/managed-infrastructure/managed-waf" },
      { name: "Email security", href: "/services/managed-infrastructure/email-security" },
      { name: "Endpoint management", href: "/services/managed-infrastructure/endpoint-management" },
      { name: "Backup and disaster recovery", href: "/services/managed-infrastructure/backup-disaster-recovery" },
      { name: "Identity and access", href: "/services/managed-infrastructure/identity-access-management" },
      { name: "SASE and ZTNA", href: "/services/managed-infrastructure/sase-ztna" },
      { name: "Small office security", href: "/services/managed-infrastructure/small-office-security" },
      { name: "Security implementation", href: "/services/security-implementation" },
    ],
  },
];

export const solutions: MenuItem[] = [
  { name: "Compliance and audit readiness", href: "/solutions/compliance-audit-readiness" },
  { name: "Ransomware defense", href: "/solutions/ransomware-defense" },
  { name: "Cloud and SaaS security", href: "/solutions/cloud-saas-security" },
];

export const resources: MenuItem[] = [
  { name: "Blog", tagline: "Threats and guidance for the region", href: "/blog" },
  { name: "Events", tagline: "Webinars and recordings", href: "/events" },
  { name: "Egypt 2026 threat report", tagline: "First-half figures and waitlist", href: "/reports/egypt-threat-report-2026" },
  { name: "Penetration testing calculator", tagline: "Work out the scope of a test", href: "/services/penetration-testing/calculator" },
  { name: "SOC readiness questionnaire", tagline: "Find the SOC model that fits", href: "/services/managed-soc/questionnaire" },
];

export const markets: MenuItem[] = [
  { name: "United Arab Emirates", href: "/locations/uae" },
  { name: "Egypt", href: "/locations/egypt" },
  { name: "Saudi Arabia", href: "/locations/saudi-arabia" },
];
