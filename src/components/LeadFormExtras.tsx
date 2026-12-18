import type { ReactNode } from "react";
import type { LeadCopy } from "@/lib/lead-form/copy";

export type CaseType = "Lemon Law" | "Personal Injury" | "Not Sure";
export type Ownership = "" | "purchase" | "lease";

interface ExtraProps {
  uid: string;
  isDark: boolean;
  labelCls: string;
  inputCls: string;
  errorCls: (key: string) => string;
  errorText: (key: string) => ReactNode;
  copy: LeadCopy;
}

export function CaseTypeField({
  uid,
  copy,
  labelCls,
  inputCls,
  value,
  onChange,
}: ExtraProps & {
  value: CaseType;
  onChange: (value: CaseType) => void;
}) {
  return (
    <div>
      <label htmlFor={`${uid}-caseType`} className={labelCls}>
        {copy.caseType}
      </label>
      <select
        id={`${uid}-caseType`}
        name="caseType"
        value={value}
        onChange={(event) => onChange(event.target.value as CaseType)}
        className={inputCls}
      >
        <option value="Not Sure">{copy.caseTypeOptions.notSure}</option>
        <option value="Personal Injury">{copy.caseTypeOptions.injury}</option>
        <option value="Lemon Law">{copy.caseTypeOptions.lemon}</option>
      </select>
    </div>
  );
}

export function LemonFields({
  uid,
  copy,
  isDark,
  labelCls,
  inputCls,
  errorCls,
  errorText,
  vehicle,
  ownership,
  repairVisits,
  daysOut,
  onVehicle,
  onOwnership,
  onVisits,
  onDays,
}: ExtraProps & {
  vehicle: string;
  ownership: Ownership;
  repairVisits: string;
  daysOut: string;
  onVehicle: (value: string) => void;
  onOwnership: (value: Ownership) => void;
  onVisits: (value: string) => void;
  onDays: (value: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor={`${uid}-vehicle`} className={labelCls}>
          {copy.vehicle}
        </label>
        <input
          id={`${uid}-vehicle`}
          name="vehicle"
          value={vehicle}
          onChange={(event) => onVehicle(event.target.value)}
          aria-invalid={errorCls("vehicle") !== ""}
          aria-describedby={errorCls("vehicle") ? `${uid}-vehicle-error` : undefined}
          className={`${inputCls} ${errorCls("vehicle")}`}
          placeholder={copy.vehiclePlaceholder}
        />
        {errorText("vehicle")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-ownership`} className={labelCls}>
            {copy.ownership}
          </label>
          <select
            id={`${uid}-ownership`}
            name="ownership"
            value={ownership}
            onChange={(event) => onOwnership(event.target.value as Ownership)}
            aria-invalid={errorCls("ownership") !== ""}
            className={`${inputCls} ${errorCls("ownership")}`}
          >
            <option value="">{copy.select}</option>
            <option value="purchase">{copy.purchased}</option>
            <option value="lease">{copy.leased}</option>
          </select>
          {errorText("ownership")}
        </div>
        <div>
          <label htmlFor={`${uid}-repairVisits`} className={labelCls}>
            {copy.repairVisits}
          </label>
          <select
            id={`${uid}-repairVisits`}
            name="repairVisits"
            value={repairVisits}
            onChange={(event) => onVisits(event.target.value)}
            aria-invalid={errorCls("repairVisits") !== ""}
            className={`${inputCls} ${errorCls("repairVisits")}`}
          >
            <option value="">{copy.select}</option>
            <option value="1-2">{copy.visitsLow}</option>
            <option value="3+">{copy.visitsHigh}</option>
          </select>
          {errorText("repairVisits")}
        </div>
      </div>
      <div>
        <label htmlFor={`${uid}-daysOut`} className={labelCls}>
          {copy.daysOut}
        </label>
        <select
          id={`${uid}-daysOut`}
          name="daysOut"
          value={daysOut}
          onChange={(event) => onDays(event.target.value)}
          aria-invalid={errorCls("daysOut") !== ""}
          className={`${inputCls} ${errorCls("daysOut")}`}
        >
          <option value="">{copy.select}</option>
          <option value="under-30">{copy.daysLow}</option>
          <option value="30-plus">{copy.daysHigh}</option>
        </select>
        {errorText("daysOut")}
      </div>
      <div
        className={`rounded-[var(--radius-md)] border border-dashed px-4 py-4 text-sm leading-relaxed ${
          isDark ? "border-bone/40 text-bone" : "border-bone text-ink/70"
        }`}
      >
        <p className={`font-semibold ${isDark ? "text-white" : "text-ink"}`}>
          {copy.repairOrdersTitle}
        </p>
        <p className="mt-1">
          {copy.repairOrdersBody}
        </p>
      </div>
    </div>
  );
}
