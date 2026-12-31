# Version B — B0 baseline, source survey and scope freeze (27 December 2026)

Status: **B0 DONE; B1 pilot prepared for author review**. This document and the B-series files under `graduation-report/version-b-*` belong to the independent Version B rewrite. Version A sources (`vi/`, `en/`, root `shared/`, root `Makefile` and existing evidence registers) were **not modified or overwritten** during B0/B1. Application source, production configuration, test results and experimental datasets were not modified.

## 1. Repository, baseline and preservation

| Item | Value |
| --- | --- |
| Repository | `/home/leducphuong/Personal/TravelNest-Hotel_Booking_System` |
| Branch / HEAD | `master` / `7a4d70a38006ede718a280a6258ac680a37ba89a` (`chore: add comment for all methods in server modules`) |
| Worktree state | Dirty: Version A P4 report changes, Version B planning files and unrelated pre-existing application changes are uncommitted. No branch switch, commit, merge or push was performed. |
| Version B isolation | New directory `graduation-report/version-b/` for Version B LaTeX/pilot sources; new `version-b-*` records at report root; Version A remains in `vi/`, `en/`, `shared/` and root Makefile. Existing `build/` is ignored. |
| Version A baseline (vi) | `build/version-b-baseline/Trestay-report-vi-version-a-p4.pdf`, 119 pages, SHA-256 `07097f85ec6fd31cb5d0ff71de2097bd976f0f57c1a96f63e548f0aaf5b253ef` |
| Version A baseline (en) | `build/version-b-baseline/Trestay-report-en-version-a-p4.pdf`, 113 pages, SHA-256 `c58dff40f85ffa57a2787b64d390ca1e1aec3f4994263172c0db2d5f516a35a0` |
| Baseline delivery metadata | `build/version-b-baseline/delivery.json`, matching `evidence/delivery.json` at freeze time; machine-readable manifest in `version-b-baseline.json` (30 Version A report source hashes). |
| Baseline source snapshot | `evidence/sources.json` inspected revision `6f14947073eb90e53c71a28607736946530a4ed7`; current HEAD differs. |
| Report entrypoints | Version A: `vi/main.tex`, `en/main.tex`; template `shared/latex-config/layout.sty` + `language-{vi,en}.sty`; metadata/cover/macros shared. Version B pilot: `version-b/vi/pilot.tex` (compiled independently from `graduation-report/`). |

No original PDF or Version A source was overwritten. `P4-review.md` and `domain-centric-rewrite-plan.md` remain intact.

## 2. Actual report structure and assets observed

- **Chapter files:** six paired chapters in `vi/chapters/` and `en/chapters/` (`01-introduction` through `06-conclusion`).
- **Appendices:** paired `contracts`, `data-dictionary`, `reproduction` under `vi/appendices/` and `en/appendices/`.
- **Shared inputs:** `shared/latex-config/`, `shared/cover.tex`, `shared/metadata.tex`, `shared/results-macros.tex`, `shared/references.bib`, `shared/functional-cases.tex`, `shared/implementation.tex`, `shared/terminology.csv`, `shared/data-dictionary.json`, 29 editable draw.io diagrams + 58 checked-in vector PDF exports, 7 localized screenshots per edition, generated experimental tables/plot under `shared/experimental-data/generated/` and `shared/diagrams/local-capacity-plot.tex`.
- **Formatter/build:** `make resources`, `make diagrams`, `make vi`, `make en`, `make all`, `make check` in root Makefile. Version B uses a separate `version-b/` tree and a dedicated XeLaTeX/latexmk pilot command so Version A build outputs remain unchanged.
- **Evidence registers:** `evidence/sources.json` (136 source records), `evidence/claims.csv` (31 claims), `evidence/assets.json`, `evidence/experiments.json` (allowlisted historical artifacts), `evidence/external-references.json`, `evidence/verification.md`, `evidence/decisions.md`, dated records including `evidence/2026-12-27-p4-review-followup.md`.
- **Official institutional template:** not independently confirmed in this repository. Current LaTeX template/layout is retained as the working template; confirmation remains an author action. Official cover email remains unconfirmed (see blockers).

