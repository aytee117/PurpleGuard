"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { track } from "@/lib/track";
import {
  AD_CHOICES, COMPLIANCE, DEPTHS, NETWORK_TYPES, SERVICE_TYPES, WEB_APP_OPTIONS,
  buildScope, proposalMailto,
  type AdChoice, type ComplianceKey, type ScopeInput, type ScopeSummary,
} from "./scope";

const FIELD =
  "min-h-11 w-full rounded-lg border border-[#d2cedd] bg-white px-3 py-2 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ad8ce6]";
const LABEL = "mb-1 block text-base font-semibold text-slate-900";
const CHIP =
  "flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[#d2cedd] bg-white px-4 text-base text-slate-700 has-[:checked]:border-[#6633cc] has-[:checked]:bg-[#f3eefc]";
const PRIMARY =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#6633cc] px-6 py-3 text-base font-semibold text-white hover:bg-[#5528ad] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ad8ce6]";
const SECONDARY =
  "inline-flex min-h-11 items-center justify-center rounded-lg border border-[#d2cedd] px-6 py-3 text-base font-semibold text-slate-700 hover:border-[#6633cc] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ad8ce6]";

const START: ScopeInput = {
  serviceType: "pt_annual",
  networkType: "internal",
  internalIPs: "",
  externalIPs: "",
  webApps: "0",
  depth: "automated",
  ad: "none",
  compliance: [],
  multiSite: false,
};

const entries = <K extends string>(map: Record<K, string>) => Object.entries(map) as [K, string][];

