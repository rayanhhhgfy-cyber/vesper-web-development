# Vesper — The Masterpiece

A scroll-assembly showcase for the Vesper Masterpiece, Calibre IX
open-heart automatic: a pinned film scrubs the movement together as
you scroll, then the manifesto, specifications, open heart, five
anatomy studies, heritage and the acquire section follow. English and
Arabic (RTL) included — use the **عربي / EN** switch in the header.

## Every button works

- **The Calibre / Specifications / The Heart / Acquire** in the nav
  scroll to that section and flash it gold so you can see where you
  landed. The same links are repeated in the footer.
- **VESPER** in the header scrolls back to the top.
- **Reserve a viewing** (header) and **Reserve a private viewing**
  (Acquire) open a booking form — name, date, time, viewing type
  (Geneva atelier or video), guests — and confirm with a reservation
  reference, saved in the browser.
- **View the study** on each of the five anatomy studies opens a
  detail panel with the full story of that part.
- **Begin the assembly** at the bottom of the hero jumps to the
  manifesto. Escape or the backdrop closes any open panel.
- The footer email link opens a mail client; the credits line at the
  very bottom reads «هذا الموقع بُني بالكامل بواسطة ريان الجمل».

## Run it

```bash
bun install
bun run dev
```

No database is needed. The app only touches Postgres through
`/api/health`, which reports `{ ok: true, db: false }` when `DATABASE_URL`
is not set. Set `DATABASE_URL` to make the health check ping a real
database.

## Deploy

No environment variables are required. Build with `bun run build`
and serve with `bun run start`.
