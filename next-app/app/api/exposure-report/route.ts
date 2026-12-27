import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { getSupabaseAdmin } from "@/lib/supabase";
import { verifyTurnstileToken } from "@/lib/turnstile";
import {
  CONSENT_VERSION,
  CONTACT_EMAIL,
  CONTACT_FALLBACK,
  NEXT_STEPS,
  domainsDiffer,
  validateExposureRequest,
  type ExposureFields,
} from "@/components/exposure/request";

const FROM_ADDRESS = "PurpleGuard <hello@notification.purpleguard.io>";
const TABLE = "exposure_report_requests";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const fail = (error: string, status: number, fields?: object) =>
  NextResponse.json({ error, ...(fields ? { fields } : {}) }, { status });

// Logs carry an error code only: never the submitted details.
const errorCode = (error: unknown) =>
  (error as { code?: string; name?: string } | null)?.code ?? (error as { name?: string } | null)?.name ?? "unknown";

function teamEmail(v: ExposureFields) {
  const rows: [string, string][] = [
    ["Name", v.fullName],
    ["Work email", v.email],
    ["Company", v.company],
    ["Domain to check", v.domain],
    ["Country", v.country],
    ["Job title", v.jobTitle || "Not given"],
    ["Phone", v.phone || "Not given"],
    ["Authorisation confirmed", "Yes"],
    ["Marketing opt-in", v.marketing ? "Yes" : "No"],
  ];
  const warning = domainsDiffer(v.email, v.domain)
    ? "<p><strong>Check first:</strong> the email domain differs from the domain to be checked.</p>"
    : "";
  return `${warning}<p>Review the request before starting any check.</p><ul>${rows
    .map(([label, value]) => `<li>${label}: ${escapeHtml(value)}</li>`)
    .join("")}</ul>`;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
    if (!body || typeof body !== "object") throw new Error("not an object");
  } catch {
    return fail("Invalid request body", 400);
  }

  // Honeypot: real users never fill this hidden field. Silently "succeed" for bots.
  if (body.referenceCode) return NextResponse.json({ success: true });

  const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
  if (!token) return fail("Verification failed. Please try again.", 400);
  try {
    if (!(await verifyTurnstileToken(token, req.headers.get("x-forwarded-for")))) {
      return fail("Verification failed. Please try again.", 400);
    }
  } catch (error) {
    console.error("exposure-report: verification unavailable", errorCode(error));
    return fail(`We couldn't check your request. ${CONTACT_FALLBACK}`, 503);
  }

  const { values, errors, ok } = validateExposureRequest(body);
  if (!ok) return fail("Please check the fields marked below.", 400, errors);

  const now = new Date().toISOString();
  try {
    const { error } = await getSupabaseAdmin().from(TABLE).insert({
      full_name: values.fullName,
      email: values.email,
      company: values.company,
      domain: values.domain,
      country: values.country,
      job_title: values.jobTitle || null,
      phone: values.phone || null,
      email_domain_differs: domainsDiffer(values.email, values.domain),
      authorised: true,
      authorised_at: now,
      marketing_consent: values.marketing,
      marketing_consent_at: values.marketing ? now : null,
      consent_version: CONSENT_VERSION,
    });
    if (error) throw error;
  } catch (error) {
    console.error("exposure-report: store failed", errorCode(error));
    return fail(`We couldn't save your request, so it has not reached us. ${CONTACT_FALLBACK}`, 502);
  }

  let confirmationSent = false;
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error: teamError } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: CONTACT_EMAIL,
      replyTo: values.email,
      subject: `Exposure report request: ${values.domain}`,
      html: teamEmail(values),
    });
    if (teamError) throw teamError;

    // Only the validated domain is repeated back, so the form cannot be used to send someone else's text.
    const { error: requesterError } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: values.email,
      replyTo: CONTACT_EMAIL,
      subject: "Your free exposure report request",
      html: `<p>We received a request for a free external exposure report on ${escapeHtml(values.domain)}.</p>
<p>What happens next:</p>
<ol>${NEXT_STEPS.map((step) => `<li><strong>${step.title}.</strong> ${step.text}</li>`).join("")}</ol>
<p>If you did not ask for this, reply to this email and tell us.</p>`,
    });
    if (requesterError) console.error("exposure-report: confirmation not sent", errorCode(requesterError));
    else confirmationSent = true;
  } catch (error) {
    console.error("exposure-report: team notification failed", errorCode(error));
    return fail(`We couldn't send your request to our team. ${CONTACT_FALLBACK}`, 502);
  }

  return NextResponse.json({ success: true, confirmationSent });
}
