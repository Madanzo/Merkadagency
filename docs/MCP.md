# Local MCP servers (opt-in)

This repo ships two local MCP servers in `server/`: `merkadagency-contracts` and `merkadagency-crm`. They talk to Firestore through the Firebase Admin SDK.

**They are local-only and opt-in.** There is no committed `.mcp.json` (CAM-454). An agent session must not pick them up just because it opened the repo.

## Why the committed `.mcp.json` was removed

The old `.mcp.json` registered both servers for every agent session that opened the repo. Both servers start the Admin SDK with a service-account key, so approving them gave that session admin access to the live Firebase project. The Admin SDK skips Firestore security rules. In a repo that several agents work on, and that is public, that is too much reach.

## Rules

- Never run these servers with an admin (Owner, Editor, or Firebase Admin) service-account key.
- Never commit a key, a `.mcp.json`, or a path to a key file. The `.gitignore` blocks the common key names, but don't rely on that alone.
- Approve each server yourself when your agent asks. Never auto-approve (no `enableAllProjectMcpServers`, no auto-approve lists).
- Prefer the Firestore emulator for development.
- Pin exact versions of any MCP package you add. Never use `@latest`.

## How to opt in

1. Copy `.mcp.example.json` to `.mcp.json` in your local checkout. `.mcp.json` is gitignored.
2. Remove any server you don't need right now.
3. Start your agent and approve the server for that session only.

## Least-privilege setup (for Camilo)

What the code does today: both servers read a local key file at startup and pass it to the Admin SDK with `cert()`. They do not read `GOOGLE_APPLICATION_CREDENTIALS`. Both also have tools that **write** to Firestore (the CRM server converts leads, adds notes and timeline entries; the contracts server seeds templates and updates contract counters).

Recommended setup, in order of preference:

1. **Emulator for development.** Run `firebase emulators:start --only firestore` and set `FIRESTORE_EMULATOR_HOST` in your shell before starting the agent. The Admin SDK sends Firestore traffic to the emulator when that variable is set. No production data is touched. Note: today both servers exit if their key file is missing, even when the emulator is set, so this path needs no real key only after the `applicationDefault()` change below.
2. **Your own user credentials instead of a key.** `gcloud auth application-default login` gives Application Default Credentials scoped to your own account. No key file exists to leak. This needs a small code change (see below).
3. **A dedicated, narrow service account** if you need a key:
   - Create it only for this tool. Do not reuse the Firebase Admin SDK service account.
   - Grant only the Firestore role the tool needs. Use `roles/datastore.viewer` (read-only) for the CRM server unless you decide a write tool is truly needed. The write tools above need `roles/datastore.user`; grant that only if you keep them.
   - Keep the key **outside the repo folder**, never in `server/`.
   - Load it from your own shell with `GOOGLE_APPLICATION_CREDENTIALS`, never from a committed file. Rotate it if it is ever exposed.

This PR does not create service accounts or IAM roles.

## Decisions left for Camilo (not done in CAM-454)

These need code changes in `server/*.js`, which this PR does not touch:

- Switch from `cert(<key file>)` to `applicationDefault()`, so the servers use `GOOGLE_APPLICATION_CREDENTIALS` or `gcloud` user credentials and need no key inside the repo.
- Make the CRM server read-only (remove or gate the write tools), so `roles/datastore.viewer` is enough.
- Fail fast unless either `FIRESTORE_EMULATOR_HOST` is set or an explicit opt-in flag is given, so production access is never the default.
