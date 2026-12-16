# Feature screenshots

One folder per module, kebab-case file names, all named in `src/features.ts` (`shots`). A `.png` is imported by name; a
`.webp` (listed here without its ending) is a sharp capture for the feature pages, 3840 px wide for a laptop or tablet,
and is named by its path: `laptop("inventory/recipe", "alt text")`. Only the widths the pages ask for are built; no
browser chrome.

```
pos/           laptop.png · mobile.png · pos-scene.png · session.png · cash-new · close-count · close-done ·
               held-orders · hold-confirm · item-options · open-register · open-table · payment-cash · payment-methods · payment-options · send-kitchen · sessions-list · sold-out
bill/          per-order.png · table.png · add-order · close-table · item-paid · order-open · partial-receipt ·
               per-item · settle-whole · settled
orders/        e-receipt.png · list.png · checkout-total · checkout · detail · item-options · rating · status ·
               voucher
ordering/      desktop.png · mobile.png
payments/      digital.png
reservations/  calendar-scene.png · calendar.png · new-table · new · waitlist-seat
tables/        floor-plan-image.png · floor-plan.png · live-panel · merge · table-qr
waiter/        take-order-image.png · take-order-mobile.png · calls · cart · item-options · pick-table · serve
               · undo
kds/           board-display.png · board.png · item-done · prep-queue · sold-out
inventory/     analytics-scene.png · analytics.png · stock-movement.png · stock-opname.png · alert-detail ·
               count-mobile · count-post · home-mobile · material-new · recipe-profit · sale-movement ·
               transfer-new-pick · transfer-new · transfer · waste-mobile
purchasing/    main.png · pay-bill · payables · po-form · receive-mobile
production/    main-requested · record
promo/         applied-chip.png · summary-scene.png · summary.png · code · cost-preview · custom-pin · pause ·
               schedule · till · types · why-not
customers/     main.png
reports/       cashier.png · inventory.png
attendance/    detail.png · summary-scene.png · summary.png · clock-mobile · confirm-mobile · corrections ·
               day-list · late-mobile · outside-mobile · selfie-mobile · settings-map · settings · shift ·
               working-mobile
hrm/           roster.png · approvals · dashboard · employee-profile · leave-mobile · payroll-run · payslip-check · payslip-mobile · roster-assign · roster-coverage · roster-publish · schedule-mobile ·
               shift-swaps · swap-answer-mobile · swap-mobile
security/      approver · pin-approvers · pin-log · pin-pad · pin-wrong · role-changes · role-new · role ·
               void-reason
backoffice/    dashboard-outlet · dashboard-owner · day-close-check · day-close-review · day-live · day-open ·
               day-recap · outlets-list · report-export · staff-users · switch-outlet · user-add
design-studio/ design-studio-image.png · editor.png · button · phone · photo · presets · published · qr ·
               sections · text · website-home-mobile
```

All from December 2026, from one demo business (Kedai Rimbun); the originals are in `new-screenshots/` (not in git). One is
retouched: `ordering/desktop.png`, without the link to "Laporan mode penjualan", which is still a pilot.

A `-scene` / `-image` file is the AI-generated photo a PhotoScene (`Feature.scene` in `src/features.ts`) draws the real
screen into; its `screen` rectangle is measured in percent of the photo.

Kinds (`src/features.ts`): `laptop` and `tablet` keep the natural aspect inside their bezel, `phone` is cropped from the
top to 390:844 inside a phone bezel, `card` is a plain cropped detail (modals, side panels) shown as-is.

To add a screen: drop the file, add it to `shots` in `src/features.ts`, then use it in `src/stories.ts`, where `at` says
which part of it to show. `new-screenshots/tools` (not in git) has `put.mjs` to make the `.webp`, `ruler.mjs` to measure
the part, and the tests.

Brand photography lives in `src/assets/brand/images/` (full-resolution originals extracted from the brand
guidelines PDF; the owner's screenshots of them are kept in `source-screenshots/`). `photos` in `src/features.ts`
names each one with its alt text and crop; `src/components/Photo.astro` renders it.
