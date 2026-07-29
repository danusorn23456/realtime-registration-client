# Client architecture

A Next.js app with two entry screens — Patient (fills a form) and Staff
(watches it realtime) — that share one form UI and talk to the server
entirely over socket.io. See the server's own
[architecture.md](../../realtime-registration-server/documents/architecture.md)
and [spec.md](../../realtime-registration-server/documents/spec.md) for what
happens on the other end of the socket.

## Routes at a glance

```mermaid
flowchart TD
    Home["/  (app/page.tsx)\nchoose Staff or Patient"]
    Form["/registration/form\nPatientRegistrationScreen"]
    Tracker["/registration/tracker/[[...rawId]]\nRegistrationTrackingScreen"]

    Home -->|"Continue as Patient"| Form
    Home -->|"Continue as Staff"| Tracker
```

Both `Form` and `Tracker` pages are loaded with `next/dynamic({ ssr: false })`
— they're pure client components (socket connections, `localStorage`), so
there's nothing useful to server-render.

## Feature folders

See [features.md](features.md) for what each `features/*` folder does.

## Sequence: patient types, staff sees it live

```mermaid
sequenceDiagram
    participant PForm as RegistrationForm (patient, editable)
    participant PIO as usePatientRegistrationIo
    participant Srv as Server (/patient, /staff)
    participant SIO as useStaffRegistrationIo
    participant SForm as RegistrationForm (staff, readonly)

    PForm->>PIO: onValuesChange({ first_name: "Ada" })
    PIO->>Srv: emit update_registration_values
    Srv-->>SIO: registration_has_updated(snapshot)   [only if this id is joined]
    Srv-->>SIO: registration_queue_updated(queue)     [always, all staff]
    SIO->>SIO: setRegistration / setRegistrationsQueue + cache to localStorage
    SIO->>SForm: props update, re-renders with new values
```

The staff side never sends field values back — `RegistrationForm` is the
same component on both ends, but `readonly` on staff strips the input
handlers so it's purely a mirror of server state.

Field-level validation errors ride the identical path, one step earlier:
`RegistrationForm`'s `onChange`/`onBlur` handlers call `form.validate()`,
which now returns the fresh errors map synchronously, and that gets passed
to the new `onErrorsChange` prop → `PIO.updateRegistrationErrors` → emit
`update_registration_errors`. The server folds it into the same
`registration_has_updated` snapshot (as `errors`, alongside `values`), so
`useStaffRegistrationIo` splits it back out into its own `registrationErrors`
state, and `RegistrationTrackingScreen` feeds that into the staff form's own
`useRegistrationForm` via `form.setErrors(registrationErrors)` — the
readonly `RegistrationForm`/`BaseInput` already render `errors[fieldId]` as
a red border + message, so no staff-side display code was needed, only the
wiring to get real error data into that form's state.

## Sequence: staff opens a registration (presence)

```mermaid
sequenceDiagram
    participant Screen as RegistrationTrackingScreen
    participant SIO as useStaffRegistrationIo
    participant Srv as Server (/staff, /patient)
    participant PIO as usePatientRegistrationIo
    participant PScreen as PatientRegistrationScreen

    Screen->>SIO: navigate to /registration/tracker/:id
    SIO->>Srv: emit join_registration_id(id)
    Srv-->>SIO: staff_presence_updated({ id, staff })
    Srv-->>SIO: staff_presence_queue_updated(allRooms)
    Srv-->>PIO: staff_watching_updated(staff)          [only this patient's socket]
    SIO->>Screen: staffPresence / queueStaffPresence state updates
    PIO->>PScreen: staffPresence updates
```

`StaffPresenceStack` renders the `staffPresence` colors on both ends — on
staff, portaled into the navbar via `StaffPresencePortal`, plus, at a tiny
`xs` size, the `queueStaffPresence` entry for each row in
`RegistrationQueueList`; on patient, portaled into that same navbar slot
whenever `staffPresence` is non-empty, and mirrored as a "N staff watching"
label inside `RegistrationHeader` (which shows a "call staff for help"
button in that same spot instead when no staff are watching) — see
[features.md](features.md) for the full breakdown of each piece.

## Sequence: patient asks for help

```mermaid
sequenceDiagram
    participant Header as RegistrationHeader (patient)
    participant PIO as usePatientRegistrationIo
    participant Srv as Server (/patient, /staff)
    participant SIO as useStaffRegistrationIo
    participant Queue as RegistrationQueueList

    Header->>PIO: click "Call staff for help"
    PIO->>PIO: disable button for 5s (isHelpOnCooldown)
    PIO->>Srv: emit request_help
    Srv-->>SIO: help_requested({ id })   [broadcast, all staff]
    SIO->>SIO: add id to helpRequestedIds, setTimeout to remove it after 3s
    SIO->>Queue: helpRequestedIds prop updates
    Queue->>Queue: row's avatar-stack spot swaps to a white open-hand icon, text turns white, background blinks between primary at 80% and 100% opacity
    Note over Queue: flag clears itself after 3s — no server round-trip to turn it off
```
