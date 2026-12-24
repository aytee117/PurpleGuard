import { CALENDLY_LINK } from "@/lib/services-data";

// AI Email Protection | Email Under Attack — Mon 31 Aug 2026.
// One typed data file per one-off campaign (mirrors src/lib/reports/), since
// a second campaign (September SASE/ZTNA) is already anticipated.

export const CAMPAIGN_SLUG = "iep-aug31";
export const LANDING_PATH = "/events/ai-e-mail-protection-e-mail-under-attack";

// Where the /r/scan post-event conversion link goes — no UTMs appended,
// it's a booking link, not a campaign-tracked one.
export const SCAN_BOOKING_URL = CALENDLY_LINK;

interface ChannelConfig {
  source: string;
  medium: string;
}

// One slug per channel, not per post — per-post granularity is noise at this
// volume. `scan` is handled separately (see app/r/[slug]/route.ts) since it
// redirects to SCAN_BOOKING_URL instead of LANDING_PATH.
export const SLUGS: Record<string, ChannelConfig> = {
  e1: { source: "email", medium: "promo-1" },
  e2: { source: "email", medium: "promo-2" },
  e3: { source: "email", medium: "promo-3" },
  e4: { source: "email", medium: "promo-4" },
  lf: { source: "linkedin", medium: "founder-post" },
  lp: { source: "linkedin", medium: "page-post" },
  nl: { source: "linkedin", medium: "newsletter" },
  mhe: { source: "linkedin", medium: "mhe-repost" },
  ev: { source: "linkedin", medium: "event-page" },
  dm: { source: "sales", medium: "outreach" },
};
