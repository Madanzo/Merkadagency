# MCP servers — MerkadAgency

This repo commits a secret-free, project-scoped MCP configuration (CAM-422) for Claude Code (`.mcp.json`), Codex (`.codex/config.toml`), and Antigravity (`.agents/mcp_config.json`), while keeping the two local Firestore Admin SDK servers in `server/` opt-in and excluded from committed configs (CAM-454).

## Project-scoped MCP servers (CAM-422)

| Server | Claude Code / Codex key | Antigravity key | Target |
|---|---|---|---|
| Firebase CLI MCP | `firebase` | `firebase-mcp-server` | `npx -y firebase-tools@15.38.1 mcp` |
| Context7 | `context7` | `context7` | `https://mcp.context7.com/mcp/oauth` |
| Cloudflare | `cloudflare` | `cloudflare-api` | `https://mcp.cloudflare.com/mcp` |
| GitHub (read-only) | `github` | `github` | `https://api.githubcopilot.com/mcp/` (`X-MCP-Toolsets: repos,issues,pull_requests,actions`, `X-MCP-Readonly: true`) |
| Playwright (isolated) | `playwright` | `playwright` | `npx -y @playwright/mcp@0.0.86 --isolated` |

### Usage rules

- **No secrets in config or git:** Authenticate interactively via OAuth where supported. `CONTEXT7_API_KEY` and `CLOUDFLARE_API_TOKEN` are documented here for reference only—never commit tokens, keys, or secret headers into `.mcp.json`, `.codex/config.toml`, or `.agents/mcp_config.json`.
- **Cloudflare DNS is ask-before-run:** Never create, edit, or delete Cloudflare DNS records or account settings without explicit approval from Camilo.
- **Firebase never deploys to production from this MCP:** Use Firebase MCP only for emulators and read-only inspection. Hosting and backend deploys remain Camilo-only from his Mac CLI.
- **GitHub is read-only:** Keep `X-MCP-Readonly: true` and the narrow toolset list (`repos,issues,pull_requests,actions`).
- **No Filesystem MCP:** Do not add a Filesystem MCP server; agents already have built-in scoped workspace tools with deny lists (`.claude/settings.json`, `AGENTS.md`).
- **Playwright isolated profile:** Always run Playwright MCP with `--isolated` so browser state, cookies, and sessions are discarded after each session.
- **Exact version pins and per-session approval:** Pin every `npx` MCP package to an exact version (never `@latest`). Never enable auto-approve (`enableAllProjectMcpServers` stays unset).

---

## Local MCP servers (opt-in, CAM-454)

This repo also ships two local MCP servers in `server/`: `merkadagency-contracts` and `merkadagency-crm`. They talk to Firestore through the Firebase Admin SDK.

**They are local-only and opt-in.** They are intentionally excluded from the committed `.mcp.json` (CAM-454) and documented only in `.mcp.example.json`. An agent session must not pick them up just because it opened the repo.

### Why the local Admin SDK servers were removed from `.mcp.json`

The old `.mcp.json` registered both servers for every agent session that opened the repo. Both servers start the Admin SDK with a service-account key, so approving them gave that session admin access to the live Firebase project. The Admin SDK skips Firestore security rules. In a repo that several agents work on, and that is public, that is too much reach.

### Rules (local Admin SDK servers)

- Never run these servers with an admin (Owner, Editor, or Firebase Admin) service-account key.
- Never commit a key, a path to a key file, or local Admin SDK server entries into `.mcp.json`. The `.gitignore` blocks the common key names, but don't rely on that alone.
- Approve each server yourself when your agent asks. Never auto-approve (no `enableAllProjectMcpServers`, no auto-approve lists).
- Prefer the Firestore emulator for development.
- Pin exact versions of any MCP package you add. Never use `@latest`.

### How to opt in

1. Reference `.mcp.example.json` and add only the server you need to your local user MCP config (do not commit local Admin SDK entries into the tracked `.mcp.json`).
2. Start your agent and approve the server for that session only.

### Least-privilege setup (for Camilo)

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

### Decisions left for Camilo (not done in CAM-454)

These need code changes in `server/*.js`, which this PR does not touch:

- Switch from `cert(<key file>)` to `applicationDefault()`, so the servers use `GOOGLE_APPLICATION_CREDENTIALS` or `gcloud` user credentials and need no key inside the repo.
- Make the CRM server read-only (remove or gate the write tools), so `roles/datastore.viewer` is enough.
- Fail fast unless either `FIRESTORE_EMULATOR_HOST` is set or an explicit opt-in flag is given, so production access is never the default.
