# P4 review follow-up — 27 December 2026

Status: **DONE except P4-01 (BLOCKED on author-supplied official email)**. This record covers the follow-up edits addressing `P4-review.md` (items P4-01–P4-35) after the P4 QA delivery. Only report sources, generated report resources, diagram sources/exports and report evidence registers were changed. No application source, production configuration, test result or experimental dataset was modified. Existing labels, citation keys/order, equations, UC/FR/NFR/TC/RQ IDs, measured values and limitations were preserved.

## 1. Review-item disposition

### Cover and abstracts (P4-01–P4-04)

| Item | Status | Change / evidence |
| --- | --- | --- |
| P4-01 | **BLOCKED** | Official cover email still unavailable. The visibly marked example `student.example@sis.hust.edu.vn` and its replacement note remain on both covers; no address was invented. Author confirmation is still required. |
| P4-02 | Fixed | English Abstract now reads “The backend unit test suite passed 1,195 tests, with 2 skipped. The three frontend test suites passed 60, 52, and 30 tests, respectively; all 92 integration tests passed using isolated MySQL and Redis instances.” Literal fixed-language counts avoid Vietnamese thousands formatting in the English text. |
| P4-03 | Fixed | Vietnamese abstract and English Abstract limit the guarded-update claim to the hold/confirmation flows and state that updates for the complete stay share one transaction; limitations remain in UC-05, §5.1 and §6.2. |
| P4-04 | Fixed | Vietnamese abstract and English Abstract open with the two risks (concurrent last-room requests and unknown financial outcome after a lost response) in active wording; technology detail remains in later chapters. |

### Chapters 1–4 and wording (P4-05–P4-12)

| Item | Status | Change / evidence |
| --- | --- | --- |
| P4-05 | Fixed | §1.1.1 now says the three steps have distinct roles; search remains explicitly not a promise of allocation. Both editions aligned. |
| P4-06 | Not changed (optional) | Kept the six use-case diagrams at readable size; merging them would reduce diagram text/readability. No clipping or unreadable text found in rendered pages. |
| P4-07 | Verified | `HOLD_DURATION_MINUTES = 15` was checked in `server/modules/booking/services/hold.service.js`; UC-02 continues to state the fifteen-minute default. No value changed. |
| P4-08 | Fixed | UC-03 now states that payment is confirmed only after verifying the provider notification and that redirecting the guest is not proof of payment. Raw-body middleware detail moved to §5.2.1 in both editions. |
| P4-09 | Fixed | §4.1.1 tightened to state Trestay's shared schema/resource and failure-observation implications and direct readers to Chapter 3 rather than repeating architectural theory. |
| P4-10 | Fixed | Chapter 3 uses one-transaction wording for related operations and introduces deadlock with the A-waits-for-B example before the term. |
| P4-11 | Fixed | §4.2.5 adds Table 4.2 distinguishing `status` and `workflow_state` with representative values and concurrent-value examples, and links to the reduced flow in §5.2.2. |
| P4-12 | Fixed | Functional-cases Table 4.7 header and result column now read “Kết quả kiểm thử” / “Test result” and “Đạt” / “Passed”; no numeric counts were invented for the 15 December run. |

### Chapter 5 (P4-13–P4-30)

