import { isPublic } from "@/lib/site-routes";
import type { BlogPost, InlineNode } from "../types";

const HUB = "/services/penetration-testing";
const GUIDE = `${HUB}/what-is-penetration-testing`;
const REPORT_URL = "/reports/egypt-threat-report-2026";
const CTA: InlineNode = { text: "Get a free exposure report", href: "/free-exposure-report" };

/** A link to a guide that is not public yet becomes plain text. */
const link = (text: string, href: string): InlineNode => (isPublic(href) ? { text, href } : text);

export const penetrationTestingEgypt: BlogPost = {
  slug: "penetration-testing-egypt",
  title: "Penetration testing in Egypt: what to test, and why now",
  excerpt:
    "The PurpleGuard SOC compiled 92 confirmed incidents in Egypt from January to June 2026. What to test first, who offers penetration testing and how to arrange it.",
  category: "Security Guidance",
  tags: ["Egypt", "Penetration testing", "VAPT"],
  regions: ["Egypt"],
  authorId: "purpleguard-soc",
  publishedAt: "2026-07-22",
  updatedAt: "2026-12-27",
  seo: {
    title: "Penetration Testing in Egypt: What to Test",
    description:
      "The PurpleGuard SOC compiled 92 confirmed incidents in Egypt from January to June 2026. What to test first, who offers testing and how to arrange it.",
  },
  intro: [
    {
      type: "paragraph",
      content: [
        "This is for IT and security managers planning penetration testing in Egypt. The short answer: test what faces the internet first, then your internal network, then retest what you fixed.",
        ...(isPublic(GUIDE) ? [" For the method itself, see ", link("how a penetration test works", GUIDE), "."] : []),
      ],
    },
  ],
  sections: [
    {
      id: "first-half-2026",
      heading: "What the first half of 2026 showed in Egypt",
      blocks: [
        {
          type: "paragraph",
          content: [
            "From January to June 2026 there were 92 confirmed incidents in Egypt, including 57 data breaches and 30 ransomware incidents, as compiled by the PurpleGuard SOC. The method is described with the ",
            { text: "Egypt threat report 2026", href: REPORT_URL },
            ".",
          ],
        },
        {
          type: "paragraph",
          content: [
            "These figures count incidents, not causes, and do not show that a test would have stopped any of them. They do show that organisations here are being reached, so it is worth knowing how you would be.",
          ],
        },
      ],
    },
    {
      id: "what-to-test-first",
      heading: "What to test first",
      blocks: [
        { type: "paragraph", content: ["Order the work by what an attacker can reach."] },
        {
          type: "list",
          ordered: true,
          items: [
            ["Internet-facing systems and VPN gateways: anyone can try them, at any hour."],
            [
              "Web applications, APIs and customer portals: they are built to accept input from outside and often hold customer data. The ",
              { text: "OWASP Top 10:2025", href: "https://owasp.org/Top10/2025/" },
              " lists the main risks.",
            ],
            ["Active Directory and the internal network: one compromised account inside can lead to many systems."],
            ["Cloud and Microsoft 365: settings and exposed services can be reached from anywhere."],
          ],
        },
        { type: "paragraph", content: ["Not sure what is reachable? ", CTA, ". It is a first look, not a penetration test."] },
      ],
    },
    {
      id: "who-offers-testing",
      heading: "Who offers penetration testing in Egypt",
      blocks: [
        {
          type: "paragraph",
          content: [
            "EG-CERT, set up by the NTRA in April 2009, lists vulnerability assessment, penetration testing and red teaming among its services (",
            { text: "egcert.eg", href: "https://www.egcert.eg/" },
            ", read on 27 December 2026). We did not find there who may use them, so ask EG-CERT.",
          ],
        },
        {
          type: "paragraph",
          content: [
            "Private providers also offer testing. PurpleGuard is one, with a ",
            { text: "Cairo office", href: "/locations/egypt" },
            ".",
          ],
        },
      ],
    },
    {
      id: "arrange-a-test",
      heading: "How to arrange a test",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            ["List the assets: addresses, applications, sites."],
            ["Get written approval from the owner of each system."],
            ["Agree the limits and the times."],
            ["Ask how findings are proved."],
            ["Agree the retest."],
          ],
        },
        {
          type: "paragraph",
          content: [
            "In our ",
            { text: "penetration testing services", href: HUB },
            ", exploitation starts only after your explicit approval, proofs of concept are reversible, the report maps findings to standards, and one-time work includes a retest. To size the work, read ",
            { text: "what the cost of a VAPT depends on", href: `${HUB}/vapt-cost` },
            ".",
          ],
        },
      ],
    },
    {
      id: "rules-and-audits",
      heading: "Rules and audits in Egypt",
      blocks: [
        {
          type: "paragraph",
          content: [
            "If you are a regulated firm, check what your regulator, such as the CBE, the FRA or the NTRA, asks for. PurpleVAPT reports map findings to ISO 27001:2022 and PCI DSS, which can support audit evidence. See ",
            { text: "compliance and audit readiness", href: "/solutions/compliance-audit-readiness" },
            ".",
          ],
        },
      ],
    },
    {
      id: "common-questions",
      heading: "Common questions",
      blocks: [
        { type: "paragraph", content: ["Do you need permission to run a penetration test?"] },
        { type: "paragraph", content: ["Yes. Get written approval from the owner of the system before anything is tested."] },
        { type: "paragraph", content: ["To see what is visible about your organisation before you plan a test: ", CTA, "."] },
      ],
    },
  ],
};
