# Client structure

```
realtime-registration-client/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── not-found.tsx
│   ├── globals.css
│   └── registration/
│       ├── form/
│       │   └── page.tsx
│       └── tracker/[[...rawId]]/
│           └── page.tsx
├── components/
│   ├── index.ts
│   ├── base-input.tsx
│   ├── input.tsx
│   ├── text-area.tsx
│   ├── select.tsx
│   ├── date-picker.tsx
│   ├── phone-number.tsx
│   └── button.tsx
├── features/
│   ├── patient/        (see documents/features.md)
│   ├── staff/          (see documents/features.md)
│   └── registration/   (see documents/features.md)
├── utils/
│   ├── index.ts
│   ├── cn.ts
│   └── local-storage.ts
├── documents/
├── public/
├── next.config.ts
├── tsconfig.json
└── package.json
```

## `app/`

Next.js App Router pages — routing only, no business logic.

- **`layout.tsx`** — the shell every page renders inside: sets page metadata
  and the fixed top nav bar ("Registration.IO"), including the
  `#staff-presence-slot` div the staff screen portals its presence stack
  into (see `StaffPresencePortal` in `documents/features.md`).
- **`page.tsx`** — `/`, the home screen. Two links: "Continue as Patient" →
  `/registration/form`, "Continue as Staff" → `/registration/tracker`.
- **`not-found.tsx`** — catches any unmatched route and redirects back to `/`.
- **`globals.css`** — Tailwind entry point + global styles.
- **`registration/form/page.tsx`** — `/registration/form`. Dynamically
  imports and renders `PatientRegistrationScreen` with `ssr: false` (it's a
  pure client component — socket connection, no server-renderable state).
- **`registration/tracker/[[...rawId]]/page.tsx`** — `/registration/tracker`
  and `/registration/tracker/:id`. The optional catch-all (`[[...rawId]]`)
  is what lets the same route work with or without a selected registration
  id. Dynamically imports `RegistrationTrackingScreen`, also `ssr: false`.

## `components/`

Generic, feature-agnostic form primitives shared by both patient and staff
screens: `Input`, `TextArea`, `Select`, `DatePicker`, `PhoneNumber`,
`Button`, and `BaseInput` (the layout/label/error wrapper the others build
on). None of these know about "registrations" — they just render a
labeled, validatable field. Re-exported from `index.ts` so consumers import
from `@/components`.

## `features/`

The actual app logic, split by who's using it. See
[features.md](features.md) for the full breakdown; summary:

- **`patient/`** — write side: owns the socket connection to the server's
  `/patient` namespace and the screen that lets a patient fill in and
  submit their registration.
- **`staff/`** — read side: owns the socket connection to `/staff`, the
  registration queue + tracking screen, `localStorage` caching so a
  refresh doesn't lose the last-seen state, and live staff-presence data.
- **`registration/`** — shared by both: the `RegistrationForm` component
  (same component renders editable for patients, read-only for staff), the
  `useRegistrationForm` state/validation hook, field option lists, the
  `StaffPresenceStack`/`StaffPresencePortal` presence UI, and the shared
  TypeScript types both other features import.

## `utils/`

Small cross-cutting helpers, re-exported from `index.ts`:

- **`cn.ts`** — className merge helper (clsx/tailwind-merge style) used by
  every component for conditional Tailwind classes.
- **`local-storage.ts`** — `readCachedJson`, a safe
  `localStorage.getItem` + `JSON.parse` with an SSR-safe fallback (used by
  the staff feature to restore state after a refresh).

## `documents/`

Project docs that aren't code — `architecture.md` (routes + realtime
sequence diagrams), `features.md` (what each `features/*` folder does),
and this file.

## `public/`

Static assets served as-is (currently just `empty-box.png`, used by the
empty-queue/empty-registration states).

## Root config files

`next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`,
`pnpm-workspace.yaml` — standard Next.js/TypeScript/Tailwind tooling config,
nothing app-specific to call out.
