"use client";

import { useId, useState } from "react";
import { SITE } from "@/lib/site";
import {
  LEAD_COPY,
  offeredLanguages,
  type LeadLanguage,
} from "@/lib/lead-form/copy";
import { submitLead } from "@/lib/lead-form/submit";
import {
  validateLead,
  type FieldErrors,
  type LeadFields as Fields,
} from "@/lib/lead-form/validate";
import { Button } from "./Button";
import { CaseTypeField, LemonFields } from "./LeadFormExtras";

type Status = "idle" | "loading" | "success" | "error";

interface LeadFormProps {
  /** Which funnel this form belongs to — pre-fills the case-type. */
  practice?: "injury" | "lemon-law" | "general";
  tone?: "light" | "dark";
}

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  details: "",
  caseType: "Not Sure",
  vehicle: "",
  ownership: "",
  repairVisits: "",
  daysOut: "",
};

// Inlined at build time. Unset means the CMS isn't live yet and the form posts
// to Netlify Forms only.
const CMS_INTAKE_URL = process.env.NEXT_PUBLIC_CMS_INTAKE_URL || undefined;
const LANGUAGES = offeredLanguages(
  process.env.NEXT_PUBLIC_SHOW_UNREVIEWED_FORM_LANGUAGES === "1",
);

