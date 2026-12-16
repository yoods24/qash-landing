# Feature screenshots

One folder per module, kebab-case file names, imported by name in `src/features.ts` (`shots`).
Astro resizes and converts them at build time, so full-size exports are fine; no browser chrome.

```
pos/            laptop.png · mobile.png · session.png · cash-movements.png · pos-scene.png
waiter/         orders.png · take-order-mobile.png · take-order-image.png
kds/            board.png · board-display.png
tables/         floor-plan.png · floor-plan-image.png
reservations/   calendar.png · calendar-scene.png
orders/         list.png · e-receipt.png
ordering/       desktop.png · mobile.png
payments/       digital.png
design-studio/  editor.png · theme.png · design-studio-image.png
inventory/      analytics.png · analytics-scene.png · low-stock.png · stock-movement.png · stock-opname.png · alerts.png · recipe-card.png
production/     main.png
purchasing/     main.png
promo/          summary.png · summary-scene.png · applied-chip.png
reports/        sales.png · cashier.png · inventory.png
attendance/     summary.png · summary-scene.png · detail.png
hrm/            roster.png
customers/      main.png
```

All from December 2026, from one demo business (Kedai Rimbun); the originals are in `new-screenshots/` (not in git). Two are
retouched: `ordering/desktop.png` without the link to "Laporan mode penjualan", which is still a pilot, and
`inventory/low-stock.png`, cut down to its list.

A `-scene` / `-image` file is the AI-generated photo a PhotoScene (`Feature.scene` in `src/features.ts`) draws the real
screen into; its `screen` rectangle is measured in percent of the photo.

Kinds (`src/features.ts`): `laptop` and `tablet` keep the natural aspect inside their bezel, `phone` is cropped from the
top to 390:844 inside a phone bezel, `card` is a plain cropped detail (modals, side panels) shown as-is.

To add a screen: drop the file, import it in `src/features.ts`, add it to `shots`, then list it in the
feature's `shots` array. A feature with an empty `shots` array renders a text panel instead.

Brand photography lives in `src/assets/brand/images/` (full-resolution originals extracted from the brand
guidelines PDF; the owner's screenshots of them are kept in `source-screenshots/`). `photos` in `src/features.ts`
names each one with its alt text and crop; `src/components/Photo.astro` renders it.
