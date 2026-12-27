// Scope logic for the calculator: it describes what was chosen and returns no figures
// other than the counts the visitor typed.

export const SERVICE_TYPES = {
  va_annual: "Vulnerability assessment, annual",
  va_onetime: "Vulnerability assessment, one-time",
  pt_annual: "Penetration testing, annual (assessment included)",
  pt_onetime: "Penetration testing, one-time (assessment included)",
} as const;

export const NETWORK_TYPES = {
  internal: "Internal network only",
  external: "External, internet-facing only",
  both: "Internal and external",
} as const;

export const AD_CHOICES = {
  none: "None",
  baseline: "Baseline assessment",
  professional: "Professional assessment",
} as const;

export const DEPTHS = { automated: "Automated", manual: "Manual" } as const;

export const WEB_APP_OPTIONS = [
  { value: "0", label: "None" },
  { value: "1", label: "1 application" },
  { value: "2", label: "2 applications" },
  { value: "3", label: "3 applications" },
  { value: "5", label: "4 to 5 applications" },
  { value: "8", label: "6 to 10 applications" },
];

const MAPPED_NOTE = "Findings in the report are mapped to";
const AGREE_NOTE = "We agree the evidence you need when we scope the test.";

export const COMPLIANCE = {
  iso: { label: "ISO 27001", note: `${MAPPED_NOTE} ISO 27001:2022 Annex A.` },
  pci: { label: "PCI DSS", note: `${MAPPED_NOTE} PCI DSS v4.0.` },
  nca: { label: "NCA ECC", note: AGREE_NOTE },
  fra: { label: "FRA Decree 139", note: AGREE_NOTE },
} as const;

export type ServiceType = keyof typeof SERVICE_TYPES;
export type NetworkType = keyof typeof NETWORK_TYPES;
export type AdChoice = keyof typeof AD_CHOICES;
export type Depth = keyof typeof DEPTHS;
export type ComplianceKey = keyof typeof COMPLIANCE;

export type ScopeInput = {
  serviceType: ServiceType;
  networkType: NetworkType;
  internalIPs: string;
  externalIPs: string;
  webApps: string;
  depth: Depth;
  ad: AdChoice;
  compliance: ComplianceKey[];
  multiSite: boolean;
};

export type ScopeSummary = {
  facts: { label: string; value: string }[];
  title: string;
  reason: string;
  includes: { name: string; detail: string }[];
  notes: { framework: string; text: string }[];
};

/** Returns null when nothing has been put in scope. */
export function buildScope(input: ScopeInput): ScopeSummary | null {
  const count = (v: string) => Math.max(0, Math.floor(Number(v) || 0));
  const internal = input.networkType === "external" ? 0 : count(input.internalIPs);
  const external = input.networkType === "internal" ? 0 : count(input.externalIPs);
  const webApps = count(input.webApps);
  if (internal + external + webApps === 0 && input.ad === "none") return null;

  const annual = input.serviceType.endsWith("annual");
  const test = input.serviceType.startsWith("pt");
  const webLabel = WEB_APP_OPTIONS.find((o) => o.value === input.webApps)?.label ?? "None";
  const addresses = (n: number) => `${n} IP address${n === 1 ? "" : "es"}`;
  const complianceLabels = input.compliance.map((c) => COMPLIANCE[c].label);
  const extraSites = input.multiSite;

  const facts = [
    { label: "Service type", value: SERVICE_TYPES[input.serviceType] },
    { label: "Network coverage", value: NETWORK_TYPES[input.networkType] },
    ...(internal ? [{ label: "Internal IPs", value: String(internal) }] : []),
    ...(external ? [{ label: "External IPs", value: String(external) }] : []),
    { label: "Web and API applications", value: webApps ? `${webLabel}, ${DEPTHS[input.depth].toLowerCase()} depth` : "None" },
    { label: "Active Directory", value: AD_CHOICES[input.ad] },
    { label: "Compliance requirement", value: complianceLabels.join(", ") || "None" },
    { label: "Additional sites or segmented networks", value: extraSites ? "Yes" : "No" },
  ];

  const includes: ScopeSummary["includes"] = [];
  const service = test ? "Penetration testing" : "Vulnerability assessment";
  const term = annual
    ? "Annual service with a live dashboard and monthly trend reports."
    : "One-time engagement with a retest.";

  if (internal) includes.push({ name: `${service}, internal (${addresses(internal)})`, detail: term });
  if (external) includes.push({ name: `${service}, external (${addresses(external)})`, detail: term });
  if (webApps) {
    includes.push({
      name: `Web and API testing (${webLabel.toLowerCase()})`,
      detail: input.depth === "manual"
        ? "Manual depth: authentication, business logic and the OWASP Top 10."
        : "Automated testing plus expert validation against the OWASP Top 10.",
    });
  }
  if (input.ad === "baseline") {
    includes.push({ name: "Active Directory baseline assessment", detail: "Privilege escalation paths, misconfigurations, attack path analysis and MITRE ATT&CK mapping." });
  } else if (input.ad === "professional") {
    includes.push({ name: "Active Directory professional assessment", detail: `Full assessment: credential audit, LAPS review${test ? ", access control list analysis and penetration testing" : " and access control list analysis"}.` });
  }
  if (test) {
    includes.push({ name: "Vulnerability assessment first", detail: "It runs before the test and its findings feed it. You receive both reports." });
  }
  if (extraSites) {
    includes.push({ name: "Additional collector agent", detail: "May be needed for segmented networks or several physical sites." });
  }

  let title: string;
  let reason: string;
  if (test) {
    title = "Penetration testing with vulnerability assessment";
    reason = "You chose a penetration test. The assessment runs first, then confirmed findings are exploited to show what they lead to.";
  } else if (annual) {
    title = "Annual vulnerability assessment";
    reason = "You chose an annual assessment. It fits ongoing checks, with retest validation after you fix.";
  } else {
    title = "One-time vulnerability assessment";
    reason = input.compliance.length
      ? "You chose a one-time assessment. If you need evidence through the year, an annual service fits ongoing checks."
      : "You chose a one-time assessment, a clear picture of your current exposure.";
  }

  return {
    facts,
    title,
    reason,
    includes,
    notes: input.compliance.map((c) => ({ framework: COMPLIANCE[c].label, text: COMPLIANCE[c].note })),
  };
}

export function proposalMailto(summary: ScopeSummary) {
  const body = [
    ...summary.facts.map((f) => `${f.label}: ${f.value}`),
    "",
    `Recommended service: ${summary.title}`,
    "",
    "Please send a written proposal for this scope.",
    "",
    "Sent from the PurpleGuard penetration testing calculator, purpleguard.io",
  ].join("\n");
  const subject = `PurpleVAPT proposal request: ${summary.title}`;
  return `mailto:hello@purpleguard.io?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
