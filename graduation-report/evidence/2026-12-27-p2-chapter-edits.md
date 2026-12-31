# P2 — Chapter restructuring log (27 December 2026)

Status: **DONE** (chapters 1–6 edited in both editions, built and checked chapter by chapter). P3 remains next.

Scope: Phase P2 of `graduation-report/plan.md`. Only report LaTeX sources were changed. Application source, production configuration, test results and historical experiment data were not changed. The pre-existing provenance blockers from P0 remain and were not rebaselined.

## 1. Changes by chapter

### Chapter 1 — `vi/chapters/01-introduction.tex`, `en/chapters/01-introduction.tex`

- Kept the approved §1.1 narrative.
- Rewrote §1.2 to state business objectives for the three user groups, distinguish implementation scope from evaluation scope, and present technical objectives and RQ1–RQ3 accessibly.
- Rewrote §1.3 contributions as four problem–mechanism–evidence directions, without adding unverified numbers or claiming algorithmic novelty.
- Shortened §1.4 to the six-chapter roadmap.
- Preserved all labels and the citation order (`repo-search,repo-holds,repo-checkout`; `repo-finance-tests`; `repo-architecture`; `repo-architecture,repo-search`).

### Chapter 2 — `vi/chapters/02-requirements.tex`, `en/chapters/02-requirements.tex`

- Made the chapter introduction explicit that requirements are reconstructed from source, scope and tests rather than a user study.
- Reframed 2.1 around the booking journey and bounded public comparison; kept the comparison table sources.
- Added one continuous illustrative journey connecting guest, property and platform views before the use-case diagrams.
- Added a **Goal** row to UC-01–UC-06 and rewrote technical step rows from the user-visible perspective; detailed locking/transaction implementation is cross-referenced to Chapter 4.
- Kept UC tables, functional requirement catalog FR-01–FR-19, NFR table, labels and citation order unchanged; clarified the administrative inventory limitation in UC-05 and acceptance principles in 2.4.1.

### Chapter 3 — `vi/chapters/03-foundations.tex`, `en/chapters/03-foundations.tex`

- Started each concept with a concrete booking example before the definition: modular boundary, last-room contention, lock ordering/deadlock, double-click/lost-response idempotency, worker crash after commit, unknown provider outcome, 100 USD ledger example, and offered-vs-achieved load.
- Kept the technology trade-off table and 3.7 subsections; removed duplicated Trestay implementation detail where Chapters 4–5 own it.
- Preserved all labels, equation `F(F(s,k),k)=F(s,k)` and citation order.

### Chapter 4 — `vi/chapters/04-design.tex`, `en/chapters/04-design.tex`

- Opened the chapter with one end-to-end guest→property→platform journey and a chapter roadmap.
- Described Figure 4.1 components and one end-to-end request/payment flow explicitly.
- Added a concrete data walkthrough at the start of §4.2 linking hotel → room type → daily inventory → hold → booking → transaction → refund → settlement → ledger.
- Reworked the constraint/index paragraph with the `payout_items.booking_id` uniqueness example.
- Rewrote the main workflow paragraphs in the user→API→module→database/provider→response pattern for authentication, search, holds/bookings, cancellation, settlement, and supporting workflows.
- Added a guided reading order for the localized interface screenshots; kept all screenshots, captions and labels.
- Added `\FloatBarrier` around the configured deployment-address table so Table 4.8 is no longer interleaved with running text; checked Table 4.5 placement in the compiled output as well.
- Kept all labels, citations and existing test counts/limits; aligned the English analytics paragraph with the Vietnamese description of the Node.js implementation.

### Chapter 5 — `vi/chapters/05-contributions.tex`, `en/chapters/05-contributions.tex`