| Item | Status | Change / evidence |
| --- | --- | --- |
| P4-13 | Verified/preserved | Backend 1,195 passed / 2 skipped, frontend 60/52/30 and integration 92 remain sourced from the dated 14–15 December records; macros and curated values were not changed. |
| P4-14 | Fixed | §5.1.1 now orders example → Table 5.1 → condition (5.1) → guarded SQL → Algorithm 5.1; equation (5.1) is unchanged. |
| P4-15 | Fixed | §5.1.1 distinguishes the one update affecting one row, the other affecting zero rows because the predicate fails, and the service returning the unavailable error. |
| P4-16 | Fixed | Algorithm 5.1 now describes the hold-creation service: it opens transaction `tx`, creates hold rows, invokes guarded updates in `tx`, rolls back the whole transaction on any failed date, commits at the service owner and publishes availability after commit. Text explains the batch helper receives the caller transaction and does not commit itself; pseudocode is marked simplified and supports one or more room types. |
| P4-17 | Fixed | Contention table headers now read Accepted / Sold out / Busy / Replayed / Checks passed/total with Vietnamese equivalents; a prose example states that the last-room case has 10 requests, 1 accepted, 9 sold out and 11/11 checks (checks are not requests). |
| P4-18 | Fixed | §5.1.4 states that held rooms for each room type/date equal the total quantity held by corresponding active records, based on `loadtest/lib/verify/verification.mjs`; post-run snapshot limits remain explicit. |
| P4-19 | Fixed | Extension wording is conditional on splitting allocation data across databases or a transaction no longer covering the operation, rather than merely adding hotels. |
| P4-20 | Fixed | §5.2 opens with a labelled 25 USD illustrative lost-response example (not measured data) before obligation, stable key and reconciliation details. |
| P4-21 | Fixed | Figure 5.2 caption/prose call it a reduced flow, not the complete state machine; Table 4.2 separates lifecycle `status` from execution `workflow_state` with example combinations. |
| P4-22 | Fixed | Figure 5.1's lost-response return is dashed/headless with an explanatory caption/prose; Figure 5.3 now shows separate confirmed-result and lost-response/unknown return branches, with text explaining reconciliation/posting only after confirmation and later reconciliation on lost response. `payout-sequence.drawio` and `index.json` were updated in both languages (+1 semantic edge, 8 total for that diagram). |
| P4-23 | Verified/fixed | Source inspection of `reconcileRefund.js`/`processRefundAttempt.js` confirmed lock order payment → hotel balance → refund, charge/amount/currency validation, idempotent status mapping, lease check on defer but not on provider-authoritative reconciliation, 5-minute lease, 23-hour window, 8 attempts, 30 s–1 h backoff. Algorithm 5.2 and surrounding prose now state the branches, skip transaction behaviour, provider status mapping and outbox/obligation handling. |
| P4-24 | Fixed | Refund-cases Table 5.4 headers now read Case / Checks passed/total / Refund rows / Simulated provider effects / Unresolved items with Vietnamese equivalents; prose defines each column and keeps cases separate. |
| P4-25 | Verified/fixed | Source inspection of `payout-transfer.service.js` confirmed balance lock by hotel/currency, reservation arithmetic, stable transfer keys (`payout-<id>` / `payout-<id>-a<attempt>`), ledger posting only after validated successful transfer, keeping `processing` on settlement failure, and retryable/permanent/unknown branches. Algorithm 5.3 and prose now distinguish confirmed, pending/unknown and failed outcomes and state that `paid` is a connected-account transfer, not bank settlement. |
| P4-26 | Fixed | §5.3.2 puts the concrete 100/10/25 USD example (2.50 USD fee reversal, 22.50 USD liability reduction) before the cumulative formula (5.3); Table 5.5 and minor-unit/original-fee notes remain. |
| P4-27 | Fixed | §5.4.2 states in an answer sentence that, in the local warm-cache environment, the system handled 30 read requests/s in all three runs without dropped iterations and that no higher failing point was tested; 5,157 vs 5,156 sample discrepancy and missing raw k6 explanation remain. |
| P4-28 | Fixed | Generated local-capacity plot now uses grouped bars over the six run cells with x-axis “Lần thử (mức yêu cầu/giây)” / “Run (offered requests/s)”; measured target/achieved values are unchanged. |
| P4-29 | Fixed | §5.4.3–5.4.4 identify P2/P7 as historical load-test campaign labels (not editing phases), retain failure/drop data, and display Vietnamese/English friendly run names with original run IDs (`p7-api-recovery2`, etc.) in Table 5.9. |
| P4-30 | Fixed | §5.4.4 separates the ~3.7 s process stop from the three 60-second confirmation windows and states that confirmation time is not user-visible downtime; ten-minute soak limits remain. |

### Conclusions, terminology, appendices and QA (P4-31–P4-35)

| Item | Status | Change / evidence |
| --- | --- | --- |
| P4-31 | Fixed | Table 6.1 answers now carry concrete evidence-limited values: RQ1 historical last-room 1/10 accepted, 9/10 sold out, 11/11 checks; RQ2 one simulated provider refund effect and matching postings without repetition in tested faults; RQ3 at least 30 read requests/s locally in three runs with maximum/production capacity not established. |
| P4-32 | Partially addressed | The paragraph after Table 6.1 was tightened to avoid restating the table; Table 6.2 was retained as the product-comparison record because the institutional template/conclusion traceability may require it. |
| P4-33 | Fixed | Vietnamese terminology substitutions applied: “checker lịch sử” → “các phép kiểm tra trong thí nghiệm đã lưu”, “điểm API trọng tâm” → “các API chính”, “đường ghi” → “các luồng cập nhật dữ liệu”, “ngoài ý định” → “ngoài dự kiến”, “giao dịch toàn kỳ” → one transaction for the complete stay, “giới hạn nguồn” → “giới hạn của dữ liệu thực nghiệm”, contextual “khối” → “nhóm thí nghiệm”, and first container “image” → “ảnh container (image)”. IDs, paths, fields and code terms were untouched. |
| P4-34 | Verified | Appendix A/C commands and paths remain monospaced and break at separators/spaces; extracted PDF text still shows `yarn workspace @travelnest/server test:unit --maxWorkers=2`, `test:integration --runInBand`, client/admin commands and API paths. No new mid-word path break was introduced. |
| P4-35 | Done with recorded blockers | Both editions rebuilt after all edits; final logs have no errors, undefined/multiply-defined references, missing glyphs or overfull boxes; representative changed pages plus all new tables/figures/algorithms were rendered and inspected; `make check` reports only the pre-existing source/legacy blockers below. |