export function LeadForm({ practice = "general", tone = "light" }: LeadFormProps) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [language, setLanguage] = useState<LeadLanguage>("en");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const uid = useId();
  const isDark = tone === "dark";
  const copy = LEAD_COPY[language];

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
    // Clear a field's error as the user corrects it.
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }

  function chooseLanguage(next: LeadLanguage) {
    setLanguage(next);
    // Shown errors and the send error are text, so re-render them in the new language.
    const nextCopy = LEAD_COPY[next];
    const found = validateLead(fields, practice, nextCopy);
    setErrors((shown) =>
      Object.fromEntries(
        Object.keys(shown)
          .filter((k) => shown[k as keyof Fields])
          .map((k) => [k, found[k as keyof Fields]]),
      ),
    );
    if (submitError) setSubmitError(nextCopy.submitError(SITE.phoneDisplay));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateLead(fields, practice, copy);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first field with an error.
      const firstKey = Object.keys(found)[0];
      document.getElementById(`${uid}-${firstKey}`)?.focus();
      return;
    }

    setStatus("loading");
    setSubmitError(null);

    try {
      await submitLead(
        { fields, practice, language },
        {
          cmsUrl: CMS_INTAKE_URL,
          netlifyUrl: "/__forms.html",
          fetchFn: (input, init) => fetch(input, init),
          newId: () => crypto.randomUUID(),
        },
      );
      setStatus("success");
      setFields(EMPTY);
    } catch {
      setStatus("error");
      setSubmitError(copy.submitError(SITE.phoneDisplay));
    }
  }

  // ---- Success state ----
  if (status === "success") {
    return (
      <div
        role="status"
        lang={language}
        className={`rounded-[var(--radius-lg)] border p-8 ${
          isDark
            ? "on-dark border-charcoal bg-charcoal text-bone"
            : "border-bone bg-white text-ink"
        }`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-pill)] bg-gold text-ink">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true">
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3
          className={`h-card mt-5 ${isDark ? "text-white" : "text-ink"}`}
        >
          {copy.successTitle}
        </h3>
        <p className="mt-3 text-base leading-relaxed">
          {copy.successBody}
        </p>
        <div className="mt-6">
          <Button
            variant="secondary"
            onDark={isDark}
            onClick={() => setStatus("idle")}
          >
            {copy.another}
          </Button>
        </div>
      </div>
    );
  }

  const labelCls = `mb-1.5 block text-sm font-semibold ${
    isDark ? "text-bone" : "text-ink"
  }`;
  const inputBase = `w-full rounded-[var(--radius-md)] border px-4 py-3 text-base outline-none transition-colors duration-[var(--motion-fast)] ${
    isDark
      ? "on-dark border-charcoal bg-ink text-white placeholder:text-bone/50"
      : "border-bone bg-white text-ink placeholder:text-ink/40"
  }`;
  const errRing = "border-[color:var(--color-gold)] ring-2 ring-gold/40";

  function fieldError(key: keyof Fields) {
    return errors[key] ? (
      <p
        id={`${uid}-${key}-error`}
        className={`mt-1.5 text-sm font-semibold ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        <span className="underline decoration-gold decoration-2 underline-offset-2">
          {errors[key]}
        </span>
      </p>
    ) : null;
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      lang={language}
      className={`rounded-[var(--radius-lg)] border p-6 md:p-8 ${
        isDark ? "on-dark border-charcoal bg-charcoal" : "border-bone bg-white"
      }`}
    >
      <div className="space-y-5">
        {LANGUAGES.length > 1 ? (
          <div
            role="group"
            aria-label={copy.languageLabel}
            className="flex flex-wrap gap-2"
          >
            {LANGUAGES.map((l) => {
              const active = l === language;
              return (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  aria-pressed={active}
                  onClick={() => chooseLanguage(l)}
                  className={`rounded-[var(--radius-pill)] border px-4 py-1.5 text-sm font-semibold transition-colors duration-[var(--motion-fast)] ${
                    active
                      ? "border-gold bg-gold text-ink"
                      : isDark
                        ? "on-dark border-bone/40 text-bone"
                        : "border-bone text-ink"
                  }`}
                >
                  {LEAD_COPY[l].nativeName}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Name */}
        <div>
          <label htmlFor={`${uid}-name`} className={labelCls}>
            {copy.fullName}
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            className={`${inputBase} ${errors.name ? errRing : ""}`}
            placeholder={copy.fullNamePlaceholder}
          />
          {fieldError("name")}
        </div>

        {/* Phone + email */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${uid}-phone`} className={labelCls}>
              {copy.phone}
            </label>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={fields.phone}
              onChange={(e) => update("phone", e.target.value)}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
              className={`${inputBase} ${errors.phone ? errRing : ""}`}
              placeholder="(555) 123-4567"
            />
            {fieldError("phone")}
          </div>
          <div>
            <label htmlFor={`${uid}-email`} className={labelCls}>
              {copy.email}
            </label>
            <input
              id={`${uid}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={fields.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? `${uid}-email-error` : undefined}
              className={`${inputBase} ${errors.email ? errRing : ""}`}
              placeholder="you@email.com"
            />
            {fieldError("email")}
          </div>
        </div>

        {practice === "general" ? (
          <CaseTypeField
            uid={uid}
            copy={copy}
            isDark={isDark}
            labelCls={labelCls}
            inputCls={inputBase}
            errorCls={() => ""}
            errorText={() => null}
            value={fields.caseType}
            onChange={(value) => update("caseType", value)}
          />
        ) : null}

        {practice === "lemon-law" ? (
          <LemonFields
            uid={uid}
            copy={copy}
            isDark={isDark}
            labelCls={labelCls}
            inputCls={inputBase}
            errorCls={(key) => (errors[key as keyof Fields] ? errRing : "")}
            errorText={(key) => fieldError(key as keyof Fields)}
            vehicle={fields.vehicle}
            ownership={fields.ownership}
            repairVisits={fields.repairVisits}
            daysOut={fields.daysOut}
            onVehicle={(value) => update("vehicle", value)}
            onOwnership={(value) => update("ownership", value)}
            onVisits={(value) => update("repairVisits", value)}
            onDays={(value) => update("daysOut", value)}
          />
        ) : null}

        {/* Details */}
        <div>
          <label htmlFor={`${uid}-details`} className={labelCls}>
            {copy.details}{" "}
            <span className={isDark ? "text-bone/60" : "text-ink/50"}>
              {copy.optional}
            </span>
          </label>
          <textarea
            id={`${uid}-details`}
            name="details"
            rows={4}
            value={fields.details}
            onChange={(e) => update("details", e.target.value)}
            className={`${inputBase} resize-y`}
            placeholder={copy.detailsPlaceholder}
          />
        </div>

        {/* Submit-level error */}
        {status === "error" && submitError && (
          <p
            role="alert"
            className={`rounded-[var(--radius-md)] border px-4 py-3 text-sm font-semibold ${
              isDark
                ? "border-gold/60 bg-ink text-white"
                : "border-ink bg-paper text-ink"
            }`}
          >
            {submitError}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          onDark={isDark}
          loading={status === "loading"}
          className="w-full"
        >
          {status === "loading" ? copy.sending : copy.submit}
        </Button>

        <p
          className={`text-sm leading-relaxed ${
            isDark ? "text-bone" : "text-charcoal"
          }`}
        >
          {copy.feeTerms} {copy.disclaimer}
        </p>
      </div>
    </form>
  );
}
