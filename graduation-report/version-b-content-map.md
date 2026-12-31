# Version B — P4 to Version B content map (B0)

Machine-readable map: `version-b-content-map.csv` (462 rows after B5: 16 chapter rows including Version B chapters/appendices, 43 section, 79 subsection and 15 paragraph headings; 41 figure rows; 75 table rows; 7 equations; 6 pseudocode blocks; 63 asset rows; 117 citation occurrences). Every row carries source file, source identifier/title, target, action, linked P4 claim IDs where available, and status (`mapped`, `new`, `refined-in-B3.1`, `replaced-in-B3.1`, `redrawn`, `preserved`, `redrawn-in-B4`, `refined-in-B4`, `refined-in-B4.1`, `merged`, `summary-in-B3`, `refined-in-B5`, `merged-in-B5`; no `deferred-to-B5` rows remain).

## 1. Chapter-level decisions

| P4 source | Version B target | Decision / preserve |
| --- | --- | --- |
| Frontmatter | Frontmatter | Rewrite abstract after content; keep cover identity/example-email note until official email confirmed. |
| Ch.1 §§1.1–1.4 | 1.1–1.5 | Rewrite from OTA context/product/users to objectives/contributions; keep RQ1–RQ3 mapping and scope caveats; move failure detail to Ch.5. |
| Ch.2 §§2.1–2.4 | 2.1–2.6 | Rewrite requirements/UC/NFR narrative; keep UC-01–06, FR/NFR codes; move product comparison Table 6.2 to 2.1; use-case diagrams stay in 2.2 unless template/readability requires relocation. |
| Ch.3 §§3.1–3.7 | 3.1–3.5 | Keep principles/trade-offs; condense idempotency/recovery to principles and lead to Ch.5; move load measurement definitions to 4.6/App C; merge technology list into a responsibility/trade-off table. |
| Ch.4 §§4.1–4.2 | 4.1–4.2 | Rewrite architecture by boxes/connections; group ERDs by domain; retain tables/models/constraints (detailed dictionary in App B). |
| Ch.4 §4.2.9 main workflows | 4.3.1–4.3.7 | Promote to independent flow sections: identity, search/selection, inventory/booking, payment/stay, cancel/refund, finance/payout, admin/support; use P4 screenshots by actor/flow, no duplicate images. |
| Ch.4 §§4.2.10–4.2.11 support/contracts | 4.3.7 + App A/B | Keep supporting functions as product scope; move detailed state/transition contracts to App A/B. |
| Ch.4 §§4.3–4.4 implementation/interfaces | 4.3/4.4 | Distribute screenshots to relevant flows and keep summary results in 4.4; no duplicate images. |
| Ch.4 §4.4 evaluation | 4.6.1–4.6.2 | Keep current test scope/counts and selected functional cases; distinguish observed result vs expectation, CI/coverage limits. |
| Ch.4 §4.5 operations | 4.5 + App D | Keep deployment/GitOps/observability responsibilities; move long address/config tables to App D; no live production claim. |
| Ch.5 §§5.1–5.3 | 5.1–5.3 + App B/C | Keep three deep solutions and evidence; restructure by problem→solution→illustration→evidence→limits; move full algorithms/state details to App B and detailed measured tables to App C. |
| Ch.5 §5.4 load/VM/recovery | 4.6.3–4.6.4 + App C | Move performance overview into 4.6; retain every adverse/unknown result, P2/P7 historical labels, 3.7 s vs 60 s distinction, raw-data gaps, no max-capacity claim. |
| Ch.6 §§6.1–6.2 | 6.1–6.2 + 2.1 | Keep RQ/objective answers and limitations; move product comparison to Ch.2; tighten repeated table/paragraph wording. |
| Ch.6 §6.3 limitations / future | 6.3–6.4 | Keep functional, experimental and data limitations; prioritise future work by verified impact. |
| Appendix A contracts | App A | Keep access/API/admin transition contracts; add UC/FR/NFR trace matrix and permission/state details. |
| Appendix B data dictionary | App B | Keep nine core model tables and constraints; add algorithms 5.1–5.3 and detailed transition rules moved from Ch.5. |
| Appendix C reproduction | App D (or App C subsection) | Keep build/test/load protocol, commands, artifact provenance and source revision; add new App C experiment detail tables. |

## 2. Key tables, figures and moves

