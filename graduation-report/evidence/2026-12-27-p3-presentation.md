# P3 — Presentation, appendices, terminology and visual review (27 December 2026)

Status: **DONE** (both editions rebuilt and checked). P4 is next.

Scope: Phase P3 of `graduation-report/plan.md`. Only report sources, generated report resources and report evidence registers were changed. No application source, production configuration, test result or experimental dataset was modified. The pre-existing provenance blockers from P0 remain open and were not rebaselined.

## 1. Frontmatter, abstracts and terminology

- Rewrote the Vietnamese **Tóm tắt nội dung** and English **Abstract** into four aligned paragraphs: (1) the three user groups and two main consistency risks; (2) product scope and modular-monolith organisation; (3) the guarded-update, financial-recovery and ledger mechanisms; (4) verification counts and explicit experimental limits.
- Included the recorded test counts through the shared result macros (`\BackendPassed`, `\BackendSkipped`, `\GuestPassed`, `\AdminPassed`, `\SuperadminPassed`, `\IntegrationPassed`) instead of retyping numbers.
- Updated both `vi/frontmatter.tex` and `en/frontmatter.tex`; the cover metadata and the visibly marked example-email note were left unchanged pending author confirmation.
- Trimmed the terminology list to used terms, removed unused `PKCE` and `Mock`, added `Modular monolith`, shortened long definitions, and aligned it with `shared/terminology.csv` (`inventory`, `monolith`, `bank-payout`, `snapshot`, `worker`). The two editions carry corresponding entries.

## 2. Captions and generated resources

- Added optional short captions for long entries in the lists of figures/tables while keeping full captions at the figures/tables:
  - Figure 5.1: `Quy trình phục hồi hoàn tiền khi mất phản hồi` / `Refund recovery after a lost response`.
  - Figure 5.6: `Tốc độ mục tiêu và thông lượng thực tế` / `Offered and achieved local rates`.
  - Table 5.1: `So sánh kiểm tra rồi ghi và cập nhật có điều kiện` / `Comparing precheck and guarded update`.
  - Table 5.6 (baseline): `Kết quả kiểm thử tải đọc cơ sở lịch sử` / `Historical local read baseline` via `scripts/generate-resources.py`.
- `scripts/generate-resources.py` now supports an optional short caption; regenerating resources changed only the baseline caption in `shared/experimental-data/generated/baseline.tex`. Measured values and the load plot were unchanged.

## 3. Appendices

- **Appendix A / C line breaks:** Table A.2 API paths and Table C.1 commands now break only at logical separators or spaces using `\mbox{\path{...}}` segments and `\newline`. Mid-word splits such as `webhooks/str|ipe`, `payout|s/eligible`, `book|ingId/...`, `test:|unit` and `tes|t:unit` no longer occur in the compiled Vietnamese or English PDFs. The path column in Table A.2 was slightly widened and the reproduction command header now reads “Lệnh từ thư mục gốc kho mã”.
- **Appendix B trimmed:** `shared/data-dictionary.json` was reduced from 15 models to the nine core models prioritized by the plan: `room_inventory`, `hold`, `booking`, `transaction`, `refund`, `webhook_event_log`, `ledger_entry`, `payout` and `payout_item`. `scripts/generate-dictionary.py` regenerated both editions. The appendix introduction now explains the selection and summarises the core uniqueness/idempotency constraints.
- The reviewed dictionary hash was recorded explicitly in `evidence/sources.json` (`p3_previous_sha256`, `p3_review_date`, `p3_review`); all model fields/types/descriptions were preserved. No other source hash was rebaselined.
- **References:** bibliography keys, paths, access dates and external-reference records were unchanged; `make check`-equivalent structural checks confirm citation keys remain registered.

## 4. Layout fixes and visual review

- Fixed the accidental duplicate `fig:refund-state` figure block introduced during the P2 Algorithm 5.2 relocation (both editions); final LaTeX logs now have no multiply-defined labels.
- Tightened §1.4 in both editions so the near-empty page 5 containing only the closing paragraph disappears; the English §1.3.2 wording was shortened correspondingly.
- Checked the compiled tables 4.5/4.8, Appendix A/C tables and chapter 6 ending after the changes: no overfull boxes, no clipped table columns and no near-empty text-only pages. Remaining low-text pages are the seven full-width screenshot pages (intentional image pages, reviewed at print-size renders; all screenshots remain readable).
- **Diagrams VIS-01–13:** verified all 29 editable draw.io source hashes against `shared/diagrams/drawio/exports.json` and all 58 vector PDF export hashes; all matched. Existing diagrams cover VIS-01–04 and VIS-06–07 and VIS-09–13 (use cases, activity, context/modules, ERDs, hold/refund/payout sequences and state diagrams, experiment pipeline, local load plot, GitOps flow, localized screenshots). VIS-05 (separate search sequence) was not added because the search flow is already specified in §4.2.9 and no new code-level sequence claim was needed; VIS-08 is covered by the comparison table/Algorithm 5.1/three-night example. No drawio source or screenshot content was changed; captions were synchronized instead.
- Reviewed representative rendered pages for the new abstracts, terminology, Appendix A/C line-break tables, appendix dictionary and chapter-1/5/6 end pages.

## 5. Build and check verification

| Edition | Before P3 | After P3 | Final log |
| --- | ---: | ---: | --- |
| Vietnamese | 117 | **113** | `build/p0-baseline/p3-final-vi.log` |
| English | 114 | **111** | `build/p0-baseline/p3-final-en.log` |

The final logs contain no overfull boxes, missing glyphs, undefined references/citations, duplicate labels or errors. Remaining notices are the existing Babel Vietnamese hyphenation notice and one mild English underfull paragraph at lines 257–258.

`python3 scripts/check-consistency.py` was rerun (`build/p0-baseline/check-consistency-final-p3.txt`): no bilingual label/citation/heading mismatch, no undefined references, no missing assets, no duplicate labels and no writing placeholders. It still exits non-zero only for the pre-existing P0 blockers:

- 89 changed and 2 missing application/source records relative to `evidence/sources.json` (not rebaselined; the report's own dictionary record was updated with explicit P3 provenance);
- 29 missing `shared/diagrams/legacy-tikz/*.tex` archive files referenced by the draw.io index/assets register.

`git diff --check` passes and no report text file has trailing whitespace or control characters.

## 6. Remaining for P4/P5

- P4: full clean rebuild, exhaustive rendered-page review, final data/claim cross-check, any final provenance/delivery update.
- Author confirmations still pending: official cover email (F-01), institutional template/format confirmation, disposition of the missing legacy-tikz archive and whether to refresh the application source snapshot before final delivery.
