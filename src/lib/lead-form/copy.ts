/**
 * Lead form copy in English, Spanish and Armenian.
 *
 * The Spanish and Armenian strings are machine drafts. A language is offered
 * to visitors only after bilingual staff set `reviewed` to true for it, because
 * this text includes the attorney-client disclaimer. See docs/lead-form-translation-review.md.
 */
import { FEE_TERMS } from "../site.ts";

export type LeadLanguage = "en" | "es" | "hy";

export const LEAD_LANGUAGES: readonly LeadLanguage[] = ["en", "es", "hy"];

export interface LeadCopy {
  /** Native name shown on the language switch. */
  nativeName: string;
  /** Accessible name of the language switch, in this language. */
  languageLabel: string;
  fullName: string;
  fullNamePlaceholder: string;
  phone: string;
  email: string;
  caseType: string;
  caseTypeOptions: { notSure: string; injury: string; lemon: string };
  vehicle: string;
  vehiclePlaceholder: string;
  ownership: string;
  select: string;
  purchased: string;
  leased: string;
  repairVisits: string;
  visitsLow: string;
  visitsHigh: string;
  daysOut: string;
  daysLow: string;
  daysHigh: string;
  repairOrdersTitle: string;
  repairOrdersBody: string;
  details: string;
  optional: string;
  detailsPlaceholder: string;
  submit: string;
  sending: string;
  feeTerms: string;
  disclaimer: string;
  successTitle: string;
  successBody: string;
  another: string;
  errors: {
    name: string;
    phoneMissing: string;
    phoneShort: string;
    emailMissing: string;
    emailInvalid: string;
    vehicle: string;
    ownership: string;
    repairVisits: string;
    daysOut: string;
  };
  /** Receives the office phone number. */
  submitError: (phone: string) => string;
}