## 3. Evidence and source survey findings (EV-01–EV-15)

Detailed statuses are in `version-b-evidence-register.md`. Key B0 findings from read-only inspection:

- **Verified/reading source:** search pipeline/candidate query/offers/ranking (`server/modules/search/**`), hold service and inventory guard (`server/modules/booking/services/hold.service.js`, `server/modules/inventory/repositories/room_inventory/held.js`, `dates.js`, `holdRooms.js`, `createBookingFromHold.js`), refund/payout/ledger services and models were inspected read-only. Source inspection does not equal fresh test execution.
- **Confirmed P4 technical facts retained:** `HOLD_DURATION_MINUTES = 15`; stay window `[checkIn, checkOut)`; guarded `total_rooms - booked_rooms - held_rooms >= q` UPDATE with affected-row check and rollback inside caller transaction; search is MySQL-only and never reserves inventory; full-stay eligibility uses minimum nightly quantity (not summed across dates); no ranking-quality benchmark claim; refund/payout state and lease/recovery limits retained from P4.
- **Open/limitation facts retained:** `updateRoomInventory.js` checks `existing.booked_rooms > change.totalRooms` when reducing allotment and still does not add held rooms; integration tests are not enabled in CI (commented out in `.github/workflows/backend.yml`); integration schema is model-initialized rather than migration-upgrade verification.
- **Generated/current vs historical data:** `shared/experimental-data/curated/results.json` preserves current test aggregates dated 14–15 December (backend 1,195 passed/2 skipped; frontend 60/52/30; integration 92 passed), six historical contention cases, one base refund + eight focused refund cases, one payout component case, baseline (requests 5,157 vs iterations 5,156), six local capacity cells, and three P7 runs. No new test or load experiment was run in B0/B1.
- **Pre-existing provenance blockers (not silently rebaselined):** `evidence/sources.json` has 89 changed and 2 missing records (`server/modules/identity/models/auth_account.model.js`, `server/modules/payment/models/invoice.model.js`); `scripts/check-drawio.py`/`evidence/assets.json` expect 29 `shared/diagrams/legacy-tikz/*.tex` files that are absent; `P4-01` official cover email is unconfirmed; F-08 raw k6 output is absent; VM raw artifacts are absent; production health/HA/SLA is unverified.
- **B0 check baseline:** Version A `make check` still fails for those recorded source/legacy blockers and, after the rewrite plan was added, also reports trailing whitespace in the supplied `domain-centric-rewrite-plan.md` (left untouched as an input/planning record). No Version B file has a trailing-whitespace/control-character error; Version B documents use LF endings without trailing whitespace.

## 4. Version B structure and working plan

Version B keeps the six chapter names compatible with the current template and adopts the plan's B structure:

| Version B part | Main content | Main source/evidence |
| --- | --- | --- |
| Frontmatter | Cover, Vietnamese abstract, English abstract, contents/lists/terminology | Rewrite after content; email blocker retained |
| Ch. 1 | Problem/OTA context, users/scope, solution direction, contributions/RQs, report layout | P4 Ch.1 reoriented to product story |
| Ch. 2 | OTA survey, actors/functional overview, business lifecycle, UC-01–06, NFR, traceability | P4 Ch.2 + product comparison moved from P4 §6.1 |
| Ch.3 | Modular architecture principles, inventory/transactions, async/payment principles, accounting, technology-by-responsibility table | P4 Ch.3 reduced to principles and trade-offs |
| Ch.4 | **Centre of Version B:** architecture, data design, main workflows 4.3.1–4.3.7 (search, rooms/booking, payment/stay, cancel/refund, payout, admin/support), UI results, deployment, functional/performance evaluation 4.6 | P4 Ch.4 workflows/data/UI/ops + P4 §5.4 moved to 4.6 |
| Ch.5 | Three deep solutions: 5.1 inventory/booking concurrency, 5.2 payment/cancel/refund recovery, 5.3 financial liability/payout/ledger; optional 5.4 contribution summary | P4 §5.1–5.3 rewritten as problem→solution→illustration→evidence/limits; details moved to appendices |
| Ch.6 | Achieved results, RQ/objective answers, limitations, prioritised future work | P4 Ch.6 rewritten; no duplicate product comparison table if moved to 2.1 |
| Appendix A | Access/API contracts, UC/FR/NFR matrix, permissions, full state transitions | P4 Appendix A + trace matrices |
| Appendix B | Core data dictionary, constraints, detailed algorithms 5.1–5.3, state/transition evidence | P4 Appendix B + P4 algorithms/detail moved down |
| Appendix C | Contention, refund, payout, baseline, capacity, P7/P2 evidence details and environment/limitations | P4 §5.4 evidence + generated tables moved down |
| Appendix D | Reproduction protocol, commands, deployment/config provenance and source register | P4 Appendix C (or C subsection if template requires A–C) |

