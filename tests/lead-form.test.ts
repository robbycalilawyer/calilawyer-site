// Intent: the lead form works in English, Armenian and Spanish and sends the
// chosen language to the CMS intake webhook, with Netlify Forms as fallback.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  LEAD_COPY,
  LEAD_LANGUAGES,
  offeredLanguages,
  REVIEWED,
  type LeadLanguage,
} from "../src/lib/lead-form/copy.ts";
import { submitLead, type Lead } from "../src/lib/lead-form/submit.ts";
import { validateLead, type LeadFields } from "../src/lib/lead-form/validate.ts";

const blank: LeadFields = {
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

const filled: LeadFields = {
  ...blank,
  name: "Aram Hakobyan",
  phone: "(818) 555-0142",
  email: "aram@example.com",
  details: "Rear-ended on the 134.",
};

const lemon: LeadFields = {
  ...filled,
  caseType: "Lemon Law",
  vehicle: "2023 Ford F-150",
  ownership: "lease",
  repairVisits: "3+",
  daysOut: "30-plus",
};

function lead(fields: LeadFields, practice: Lead["practice"], language: LeadLanguage): Lead {
  return { fields, practice, language };
}

type Call = { url: string; body: URLSearchParams };

function fakeFetch(statuses: Record<string, number | "throw">) {
  const calls: Call[] = [];
  const fetchFn = (async (url: string, init: RequestInit) => {
    calls.push({ url, body: new URLSearchParams(String(init.body)) });
    const s = statuses[url];
    if (s === "throw") throw new TypeError("network");
    return { ok: s! >= 200 && s! < 300, status: s } as Response;
  }) as unknown as typeof fetch;
  return { calls, fetchFn };
}

const CMS = "https://app.example.test/api/webhooks/intake/tok";
const NETLIFY = "/__forms.html";

for (const language of LEAD_LANGUAGES) {
  const copy = LEAD_COPY[language];

  test(`${language}: every string is filled in, none copied from English by accident`, () => {
    const collect = (o: unknown): string[] =>
      typeof o === "string"
        ? [o]
        : typeof o === "object" && o
          ? Object.values(o).flatMap(collect)
          : [];
    const strings = collect(copy);
    assert.ok(strings.every((s) => s.trim().length > 0));
    if (language !== "en") {
      // Placeholders and the product name Lemon law stay Latin in places; labels must differ.
      assert.notEqual(copy.submit, LEAD_COPY.en.submit);
      assert.notEqual(copy.disclaimer, LEAD_COPY.en.disclaimer);
      assert.notEqual(copy.errors.name, LEAD_COPY.en.errors.name);
    }
  });

  test(`${language}: empty lemon-law form reports every missing field in ${language}`, () => {
    const errors = validateLead(blank, "lemon-law", copy);
    assert.deepEqual(errors, {
      name: copy.errors.name,
      phone: copy.errors.phoneMissing,
      email: copy.errors.emailMissing,
      vehicle: copy.errors.vehicle,
      ownership: copy.errors.ownership,
      repairVisits: copy.errors.repairVisits,
      daysOut: copy.errors.daysOut,
    });
  });

  test(`${language}: short phone and malformed email get the ${language} messages; injury needs no vehicle facts`, () => {
    const errors = validateLead(
      { ...filled, phone: "555-1234", email: "aram@" },
      "injury",
      copy,
    );
    assert.deepEqual(errors, {
      phone: copy.errors.phoneShort,
      email: copy.errors.emailInvalid,
    });
  });

  for (const [practice, fields] of [
    ["lemon-law", lemon],
    ["injury", { ...filled, caseType: "Personal Injury" as const }],
    ["general", { ...filled, caseType: "Personal Injury" as const }],
  ] as const) {
    test(`${language}/${practice}: CMS post carries language=${language} and the English practice label, once`, async () => {
      const { calls, fetchFn } = fakeFetch({ [CMS]: 200 });
      const via = await submitLead(lead(fields, practice, language), {
        cmsUrl: CMS,
        netlifyUrl: NETLIFY,
        fetchFn,
        newId: () => "sub-1",
      });
      assert.equal(via, "cms");
      assert.equal(calls.length, 1);
      const b = calls[0].body;
      assert.equal(b.get("language"), language);
      assert.equal(b.get("submission_id"), "sub-1");
      assert.equal(b.get("name"), "Aram Hakobyan");
      assert.equal(b.get("phone"), "(818) 555-0142");
      assert.equal(
        b.get("case_type"),
        { "lemon-law": "Lemon law", injury: "Personal injury", general: "Personal Injury" }[practice],
      );
      assert.equal(b.get("vehicle"), practice === "lemon-law" ? "2023 Ford F-150" : null);
    });
  }

  test(`${language}: Netlify fallback post carries language=${language}`, async () => {
    const { calls, fetchFn } = fakeFetch({ [NETLIFY]: 200 });
    const via = await submitLead(lead(filled, "injury", language), {
      netlifyUrl: NETLIFY,
      fetchFn,
      newId: () => "x",
    });
    assert.equal(via, "netlify");
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, NETLIFY);
    assert.equal(calls[0].body.get("language"), language);
    assert.equal(calls[0].body.get("form-name"), "lead");
  });

  test(`${language}: the submit-error text names the office phone`, () => {
    assert.ok(copy.submitError("(310) 331-0310").includes("(310) 331-0310"));
  });
}

