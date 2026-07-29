# UI concept

- **One form, two modes** — patient and staff render the exact same
  `RegistrationForm`, staff just gets `readonly`. Guarantees staff sees a
  true mirror, not a second UI that can drift out of sync.
- **Minimal, mostly monochrome palette** — one accent color + zinc grayscale.
  Color is reserved for signals only (progress, presence, errors, help
  alerts), so they actually stand out on a kiosk screen.
- **Status over decoration** — progress bar, active-field highlight, staff
  presence dots, and blinking help alerts all communicate live state at a
  glance, since staff are scanning a queue, not reading one screen closely.
- **Zero-friction entry** — no login, just two big tap targets on the
  landing page, matching the "no login, no extra steps" requirement.
- **Never show blank** — explicit empty states and a dedicated success
  screen instead of blank panels or a grayed-out form.
- **Average media query breakpoints** — `tablet`/`desktop` are set at common,
  average device widths (48rem / 64rem) rather than app-specific values, so
  the layout behaves the way people already expect on their device.
- **Sticky header, scrollable form** — only the form body scrolls; the header
  (reference id, progress, staff-watching/help status) stays put above it, so
  that info is always visible while scrolling through a long form.
- **Color-coded progress bar** — orange under 50%, yellow above 50%, green at
  100%, so staff scanning a whole queue can read "how far along" from color
  alone, without stopping to read the `n/12` count on each row.