**Content map:** `version-b-content-map.csv` lists every extracted P4 heading, figure, table, equation, algorithm, citation occurrence and shared input with its Version B destination/action; `version-b-content-map.md` summarises the chapter-level decisions. **Evidence register:** `version-b-evidence-register.md` records EV-01–EV-15 status, sources and limits.

## 5. P4 review residuals carried into B work

- **P4-01 blocked:** official cover email/signature/template confirmation; do not invent.
- **P4-06 optional:** six use-case diagrams remain readable; consider regrouping/relocating lower-priority breakdowns after template check; do not shrink text below readability.
- **P4-09:** Version B 4.1 will rewrite architecture around boxes/connections/responsibilities and reference 3.1 instead of repeating theory.
- **P4-22 residual:** refund/payout sequence branches are semantically fixed; page whitespace/placement should be improved in Version B layout where possible.
- **P4-32:** P4 Table 6.2 product comparison will move to Version B §2.1; Ch.6 will not duplicate it if the template permits.
- **P4-34/35:** Version B must build and log-check its own full PDF, render all pages, and verify appendix commands/paths without running production or destructive commands.

## 6. Open author/source decisions (do not pre-empt)

1. Official email, signature/declaration format and institutional template requirements (`EV-15`, P4-01).
2. Whether to maintain both Vietnamese and English editions through B6 (plan default: Vietnamese first, English synchronised after Vietnamese stabilises).
3. Whether search remains an important product feature in 4.3.2 (default) or becomes a separate Ch.5 contribution only if new evidence supports a technical contribution.
4. Whether load evaluation moves to 4.6 (default) or must remain in Ch.5 by template requirement.
5. Whether VM raw artifacts/commit traces can be supplied; if not, retain explicit unavailable-data limitations.
6. Whether latest application changes should be reflected/re-tested; B0 uses P4 evidence and marks unverified/current drift rather than fabricating new results.
7. Version A vs Version B selection after B7 comparison; Version A remains intact.

## 6.1 Gate B1 decisions recorded (27 December 2026)

Author decisions recorded in `version-b-pilot-review.md`: do not force shortening search below its current pilot length; keep search in §4.3.2 as a core feature (not automatically a Ch.5 contribution); move load evaluation to §4.6 with detail in Appendix C; write Vietnamese first and synchronize English at B6; verify latest source and experiment versions, and confirm email/signature before submission. Pilot was subsequently reviewed and approved with minor revisions on 27 December 2026; B2 was started and completed (see `version-b-b2-review.md`). Source/version verification is in `version-b-source-verification.md`.

## 7. B0 gate result

**Gate B0 passed:** actual repository/report files, Version A baseline PDFs/hashes, source and evidence registers, blockers, Version B content map and evidence register are recorded. No Version A source was modified. **B1 pilot** for §4.3.2 (search/selection) and §5.1 (inventory/booking concurrency) is provided separately for author approval before B2–B7 expansion.
