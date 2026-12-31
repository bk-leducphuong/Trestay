# First writing installment decisions

- User request on 14 December 2026 authorizes starting the report from `docs/reports/planning`.
- Adopt the proposed root `graduation-report/` directory and paired six-chapter structure. This is a working adaptation, not confirmation of institutional formatting.
- Use a neutral draft title page. Do not reuse personal metadata from historical reports or samples.
- Prioritize Chapter 1, reconstructed requirements, architecture and inventory consistency. Reserve financial results, scaling plots and final conclusions until evidence is reconciled.
- Requirements are reconstructed from implementation and the supplied project scope; no interview, survey or competitor study is claimed.
- Citations in this installment are local repository artifacts, recorded by revision and content hash. Verified scholarly sources will be added when writing the literature foundations. No numerical experimental results are copied from planning summaries.
- Contribution discussion concerns implemented mechanisms. Individual authorship remains to be confirmed; no sole-authorship statement is made.
- Retain the original planning records, including their older source paths. Add current paths in the new report evidence register.
- XeLaTeX/Biber and TeX Gyre Termes provide a provisional Unicode workflow. Final covers, pagination, font requirements and preliminary pages remain subject to the applicable template.

## Complete-manuscript request, 14 December 2026

The user explicitly requested a completed version, superseding the first-installment scope. All six chapters, both abstracts and three appendices are now written in both editions; writing placeholders have been removed. New diagrams, requirements, current source paths, verified primary references and historical result tables were added.

Identity was supplied in the chat: Lê Đức Phương / 20225380 / Kỹ thuật máy tính / TS. Đỗ Công Thuần. Title follows the existing plan because a different registered title was not provided.

Current unit suites and isolated integration were executed. The integration failure is retained and analyzed as test-double contract drift. The curated verification aggregate was explicitly extended with this current run, and its source-record hash refreshed accordingly; existing application-source hashes were not rebaselined.

Historical raw local verification, baseline, matrix and P7 artifacts were inspected and only allowlisted aggregates exported. Financial base and focused cases remain separate. VM raw artifacts were absent locally; VM rate claims/plots are withheld, and the historical report supports only a qualified qualitative discussion and configuration comparison.

HEAD advanced during authoring to `57af3c688059598f13df40f7a5e79d3e42d211fc` (seeder-image changes). The checked application sources retain their recorded hashes. Execution results remain attributed to inspected revision `dcd6d1a0f057975cfa1a774790d7d74ca08abb55`.

## Review revision — 15 December 2026

The supplied SoICT template and the three local example reports are the layout/structure benchmark. The later review corrections supersede earlier suggestions: no declaration page is added; English technical terms are retained consistently. The user explicitly requested a fake cover email, so `student.example@sis.hust.edu.vn` is visibly marked as an example to replace before submission. It is not represented as an assigned address.

Source revisions are recorded in sources.json and the original manifest/results are retained in evidence/history. Main prose omits commit hashes, planning-document comparisons and experiment-folder mismatches; these remain evidence metadata. The current source already includes the inventory mock fix and refund lock-order correction. No application changes were needed for this report revision.

## Editable draw.io diagrams — 17 December 2026

At the author's request, all 29 non-chart diagrams were converted to native editable draw.io shapes and connectors. Each source has Vietnamese and English pages. The conversion preserves 171 source relationships, node labels and all report figure labels/citation order; FK diagrams remain selected relation projections without newly inferred cardinalities. UML use-case actors and boundaries, native lifelines, class compartments and separate reciprocal state-transition routes improve editability and legibility.

Original TikZ files are archived intact, with hashes in drawio/index.json. Native vector PDFs are checked in so ordinary report builds can reuse current exports. The exporter never rewrites canonical draw.io documents. The existing measured chart stays in PGFPlots; no application source, test aggregates or historical experiment measurements were changed or rebaselined for this conversion.

## Report rewrite P0 and P1 pilot — 26 December 2026

The supplied rewrite plan was copied to `graduation-report/plan.md` (its declared target) and its progress table updated; trailing whitespace was trimmed only in the copied file. P0 fixed the baseline at 113 Vietnamese / 109 English pages, compiled both with XeLaTeX, and produced `evidence/2026-12-26-p0-source-survey.md`, `evidence/p0-section-map.csv` and `evidence/p0-source-drift.csv`.

No application source, production configuration, test aggregate or historical raw artifact was modified. The current repository has 89 changed and 2 missing records relative to the recorded source snapshot, and the archived `shared/diagrams/legacy-tikz/` directory referenced by the draw.io index/assets register is absent; therefore `make check` remains blocked on provenance checks. These were recorded rather than silently rebaselined. Existing unrelated working-tree edits were preserved.