export default function ScopeCalculator({ serviceTypeHelp }: { serviceTypeHelp?: ReactNode }) {
  const [input, setInput] = useState<ScopeInput>(START);
  const [summary, setSummary] = useState<ScopeSummary | null>(null);
  const [error, setError] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Any change clears the old summary, so a proposal never carries a stale scope.
  const set = (patch: Partial<ScopeInput>) => {
    setInput((prev) => ({ ...prev, ...patch }));
    setSummary(null);
    setError(false);
  };

  const toggleCompliance = (key: ComplianceKey) =>
    set({
      compliance: input.compliance.includes(key)
        ? input.compliance.filter((c) => c !== key)
        : [...input.compliance, key],
    });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = buildScope(input);
    setSummary(next);
    setError(!next);
    if (next) track("calculator_complete");
    if (next) setTimeout(() => resultRef.current?.focus(), 0);
    else formRef.current?.querySelector<HTMLInputElement>('input[type="number"]')?.focus();
  };

  const showInternal = input.networkType !== "external";
  const showExternal = input.networkType !== "internal";

  return (
    <div className="space-y-8">
      <form ref={formRef} onSubmit={submit} className="space-y-6 rounded-[14px] border border-[#d2cedd] bg-white p-5 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-service" className={LABEL}>Service type</label>
            <select id="calc-service" className={FIELD} value={input.serviceType}
              onChange={(e) => set({ serviceType: e.target.value as ScopeInput["serviceType"] })}>
              {entries(SERVICE_TYPES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            {serviceTypeHelp && <p className="mt-1 text-sm text-slate-600">{serviceTypeHelp}</p>}
          </div>
          <div>
            <label htmlFor="calc-network" className={LABEL}>Network coverage</label>
            <select id="calc-network" className={FIELD} value={input.networkType}
              onChange={(e) => set({ networkType: e.target.value as ScopeInput["networkType"] })}>
              {entries(NETWORK_TYPES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          {showInternal && (
            <div>
              <label htmlFor="calc-internal" className={LABEL}>Internal IPs</label>
              <input id="calc-internal" type="number" inputMode="numeric" min={1} max={5000} step={1} className={FIELD}
                value={input.internalIPs} onChange={(e) => set({ internalIPs: e.target.value })}
                aria-describedby="calc-internal-hint" aria-invalid={error} />
              <p id="calc-internal-hint" className="mt-1 text-sm text-slate-600">Servers, workstations and network devices.</p>
            </div>
          )}
          {showExternal && (
            <div>
              <label htmlFor="calc-external" className={LABEL}>External IPs</label>
              <input id="calc-external" type="number" inputMode="numeric" min={1} max={500} step={1} className={FIELD}
                value={input.externalIPs} onChange={(e) => set({ externalIPs: e.target.value })}
                aria-describedby="calc-external-hint" aria-invalid={error} />
              <p id="calc-external-hint" className="mt-1 text-sm text-slate-600">Public-facing addresses only, such as web and mail servers and VPN gateways.</p>
            </div>
          )}
          <div>
            <label htmlFor="calc-webapps" className={LABEL}>Web and API applications in scope</label>
            <select id="calc-webapps" className={FIELD} value={input.webApps} onChange={(e) => set({ webApps: e.target.value })}>
              {WEB_APP_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          {input.webApps !== "0" && (
            <div>
              <label htmlFor="calc-depth" className={LABEL}>Web testing depth</label>
              <select id="calc-depth" className={FIELD} value={input.depth}
                onChange={(e) => set({ depth: e.target.value as ScopeInput["depth"] })}>
                {entries(DEPTHS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
          )}
        </div>

        <fieldset>
          <legend className={LABEL}>Active Directory</legend>
          <div className="flex flex-wrap gap-2">
            {entries(AD_CHOICES).map(([value, label]) => (
              <label key={value} className={CHIP}>
                <input type="radio" name="calc-ad" value={value} checked={input.ad === value}
                  onChange={() => set({ ad: value as AdChoice })} className="accent-[#6633cc]" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={LABEL}>Compliance requirement</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(COMPLIANCE) as ComplianceKey[]).map((key) => (
              <label key={key} className={CHIP}>
                <input type="checkbox" checked={input.compliance.includes(key)} onChange={() => toggleCompliance(key)} className="accent-[#6633cc]" />
                {COMPLIANCE[key].label}
              </label>
            ))}
            <label className={CHIP}>
              <input type="checkbox" checked={input.compliance.length === 0} onChange={() => set({ compliance: [] })} className="accent-[#6633cc]" />
              None
            </label>
          </div>
        </fieldset>

        <label className={`${CHIP} w-fit`}>
          <input type="checkbox" checked={input.multiSite} onChange={(e) => set({ multiSite: e.target.checked })} className="accent-[#6633cc]" />
          Additional sites or segmented networks
        </label>

        {error && (
          <p role="alert" className="text-base font-semibold text-red-700">
            Add at least one IP address, application or Active Directory assessment.
          </p>
        )}

        <button id="calc-show-scope" type="submit" className={`${PRIMARY} w-full`}>Show my scope</button>
      </form>

      {summary && (
        <div ref={resultRef} tabIndex={-1} role="region" aria-label="Your scope summary"
          className="scroll-mt-20 space-y-6 rounded-[14px] border border-[#6633cc] bg-white p-5 focus:outline-none sm:p-8">
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {summary.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm text-slate-600">{fact.label}</dt>
                <dd className="text-base font-semibold text-slate-900">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-[14px] bg-[#f6f4fa] p-4">
            <h3 className="text-xl font-semibold text-slate-900">Recommended: {summary.title}</h3>
            <p className="mt-1 text-base">{summary.reason}</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900">What the engagement includes</h3>
            <ul className="mt-3 space-y-3">
              {summary.includes.map((item) => (
                <li key={item.name} className="border-t border-[#e9e6f0] pt-3">
                  <p className="text-base font-semibold text-slate-900">{item.name}</p>
                  <p className="text-base text-slate-600">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          {summary.notes.map((note) => (
            <p key={note.framework} className="text-base"><strong>{note.framework}:</strong> {note.text}</p>
          ))}
          <div className="flex flex-col gap-3 sm:flex-row">
            <button id="calc-request-proposal" type="button" className={PRIMARY}
              onClick={() => { track("quote_request"); window.location.href = proposalMailto(summary); }}>
              Request a proposal for this scope
            </button>
            <button id="calc-reset" type="button" className={SECONDARY} onClick={() => set(START)}>
              Start over
            </button>
          </div>
          <p className="text-sm text-slate-600">
            The button opens an email in your mail app. You can also write to hello@purpleguard.io.
          </p>
        </div>
      )}
    </div>
  );
}
