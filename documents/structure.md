# Client structure

```
realtime-registration-client/
├── app/                    # routing only, no business logic
├── views/                  # composed screens — wire features together per route
├── components/             # generic, reusable UI primitives — no business logic
├── features/               # feature modules — each owns its own domain logic
│   ├── core/               # shared feature modules — imported by sibling features, import none of them
│   │   └── registration/   # e.g. shared form UI, hooks, and types for patient + staff
│   ├── patient/            # patient-only domain logic
│   └── staff/              # staff-only domain logic
├── utils/                  # small, cross-cutting helper functions
├── documents/               # project documentation (this file + architecture.md)
└── public/                  # static assets
```

## `app/`

The routing layer. Each route stays a thin wrapper that `next/dynamic`-loads
its screen from `views/` — no business logic should live here; it belongs in
a feature module instead.

## `views/`

Composed screens: one file per route, each wiring together the feature
hooks/components it needs into the actual layout the user sees (e.g.
`patient-registration-section.tsx` combines `usePatientRegistrationIo` from
`features/patient` with the shared form UI from `features/core/registration`).
This is the one layer that's allowed to import from more than one feature at
once — that's its job. `app/` routes lazy-load these via `next/dynamic` since
they're client-only (socket connections, `localStorage`).

## `components/`

Generic UI building blocks with no domain knowledge and no business logic —
purely presentational, driven entirely by props. Reusable by any feature,
not tied to a specific part of the app. If a component needs to know about
the domain (fetching data, validation rules, app state), that logic belongs
in `features/`, not here.

## `features/`

Where the actual application logic lives, organized by feature/domain rather
than by file type. Each feature folder is self-contained (its own UI, state,
and types).

```
features/
├── core/
│   └── registration/  # shared form UI, hooks, and types
├── patient/           # patient-only domain logic
└── staff/             # staff-only domain logic
```

`core/registration` holds what's actually shared between `patient` and
`staff` (the form, the types, the progress logic). It's not a hard rule that
`patient` and `staff` can never import each other directly — if something is
truly one-off, just import it. But once a second feature starts needing the
same thing, move it into `core/` instead of copy-pasting or reaching across
siblings repeatedly, so it doesn't turn into two features quietly depending
on each other's internals.

## `utils/`

Small, generic helpers (styling, storage, etc.) with no domain knowledge —
shared across features.

## `documents/`

Project documentation that isn't code: this file and `architecture.md` (data
flow and sequence diagrams).

## `public/`

Static assets served as-is.

## Root config

`next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`,
`pnpm-workspace.yaml` — standard tooling config, nothing app-specific.
