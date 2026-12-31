# P0 — Source survey and baseline freeze (26 December 2026)

Scope: Phase P0 of `graduation-report/plan.md`. This pass inspected the Vietnamese and English report sources, compiled the pre-P1 baseline, and mapped sections, labels, assets and evidence. It did not edit application source, production configuration, historical data or test results. Pre-existing working-tree changes outside `graduation-report/` were left untouched.

## 1. Plan, repository and toolchain

- The plan text was supplied at `/home/leducphuong/Downloads/plan.md`; its declared target `graduation-report/plan.md` did not exist. A copy was placed at `graduation-report/plan.md` and its progress table updated. The copy's trailing whitespace was removed so the report checker treats it as clean; the original file in Downloads was not modified.
- Report root: `graduation-report/`.
- Build entrypoints: `vi/main.tex` and `en/main.tex`. Each edition loads `shared/latex-config/layout.sty`, its language file, `shared/metadata.tex`, `shared/results-macros.tex`, frontmatter, six chapters and three appendices.
- Shared inputs: `shared/references.bib`, `shared/diagrams/` (29 editable draw.io documents with 58 current vector PDF exports, plus PGFPlots `local-capacity-plot.tex`), `shared/figures/{vi,en}/` (seven localized application screenshots per edition), `shared/experimental-data/` (curated JSON and generated TeX tables), `shared/data-dictionary.json`, generated `shared/implementation.tex`, `shared/functional-cases.tex`, and `shared/results-macros.tex`.
- Build commands (from `graduation-report/`): `make vi`, `make en`, `make all`, `make check`. `make vi`/`make en` depend on `scripts/export-drawio.py`; the exporter reported the existing 29 diagrams / 58 vector exports current.
- Toolchain observed: XeTeX 3.141592653-2.6-0.999993 (TeX Live 2022/dev/Debian), latexmk 4.76, Biber 2.17, draw.io Desktop CLI, xvfb-run, pdftotext/pdfinfo, Python 3.10, Node v24.18.0.
- Evidence registers present: `evidence/sources.json`, `evidence/claims.csv`, `evidence/assets.json`, `evidence/experiments.json`, `evidence/external-references.json`, `evidence/verification.md`, `evidence/decisions.md` and dated history snapshots.

## 2. Baseline build (before P1)

- Pre-P1 PDFs were preserved under ignored `graduation-report/build/p0-baseline/`:
  - `Trestay-report-vi.pre-p1.pdf`: 113 pages, SHA-256 `5e759e198d090223d417dbd0064148aa0ce16b0a5ffdceda5500510f410e5eb8`.
  - `Trestay-report-en.pre-p1.pdf`: 109 pages, SHA-256 `f550e0c531cc6a84247cb8f2d17d97cb1a19b6a6aea6f32325e91860472797cb`.
- Both editions were rebuilt with the repository XeLaTeX/latexmk command (`latexmk -g -xelatex -interaction=nonstopmode -halt-on-error -file-line-error -outdir=build/<lang> -jobname=Trestay-report-<lang> <lang>/main.tex`). Both returned exit 0 and retained 113/109 pages. Logs: `build/p0-baseline/compile-vi.log`, `compile-en.log`.
- Log findings (both before and after the forced rebuild):
  - No unresolved citations/references, duplicate labels, missing glyphs, or overfull boxes.
  - Vietnamese log: Babel reports no preloaded Vietnamese hyphenation patterns (existing benign notice).
  - English log: the same Babel notice plus three mild underfull `\hbox` notices at lines 143–144, 187–188 and 253–254 (existing; not clipped text).
- Baseline contents: 37 entries in the Vietnamese list of figures and 53 entries in the list of tables. Printed page ranges from the Vietnamese table of contents: Chapter 1 pp. 1–4; Chapter 2 pp. 5–22; Chapter 3 pp. 23–30; Chapter 4 pp. 31–60; Chapter 5 pp. 61–76; Chapter 6 pp. 77–81; references pp. 82–84; appendices pp. 85–98; PDF frontmatter precedes printed page 1.
- Plain-text extracts of baseline PDFs are kept in ignored `build/p0-baseline/`.

## 3. Source-to-evidence mapping

Two machine-readable maps were produced:

- `evidence/p0-section-map.csv` — 117 heading rows matching all nine paired chapter/appendix files: 9 chapter rows, 49 section rows and 59 subsection rows. For each row the map records the Vietnamese and English source files, headings, direct semantic label (if any), figure/table labels, shared inputs, citation keys, internal evidence paths derived from citation groups, external reference keys and linked claim IDs from `evidence/claims.csv`. The checker-equivalent structure parity was confirmed: Vietnamese and English headings, labels and citations align in the same order.
- `evidence/p0-source-drift.csv` — one row for each of the 136 records in `evidence/sources.json`, with recorded hash, current hash, status and whether the working tree currently modifies that path.

Key source-file mapping for the report structure:

