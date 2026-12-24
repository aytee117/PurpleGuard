// Committed record of PurpleGuard events: the Egypt Threat Watch 2026 webinars
// and conferences attended. For webinars, Teams (Graph) stays the source for
// scheduling and registration; this record is what a past event page is built
// from, so it survives a Graph outage or a webinar
// being removed in Teams. It holds no Teams ids. Keyed by the slug of the
// webinar title, so a webinar title here must keep producing that slug.
// A conference is not in Teams and lives only here.
//
// A webinar with no record here still appears automatically from Teams.

export interface EventSpeaker {
  name: string;
  title: string;
  photo?: string;
  linkedinUrl?: string;
}

export interface EventRecording {
  videoId: string;
  title: string;
  uploadDate: string; // YYYY-MM-DD
  durationSeconds: number;
}

export interface Conference {
  venue: { name: string; locality: string; region: string; country: string };
  name: string; // the conference itself
  organizer: { name: string; url: string };
}

export interface EventVideo {
  src: string;
  durationSeconds: number;
  poster: { src: string; alt: string };
}

export interface EventSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  link?: { href: string; label: string };
}

export interface EventRecord {
  // Set for an in-person conference; left out for a webinar.
  conference?: Conference;
  video?: EventVideo;
  sections?: EventSection[];
  slug: string;
  title: string;
  // Local wall-clock time in `timeZone`.
  start: string;
  end?: string; // left out where the length is not known
  timeZone: string; // IANA
  // True once the session is known to have taken place.
  held: boolean;
  metaDescription: string;
  summary: string;
  coveredHeading: string;
  covered: string[];
  note?: { text: string; source: string };
  chapters?: { seconds: number; label: string }[];
  recording?: EventRecording;
  report?: { href: string; label: string };
  service?: { href: string; label: string };
  speakers: EventSpeaker[];
  image?: { src: string; alt: string; cardSrc?: string };
  // Invitation text, shown only while the session is upcoming and Teams
  // cannot be reached.
  upcomingHtml?: string;
}

export const MOWAFY: EventSpeaker = {
  name: "Mohamed Mowafy",
  title: "Co-Founder and CEO, PurpleGuard",
  photo: "/events/mohamed-mowafy.webp",
  linkedinUrl: "https://www.linkedin.com/in/mohamed-mowafy/",
};

export const YARA: EventSpeaker = { name: "Yara Hamdy", title: "Cybersecurity Engineer" };

