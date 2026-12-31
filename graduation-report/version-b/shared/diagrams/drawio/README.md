# Version B editable diagrams

Version B previews use these 20 native draw.io documents instead of the Version B
TikZ drawings. Shapes, text, entity rows, connectors and sequence frames remain
editable. Open any `.drawio` file with draw.io Desktop. Vietnamese text uses
TeX Gyre Heros, installed with the report's TeX environment. Chapters 2 and 4
use the 16 diagrams below; Chapter 5 uses the four B4 diagrams appended to the
list (`inventory-rollback`, `refund-recovery`, `refund-states`, `payout-recovery`).

| Figure | Editable source |
| --- | --- |
| 2.3 Cancellation and refund sequence | [refund-roles.drawio](refund-roles.drawio) |
| 2.4 Booking lifecycle | [booking-lifecycle.drawio](booking-lifecycle.drawio) |
| 4.1 System architecture | [context.drawio](context.drawio) |
| 4.2 Module dependencies | [modules.drawio](modules.drawio) |
| 4.4 Catalog ERD | [erd-catalog.drawio](erd-catalog.drawio) |
| 4.5 Booking ERD | [erd-booking.drawio](erd-booking.drawio) |
| 4.6 Payment and refund ERD | [erd-finance.drawio](erd-finance.drawio) |
| 4.7 Payout and ledger ERD | [erd-payout.drawio](erd-payout.drawio) |
| 4.8 Identity ERD | [erd-identity.drawio](erd-identity.drawio) |
| 4.9 Messaging and notification ERD | [erd-support.drawio](erd-support.drawio) |
| 4.10 Authentication sequence | [auth-sequence.drawio](auth-sequence.drawio) |
| 4.11 Search flow | [search-flow.drawio](search-flow.drawio) |
| 4.13 Hold sequence | [hold-sequence.drawio](hold-sequence.drawio) |
| 4.14 Hold states | [hold-states.drawio](hold-states.drawio) |
| 4.16 Booking states | [booking-states.drawio](booking-states.drawio) |
| 4.19 Payout flow | [payout-flow.drawio](payout-flow.drawio) |
| Unnumbered rollback illustration (§5.1.4) | [inventory-rollback.drawio](inventory-rollback.drawio) |
| Figure 5.1 Refund recovery | [refund-recovery.drawio](refund-recovery.drawio) |
| Figure 5.2 Refund states/workflow | [refund-states.drawio](refund-states.drawio) |
| Figure 5.3 Payout recovery | [payout-recovery.drawio](payout-recovery.drawio) |

From `graduation-report/`, run:

```sh
make b3-preview             # Export changed sources, validate, rebuild B3
make check-diagrams-b       # Export and validate only
python3 scripts/export-version-b-drawio.py --previews
```

Cropped vector PDFs with embedded editable diagrams live in `../exports/vi/`.
PNG review copies live in the ignored `build/version-b/drawio/previews/` folder.
`exports.json` records the source and PDF fingerprints; the exporter skips
unchanged files. The original Version B `.tex` drawings remain in the parent
folder as conversion references. `index.json` records their original hashes.
Do not overwrite those references when editing the draw.io drawings.

Captions and figure labels remain in the chapter sources. The ERDs use a single
bar for the one side and a crow's foot for the many side. Combined date/provider
fields were expanded into separate rows without changing identifiers or types.
The chapter's notation paragraph was updated to match.

Figures 2.1, 2.2, 4.3 and 4.22 already use editable shared draw.io drawings; their
rendered report pages were reviewed and retained. The measured-data chart 4.23
remains PGFPlots. Version A sources and its bilingual diagrams are independent.
English Version B content remains deferred to the existing B6 workflow.
