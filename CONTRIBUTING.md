# Contributing (client)

Conventions specific to this codebase — not generic Next.js/React advice.
See [documents/structure.md](documents/structure.md),
[documents/architecture.md](documents/architecture.md), and
[documents/features.md](documents/features.md) for how the code is
organized before making changes.

## Rules

- **This Next.js version has breaking changes vs. your training data**
  (see `AGENTS.md`). Check `node_modules/next/dist/docs/` for the current
  API/conventions before writing App Router code, especially anything
  involving routing, metadata, or server/client component boundaries.

- **`app/` is routing only — no business logic.** Every route under
  `app/` should stay a thin wrapper that dynamically imports a screen
  component from `features/*`. If you find yourself adding real logic to
  a `page.tsx`, it belongs in a feature instead.

- **`RegistrationForm` is one component for both patient (editable) and
  staff (`readonly`) views — don't fork it into two.** Extend it via
  props if patient/staff need to diverge further; a second copy will
  drift out of sync with the first.

- **Validation rules in `features/registration/hooks/use-registration-form.ts`
  are intentionally duplicated from the server's
  `src/validation/registration-validation.ts`.** This isn't a monorepo,
  so there's no shared package. If you change a rule on one side, change
  it on the other in the same PR.

- **Keep the server's `documents/spec.md` in sync from this side too.**
  If you add a socket event this app emits or listens for, that's a
  wire-contract change — update the server's spec even though the file
  lives in the other project.

- **Update `documents/features.md` when a feature's public surface
  changes** (new exported hook, component, or event) — it's the single
  place describing what each `features/*` folder can do.

- **Use `cn()` from `@/utils` for conditional Tailwind classes**, not
  manual string concatenation/template literals — keeps class merging
  (conflicting utility overrides) consistent.