export const EVENT_RECORDS: EventRecord[] = [
  {
    slug: "egypt-threat-watch-webinar",
    title: "Egypt Threat Watch - Webinar",
    start: "2026-07-30T11:00:00",
    timeZone: "Africa/Cairo",
    held: true,
    metaDescription:
      "What the PurpleGuard SOC team learned about threat actors and their targets in Egypt: their profiles, motivations and how organizations can defend better.",
    summary:
      "This live session, delivered in Arabic, opened the Egypt Threat Watch series. The PurpleGuard SOC team presented what it learned from monitoring and analyzing rising threat actors and their targets in Egypt during the first half of 2026.",
    coveredHeading: "What the session covered",
    covered: [
      "Findings on the threat actors targeting organizations in Egypt",
      "Their profiles and motivations",
      "The tactics and techniques defenders need to understand",
      "Recommendations for the rest of 2026",
    ],
    report: { href: "/reports/egypt-threat-report-2026", label: "Egypt 2026 threat report" },
    speakers: [MOWAFY],
  },
  {
    slug: "ai-e-mail-protection-e-mail-under-attack",
    title: "AI E-mail Protection | E-mail Under Attack",
    start: "2026-08-31T11:30:00",
    end: "2026-08-31T13:00:00",
    timeZone: "Africa/Cairo",
    held: true,
    metaDescription:
      "Why gateway-only email security falls short: account takeover, AI-assisted phishing and post-delivery protection for Microsoft 365. A session in Arabic.",
    summary:
      "An email gateway makes one decision, at delivery. This session, delivered in Arabic, was about everything that happens after it: why protection at the gateway alone is no longer enough, and how to deal with compromise after a message has arrived.",
    coveredHeading: "What the session covered",
    covered: [
      "What happens to email after your gateway has already approved it",
      "AI-assisted attacks that make a sender's tone and style easier to fake",
      "Business email compromise, account takeover and advanced threats",
      "Post-delivery protection and remediation that perimeter filtering cannot provide",
      "Managing your domain's reputation with DMARC",
      "How the protection deploys alongside Microsoft 365 with no MX change",
    ],
    note: {
      text: "34% of organizations experience an account takeover every month, account takeover grew 60% year on year, and an attacker needs five minutes to escalate once inside.",
      source: "Source: Barracuda H1 2026 threat data.",
    },
    recording: {
      videoId: "C7OWRgUR2gU",
      title: "AI Email Protection Webinar",
      uploadDate: "2026-09-07",
      durationSeconds: 5123,
    },
    service: { href: "/services/managed-x/managed-email-security", label: "Managed Email Security" },
    speakers: [MOWAFY, YARA],
  },
  {
    slug: "identity-is-the-new-perimeter",
    title: "Identity is the new Perimeter",
    start: "2026-09-30T11:30:00",
    timeZone: "Africa/Cairo",
    held: true,
    metaDescription:
      "Identity security beyond the login: Zero Trust, IAM, continuous device posture checks, dark web monitoring and a live SASE demo. A session in Arabic.",
    summary:
      "The network perimeter is gone, and identity is what is left to defend. This session, delivered in Arabic, showed how to build a continuously verified identity security program, with a live demo of SonicWall Cloud Secure Edge.",
    coveredHeading: "What the session covered",
    covered: [
      "Why IAM remains the foundation, and why it is no longer enough on its own",
      "Zero Trust in practice: continuous, contextual, risk-based verification",
      "Using SASE and ZTNA to check device posture for the whole session, not only at login",
      "Dark web monitoring to find leaked identities and credentials before attackers act on them",
      "Delivering identity security as a managed service",
    ],
    chapters: [
      { seconds: 64, label: "About PurpleGuard" },
      { seconds: 193, label: "What is an MSSP (ManagedX / XaaS)" },
      { seconds: 408, label: "What is PurpleX" },
      { seconds: 840, label: "Why is identity the new perimeter?" },
      { seconds: 1040, label: "Attackers log in, they don't break in" },
      { seconds: 1590, label: "How ZTNA protects identities" },
      { seconds: 2150, label: "Modern SSE" },
      { seconds: 2490, label: "The verification chain" },
      { seconds: 3180, label: "SonicWall CSE in action" },
      { seconds: 3280, label: "Integrating with identity providers" },
      { seconds: 3660, label: "Secure Private Access setup" },
      { seconds: 4260, label: "XDR vs. managed rules" },
      { seconds: 5050, label: "Secure Internet Access setup" },
    ],
    recording: {
      videoId: "jYbDLS3BO0A",
      title: "Identity Is the New Perimeter | Full Webinar Recording",
      uploadDate: "2026-10-01",
      durationSeconds: 5623,
    },
    service: { href: "/services/managed-x/managed-identity", label: "Managed Identity" },
    speakers: [MOWAFY, { name: "Ali Amr", title: "" }],
  },
  {
    slug: "assume-breach-managed-detection-and-response-for-teams-without-a-24-7-soc",
    title: "Assume Breach: Managed Detection and Response for Teams Without a 24/7 SOC",
    start: "2026-10-29T11:00:00",
    end: "2026-10-29T13:00:00",
    timeZone: "Africa/Cairo",
    held: true,
    metaDescription:
      "What happens in the hour after an attacker gets in? How managed detection and response covers nights and weekends for teams without their own SOC.",
    summary:
      "Security tools raise alerts, but who reads them at 2 a.m.? The fourth chapter of Egypt Threat Watch, delivered in Arabic, asked what happens in the hour after an attacker gets in, and how a team without a 24/7 SOC can respond.",
    coveredHeading: "What the session covered",
    covered: [
      "Why nights, weekends and holidays are the hardest hours to cover",
      "Managed detection and response: security experts watching around the clock behind the tools you already run",
      "Keeping your existing stack, such as CrowdStrike Falcon or SonicWall endpoints, Microsoft 365 and Barracuda or SonicWall networks",
      "Alert management, log retention, threat hunting, threat mitigation and reporting",
      "Deciding how much authority the SOC has: contain threats immediately, or ask you first",
      "Escalations in Arabic from Cairo analysts during Egyptian business hours",
    ],
    recording: {
      videoId: "qtPj5AhPMUE",
      title: "Assume Breach | Full Webinar Recording",
      uploadDate: "2026-11-10",
      durationSeconds: 5240,
    },
    service: { href: "/services/purple-x/purplesoc", label: "PurpleSOC" },
    speakers: [
      MOWAFY,
      { name: "Ahmed Ali", title: "SOC Analyst, PurpleGuard" },
      { name: "Ahmed Elhaddad", title: "Marketing Manager, PurpleGuard (host and moderator)" },
    ],
    image: {
      src: "/events/assume-breach-hero.webp",
      alt: "Assume Breach banner asking \"What happens when our protection fails?\", with portraits of Mohamed Mowafy and Ahmed Ali",
    },
  },
  {
    slug: "never-off-duty-compliance-first-socaas",
    title: "Never Off-Duty | Compliance-first SOCaaS",
    start: "2026-11-30T11:00:00",
    end: "2026-11-30T12:30:00",
    timeZone: "Africa/Cairo",
    held: true,
    metaDescription:
      "Round-the-clock SOC as a service for organizations in Egypt: PurpleSOC packages, management models and response options, explained in an Arabic session.",
    summary:
      "Running a SOC 24/7 takes people and licences that many organizations cannot carry. This session, delivered in Arabic, presented PurpleGuard's SOC as a service for organizations in Egypt, delivered with eFinance and hosted in its data center so that data stays in Egypt.",
    coveredHeading: "What the session covered",
    covered: [
      "PurpleSOC Comply: compliance evidence, automated 24/7 detection and a weekly analyst review",
      "PurpleSOC Detect: analysts in business hours, response after approval and identity threat detection",
      "PurpleSOC Sentinel: 24/7 analysts, pre-authorised response, network detection and response, and incident response hours",
      "Self-managed, co-managed and fully managed operating models",
      "Letting analysts act on alerts on their own, or only with prior approval, based on an agreed severity matrix",
      "Threat intelligence enrichment to add context and reduce alert noise",
      "How a SOC supports audit readiness",
    ],
    recording: {
      videoId: "zNn_7QkQqa4",
      title: "Never Off Duty - Webinar Recording",
      uploadDate: "2026-12-03",
      durationSeconds: 5298,
    },
    service: { href: "/services/purple-x/purplesoc", label: "PurpleSOC" },
    speakers: [MOWAFY, YARA],
    image: {
      src: "/events/never-off-duty-page-hero.png",
      cardSrc: "/events/never-off-duty-card-hero.png",
      alt: "Never Off Duty, compliance-first SOC: online webinar banner for Monday 30 November, 11:00am to 12:30pm Cairo, with a portrait of Mohamed Mowafy",
    },
  },
  {
    slug: "the-front-door-managed-waf-for-apps-apis",
    title: "The Front Door | Managed WAF for apps & APIs",
    start: "2026-12-29T11:00:00",
    end: "2026-12-29T12:30:00",
    timeZone: "Africa/Cairo",
    held: false,
    metaDescription:
      "How a managed web application firewall protects apps and APIs from the OWASP Top 10, bots and account takeover. A PurpleGuard webinar in Arabic.",
    summary:
      "A network firewall checks the connection, not what a valid, encrypted request asks your application to do. The final chapter of Egypt Threat Watch, in Arabic, is about the web application firewall that reads the request.",
    coveredHeading: "What the session set out to cover",
    covered: [
      "How a WAF reads the request rather than the connection",
      "Protecting applications and APIs against the OWASP Top 10 and the OWASP API Top 10",
      "Stopping bots, credential stuffing and account takeover",
      "Why so many WAFs end up stuck in monitoring mode",
      "How to evaluate a WAF before you sign anything",
    ],
    service: { href: "/services/managed-x/managed-waf", label: "Managed WAF" },
    speakers: [MOWAFY, YARA],
    image: {
      src: "/events/the-front-door-hero.png",
      alt: "The Front Door, Managed WAF for apps and APIs: online webinar banner for Tuesday 29 December, 11:00am to 12:30pm Cairo, with a portrait of Mohamed Mowafy",
    },
    upcomingHtml: [
      "<p>Your applications are the front door. Who checks who walks in?</p>",
      "<p>Your network firewall checks the connection. It cannot tell that a valid, encrypted request is asking your application to return every row in a customer table. That is the job of a web application firewall. In the final chapter of Egypt Threat Watch, we show how PurpleGuard's Managed WAF, powered by Barracuda, protects web applications and APIs for organizations across Egypt.</p>",
      "<p>Whether you need to:</p>",
      "<ul><li>Protect customer-facing applications and APIs against the OWASP Top 10 and the OWASP API Top 10</li><li>Stop bots, credential stuffing and account takeover</li><li>Or, secure your payment pages against card skimming, in line with PCI DSS 4.0 (requirements 6.4.3 and 11.6.1)</li></ul>",
      "<p>PurpleGuard's Managed WAF covers it: configured, tested, tuned and reported on by our engineers.</p>",
      "<p><strong>Choose your deployment:</strong></p>",
      "<ul><li>As a service: no hardware and no VM. The fastest way to start.</li><li>Virtual appliance: on VMware, Hyper-V or XenServer.</li><li>Hardware appliance: from small office to multi-gigabit, with high availability.</li></ul>",
      "<p><strong>Choose your operating model:</strong></p>",
      "<ul><li>Fully delegated: our engineers run the platform for you.</li><li>Shared visibility: deeper controls are shared as agreed, and you can raise changes directly.</li></ul>",
      "<p>Both models keep your dashboard, alerts and reports.</p>",
      "<p><strong>What's included:</strong></p>",
      "<ul><li>Configuration of the first policy for each application.</li><li>Testing in detection mode before anything is blocked.</li><li>Tuning on request, included rather than billed as change requests.</li><li>Incident reporting, with export to your SIEM.</li></ul>",
      "<p>Start with a two-week free trial: one application, detection mode, and a report of the attacks mitigated.</p>",
      "<p>Join us for a 90-minute webinar, where we walk through how a WAF reads the request rather than the connection, why so many WAFs end up stuck in monitoring mode, and how to evaluate one before you sign anything.</p>",
      "<p><strong>Who should attend?</strong></p>",
      "<ul><li>CISOs, CTOs and heads of IT.</li><li>Owners of customer-facing applications and APIs: development, DevOps and platform teams.</li><li>Security and compliance leads in fintech, banking, insurance, NBFS, e-commerce and retail.</li><li>Anyone evaluating, renewing or replacing a WAF.</li></ul>",
    ].join(""),
  },
  {
    slug: "cysec-egypt-2026",
    title: "PurpleGuard at CYSEC Egypt 2026",
    conference: {
      name: "CYSEC Egypt 2026",
      venue: {
        name: "The St. Regis New Administrative Capital",
        locality: "New Administrative Capital",
        region: "Cairo",
        country: "EG",
      },
      organizer: { name: "CYSEC GLOBAL", url: "https://cysecglobal.com/" },
    },
    // A date only: the times span the day so that it sorts and ends correctly.
    start: "2026-11-04T00:00:00",
    end: "2026-11-04T23:59:00",
    timeZone: "Africa/Cairo",
    held: true,
    metaDescription:
      "PurpleGuard's debut with CYSEC GLOBAL in Egypt: our booth, live demos, a video from the floor and CYSEC's interview with our Marketing Manager.",
    summary:
      "PurpleGuard made its debut with CYSEC GLOBAL as an exhibitor at the Egypt chapter of the conference, held at The St. Regis New Administrative Capital in Cairo.",
    coveredHeading: "At the conference",
    covered: [
      "A PurpleGuard booth on the floor, with live demos",
      "Conversations with visitors to the booth",
      "Discussions about new partnerships",
      "On-stage sessions from the conference programme",
    ],
    video: {
      src: "/events/cysec-egypt-2026.mp4",
      durationSeconds: 60,
      poster: {
        src: "/events/cysec-egypt-2026-poster.webp",
        alt: "The PurpleGuard booth backdrop at CYSEC Egypt, with a screen under the logo and the words Managed Security Service Provider (MSSP)",
      },
    },
    sections: [
      {
        heading: "CYSEC GLOBAL's interview with Ahmed Elhaddad",
        paragraphs: [
          "In an interview with CYSEC GLOBAL, Ahmed Elhaddad, Marketing Manager at PurpleGuard, presented the portfolio. Purple X is the service line: testing, continuous security operations, and dark web and external exposure. Managed X is vendor-backed products run as a managed service, with product, licence and professional services under one contract.",
          "He named the quality of the attendees and meeting key people as his highlights.",
        ],
        link: {
          href: "https://www.linkedin.com/posts/cysec-global_cysecglobal-cysecegypt2026-purpleguard-activity-7533855633306165248-CdbT",
          label: "Watch the interview on LinkedIn",
        },
      },
      {
        heading: "Who attends, according to the organizer",
        paragraphs: ["CYSEC GLOBAL gives these industry shares for delegates of the 2026 Egypt edition:"],
        list: [
          "Banking, financial services and insurance: 35.6%",
          "Critical infrastructure: 15.5%",
          "Government and public sector: 14.6%",
          "Oil, gas and energy: 9.7%",
        ],
        link: { href: "https://egypt.cysecglobal.com/", label: "CYSEC Egypt conference site" },
      },
    ],
    service: { href: "/services", label: "Our services" },
    speakers: [],
    image: {
      src: "/events/cysec-egypt-2026-hero.webp",
      cardSrc: "/events/cysec-egypt-2026-card.webp",
      alt: "A visitor at the PurpleGuard booth at CYSEC Egypt, in front of the PurpleGuard backdrop and screen",
    },
  },
];

export function getEventRecord(slug: string): EventRecord | undefined {
  return EVENT_RECORDS.find((record) => record.slug === slug);
}