P1 rewrote Vietnamese section 1.1 and section 5.1 with conceptually aligned English counterparts, preserving existing labels, citations, equations, measured values and limitations. It added an illustrative comparison table and a readable Algorithm 5.1 via a shared `pseudocode` environment; the only new label is `alg:inventory-hold`. Post-P1 builds are 114 Vietnamese / 110 English pages with no new overfull boxes, missing glyphs or undefined references. P2 remains gated on author approval of the pilot, recorded in `evidence/2026-12-26-p1-pilot.md`.

## Report rewrite P2 — 27 December 2026

After the author accepted the P1 pilot, P2 restructured Chapters 1–6 in both editions while preserving every existing label, citation, equation, measured value and limitation. Chapter-specific changes, per-chapter build results and the remaining P3/P4 items are recorded in `evidence/2026-12-27-p2-chapter-edits.md`. Final sources build to 117 Vietnamese and 114 English pages with no new overfull boxes, missing glyphs or unresolved references; labels `alg:refund-attempt` and `alg:payout-claim` were added to both editions. `make check` still reports only the pre-existing source-snapshot drift and missing legacy-tikz archive recorded in P0. No application source, production configuration, test result or experimental data was modified.

## Report rewrite P3 — 27 December 2026

P3 tightened presentation and supporting material: revised bilingual abstracts and terminology, added short captions for long list entries, fixed mid-word line breaks in Appendix A.2 and C.1, trimmed Appendix B to nine core data models, fixed the accidental duplicate refund-state figure from P2, and removed the near-empty Chapter 1 closing page. Final builds are 113 Vietnamese / 111 English pages with no new overfull boxes, missing glyphs, unresolved references or duplicate labels. Details are recorded in `evidence/2026-12-27-p3-presentation.md`; the reviewed data-dictionary hash was recorded in `evidence/sources.json`, while all other pre-existing source drift and missing legacy-tikz blockers remain unchanged. No application source, production configuration, test result or experimental data was modified.

## Report rewrite P4 — 27 December 2026

P4 completed the official clean rebuild (`make clean` then `make all` twice; deterministic PDF hashes), audited both logs/Biber logs (only the existing Babel notice and one mild English underfull notice), compared against the P0 baseline (all baseline numeric tokens, UC/FR/NFR/TC/RQ IDs, citations and equations preserved), inspected every rendered page through 12 contact sheets, verified F-01–F-12 and updated `evidence/delivery.json` with final hashes. Final PDFs are 113 Vietnamese pages (`93d0db66…`) and 111 English pages (`ed440e0b…`); pre-P1 baseline PDFs remain preserved and the prior delivery record is archived. Full QA record: `evidence/2026-12-27-p4-qa-delivery.md`. Author confirmations remain open for the official cover email, institutional template, legacy-tikz disposition and source-snapshot policy; `make check` still fails only for the recorded 89 changed/2 missing source records and 29 missing legacy-tikz files. No application source, production configuration, test result or experimental data was modified.

## P4 review follow-up — 27 December 2026

The follow-up addressed `P4-review.md` without changing application code, production configuration, test aggregates or experimental datasets. P4-01 remains blocked because the official cover email was not supplied; the visibly marked example email is unchanged. The abstracts now limit allocation claims to the verified hold/confirmation flows, use literal fixed-language test counts for the English Abstract, and explain the two risks without a technology list in the opening. Source inspection confirmed the fifteen-minute hold default, refund lifecycle/workflow fields, lease/reconciliation branches, backoff limits and payout reservation/transfer branches used in Chapter 4 and Algorithms 5.2–5.3.

Chapter 5 now orders the inventory example → comparison table → equation/SQL → algorithm, makes the hold service own its transaction, uses quantity-sum wording for the retained verifier, separates lifecycle/enum states from reduced-flow diagram roles, and adds concrete evidence-limited answers in Table 6.1. The refund-cases, contention and P7 tables were clarified without changing measured values or pooling separate cases; the local-capacity plot uses grouped bars over six run cells; P2/P7 are identified as historical load-test campaign labels with original IDs retained. Vietnamese terminology was normalized without altering identifiers, paths or field names. The payout sequence diagram now shows confirmed and lost-response/unknown branches (with `index.json` and export hashes updated); the refund lost-response arrow is dashed/headless.

Final rebuild produced 119 Vietnamese and 113 English pages with no overfull boxes, undefined references, duplicate labels or missing glyphs; English retains three mild underfull notices. `make check` still reports only the pre-existing 89 changed/2 missing source records and 29 missing legacy-tikz files. `evidence/delivery.json` was updated with final hashes, with the prior delivery archived at `evidence/history/2026-12-27-before-p4-review-followup-delivery.json`. Full record: `evidence/2026-12-27-p4-review-followup.md`. No application source, production configuration, test result or experimental data was modified.