## 2. Build, logs and visual checks

Commands from `graduation-report/`:

```sh
make all
make en          # after the English overfull-line wording fix
make all         # final rebuild after diagram branch update
```

Final outputs (`evidence/delivery.json` updated; prior delivery archived at `evidence/history/2026-12-27-before-p4-review-followup-delivery.json`):

| Edition | Pages | SHA-256 | Final log |
| --- | ---: | --- | --- |
| Vietnamese | 119 | `07097f85ec6fd31cb5d0ff71de2097bd976f0f57c1a96f63e548f0aaf5b253ef` | `build/p0-baseline/p4-review-followup-vi.log` |
| English | 113 | `c58dff40f85ffa57a2787b64d390ca1e1aec3f4994263172c0db2d5f516a35a0` | `build/p0-baseline/p4-review-followup-en.log` |

Log audit:

- No LaTeX errors, undefined references/citations, duplicate/multiply-defined labels, missing glyphs or overfull boxes in either final log.
- Vietnamese log retains only the existing Babel Vietnamese-hyphenation notice.
- English log retains the Babel notice and three mild underfull paragraph notices (lines 267–268, 139–140, 206–207); the earlier 22.09 pt overfull box was removed by rewording. Biber logs contain no warnings/errors.
- Visual review rendered changed/representative pages at 90–120 dpi in both editions: abstracts (PPT 4–5), refund field table (p. 54), functional-cases table (vi 72/en 71), Chapter 5 Tables 5.1–5.4 and 5.7–5.9, Figures 5.1–5.3 and 5.5, Algorithms 5.2–5.3, Chapter 6 Table 6.1, and the final updated payout branch figure. No clipped tables, overlapping text, blank pages or missing captions were found. Intentional short pages are the localized screenshot pages and chapter-end pages; unchanged pages retain the earlier P4 full-page review.

## 3. Generated resources and diagram provenance

- `scripts/generate-resources.py` regenerated `shared/results-macros.tex`, six measured tables and the local-capacity plot. Measured values are unchanged from curated `shared/experimental-data/curated/results.json`; table headers/labels, Vietnamese/English case names, P7 friendly run names + IDs and plot axes/grouped bars changed.
- `shared/functional-cases.tex` changed Table 4.7 headers/results wording only; curated JSON and TC IDs are unchanged.
- `refund-sequence.drawio` lost-response arrow made dashed/headless; `payout-sequence.drawio` received separate confirmed/lost-response return branches; `index.json` records the new edge while preserving bilingual geometry parity and existing labels/relationships. `scripts/export-drawio.py --force --previews` re-exported 29 diagrams/58 vector PDFs, updated `exports.json` and previews; `evidence/assets.json` hashes were updated for changed assets with previous hashes retained.
- Independent validation of the two modified drawio sources confirmed matching vi/en topology, geometry and semantic labels against `index.json`, and matching export-receipt hashes. The repository's `check-drawio.py` still crashes at the pre-existing missing `shared/diagrams/legacy-tikz/auth-sequence.tex` before completing its global loop.

## 4. `make check` disposition

`python3 scripts/check-consistency.py` (output at `build/p0-baseline/check-consistency-followup.txt`) still exits non-zero only for the pre-existing P0 blockers, not for new report changes:

- 89 changed and 2 missing application/source records relative to `evidence/sources.json` (not rebaselined);
- 29 missing `shared/diagrams/legacy-tikz/*.tex` archive files (draw.io checker stops at the first missing file; visual-asset register reports the missing paths);
- no bilingual label/citation/heading mismatch, undefined reference, duplicate label, unregistered citation, writing placeholder, control character or trailing whitespace remains. `P4-review.md` had trailing whitespace trimmed without content change; `git diff --check -- graduation-report` passes.

## 5. Remaining blockers / author actions

1. **P4-01:** supply the official cover email and confirm institutional cover/signature/declaration format; replace the visibly marked example email on both covers.
2. Decide whether to restore the missing `shared/diagrams/legacy-tikz/*.tex` archive or review a provenance-policy update; do not silently rebaseline.
3. Decide whether to refresh the application source snapshot/claim hashes (89 changed / 2 missing) or retain the historical snapshot and adjust checker policy.
4. F-08 raw k6 summary is still absent; retain the 5,157/5,156 discrepancy explanation unless original evidence is supplied.
5. P5 author read-through remains (abstract → Chapter 1 → §5.1–5.4 → Table 6.1/limits and defense questions).