- §5.1 remained the approved pilot.
- §5.2: added a lost-response opening example; clarified receipt claims vs business identity; clarified claim/reconciliation lock order; added **Algorithm 5.2** (`alg:refund-attempt`) covering claim, provider lookup/submission, 23-hour safe replay, reconciliation and defer/manual-attention branches; preserved 30-second–1-hour backoff, 8 attempts, simulated-provider results and RQ2 limits.
- §5.3: added a concrete competing-liability example (100 USD available, 40 USD refund, 80 USD settlement); added **Algorithm 5.3** (`alg:payout-claim`) matching balance lock → payout lock → reservation check → claim → transfer/settlement/recovery; explained the illustrative 100/10/90/25 ledger postings and balanced totals; preserved 17 checks and bank-settlement limits.
- §5.4: opened with the practical scaling question; added reading order and metric explanation; clarified that 30 requests/s appears in three independent runs, not one run plus repeats; explicitly documented the F-08 aggregate discrepancy (5,157 requests vs 5,156 completed iterations/endpoint samples) without changing the numbers; preserved VM configuration table, missing-raw-data warning, P7 results/verdicts, validity table and limits.
- Added labels `alg:refund-attempt` and `alg:payout-claim` to both editions; preserved all existing labels, equations (`eq:inventory`, `eq:guard`, `eq:fee-reversal`), citations (22 citation sites in the file) and generated tables.

### Chapter 6 — `vi/chapters/06-conclusion.tex`, `en/chapters/06-conclusion.tex`

- Condensed the chapter while keeping Table 6.1 (RQ1–RQ3 conclusions and limits) and Table 6.2 (product scope comparison).
- Stated each RQ answer with its evidence class and scope instead of repeating Chapter 5.
- Organized limitations into functional/operational and experimental/generalization groups.
- Ordered future work as consistency/verification first, then testing/CI and operations, with scaling/new features conditional on measured need.
- Reduced the ending from a near-empty final page to a full final page (28–26 lines in the extracted text); preserved all labels and citation order.

## 2. Build and check evidence

Builds used the repository XeLaTeX/latexmk commands with `-outdir=build/vi` or `build/en`; logs are under ignored `build/p0-baseline/`:

| Stage | Vietnamese pages | English pages | Log |
| --- | ---: | ---: | --- |
| Baseline before P1 | 113 | 109 | `compile-vi.log`, `compile-en.log` |
| After P1 pilot | 114 | 110 | `p1-compile-*-3.log` |
| After Chapter 1 (initial, then trimmed) | 115 | 111 | `p2-ch1-vi.log`, `p2-ch1-en.log` |
| After Chapter 2 | 116 | 112 | `p2-ch2-vi.log`, `p2-ch2-en.log` |
| After Chapter 3 | 116 | 113 | `p2-ch3-vi.log`, `p2-ch3-en.log` |
| After Chapter 4 | 116 | 112 | `p2-ch4-vi.log`, `p2-ch4-en.log` |
| After Chapter 5 | 118 | 114 | `p2-ch5-vi.log`, `p2-ch5-en.log` |
| After Chapter 5 algorithm relocation (includes Chapter 6) | 117 | 114 | `p2-ch5-vi-2.log`, `p2-ch5-en-2.log` |
| Final P2 rebuild | **117** | **114** | `p2-final-vi.log`, `p2-final-en.log` |

Final log check: no undefined references/citations, no missing glyphs, no duplicate labels and no overfull boxes. Vietnamese keeps only the known Babel hyphenation-pattern warning. English keeps the Babel warning and one mild underfull `\hbox` notice at lines 257–258 (previously three notices; text reflow changed the set). The new Algorithm 5.2/5.3 blocks and the moved figures were visually inspected on rendered pages (e.g. Vietnamese printed pp. 70–74).

`python3 scripts/check-consistency.py` was rerun (`build/p0-baseline/check-consistency-p2.txt`; later final run `check-consistency-p2.txt`): it reports **no** bilingual label/citation/heading mismatch, no undefined references, no missing assets and no writing placeholders. It still exits non-zero only because of the pre-existing P0 blockers:

- 89 changed and 2 missing records relative to `evidence/sources.json` (not rebaselined);
- 29 missing `shared/diagrams/legacy-tikz/*.tex` files referenced by the draw.io index/assets register.

`git diff --check -- graduation-report` passes. No application tests were rerun for this report-editing phase; the dated test counts in the report remain those of the recorded runs.

## 3. What remains for P3/P4

- P3: diagram/screenshot review (VIS-01–13), appendix trimming/URL-break fixes, terminology/locale parity, bibliography and cover/email confirmation.
- P4: full clean rebuild, exhaustive rendered-page inspection, final provenance/check review and delivery update.
- Author decisions outstanding: official cover email (F-01), institutional template confirmation, whether to refresh the evidence source snapshot after claim review, and disposition of the missing legacy-tikz archive.
