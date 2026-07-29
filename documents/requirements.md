# Project Requirements — Realtime Patient Registration

## Background

We need a simple realtime patient registration system for the front desk.
A patient fills in their own registration on a tablet/kiosk while a staff
member watches the same registration update live on another screen, without
either side having to hit refresh or save.

Two roles, two screens, one shared record per patient.

## User roles

- **Patient** — fills in their own registration form.
- **Staff** — watches one or more patients' registrations as they're filled
  in, in realtime, but never edits anything themselves.

---

## 1. Landing page

When someone opens the app, they should immediately be asked which role
they are, with no login and no extra steps:

- "Continue as Staff" — for tracking registrations in progress. Make it
  clear staff cannot edit anything from here, only watch.
- "Continue as Patient" — for filling in a new registration. Make it clear
  the patient's typing will be visible to staff as they go.

Nothing needs to be saved or remembered on this page — it's just a fork in
the road.

---

## 2. Patient registration form

**Goal:** a patient walks up, starts typing, and staff can already see it
happening — there is no explicit "start" step.

### Must have

- Form starts automatically — no "begin" step.
- Typing updates live for staff, field by field.
- Show which field the patient is currently on.
- Show a progress bar / completion count.
- Show if staff are watching.
- "Call staff for help" button when no staff are watching yet (can't be
  spammed).
- Can't submit until all required fields are valid.
- On submit: confirm it, lock the form, no editing after.

### Fields required from the patient

| Field                          | Required? | Max length | Notes                                         |
| ------------------------------ | --------- | ---------- | --------------------------------------------- |
| First name                     | Yes       | 64         |                                               |
| Middle name                    | No        | 64         |                                               |
| Last name                      | Yes       | 64         |                                               |
| Date of birth                  | Yes       | 256        |                                               |
| Gender                         | Yes       | 256        | Male / Female                                 |
| Phone number                   | Yes       | 10         | Must be a valid 10-digit number, numbers only |
| Email                          | Yes       | 256        | Must be a properly formatted email address    |
| Address                        | Yes       | 256        |                                               |
| Preferred language             | Yes       | 256        | English / Thai                                |
| Nationality                    | Yes       | 256        | Thai / American                               |
| Emergency contact name         | No        | 128        |                                               |
| Emergency contact relationship | No        | 64         |                                               |

### Validation rules

- Every required field must be filled in before the form can be submitted —
  no exceptions.
- Blank/whitespace-only doesn't count as filled in.
- Phone number must contain exactly 10 digits — reject anything shorter or
  longer, and don't let the patient type letters or symbols into it at all.
- Email must look like a real email address (something@something.tld).
- Validation should happen as the patient types/leaves a field, not only
  when they hit submit — mistakes should be flagged immediately so they can
  fix them before getting to the end.
- The "help" button click should be rate-limited both on the screen the
  patient sees and again on the server, so it can't be abused even if
  someone tampers with the page.

---

## 3. Staff tracking screen

**Goal:** staff can see everyone currently registering, pick one, and watch
it fill in live — read-only, always.

### Must have

- Queue list of all registrations in progress, oldest first.
- Click a patient to watch their form live.
- No selection / patient gone → fall back to the oldest in queue.
- Empty queue → say so, don't show a blank screen.
- Read-only — staff can never edit anything here.
- Show the patient's live field errors and active field.
- Show which staff are watching (per patient, and in the queue list).
- Highlight a patient's row when they call for help.
- Works on mobile — toggle between queue and form.
- Refresh/reconnect shows last-known state, not a blank screen.

### Validation rules

- None are enforced here — staff never input anything on this screen. The
  only "validation" that matters is correctly displaying whatever state the
  patient's own form already computed.

---

## Note on scope

This is a demo project built to showcase realtime sync with Socket.IO
(live form updates, presence, help requests) — not a production-ready
registration system. Several things a real deployment would need are
intentionally out of scope for this demo:

- No login/authentication for either role — anyone with the link can act
  as staff or start a registration.
- No handling of what happens to a registration after submission
  (archiving, export, EMR handoff, etc.) — it just sits there, marked
  submitted.
- No data retention/privacy handling for patient PII (name, DOB, phone,
  email, address) — nothing here is built to a compliance standard.

Flag these if the project moves beyond a demo — they'd all need real
requirements before this touches actual patients.