| Region | Vietnamese source | English source | Principal shared assets |
| --- | --- | --- | --- |
| Frontmatter and cover | `vi/frontmatter.tex`, `shared/cover.tex` | `en/frontmatter.tex`, `shared/cover.tex` | metadata, screenshots not used here |
| Chapter 1 | `vi/chapters/01-introduction.tex` | `en/chapters/01-introduction.tex` | none |
| Chapter 2 | `vi/chapters/02-requirements.tex` | `en/chapters/02-requirements.tex` | use-case diagrams (`usecase-*.drawio`) |
| Chapter 3 | `vi/chapters/03-foundations.tex` | `en/chapters/03-foundations.tex` | none |
| Chapter 4 | `vi/chapters/04-design.tex` | `en/chapters/04-design.tex` | `context`, `modules`, `core-models`, `erd-*`, `auth-sequence`, `hold-sequence`, `hold-states`, `booking-states`, `promotion-sequence`, `notification-flow`, `media-flow`, `frontend-layers`, `operations`, `implementation`, generated current-test table, functional cases, localized screenshots |
| Chapter 5 | `vi/chapters/05-contributions.tex` | `en/chapters/05-contributions.tex` | `contention`, `refund-sequence`, `refund-states`, `refund-cases`, `payout-sequence`, `experiment-pipeline`, `baseline`, `capacity`, `local-capacity-plot`, `p7` |
| Chapter 6 | `vi/chapters/06-conclusion.tex` | `en/chapters/06-conclusion.tex` | none |
| Appendix A | `vi/appendices/contracts.tex` | `en/appendices/contracts.tex` | none |
| Appendix B | `vi/appendices/data-dictionary.tex` | `en/appendices/data-dictionary.tex` | `shared/data-dictionary.json` generator |
| Appendix C | `vi/appendices/reproduction.tex` | `en/appendices/reproduction.tex` | generated protocol/artifact tables |

Figures and tables are referenced through semantic labels; the authoritative printed lists are the generated `.lof` and `.lot` files. The section map records the direct labels and shared inputs for each heading; it is a navigation map, not a replacement for `evidence/claims.csv`.

## 4. Technical claims and verification status

`evidence/claims.csv` contains 31 claim links. Against the current working tree (the source snapshot in `evidence/sources.json` was revision `6f14947073eb90e53c71a28607736946530a4ed7`; current HEAD is `7a4d70a38006ede718a280a6258ac680a37ba89a`):

- 45 source records match recorded hashes, 89 changed and 2 are missing (`server/modules/identity/models/auth_account.model.js`, `server/modules/payment/models/invoice.model.js`). Full detail is in `evidence/p0-source-drift.csv`.
- Four unique cited paths currently have uncommitted working-tree changes: `server/workers/index.js`, `server/modules/payout/services/payout-transfer.service.js`, `server/modules/payment/services/processRefundAttempt.js` and `server/modules/payment/services/reconcileRefund.js` (the workers path has two source records). Inspection of the working-tree diff shows comment-only changes in these cited files; the report's existing hashes are still stale relative to the working tree and were not rebaselined.
- Between inspected revision and HEAD, most changes in the cited inventory files used by section 5.1 are comments/documentation only; no semantic change was found in `hold.service.js`, `held.js`, `dates.js`, `holdRooms.js`, `createBookingFromHold.js`, `updateRoomInventory.js` or `inventory-admin.repository.js`.
- P1-relevant facts checked read-only against source:
  - `HOLD_DURATION_MINUTES = 15` in `server/modules/booking/services/hold.service.js` (F-02 confirmed).
  - `incrementHeld` uses the availability predicate in the `UPDATE` `WHERE` clause and requires exactly one affected row; `batchIncrementHeld` sorts room identifiers and enumerates dates in `[checkIn, checkOut)` via `dates.js` (F-04 confirmed).
  - `createHold` performs an early availability precheck before opening a transaction, then creates hold/hold-room rows and increments held inventory in one transaction; `createBookingFromHold` locks the hold and performs held release plus booked reservation in one transaction.
  - `updateRoomInventory.js` still compares only `existing.booked_rooms > change.totalRooms` when reducing allotment, without adding `held_rooms` (F-03 limitation still present).
  - `server/__tests__/integration/hold-inventory-contention.test.js` contains last-room, limited-stock and duplicate-release cases; the recorded 15 December integration run remains the dated evidence (92 passed across 14 suites), not a rerun performed in this pass.
  - `shared/experimental-data/curated/results.json` baseline records `requests: 5157`, `iterations: 5156`, and endpoint sample counts summing to 5156 (F-08 discrepancy remains unresolved for 5.4).
- No fresh application test suite, load experiment, financial operation or production check was run in P0/P1.

## 5. Blockers and items needing confirmation

