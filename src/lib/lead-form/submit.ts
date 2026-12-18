import type { LeadLanguage } from "./copy";
import type { LeadFields, Practice } from "./validate";

export interface Lead {
  fields: LeadFields;
  practice: Practice;
  language: LeadLanguage;
}

/** English practice labels: the CMS maps them to a practice area by keyword. */
const PRACTICE_LABEL: Record<Exclude<Practice, "general">, string> = {
  injury: "Personal injury",
  "lemon-law": "Lemon law",
};

export function practiceLabel(lead: Lead): string {
  return lead.practice === "general"
    ? lead.fields.caseType
    : PRACTICE_LABEL[lead.practice];
}

/** Netlify Forms body for the static `lead` form in public/__forms.html. */
export function netlifyBody(lead: Lead): string {
  const f = lead.fields;
  return new URLSearchParams({
    "form-name": "lead",
    "bot-field": "",
    name: f.name,
    phone: f.phone,
    email: f.email,
    details: f.details,
    caseType: f.caseType,
    vehicle: f.vehicle,
    ownership: f.ownership,
    repairVisits: f.repairVisits,
    daysOut: f.daysOut,
    practice: practiceLabel(lead),
    language: lead.language,
  }).toString();
}

/**
 * CMS intake webhook body. Field names are the ones the CMS reads: `case_type`
 * and `language` (en, es or hy) are mapped; the vehicle facts are kept in the
 * lead's raw payload. `submission_id` lets the CMS ignore a replayed delivery.
 */
export function cmsBody(lead: Lead, submissionId: string): string {
  const f = lead.fields;
  const body: Record<string, string> = {
    submission_id: submissionId,
    name: f.name,
    phone: f.phone,
    email: f.email,
    details: f.details,
    case_type: practiceLabel(lead),
    language: lead.language,
  };
  if (lead.practice === "lemon-law") {
    body.vehicle = f.vehicle;
    body.ownership = f.ownership;
    body.repair_visits = f.repairVisits;
    body.days_out = f.daysOut;
  }
  return new URLSearchParams(body).toString();
}

export type Delivery = "cms" | "netlify";

export interface SubmitConfig {
  /** CMS intake webhook URL. Unset means the CMS isn't live yet: Netlify only. */
  cmsUrl?: string;
  netlifyUrl: string;
  fetchFn: typeof fetch;
  /** Aborts a hung CMS post so the Netlify fallback still runs. */
  cmsTimeoutMs?: number;
  newId: () => string;
}

const FORM_HEADERS = { "Content-Type": "application/x-www-form-urlencoded" };

async function post(
  fetchFn: typeof fetch,
  url: string,
  body: string,
  timeoutMs?: number,
): Promise<void> {
  const res = await fetchFn(url, {
    method: "POST",
    headers: FORM_HEADERS,
    body,
    signal: timeoutMs ? AbortSignal.timeout(timeoutMs) : undefined,
  });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
}

/**
 * Sends the lead to the CMS when one is configured and falls back to Netlify
 * Forms only if the CMS call fails, so a lead is never posted to both on
 * success. Throws when no destination accepted it.
 */
export async function submitLead(
  lead: Lead,
  cfg: SubmitConfig,
): Promise<Delivery> {
  if (cfg.cmsUrl) {
    try {
      await post(
        cfg.fetchFn,
        cfg.cmsUrl,
        cmsBody(lead, cfg.newId()),
        cfg.cmsTimeoutMs ?? 8000,
      );
      return "cms";
    } catch {
      // Fall through to Netlify Forms.
    }
  }
  await post(cfg.fetchFn, cfg.netlifyUrl, netlifyBody(lead));
  return "netlify";
}