test("a CMS error status falls back to Netlify Forms and the lead still lands once", async () => {
  const { calls, fetchFn } = fakeFetch({ [CMS]: 500, [NETLIFY]: 200 });
  const via = await submitLead(lead(filled, "injury", "hy"), {
    cmsUrl: CMS,
    netlifyUrl: NETLIFY,
    fetchFn,
    newId: () => "s",
  });
  assert.equal(via, "netlify");
  assert.deepEqual(calls.map((c) => c.url), [CMS, NETLIFY]);
});

test("a CMS network failure falls back to Netlify Forms", async () => {
  const { calls, fetchFn } = fakeFetch({ [CMS]: "throw", [NETLIFY]: 200 });
  const via = await submitLead(lead(filled, "injury", "es"), {
    cmsUrl: CMS,
    netlifyUrl: NETLIFY,
    fetchFn,
    newId: () => "s",
  });
  assert.equal(via, "netlify");
  assert.equal(calls.length, 2);
});

test("a hung CMS post is aborted and the lead goes to Netlify Forms", async () => {
  // AbortSignal.timeout's timer is unref'd, so without a ref'd timer Node can
  // exit the test process while the abort is still pending.
  const keepAlive = setTimeout(() => {}, 5000);
  const calls: string[] = [];
  const fetchFn = ((url: string, init: RequestInit) => {
    calls.push(url);
    if (url !== CMS) return Promise.resolve({ ok: true, status: 200 } as Response);
    // Settles only when the caller's signal aborts, like a CMS that never answers.
    return new Promise((_, reject) =>
      init.signal?.addEventListener("abort", () => reject(init.signal!.reason)),
    );
  }) as unknown as typeof fetch;
  const via = await submitLead(lead(filled, "injury", "en"), {
    cmsUrl: CMS,
    netlifyUrl: NETLIFY,
    fetchFn,
    cmsTimeoutMs: 20,
    newId: () => "s",
  });
  clearTimeout(keepAlive);
  assert.equal(via, "netlify");
  assert.deepEqual(calls, [CMS, NETLIFY]);
});

test("when neither destination accepts the lead, submitLead rejects", async () => {
  const { fetchFn } = fakeFetch({ [CMS]: 500, [NETLIFY]: 503 });
  await assert.rejects(
    submitLead(lead(filled, "injury", "en"), {
      cmsUrl: CMS,
      netlifyUrl: NETLIFY,
      fetchFn,
      newId: () => "s",
    }),
  );
});

test("translations stay hidden until bilingual staff review them", () => {
  assert.ok(offeredLanguages(false).includes("en"));
  assert.ok(offeredLanguages(false).every((l) => REVIEWED[l]));
  assert.deepEqual(offeredLanguages(true), LEAD_LANGUAGES);
});