- **Moved to `4.6` / Appendix C:** generated `tab:baseline`, `tab:capacity`, `tab:p7`, `tab:current-tests`, contention/refund case tables; `fig:local-capacity`, `fig:experiment`; narrative §§5.4.1–5.4.5 (historical labels P2/P7 retained; no VM raw chart).
- **Moved to Appendix B:** algorithms `alg:inventory-hold`, `alg:refund-attempt`, `alg:payout-claim`; `tab:refund-status-fields` detail; data dictionary tables `tab:dict-*`; constraint details.
- **Moved to Appendix A:** `tab:permissions`, `tab:api-contracts`, `tab:booking-transitions` plus UC/FR/NFR matrix.
- **Moved to `2.1`:** `tab:product-comparison` and product-scope discussion from P4 §6.1.1.
- **Kept in main text with rewritten context:** `tab:race`, `tab:contention-design` summary, `tab:refund-cases` summary, `tab:ledger-example`, refund/payout sequence figures, search/booking/payment workflow figures and screenshots.
- **Evidence preservation:** every generated numeric table, 37 figures, 47 tables, 3 equations, 3 pseudocode blocks, citation keys and shared assets has a row in the CSV; no P4 claim should be dropped without updating this map.

## 3. Pilot mapping (B1)

- **§4.3.2 Search and stay selection:** source P4 §4.2.9 paragraph “Tìm kiếm, khả dụng và xếp hạng”, UC-01/Table 2.4, `repo-search`/`repo-ranking` sources, EV-02 evidence. Pilot adds user explanation, workflow figure/data path and preserves MySQL-only/no-reservation/no-quality-benchmark caveats.
- **§5.1 Inventory and concurrent booking:** source P4 §5.1 and §4.3.3 checkout description, `repo-holds`/`repo-checkout`, EV-03/EV-04/EV-09, historical contention table and current integration evidence. Pilot preserves equation (5.1), guarded-update logic, transaction ownership, F-03 limitation and 1/10 + 9/10 + 11/11 historical example.

## 4. B2 mapping updates (27 December 2026)

- `tab:related` merged into `tab:product-comparison` (survey scope consolidated in 2.1; no duplicate comparison table in Ch.6).
- `fig:usecase-inventory`, `fig:usecase-payout`, `fig:usecase-platform` and `fig:usecase-activity` deferred to Appendix A to keep Chapter 2 within 15–17 pages; assets and labels preserved (status `deferred-to-B5`).
- `sec:monolith`, `sec:alternatives` merged into 3.1; `sec:idempotency-foundation` merged into 3.3; load-measurement definitions from P4 §3.6 moved to 4.6/App C.
- Added Version B assets: `fig:booking-lifecycle` (2.3) and shortened `tab:traceability-summary` (2.6).
- CSV totals after B2: 395 rows (384 mapped, 5 merged, 4 deferred to B5, 2 new).

## 5. B3 mapping updates (27 December 2026)

- Figure `fig:usecase-refund` in 2.2 redrawn as Version B `refund-roles` responsibilities diagram; original shared asset preserved but not used in Version B main.
- Added Version B assets: `fig:search-flow` (4.3.2 simplified six-stage + hold re-check), `fig:payout-flow` (4.3.6), `tab:search-stay-example` (4.3.2), `tab:support-functions` (4.3.7), `tab:ui-results` (4.4), `tab:selected-functional-cases` (4.6.2), `tab:current-tests-b3` (4.6.1 compact counts).
- Deferred to B5 appendices (assets/IDs preserved): `tab:refund-status-fields` → App B; `tab:deployment-addresses` → App D; full `tab:functional-cases` → App C; full `tab:current-tests` → App C; `fig:experiment` → App C; `fig:promotion`, `fig:notification`, `fig:media` → App A/B; `fig:frontend`, `tab:state-ownership` → App A.
- All 6 UC, 19 FR, 7 NFR, 3 RQ remain in main chapters; no diagrams deleted from repository.

## 6. B3.1 diagram/layout refinement updates (28 December 2026)

- Replaced six grouped ERD figures 4.4–4.9 with simplified domain ERDs (`version-b/shared/diagrams/erd-{catalog,booking,finance,payout,identity,support}.tex`): 3–8 meaningful fields per table, PK/FK/UQ and composite keys, parent(1)→child(N) relationships, N–N via join tables; full data dictionary remains Appendix B.
- Refined architecture/sequence/state diagrams: `context.tex` (labelled HTTP/webhook/SQL/queue and legend), `modules.tex` (public-interface calls, bidirectional booking–payment, payout→payment, search read-query caveat), `auth-sequence.tex`, `hold-sequence.tex` (COMMIT/ROLLBACK alt), `hold-states.tex`, `booking-states.tex`; `refund-roles.tex` redesigned as four-lane sequence with `opt` refund obligation; `booking-lifecycle.tex` and `payout-flow.tex` redrawn with orthogonal branches/decision diamonds.
- §2.4 use-case tables (UC-01–UC-06) converted to non-floating blocks in source order so each heading is followed immediately by its table; remaining large whitespace carried to B6 layout backlog.
- Search screenshot in §4.3.2 replaced by current local-fixture capture `version-b/shared/figures/vi/guest-search-results.png` (Hà Nội, 09–11/01/2027, 2 guests, 1 room; 80 hotels; filters and first hotel card; captured 28/12/2026, 1440×1000 viewport, cropped content area; missing hotel images noted in caption). Version A `shared/figures/vi/guest-rooms.png` preserved and not used in Version B main.
- Payout screenshot `shared/figures/vi/property-payouts.png` retained with truthful empty-state caption/prose limitation; no payout rows fabricated.
- Diagram standards added to `domain-centric-rewrite-plan.md` §5.6 and applied to all redrawn figures; CSV totals: 416 rows.

