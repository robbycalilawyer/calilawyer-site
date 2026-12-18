# Lead form translation review

The Spanish (`es`) and Armenian (`hy`) strings in `src/lib/lead-form/copy.ts`
are machine drafts. Visitors don't see a language until it is marked reviewed.

## Review

1. Build with `NEXT_PUBLIC_SHOW_UNREVIEWED_FORM_LANGUAGES=1` and open the
   contact page, a practice page and the home hero form.
2. A bilingual staff member reads every string in the language, in context.
3. Check hardest: the attorney-client disclaimer (`disclaimer`, `successBody`),
   the contingency statement (`feeTerms`), and the lemon-law option label.
4. Armenian is drafted in standard Eastern Armenian orthography. Confirm the
   firm's preferred dialect and register (Western Armenian is common in
   Glendale) and the formal "Ձեր" address.
5. Fix wording in `copy.ts`, then set that language to `true` in `REVIEWED`.
   Do that only after sign-off.

The form tests keep passing with unreviewed drafts, because they check that
every string exists and that the right language is sent, not that the wording
is correct.
