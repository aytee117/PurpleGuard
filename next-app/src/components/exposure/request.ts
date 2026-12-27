// Shared by the exposure report form (browser) and its API route (server).

export const COUNTRIES = ["United Arab Emirates", "Egypt", "Saudi Arabia", "Other"] as const;

export const CONTACT_EMAIL = "hello@purpleguard.io";
export const CONTACT_PHONES = "+971 58 515 9666 (Dubai) or +20 101 229 0303 (Cairo)";
export const CONTACT_FALLBACK = `Please email ${CONTACT_EMAIL} or call ${CONTACT_PHONES}.`;

/** Stored with each request, so we know which consent wording the person saw. */
export const CONSENT_VERSION = "2026-12-27";
export const AUTHORISATION_TEXT =
  "I work for, or am authorised by, this company, and I ask PurpleGuard to look for its exposed data.";
export const MARKETING_TEXT = "Tell me about PurpleGuard events and reports by email. This is optional.";

/** The same four steps on the page, in the success message and in the confirmation email. */
export const NEXT_STEPS = [
  { title: "You send your domain", text: "Your company's website address is enough to identify what to look for." },
  { title: "We confirm and arrange a meeting", text: "We confirm the request with you and agree a time." },
  { title: "We show you the findings", text: "We go through them with you in a 30-minute meeting, and you get a copy of the report." },
  { title: "You decide what happens next", text: "We suggest what to fix first and, if it helps, which service fits." },
];

export type ExposureFields = {
  fullName: string;
  email: string;
  company: string;
  domain: string;
  country: string;
  jobTitle: string;
  phone: string;
  authorised: boolean;
  marketing: boolean;
};

export type FieldErrors = Partial<Record<keyof ExposureFields, string>>;

const EMAIL_REGEX = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]+$/;
const DOMAIN_REGEX = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,63}|xn--[a-z0-9-]{2,59})$/;
const FREE_MAIL = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.uk", "ymail.com", "hotmail.com", "hotmail.co.uk",
  "outlook.com", "outlook.sa", "live.com", "msn.com", "icloud.com", "me.com", "mac.com", "aol.com",
  "proton.me", "protonmail.com", "gmx.com", "gmx.net", "mail.com", "yandex.com", "zoho.com",
]);

/** "https://www.Example.com/page" becomes "example.com". Null for anything that is not a domain name. */
export function bareDomain(input: string): string | null {
  const value = input.trim().toLowerCase();
  if (!value || value.includes("@") || /\s/.test(value)) return null;
  try {
    const host = new URL(value.includes("://") ? value : `http://${value}`).hostname
      .replace(/\.$/, "")
      .replace(/^www\./, "");
    return host.length <= 253 && DOMAIN_REGEX.test(host) ? host : null;
  } catch {
    return null;
  }
}

const text = (value: unknown, max = 200) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Cleans untrusted input and lists what is wrong, field by field. */
export function validateExposureRequest(input: Record<string, unknown>) {
  const values: ExposureFields = {
    fullName: text(input.fullName, 120),
    email: text(input.email).toLowerCase(),
    company: text(input.company, 160),
    domain: text(input.domain, 300),
    country: text(input.country, 60),
    jobTitle: text(input.jobTitle, 120),
    phone: text(input.phone, 40),
    authorised: input.authorised === true,
    marketing: input.marketing === true,
  };
  const errors: FieldErrors = {};

  if (!values.fullName) errors.fullName = "Enter your full name.";
  if (!EMAIL_REGEX.test(values.email)) errors.email = "Enter a work email address, such as name@company.com.";
  if (!values.company) errors.company = "Enter your company name.";

  const domain = bareDomain(values.domain);
  if (!domain) errors.domain = "Enter a domain name, such as example.com. IP addresses are not accepted.";
  else if (FREE_MAIL.has(domain)) errors.domain = "Enter your company's own domain, not an email provider's.";
  else values.domain = domain;

  if (!(COUNTRIES as readonly string[]).includes(values.country)) errors.country = "Choose your country.";
  if (values.phone && !/^\+?[0-9 ().-]{6,}$/.test(values.phone)) {
    errors.phone = "Enter a phone number using digits, or leave this empty.";
  }
  if (!values.authorised) errors.authorised = "Confirm that you are authorised to ask for this report.";

  return { values, errors, ok: Object.keys(errors).length === 0 };
}

/** True when the email address is not on the domain to be checked. The team reviews it; we do not reject. */
export function domainsDiffer(email: string, domain: string) {
  const emailDomain = email.split("@")[1] ?? "";
  return !(emailDomain === domain || emailDomain.endsWith(`.${domain}`) || domain.endsWith(`.${emailDomain}`));
}