export const LEAD_COPY: Record<LeadLanguage, LeadCopy> = {
  en: {
    nativeName: "English",
    languageLabel: "Language",
    fullName: "Full name",
    fullNamePlaceholder: "Jordan Rivera",
    phone: "Phone",
    email: "Email",
    caseType: "Case type",
    caseTypeOptions: {
      notSure: "Not sure",
      injury: "Personal injury",
      lemon: "Lemon law",
    },
    vehicle: "Year, make, and model",
    vehiclePlaceholder: "2023 Ford F-150",
    ownership: "Purchase or lease",
    select: "Select",
    purchased: "Purchased",
    leased: "Leased",
    repairVisits: "Repair visits",
    visitsLow: "1-2 visits",
    visitsHigh: "3 or more visits",
    daysOut: "Days out of service",
    daysLow: "Fewer than 30 days",
    daysHigh: "30 days or more",
    repairOrdersTitle: "Repair orders",
    repairOrdersBody: "Bring the dealer invoices to the consultation.",
    details: "What happened?",
    optional: "(optional)",
    detailsPlaceholder: "A few sentences about your situation.",
    submit: "Request my free consultation",
    sending: "Sending…",
    feeTerms: FEE_TERMS,
    disclaimer:
      "Free consultation. Submitting this form doesn’t create an attorney-client relationship.",
    successTitle: "Request received",
    successBody:
      "We got the request. Someone from the office will be in touch. This doesn’t create an attorney-client relationship.",
    another: "Submit another request",
    errors: {
      name: "Please enter your name.",
      phoneMissing: "Please enter a phone number.",
      phoneShort: "Enter a 10-digit phone number.",
      emailMissing: "Please enter an email address.",
      emailInvalid: "Enter a valid email address.",
      vehicle: "Enter the year, make, and model.",
      ownership: "Tell us whether you purchased or leased.",
      repairVisits: "Select the approximate repair visits.",
      daysOut: "Select how long it has been out of service.",
    },
    submitError: (phone) =>
      `We couldn't send your request. Call ${phone} or try again.`,
  },
  es: {
    nativeName: "Español",
    languageLabel: "Idioma",
    fullName: "Nombre completo",
    fullNamePlaceholder: "Jordan Rivera",
    phone: "Teléfono",
    email: "Correo electrónico",
    caseType: "Tipo de caso",
    caseTypeOptions: {
      notSure: "No estoy seguro",
      injury: "Lesiones personales y accidentes",
      lemon: "Ley de vehículos defectuosos (lemon law)",
    },
    vehicle: "Año, marca y modelo",
    vehiclePlaceholder: "Ford F-150 2023",
    ownership: "Compra o arrendamiento",
    select: "Seleccione",
    purchased: "Comprado",
    leased: "Arrendado",
    repairVisits: "Visitas de reparación",
    visitsLow: "1 a 2 visitas",
    visitsHigh: "3 o más visitas",
    daysOut: "Días fuera de servicio",
    daysLow: "Menos de 30 días",
    daysHigh: "30 días o más",
    repairOrdersTitle: "Órdenes de reparación",
    repairOrdersBody: "Traiga las facturas del concesionario a la consulta.",
    details: "¿Qué pasó?",
    optional: "(opcional)",
    detailsPlaceholder: "Unas frases sobre su situación.",
    submit: "Solicitar mi consulta gratuita",
    sending: "Enviando…",
    feeTerms: "Manejamos los casos con honorarios de contingencia.",
    disclaimer:
      "Consulta gratuita. Enviar este formulario no crea una relación entre abogado y cliente.",
    successTitle: "Solicitud recibida",
    successBody:
      "Recibimos su solicitud. Alguien de la oficina se comunicará con usted. Esto no crea una relación entre abogado y cliente.",
    another: "Enviar otra solicitud",
    errors: {
      name: "Ingrese su nombre.",
      phoneMissing: "Ingrese un número de teléfono.",
      phoneShort: "Ingrese un número de teléfono de 10 dígitos.",
      emailMissing: "Ingrese una dirección de correo electrónico.",
      emailInvalid: "Ingrese una dirección de correo electrónico válida.",
      vehicle: "Ingrese el año, la marca y el modelo.",
      ownership: "Indíquenos si lo compró o lo arrendó.",
      repairVisits: "Seleccione la cantidad aproximada de visitas de reparación.",
      daysOut: "Seleccione cuánto tiempo estuvo fuera de servicio.",
    },
    submitError: (phone) =>
      `No pudimos enviar su solicitud. Llame al ${phone} o inténtelo de nuevo.`,
  },
  hy: {
    nativeName: "Հայերեն",
    languageLabel: "Լեզու",
    fullName: "Ամբողջական անուն",
    fullNamePlaceholder: "Արամ Հակոբյան",
    phone: "Հեռախոս",
    email: "Էլ. փոստ",
    caseType: "Գործի տեսակը",
    caseTypeOptions: {
      notSure: "Վստահ չեմ",
      injury: "Անձնական վնասվածք և վթարներ",
      lemon: "Թերի ավտոմեքենայի օրենք (lemon law)",
    },
    vehicle: "Տարեթիվ, մակնիշ և մոդել",
    vehiclePlaceholder: "Ford F-150 2023",
    ownership: "Գնում թե վարձակալություն",
    select: "Ընտրեք",
    purchased: "Գնված",
    leased: "Վարձակալված",
    repairVisits: "Վերանորոգման այցեր",
    visitsLow: "1–2 այց",
    visitsHigh: "3 կամ ավելի այց",
    daysOut: "Շահագործումից դուրս օրեր",
    daysLow: "30 օրից պակաս",
    daysHigh: "30 օր կամ ավելի",
    repairOrdersTitle: "Վերանորոգման հանձնարարագրեր",
    repairOrdersBody: "Խորհրդատվությանը բերեք դիլերի հաշիվ-ապրանքագրերը։",
    details: "Ի՞նչ է տեղի ունեցել",
    optional: "(ըստ ցանկության)",
    detailsPlaceholder: "Մի քանի նախադասություն Ձեր իրավիճակի մասին։",
    submit: "Խնդրել անվճար խորհրդատվություն",
    sending: "Ուղարկվում է…",
    feeTerms: "Գործերը վարում ենք պայմանական վճարի (contingency) հիման վրա։",
    disclaimer:
      "Անվճար խորհրդատվություն։ Այս ձևի ուղարկումը փաստաբանի և հաճախորդի հարաբերություն չի ստեղծում։",
    successTitle: "Հայտը ստացվել է",
    successBody:
      "Մենք ստացանք Ձեր հայտը։ Գրասենյակից մեկը կկապնվի Ձեզ հետ։ Սա փաստաբանի և հաճախորդի հարաբերություն չի ստեղծում։",
    another: "Ուղարկել ևս մեկ հայտ",
    errors: {
      name: "Մուտքագրեք Ձեր անունը։",
      phoneMissing: "Մուտքագրեք հեռախոսահամար։",
      phoneShort: "Մուտքագրեք 10 թվանշանից բաղկացած հեռախոսահամար։",
      emailMissing: "Մուտքագրեք էլ. փոստի հասցե։",
      emailInvalid: "Մուտքագրեք վավեր էլ. փոստի հասցե։",
      vehicle: "Մուտքագրեք տարեթիվը, մակնիշը և մոդելը։",
      ownership: "Նշեք՝ գնել եք, թե վարձակալել։",
      repairVisits: "Ընտրեք վերանորոգման այցերի մոտավոր քանակը։",
      daysOut: "Ընտրեք՝ որքան ժամանակ է եղել շահագործումից դուրս։",
    },
    submitError: (phone) =>
      `Չհաջողվեց ուղարկել Ձեր հայտը։ Զանգահարեք ${phone} կամ փորձեք նորից։`,
  },
};

/** Set a language to true only after bilingual staff have checked its strings. */
export const REVIEWED: Record<LeadLanguage, boolean> = {
  en: true,
  es: false,
  hy: false,
};

/** Languages a visitor can pick. Unreviewed drafts show only when explicitly enabled. */
export function offeredLanguages(showUnreviewed: boolean): LeadLanguage[] {
  return LEAD_LANGUAGES.filter((l) => REVIEWED[l] || showUnreviewed);
}