## 7. B4 mapping updates (29 December 2026)

- Rewrote Version A Chapter 5 into Version B `version-b/vi/chapters/05-contributions.tex` (18 pages in B4 preview): three solutions (inventory contention, refund/payment recovery, payout/ledger) each follow situation → analysis/alternatives → choice/design → illustration/algorithm → verification → limits. Version A §5.4 load evaluation stays in Version B §4.6 (already moved in B3); no duplicate load section.
- Redrew three Version B TikZ diagrams per §5.6: `refund-recovery.tex` (`fig:refund-seq`), `refund-states.tex` (`fig:refund-state`), `payout-recovery.tex` (`fig:payout-seq`, separate confirmed/unknown branches, ledger only on confirmation; rejection branch stays in algorithm/prose).
- Kept concise algorithms `alg:inventory-hold`, `alg:refund-attempt`, `alg:payout-claim` in Ch5 and added full algorithms `alg:inventory-hold-full`, `alg:refund-attempt-full`, `alg:payout-claim-full` plus status tables in Version B Appendix B (`version-b/vi/appendices/b-algorithms.tex`, label `app:algorithms`). Appendix B data dictionary completion remains B5.
- Updated source-checked wording: local refund `idempotency_key` ≠ provider operation key `refund-<id>`; lease/fencing protects local writes only and does not control provider effects; reconciliation is provider-authoritative; payout reversal webhook changes status to failed but no automatic ledger reversal was found in inspected source (recorded limit); payout auto-generation/processing flags default off; default payout retry budget 30 attempts with 5 min–24 h backoff.
- Evidence retained: `tab:contention-design` (six historical cases, 02–03/12/2026 dirty `649f60d`, pre-prompt-expiry job); `tab:refund-cases` (base/focused 07/12/2026 `1a4c4809`, simulator); payout component 17/17 checks 08/12/2026 `cf8868e5` and current integration test descriptions (dated 15/12/2026 aggregate, not rerun); ledger example expanded with payout rows; historical/dirty-tree/simulator/real-provider/scale limits preserved.
- CSV totals after B4: 425 rows.

## 8. B4.1 Gate B4 required-revision updates (29 December 2026)

- **B4-01–B4-04 (5.1):** 15-minute hold described as configurable parameter balancing completion time and release need, with no empirical optimality/sufficiency claim; `q` explicitly positive integer before Eq. 5.2; added inline rollback illustration (`version-b/shared/diagrams/inventory-rollback.tex`, unnumbered to preserve Fig. 5.1–5.3 numbering); Table 5.2/pessimistic-lock discussion notes conditional UPDATE also uses InnoDB row locks and makes no unmeasured lock-duration/performance claim.
- **B4-05–B4-08 (5.2):** added `tab:recovery-mechanisms` distinguishing outbox, idempotency key, lease, lease token/local fencing and reconciliation; corrected absolute SQL-transaction/outbox/idempotency claims and stated operating conditions; added `tab:refund-recovery-params` (lease 5 min, 23 h replay, 8-attempt defer-only threshold, 30 s–1 h defer backoff, 60 s provider_pending check, 15 s poll/24 h sweep); Figure 5.1 uses worker-side timeout box (no fabricated Stripe response), separates worker lookup/resend from webhook reconciliation; Figure 5.2 explicitly labels status vs workflow_state, needs_attention and dashed return paths; full status map stays Appendix B Table B.1.
- **B4-09–B4-12 (5.3):** Bảng 5.8 replaced with two balanced scenarios (refund before payout: 90 → 67.50 → 0; payout before refund: 90 → 0 → −22.50) with eligibility and "balanced ledger ≠ valid business" caveats; added lost-response/no Transfer ID/key-expiry limitation; unified UC-06, §4.3.6, Figure 4.19 export and §5.3 eligibility/batch-generation conditions (confirmed/completed, 7-day cutoff, completed payment transaction, no pending/processing refund, no allocation, cancellation outcome exclusion; admin batch route/worker same rules, no arbitrary manual booking selection); Figure 5.3 Stripe responses end at payout lifeline and payout updates MySQL; timeout box for unknown branch.
- **B4-13–B4-14:** Table 5.3 neutral "Kết quả thành công" column definition (case values unchanged, 02–03/12/2026 dirty `649f60d` preserved); source-analysis vs experimentally-verified distinction and no refund/payout concurrent-balance claim; colloquial phrases removed; numbered subheadings 5.1.1–5.3.6 added; Appendix B status/algorithm notes updated.
- CSV totals after B4.1: 429 rows.

