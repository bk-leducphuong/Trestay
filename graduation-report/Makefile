.PHONY: all resources diagrams vi en check clean
all: resources diagrams vi en
resources:
	python3 scripts/generate-dictionary.py
	python3 scripts/generate-resources.py
diagrams:
	python3 scripts/export-drawio.py
vi: diagrams
	latexmk -xelatex -interaction=nonstopmode -halt-on-error -file-line-error -outdir=build/vi -jobname=Trestay-report-vi vi/main.tex
en: diagrams
	latexmk -xelatex -interaction=nonstopmode -halt-on-error -file-line-error -outdir=build/en -jobname=Trestay-report-en en/main.tex
check:
	python3 scripts/check-consistency.py
clean:
	latexmk -C -outdir=build/vi -jobname=Trestay-report-vi vi/main.tex
	latexmk -C -outdir=build/en -jobname=Trestay-report-en en/main.tex

.PHONY: diagrams-b check-diagrams-b b3-preview
# Version B is independent of the frozen Version A diagram sources.
diagrams-b:
	python3 scripts/export-version-b-drawio.py
check-diagrams-b: diagrams-b
	python3 scripts/check-version-b-drawio.py
b3-preview: check-diagrams-b
	latexmk -xelatex -interaction=nonstopmode -halt-on-error -file-line-error -outdir=build/version-b/b3-preview -jobname=Trestay-b3-preview-vi version-b/vi/b3-preview.tex

.PHONY: full-b
full-b: check-diagrams-b
	latexmk -g -xelatex -interaction=nonstopmode -halt-on-error -file-line-error -outdir=build/version-b/vi -jobname=Trestay-version-b-vi version-b/vi/main.tex
