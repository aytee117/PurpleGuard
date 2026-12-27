"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Turnstile } from "@/components/Turnstile";
import { track } from "@/lib/track";
import {
  AUTHORISATION_TEXT,
  CONTACT_FALLBACK,
  COUNTRIES,
  MARKETING_TEXT,
  NEXT_STEPS,
  validateExposureRequest,
  type ExposureFields,
  type FieldErrors,
} from "./request";

const FORM_ID = "exposure-report-form";

const EMPTY: ExposureFields = {
  fullName: "", email: "", company: "", domain: "", country: "",
  jobTitle: "", phone: "", authorised: false, marketing: false,
};

type TextField = "fullName" | "email" | "company" | "domain" | "jobTitle" | "phone";

const INPUTS: { name: TextField; label: string; type: string; autoComplete: string; required: boolean; hint?: string }[] = [
  { name: "fullName", label: "Full name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Work email", type: "email", autoComplete: "email", required: true },
  { name: "company", label: "Company", type: "text", autoComplete: "organization", required: true },
  { name: "domain", label: "Company website or domain", type: "text", autoComplete: "url", required: true, hint: "For example, example.com" },
  { name: "jobTitle", label: "Job title", type: "text", autoComplete: "organization-title", required: false },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: false, hint: "Only used to arrange the meeting." },
];

const control =
  "min-h-11 w-full rounded-lg border bg-white px-3 py-2 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ad8ce6]";
const border = (invalid: boolean) => (invalid ? "border-red-700" : "border-[#d2cedd]");

export function ExposureReportForm() {
  const [values, setValues] = useState<ExposureFields>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [referenceCode, setReferenceCode] = useState(""); // honeypot
  const [token, setToken] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0); // a Turnstile token works once, so each retry gets a new widget
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [message, setMessage] = useState("");
  const [confirmationSent, setConfirmationSent] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  const set = <K extends keyof ExposureFields>(name: K, value: ExposureFields[K]) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  function showErrors(found: FieldErrors) {
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) document.getElementById(`exposure-${first}`)?.focus();
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setMessage("");
    const checked = validateExposureRequest(values);
    if (!checked.ok) {
      setMessage("Please check the fields marked below.");
      showErrors(checked.errors);
      return;
    }
    if (!token) {
      setMessage(`Please complete the verification check. If it does not appear: ${CONTACT_FALLBACK}`);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/exposure-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, referenceCode, turnstileToken: token }),
      });
      const data = await res.json();
      if (res.ok) {
        setConfirmationSent(!!data.confirmationSent);
        setStatus("done");
        track("report_request");
        return;
      }
      setMessage(data.error || `Something went wrong. ${CONTACT_FALLBACK}`);
      if (data.fields) showErrors(data.fields);
    } catch {
      setMessage(`We couldn't send your request. ${CONTACT_FALLBACK}`);
    }
    setStatus("idle");
    setToken(null);
    setAttempt((n) => n + 1);
  }

  const errorText = (name: keyof ExposureFields) =>
    errors[name] ? <p id={`exposure-${name}-error`} className="text-sm text-red-700">{errors[name]}</p> : null;

  if (status === "done") {
    return (
      <div id={FORM_ID} className="scroll-mt-20 rounded-[14px] border border-[#d2cedd] bg-white p-6 text-slate-700 sm:p-8">
        <h2 ref={doneRef} tabIndex={-1} className="text-2xl font-bold text-slate-900">Your request is in</h2>
        <p className="mt-3">
          {confirmationSent ? "We have emailed you a copy of these steps." : "Here is what happens next."}
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5">
          {NEXT_STEPS.map((step) => (
            <li key={step.title}><strong className="text-slate-900">{step.title}.</strong> {step.text}</li>
          ))}
        </ol>
      </div>
    );
  }

  return (
    <div id={FORM_ID} className="scroll-mt-20 rounded-[14px] border border-[#d2cedd] bg-white p-6 text-slate-700 sm:p-8">
      <h2 className="text-2xl font-bold text-slate-900">Request your report</h2>
      <p className="mt-2 text-sm">Fields are required unless marked optional.</p>
      {/* method="post" keeps the details out of the address bar if the script has not loaded */}
      <form method="post" action="/api/exposure-report" onSubmit={submit} noValidate className="mt-5 space-y-4">
        <input type="text" name="referenceCode" value={referenceCode} onChange={(e) => setReferenceCode(e.target.value)}
          className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        {INPUTS.map((field) => (
          <div key={field.name} className="space-y-1">
            <label htmlFor={`exposure-${field.name}`} className="block text-sm font-semibold text-slate-900">
              {field.label}
              {!field.required && <span className="font-normal text-slate-600"> (optional)</span>}
            </label>
            <input
              id={`exposure-${field.name}`}
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              required={field.required}
              value={values[field.name]}
              onChange={(e) => set(field.name, e.target.value)}
              aria-invalid={!!errors[field.name]}
              aria-describedby={[field.hint && `exposure-${field.name}-hint`, errors[field.name] && `exposure-${field.name}-error`].filter(Boolean).join(" ") || undefined}
              className={`${control} ${border(!!errors[field.name])}`}
            />
            {field.hint && <p id={`exposure-${field.name}-hint`} className="text-sm text-slate-600">{field.hint}</p>}
            {errorText(field.name)}
          </div>
        ))}

        <div className="space-y-1">
          <label htmlFor="exposure-country" className="block text-sm font-semibold text-slate-900">Country</label>
          <select id="exposure-country" name="country" required autoComplete="country-name" value={values.country}
            onChange={(e) => set("country", e.target.value)} aria-invalid={!!errors.country}
            aria-describedby={errors.country ? "exposure-country-error" : undefined}
            className={`${control} ${border(!!errors.country)}`}>
            <option value="" disabled>Choose a country</option>
            {COUNTRIES.map((country) => <option key={country} value={country}>{country}</option>)}
          </select>
          {errorText("country")}
        </div>

        {([["authorised", AUTHORISATION_TEXT], ["marketing", MARKETING_TEXT]] as const).map(([name, label]) => (
          <div key={name} className="space-y-1">
            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed">
              <input id={`exposure-${name}`} name={name} type="checkbox" checked={values[name]}
                required={name === "authorised"} onChange={(e) => set(name, e.target.checked)}
                aria-invalid={!!errors[name]}
                aria-describedby={errors[name] ? `exposure-${name}-error` : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#6633cc]" />
              <span>{label}</span>
            </label>
            {errorText(name)}
          </div>
        ))}

        <Turnstile key={attempt} onToken={setToken} theme="light" />

        <div role="alert" className="text-sm text-red-700">{message}</div>

        <button type="submit" disabled={status === "sending"}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#6633cc] px-6 py-3 font-semibold text-white hover:bg-[#5528ad] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ad8ce6] disabled:opacity-60">
          {status === "sending" ? "Sending..." : "Request my free report"}
        </button>

        <p className="text-sm text-slate-600">
          We use your details to prepare the report and arrange the meeting.{" "}
          <Link href="/privacy" className="underline underline-offset-4">Read our privacy policy</Link>.
        </p>
        <noscript><p className="text-sm">This form needs JavaScript. {CONTACT_FALLBACK}</p></noscript>
      </form>
    </div>
  );
}
