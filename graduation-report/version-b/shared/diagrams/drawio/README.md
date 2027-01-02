# Version B editable diagrams

The full Vietnamese Version B report uses 29 independent native draw.io sources
in this folder. All diagrams use TeX Gyre Termes (serif), square rectangular
frames, white backgrounds, black/gray strokes and light-gray ERD/class headers.
UML use-case ellipses and decision diamonds retain their notation. Text, shapes,
rows and connectors remain editable. The 9 diagrams formerly included from
shared assets now have independent Vietnamese copies here; Version A and its
bilingual sources are preserved.

| Figure | Editable source |
| --- | --- |
| 2.4 Cancellation and refund sequence | [refund-roles.drawio](refund-roles.drawio) |
| 2.3 Booking lifecycle | [booking-lifecycle.drawio](booking-lifecycle.drawio) |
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
| Figure 5.1 Rollback illustration (§5.1.4) | [inventory-rollback.drawio](inventory-rollback.drawio) |
| Figure 5.2 Refund recovery | [refund-recovery.drawio](refund-recovery.drawio) |
| Figure 5.3 Refund states/workflow | [refund-states.drawio](refund-states.drawio) |
| Figure 5.4 Payout recovery | [payout-recovery.drawio](payout-recovery.drawio) |

| 2.1 Overall use cases | [usecase-overall.drawio](usecase-overall.drawio) |
| 2.2 Booking use cases | [usecase-booking.drawio](usecase-booking.drawio) |
| 4.3 Core conceptual models | [core-models.drawio](core-models.drawio) |
| 4.22 GitOps operations | [operations.drawio](operations.drawio) |
| A.1 Inventory use cases | [usecase-inventory.drawio](usecase-inventory.drawio) |
| A.2 Payout use cases | [usecase-payout.drawio](usecase-payout.drawio) |
| A.3 Platform use cases | [usecase-platform.drawio](usecase-platform.drawio) |
| A.4 Booking activity | [usecase-activity.drawio](usecase-activity.drawio) |
| A.5 Frontend layers | [frontend-layers.drawio](frontend-layers.drawio) |

From `graduation-report/`, run:

```sh
make full-b                 # Refresh exports, validate, build the full report
make check-diagrams-b       # Export and validate diagrams
python3 scripts/export-version-b-drawio.py --previews
```

Vector PDFs with embedded sources live in `../exports/vi/`. PNG review copies
are in the ignored `build/version-b/drawio/previews/` folder. `exports.json`
records source and export fingerprints; `index.json` preserves the legacy
reference fingerprints. Do not edit those reference files to restyle Version B.

ERDs use one-side bars and many-side crow's feet. Explicit headers avoid the
native swimlane HTML title shrink issue. Keep transparent outline cells last
in the ERD tables so row backgrounds do not hide borders. Previously corrected
label offsets and compact sizing of Figures 5.2-5.4 are retained.

The historical-data chart 4.23 remains vector PGFPlots with black markers/line.
Application screenshots retain their original colors as evidence.

See the [initial figure audit](../../../../evidence/2027-01-02-version-b-figure-review.md)
and [serif style review](../../../../evidence/2027-01-02-version-b-serif-style.md).
