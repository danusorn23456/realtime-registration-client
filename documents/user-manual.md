# Registration.IO — User Manual

A realtime patient registration system. A **Patient** fills out a registration
form on their own device; **Staff** watch that form update live, field by
field, from a queue on their own screen — no page refresh, no submit-and-wait.

Screenshots in steps 1–4 were captured at a desktop viewport (1280×720, 16:9,
above the app's `1024px` desktop breakpoint) so the two-pane staff layout is
visible; step 5 covers the mobile layout below the `768px` tablet breakpoint.

## 1. Choose a role

Open the app and pick how you're using it.

![Home screen](../assets/preview/desktop-01-home.png)

- **Continue as Staff** → goes to the tracking queue (`/registration/tracker`).
  Read-only: staff can watch a registration but never edit it.
- **Continue as Patient** → goes to a fresh registration form
  (`/registration/form`). Each patient gets their own reference id the
  moment the page loads.

## 2. Patient: fill out the registration form

The form opens empty. A progress line under the title shows how many
required fields are valid (`0/9` at first). The thin bar along the very top
of the header fills left-to-right with that same percentage, changing color
as it goes: orange under 50%, yellow from 50–99%, green at 100%.

![Empty registration form](../assets/preview/desktop-02-registration-form-empty.png)

Fields:

| Field                                 | Required | Notes                                      |
| ------------------------------------- | -------- | ------------------------------------------ |
| First name / Last name                | Yes      | Middle name is optional                    |
| Date of birth                         | Yes      | Native date picker                         |
| Gender                                | Yes      | Dropdown                                   |
| Phone number                          | Yes      | Digits only, 10 digits (e.g. `0812345678`) |
| Email                                 | Yes      |                                            |
| Address                               | Yes      |                                            |
| Preferred language                    | Yes      | Dropdown                                   |
| Nationality                           | Yes      | Dropdown                                   |
| Emergency contact name / relationship | No       |                                            |

Every keystroke and every field focus is sent to the server as it happens —
this is what lets staff watch the form live in the next step. Validation
runs per-field on change/blur; an invalid field gets a red border and an
inline error message.

**Call staff for help** — a link under the reference id — pings any staff
watching this registration. It's capped to once every 5 seconds (enforced
both in the browser and on the server), and it's replaced by a "N staff
watching" label (with its own small pulsing blue dot, a third and different
dot from the two in step 4) as soon as a staff member is actually watching.

Once every required field is valid, the progress bar turns solid green and
**Submit** becomes clickable:

![Filled, valid registration form](../assets/preview/desktop-03-registration-form-filled.png)

## 3. Patient: submit

Clicking **Submit** replaces the form entirely with a full-page success
screen — the form is no longer rendered at all. The overlay states the
reference id and submission time in one line, and offers a **New
registration** button.

![Registration success overlay](../assets/preview/desktop-04-registration-form-submitted.png)

**New registration** disconnects and reconnects the patient's socket (so the
server hands back a fresh reference id) and resets the form back to empty —
all without reloading the page, returning straight to the step 2 empty-form
view.

> This success screen is a placeholder mock — final copy/design pending.

## 4. Staff: track the queue

The staff tracker shows every active registration in a queue on the left and
the selected registration's form (read-only) on the right. Each row shows the
patient's name, a relative "In progress"/"Submitted N ago" timestamp, and a
small status dot in the top-right corner: **blue** while the patient
currently has a field focused (disappears the instant they blur away — it's
not a general "tab is open" indicator), **green** once submitted (permanent).
A row with neither isn't wrong, it just means the tab is open but nothing is
focused yet.

Staff actually _watching_ a row show up separately, as small colored circles
(one per watching staff member, colored by that staff socket's assigned
color) next to the timestamp — that's a different element from the status
dot above.

While the patient still has a field focused (before submitting), the row
shows the blue dot:

![Staff tracker — blue dot while a field is focused](../assets/preview/desktop-03b-staff-tracker-in-progress.png)

Once they submit, the same dot turns green permanently:

![Staff tracker — queue and live form](../assets/preview/desktop-05-staff-tracker-queue.png)

Notes on this view:

- Selecting a queue row loads that registration at `/registration/tracker/<id>`.
  With no row selected, the tracker auto-selects the first one in the queue.
- If a patient is actively typing, staff see the same field-level validation
  errors the patient sees (mirrored from the server, not recomputed locally).
- If a patient requests help, their row flashes and swaps its avatar stack for
  a hand icon for 3 seconds.
- A registration drops out of the queue when the patient's browser tab/socket
  disconnects — the queue reflects who's _currently connected_, not a
  permanent submitted-records list.
- On narrower screens (below the 768px tablet breakpoint) the queue becomes a
  full-screen pane with a "Back to queue" button instead of the two-pane
  layout shown above.

## 5. Call staff for help

Demonstrating the help-request flow needs two patients: one staff is already
watching (from step 4), and a second, unwatched patient who taps **Call staff
for help**. The request is broadcast to every connected staff member, not
just whoever's watching that particular registration — so it shows up in the
queue list even while staff are looking at someone else's form.

| Patient (after tapping the link)                                                                | Staff (queue, while watching someone else)                                                   |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| ![Call staff for help — patient view](../assets/preview/desktop-06-call-staff-help-patient.png) | ![Call staff for help — staff queue](../assets/preview/desktop-07-call-staff-help-queue.png) |

On the patient side the link greys out immediately (5s client + server-side
cooldown). On the staff side the requesting row blinks and swaps its avatar
spot for a white hand icon for 3 seconds, even though the currently-open
registration (highlighted, top of the list) is a different one entirely.

## 6. Mobile

Below the `768px` tablet breakpoint, the same screens collapse to a single
column (captured here at 390×844, an iPhone-sized viewport).

| Home                                                 | Empty form                                                                    | Success                                                                                |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| ![Mobile home](../assets/preview/mobile-01-home.png) | ![Mobile empty form](../assets/preview/mobile-02-registration-form-empty.png) | ![Mobile success overlay](../assets/preview/mobile-04-registration-form-submitted.png) |

The staff tracker swaps its two-pane layout for one pane at a time: the
selected registration's form by default, with a fixed **Back to queue**
button that slides the queue list in over it.

| Form (default)                                                           | Queue (via "Back to queue")                                                |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| ![Mobile staff form](../assets/preview/mobile-05-staff-tracker-form.png) | ![Mobile staff queue](../assets/preview/mobile-06-staff-tracker-queue.png) |

Same blue-while-focused → green-once-submitted status dot as step 4, at
mobile width (queue pane, before this patient submitted):

![Mobile staff tracker — blue dot while a field is focused](../assets/preview/mobile-03b-staff-tracker-in-progress.png)

Same call-staff-for-help flow as step 5, at mobile width:

| Patient (after tapping the link)                                                                 | Staff (queue)                                                                                      |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| ![Mobile call staff for help — patient](../assets/preview/mobile-07-call-staff-help-patient.png) | ![Mobile call staff for help — staff queue](../assets/preview/mobile-08-call-staff-help-queue.png) |

## Reference

- Client: Next.js app in `realtime-registration-client/`, ports `3000`.
- Server: Express + Socket.IO in `realtime-registration-server/`, port `8000`
  (`/patient` and `/staff` namespaces).
- Feature code: `features/patient`, `features/staff`, `features/registration`
  (shared form/UI). See `documents/architecture.md` in this repo for
  implementation details.
