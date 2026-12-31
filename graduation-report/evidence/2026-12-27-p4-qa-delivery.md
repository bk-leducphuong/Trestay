# P4 — Final QA, baseline comparison and delivery (27 December 2026)

> Delivery counts below (113/111) were the P4 baseline before the P4 review follow-up. See `evidence/2026-12-27-p4-review-followup.md` and the updated `evidence/delivery.json` for the current 119/113 deliverable.

Status: **DONE** for document QA and delivery preparation. P5 remains the author's final read-through and submission confirmation. No application source, production configuration, test result or experimental dataset was modified in P4. Pre-existing provenance blockers remain recorded and were not silently rebaselined.

## 1. Official clean build

Commands run from `graduation-report/`:

```sh
make clean
make all
make all   # second run: all targets up-to-date
```

Result: both runs exited 0. Generated resources, draw.io export freshness (29 editable diagrams, 58 vector PDFs) and both editions rebuilt from clean auxiliary files; the second `make all` reported every target up to date and produced identical PDF hashes.

| Edition | Pages | Final SHA-256 | Build log |
| --- | ---: | --- | --- |
| Vietnamese | 113 | `93d0db66b0fae41159fa17953ae856bda88554f09e60cf6e7187cc1ca27559d4` | `build/p0-baseline/p4-clean-make-all.log`, final `build/vi/Trestay-report-vi.log` |
| English | 111 | `ed440e0b79b881d019ca0b70c4df9e218d6b1f9c52d2b5fc4647c6ed8a71b175` | `build/p0-baseline/p4-clean-make-all.log`, final `build/en/Trestay-report-en.log` |

Log audit after the clean build:

- No errors, undefined references/citations, duplicate labels, missing glyphs or overfull boxes.
- Vietnamese log retains only the known Babel Vietnamese-hyphenation notice.
- English log retains the same Babel notice and one mild underfull paragraph notice at lines 257–258.
- Biber logs for both editions contain no warnings or errors (36 citation keys found and processed in each).
- TOC/cross-references are stable after the clean rebuild; second `make all` had no pending changes.

Final PDFs are the repository build outputs:

- `graduation-report/build/vi/Trestay-report-vi.pdf`
- `graduation-report/build/en/Trestay-report-en.pdf`

The P0 pre-P1 baseline PDFs remain preserved under `graduation-report/build/p0-baseline/Trestay-report-{vi,en}.pre-p1.pdf`. `evidence/delivery.json` was updated with the final dates, pages and hashes; the prior delivery record was archived at `evidence/history/2026-12-27-before-p4-delivery.json`.

## 2. Baseline comparison and content preservation

| Check | Vietnamese | English |
| --- | --- | --- |
| Baseline / final pages | 113 / 113 | 109 / 111 |
| Final extracted words | 38,023 | 25,277 |
| UC IDs present | 6 / 6 | 6 / 6 |
| FR IDs present | 19 / 19 | 19 / 19 |
| NFR IDs present | 7 / 7 | 7 / 7 |
| TC IDs present | 20 / 20 | 20 / 20 |
| RQ IDs present | 3 / 3 | 3 / 3 |
| Baseline numeric tokens missing in final | 0 | 0 |
| Citation order vs prior source | identical | identical |
| Equation blocks vs prior source | identical | identical |
| Added labels | `alg:inventory-hold`, `alg:refund-attempt`, `alg:payout-claim` | same |
| Removed labels | 12 dictionary labels from trimmed Appendix B | same |

Final chapter printed-page starts from the generated TOC:

- Vietnamese: Chapter 1 p. 1; Ch. 2 p. 5; Ch. 3 p. 24; Ch. 4 p. 32; Ch. 5 p. 62; Ch. 6 p. 80; references p. 84; Appendix A p. 87; Appendix B p. 90; Appendix C p. 95.
- English: Chapter 1 p. 1; Ch. 2 p. 5; Ch. 3 p. 24; Ch. 4 p. 32; Ch. 5 p. 61; Ch. 6 p. 79; bibliography p. 83; Appendix A p. 86; Appendix B p. 89; Appendix C p. 94.

Final included assets: 37 figures in both editions (list of figures count), 47 tables in both editions (53 baseline tables minus six trimmed Appendix B dictionary tables, plus no table additions). Generated measured tables (`current-tests`, `contention`, `refund-cases`, `baseline`, `capacity`, `p7`) were regenerated from the unchanged curated results; apart from the reviewed short baseline caption, their measured values are unchanged from baseline. `shared/results-macros.tex` still reproduces backend 1,195 passed / 2 skipped, guest 60, property admin 52, platform admin 30 and integration 92, matching `shared/experimental-data/curated/results.json`. `shared/implementation.tex` (library versions and source-size statistics) was not modified, so technology/version statements remain those recorded and checked earlier.

## 3. Full-page visual review

All pages of both final PDFs were rendered at 55 dpi and assembled into 5×4 contact sheets under ignored `build/p0-baseline/p4-contact/` (`vi-sheet-01..06.png`, `en-sheet-01..06.png`). Every sheet was inspected:

- No clipped pages, overlapping text, missing figures/tables, blank pages, broken captions or unexpected margin overflow found.
- Only low-text pages are intentional full-width screenshot pages (vi/en seven localized application screens); these were also inspected at larger renders and remain readable.
- Appendix A.2 and C.1 break URLs/commands at separators/spaces as intended; no mid-word splits (`webhooks/stripe`, `admin/payouts/...`, `test:unit`, `test:integration` remain intact).
- Chapter endings, abstracts, terminology, appendix dictionary tables and bibliography pages were checked; no orphaned heading or near-empty non-image page remains.

## 4. Technical verification checklist F-01–F-12

| ID | Status | Verification note |
| --- | --- | --- |
| F-01 | Open — author confirmation | `student.example@sis.hust.edu.vn` remains visibly marked as an example on both covers; author has not supplied the official address. |
| F-02 | Confirmed | `HOLD_DURATION_MINUTES = 15` in `server/modules/booking/services/hold.service.js`; report consistently states the fifteen-minute default. |
| F-03 | Limitation retained; code unchanged | `updateRoomInventory.js` still checks booked quantity without held quantity; report states the limitation in UC-05, evaluation, §5.1.3 and §6.2.1 and does not generalize no-oversell to all writers. |
| F-04 | Confirmed | `incrementHeld` keeps `total_rooms - booked_rooms - held_rooms >= q` in the UPDATE predicate with affected-row check; date enumeration is `[check-in, check-out)`; equations and §5.1/Algorithm 5.1 match. |
| F-05 | Confirmed | Receipt claim, duplicate/busy handling, business idempotency and no unconditional exactly-once claim are retained in §3.3 and §5.2.1. |
| F-06 | Confirmed | Refund sequence, 23-hour safe replay, 30-second-to-1-hour backoff, 8 attempts, 5-minute lease and lock-order description match inspected source; simulator vs real-provider limits retained. |
| F-07 | Confirmed | Unique `booking_id` allocation, balance lock, balanced ledger example, 17-check simulator result and transfer-vs-bank payout limitation retained in §5.3 and §6.2.2. |
| F-08 | Explicitly documented | Raw summary still records 5,157 requests vs 5,156 completed iterations/endpoint samples; §5.4.1 now records both values and the missing raw k6 explanation without changing data. |
| F-09 | Confirmed | Request/s vs iteration/iteration-rate units, dropped iterations, p95, three independent 30-requests/s runs, local lower bound and missing VM raw evidence remain explicit in §5.4. |
| F-10 | Confirmed | Current counts 1,195/2, 60/52/30, 92 and dated execution caveats retained; integration not in CI and ORM-initialized schema not an upgrade check remain stated. |
| F-11 | Confirmed | Configuration records, local verification and unverified production/HA/SLA boundaries remain distinguished in §4.5/§6.2. |
| F-12 | Open provenance blockers | All citations/source paths remain registered and numeric/claim preservation checks passed; current repository still differs from the recorded source snapshot (89 changed / 2 missing) and 29 legacy-tikz archive files are absent. No new number, provider result or reference was invented. |

## 5. Definition-of-Done checklist

| Area | Status | Note |
| --- | --- | --- |
| Accessibility | Pass | Each Chapter 5 contribution has a problem, example, mechanism, illustration/algorithm, results and limits; technical terms defined on first use. |
| Academic style | Pass | Vietnamese/English aligned; terminology list and abstracts tightened; no advertising or absolute guarantees. |
| Structure | Pass | Six chapters have distinct purposes with cross-references; sections reorganized in P1–P3; headings/labels stable. |
| Technical accuracy | Pass within inspected scope | Mechanisms match inspected source and preserved citations; no application code changed. |
| Data consistency | Pass | All baseline numeric tokens present; generated tables and macros match curated JSON; F-08 discrepancy disclosed. |
| Visual quality | Pass | 29 draw.io sources/58 vector PDFs hash-current; 37 figures; local screenshots reviewed; no clipped/blank figures. |
| Layout | Pass | Clean build stable; no overfull/missing glyphs/undefined refs; tables A.2/C.1 line breaks fixed; no near-empty text-only pages. |
| Reproducibility | Pass with blockers | Build commands, roots, logs, hashes and baseline copies preserved; source snapshot and legacy-tikz blockers documented, not rebaselined. |
| Delivery | Pass for document; author actions open | Final PDFs, delivery.json and change records present; official email/institution confirmation and blocker disposition await author. |

## 6. Outstanding items for author / P5

1. Replace the example cover email after receiving the official address and confirm the applicable institutional cover/signature/declaration format.
2. Decide how to handle the missing archived `shared/diagrams/legacy-tikz/*.tex` files (restore archive or update the draw.io/assets provenance in a reviewed change).
3. Decide whether to refresh the application source snapshot and claim hashes after reviewing the current repository changes (89 changed / 2 missing records), or retain the historical snapshot and adjust the checker policy.
4. F-08 raw k6 output is not in the retained summary; if exact attribution of the one-request difference is required, supply/check the original k6 summary and update the explanation with evidence.
5. Continue author read-through of abstract, Chapters 1/5/6 and submission requirements (P5). No production access or live health claim was made.