1. **`make check` currently fails for pre-existing provenance reasons** (not because of P1 TeX structure):
   - `scripts/check-drawio.py` expects 29 archived `shared/diagrams/legacy-tikz/*.tex` files and `evidence/assets.json` records them, but that directory is absent from the available working tree. Decide whether to restore the archive or update the draw.io index/assets provenance in a separate reviewed change. Do not silently drop the records.
   - `evidence/sources.json` hashes predate 89 changed and 2 missing source files in the current repository; do not silently rebaseline. Decide whether P2/P4 should refresh the source snapshot after claim review or preserve the historical snapshot and adjust the checker policy.
   - After removing trailing whitespace from the copied `plan.md`, the P1 re-run of `make check` reported no structural/bilingual/undefined-reference errors; its saved output is `build/p0-baseline/check-consistency-after-p1.txt`.
2. **Author confirmation — cover email (F-01):** `student.example@sis.hust.edu.vn` remains visibly marked as an example; author supplied no official address yet.
3. **Author confirmation — institutional format:** current cover/declaration layout follows the earlier review decisions; verify against the latest school/advisor requirements before submission.
4. **F-08 load count:** `results.json` has 5,157 requests but 5,156 iterations and endpoint samples summing to 5,156. Keep the documented discrepancy until the raw k6 summary is rechecked; do not edit numbers to match.
5. **F-03 administrative inventory limit:** confirmed in current source; keep the qualification in prose until the write path checks held plus booked and has a corresponding test.
6. **P1 approval gate:** P2 must wait for author acceptance or feedback on the 1.1/5.1 pilot tone, depth and bilingual mirroring.
7. **Existing TeX notices:** Vietnamese Babel hyphenation-pattern notice and three English underfull notices predate P1; no missing glyphs or overfull boxes were introduced by P1.

## 6. Concrete edit plan by file (next phases)

- **P1 (done, awaiting approval):** `vi/chapters/01-introduction.tex` §1.1; `en/chapters/01-introduction.tex` §1.1; `vi/chapters/05-contributions.tex` §5.1; `en/chapters/05-contributions.tex` §5.1; `shared/latex-config/layout.sty` (pseudocode environment). Details in `evidence/2026-12-26-p1-pilot.md`.
- **P2 remaining chapters:** edit in order, then rebuild and compare diff after each chapter:
  - `vi/chapters/01-introduction.tex`, `en/chapters/01-introduction.tex` (remaining 1.2–1.4);
  - `vi/chapters/02-requirements.tex`, `en/chapters/02-requirements.tex` (2.1–2.4; preserve FR/NFR/UC/TC IDs and diagrams);
  - `vi/chapters/03-foundations.tex`, `en/chapters/03-foundations.tex` (3.1–3.7; keep concepts and remove duplicated Trestay detail where Chapters 4–5 own it);
  - `vi/chapters/04-design.tex`, `en/chapters/04-design.tex` (4.1–4.5; keep tables 4.5/4.8 placement fix and F-10/F-11 qualifications);
  - `vi/chapters/05-contributions.tex`, `en/chapters/05-contributions.tex` (5.2–5.4; preserve refund/fee/load numbers and limits, F-06/F-07/F-08/F-09);
  - `vi/chapters/06-conclusion.tex`, `en/chapters/06-conclusion.tex` (6.1–6.3; answer RQ1–RQ3 with evidence classes and limitations).
- **P3 presentation and assets:**
  - `shared/diagrams/drawio/*.drawio` + `shared/diagrams/drawio/index.json` + regeneration via `make diagrams` and `shared/diagrams/exports/{vi,en}/*.pdf` for VIS items: use-case/activity (`usecase-*`), architecture (`context`, `modules`), ERDs (`erd-*`), hold/booking/refund/payout sequences and states, experiment pipeline, operations; `shared/diagrams/local-capacity-plot.tex` remains PGFPlots.
  - `shared/figures/{vi,en}/*.png` (localized application screenshots; preserve personal-data limits and caption realism).
  - `shared/references.bib`, `evidence/external-references.json`, `shared/terminology.csv`, `vi/en/appendices/contracts.tex`, `data-dictionary.tex`, `reproduction.tex`, `vi/en/frontmatter.tex`, `shared/cover.tex` (official email pending).
  - Fix layout issues already observed in baseline review: baseline table 4.5/4.8 in-sentence placement, near-empty ending pages in Chapter 6, URL/command breaks in appendices, and float placement.
- **P4/P5:** rebuild both editions cleanly, inspect logs and rendered pages, run structural/provenance checks, update dated verification record and delivery metadata if requested, then author final review. Do not shorten the report solely to hit 99 pages.

## 7. Commands executed for P0 (read-only or report-only)

- `make check` (before and after P1; failure list recorded above).
- `latexmk -g -xelatex ...` for baseline; `latexmk -xelatex ...` for post-P1 builds.
- `pdftotext`, `pdfinfo`, Python inspection of LaTeX labels/citations/equations and CSV evidence registers.
- No application code, production command, test rerun or financial operation was performed.
