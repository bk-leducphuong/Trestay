# Version B workspace (domain-centric rewrite)

This directory holds independent Version B sources for the rewrite described in `../domain-centric-rewrite-plan.md`. Version A lives in `../vi`, `../en` and root `../shared` and is not modified by Version B work.

Current state (30 December 2026): Gate B4 approved; B5 complete and awaiting Gate B5 acceptance. Full Vietnamese Version B PDF: `../build/version-b/vi/Trestay-version-b-vi.pdf` (168 pages); see `../version-b-b5-review.md` and `../version-b-b6-backlog.md`. The B0/B1 inventory below is preserved.

Original B0/B1 state (27 December 2026):

- `../version-b-baseline.md`, `../version-b-baseline.json` — frozen Version A baseline, repository/source/evidence survey and blockers.
- `../version-b-content-map.csv`, `../version-b-content-map.md` — P4-to-Version-B content mapping (393 extracted items).
- `../version-b-evidence-register.md` — EV-01–EV-15 evidence status and limits.
- `../version-b-pilot-review.md` — B1 pilot scope, build/visual check and approval questions.
- `vi/pilot.tex` — Vietnamese B1 pilot for §4.3.2 search/selection and §5.1 inventory concurrency.
- `shared/diagrams/search-flow.tex` — pilot-only vector data-flow figure.

Build pilot from `graduation-report/`:

```sh
mkdir -p build/version-b/pilot-vi
latexmk -g -xelatex -interaction=nonstopmode -halt-on-error -file-line-error \
  -outdir=build/version-b/pilot-vi -jobname=Trestay-pilot-vi version-b/vi/pilot.tex
```

Version B expansion (B2–B7) waits for approval of the B1 pilot. Version A build/check commands and registers remain the existing root `Makefile`, `evidence/` and `scripts/`; do not overwrite Version A sources.
