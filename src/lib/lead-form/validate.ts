import type { LeadCopy } from "./copy";

export type Practice = "injury" | "lemon-law" | "general";

export interface LeadFields {
  name: string;
  phone: string;
  email: string;
  details: string;
  caseType: "Lemon Law" | "Personal Injury" | "Not Sure";
  vehicle: string;
  ownership: "" | "purchase" | "lease";
  repairVisits: string;
  daysOut: string;
}

export type FieldErrors = Partial<Record<keyof LeadFields, string>>;

export function validateLead(
  f: LeadFields,
  practice: Practice,
  copy: LeadCopy,
): FieldErrors {
  const e: FieldErrors = {};
  if (!f.name.trim()) e.name = copy.errors.name;
  if (!f.phone.trim()) e.phone = copy.errors.phoneMissing;
  else if (f.phone.replace(/\D/g, "").length < 10)
    e.phone = copy.errors.phoneShort;
  if (!f.email.trim()) e.email = copy.errors.emailMissing;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
    e.email = copy.errors.emailInvalid;
  if (practice === "lemon-law") {
    if (!f.vehicle.trim()) e.vehicle = copy.errors.vehicle;
    if (!f.ownership) e.ownership = copy.errors.ownership;
    if (!f.repairVisits) e.repairVisits = copy.errors.repairVisits;
    if (!f.daysOut) e.daysOut = copy.errors.daysOut;
  }
  return e;
}