## 9. B4.1 diagram consistency pass (30 December 2026)

- Converted the four Chapter 5 diagrams to editable draw.io sources for consistency with Chapters 2–4: `inventory-rollback.drawio`, `refund-recovery.drawio`, `refund-states.drawio`, `payout-recovery.drawio` in `version-b/shared/diagrams/drawio/`.
- `index.json`/`exports.json` now cover 20 Version B diagrams; the exporter refreshed the four Chapter 5 vector PDFs under `version-b/shared/diagrams/exports/vi/`; `check-version-b-drawio.py` passes. Original TikZ `.tex` files remain unchanged as conversion references with hashes recorded in `index.json`.
- Chapter 5 now includes the draw.io exports (`inventory-rollback`, `refund-recovery`, `refund-states`, `payout-recovery`); diagram meaning, labels, evidence and limits are unchanged. Content-map row count remains 429; the corresponding CSV rows record the draw.io sources/exports and preserved `.tex` references.
- Typography/contrast follow-up (30 December 2026): enlarged type across the four diagrams, darkened box/frame/lifeline strokes and message arrows, increased arrowhead/stroke widths, and adjusted label/box sizes to avoid overlap or clipping. Rebuilt preview remains 98 pages with 0 log warnings; CSV mapping and row count unchanged.


## 10. B5 finalization updates (30 December 2026)

- **B4 backlog:** B4-R01 resolved in §5.3.6/conclusion (payout allocation and posting verified in small simulation separated from balance-lock analysis; no concurrent refund-payout claim). B4-R02 resolved by numbering/labelling `fig:inventory-rollback` (Figure 5.1 after renumbering; refund recovery becomes 5.2, refund states 5.3, payout recovery 5.4) with the no-other-concurrent-change assumption stated. B4-R03/B4-R04/B4-R05 carried to the B6 backlog (see `version-b-b6-backlog.md`).
- **B5-01 §4.6:** rewritten with test classification table `tab:test-method-map`, eight representative functional cases, evidence summary table `tab:solution-evidence-summary`, baseline/capacity representative tables and figure, VM scope/validity; detailed per-run tables and 20 functional cases moved to Appendix C. Current tests, request-vs-check distinction, dirty-tree/simulator limits, P2/P7/3.7 s/60 s and missing raw VM data preserved; no capacity/SLA/production inference.
- **B5-02 Chapter 6:** rewritten to ~5 pages with product/evidence distinction, RQ answers (`tab:rq-answers`), three contribution subsections with business/technical value, consolidated limitation table (`tab:limitations`), and prioritised future-work table (`tab:future-priorities`); no generic technology/microservice/AI proposals.
- **B5-03 Appendices A–D:** new files `version-b/vi/appendices/a-contracts.tex` (6-UC/19-FR/7-NFR trace, detailed use-case diagrams, frontend state contract, permissions/API/transitions), `b-data` content merged into `b-models-algorithms.tex` (nine dictionary tables, constraints, existing B4 algorithms/status tables preserved, ranking formula `eq:ranking-*`, support diagrams), `c-evidence.tex` (evidence map EV-01–15, claim audit C01–31, current test run details/hashes, 20 functional cases, contention/financial/benchmark details, P7/VM limits), and `d-reproduction.tex` (deployment addresses, build/test/load protocol, artifact register, P4-01/evidence blockers). All previously deferred-to-B5 rows are now mapped.
- **B5-04 evidence/consistency:** 6 UC, 19 FR, 7 NFR, 3 RQ preserved; labels/refs/citations checked by build (0 undefined, 0 duplicate, 6 algorithms referenced, 36 citation keys all used and resolved); Version A source hashes 30/30 and both baseline PDFs unchanged; no application/test/experimental/production actions.
- **B5-05 summaries:** `version-b/vi/frontmatter.tex` contains rewritten Vietnamese Tóm tắt and English Abstract with aligned scope, three solutions, numbers (1.195/60/52/30/92), simulator/VM/load limits and six limitation themes; full English edition synchronization remains B6.
