# Realtime Registration (client)

**Live demo:** [realtime-registration-client-production.up.railway.app](https://realtime-registration-client-production.up.railway.app)

A patient registration form that staff can watch fill out live. Two screens,
one shared form:

- **Patient** (`/registration/form`) — fills in personal details; every
  field edit and focus change streams to the server as they type.
- **Staff** (`/registration/tracker`) — sees a queue of in-progress
  registrations and a live, read-only view of whichever one is selected,
  including which field the patient currently has focused.
- Realtime sync happens over socket.io, not polling — see
  [`documents/architecture.md`](documents/architecture.md) for the data flow
  and [`documents/structure.md`](documents/structure.md) for what each folder
  does.
- Talks to the companion `realtime-registration-server` project (Express +
  Socket.IO + SQLite) — this app has no backend of its own.

## Prerequisites

- Node.js 20+
- pnpm (`corepack enable` or `npm i -g pnpm`)
- The `realtime-registration-server` project running alongside this one —
  see its README for setup. Without it, both screens will load but nothing
  will sync.

## Getting Started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy the env example and adjust if needed:

   ```bash
   cp .env.example .env
   ```

   | Variable                 | Description                                       | Default                 |
   | ------------------------ | ------------------------------------------------- | ----------------------- |
   | `NEXT_PUBLIC_SERVER_URL` | URL of the running `realtime-registration-server` | `http://localhost:8000` |

3. Start the server project (in its own directory) so the socket connection
   has something to talk to.

4. Run the dev server:

   ```bash
   pnpm dev
   ```

5. Open the two screens in separate tabs:
   - Patient: [http://localhost:3000/registration/form](http://localhost:3000/registration/form)
   - Staff: [http://localhost:3000/registration/tracker](http://localhost:3000/registration/tracker)

## Documents

- Structure: [documents/structure.md](documents/structure.md)
- Architecture: [documents/architecture.md](documents/architecture.md)
- Requirements: [documents/requirements.md](documents/requirements.md)
- UI concept: [documents/design.md](documents/design.md)
- User manual: [documents/user-manual.md](documents/user-manual.md)

## Learn More

This project is built with [Next.js](https://nextjs.org) — see the
[Next.js Documentation](https://nextjs.org/docs) for framework-level features
and APIs.
