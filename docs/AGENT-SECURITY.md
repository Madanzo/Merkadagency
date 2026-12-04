# Agent security baseline (CAM-451 / CAM-454)

This repo is public and is worked by several AI coding agents (Claude Code, Codex, Antigravity). This page lists the guardrails in the repo and the setup each person does on their own machine. The short version is in `AGENTS.md` under "Security guardrails (CAM-451)".

## Files in the repo

| File | What it does |
|---|---|
| `.claude/settings.json` | Claude Code project settings. Denies reading or editing env files, keys, and service-account JSON; denies `printenv`/`env`, `firebase deploy`, force-push, and `rm -rf`. Turns off bypassPermissions mode. Sets no default mode and enables no MCP servers. |
| `.codex/config.toml` | Codex project config: `approval_policy = "on-request"`, `sandbox_mode = "workspace-write"`, no network in the sandbox. Codex reads it only for a trusted project. File deny-globs are not set (see the comment in the file and openai/codex#22179). |
| `.agents/rules/security.md` | Antigravity workspace rule, `trigger: always_on`. Same bullets as AGENTS.md. |
| `.mcp.example.json` | Opt-in template for the two local MCP servers. Copy to `.mcp.json` (gitignored) only if you need them. See `docs/MCP.md`. |
| `.gitignore` | Ignores `.env.*` (except `.env.example`), `*.pem`, `*.key`, `*.p12`, service-account and `serviceAccountKey*.json` files, `.claude/settings.local.json`, and `.mcp.json`. |
| `.pre-commit-config.yaml` | gitleaks v8.30.1 hook: blocks commits that contain secrets. |
| `.github/workflows/secret-scan.yml` | "Secret scan" workflow, job `gitleaks`. Scans the new commits of each pull request and push to main. A manual run scans the full history. |
| `.github/dependabot.yml` | Weekly (Monday) dependency PRs for npm in `/`, `/functions`, `/server` and for GitHub Actions, at most 3 open each, minor and patch grouped. |

## Firebase

- Agents use the Firebase emulators. Agents never deploy, in any form.
- `.firebaserc` is unchanged. Releases name the project explicitly with `--project`, and only Camilo deploys (see AGENTS.md).
- MCP servers that use the Admin SDK are opt-in and must not use an admin key. See `docs/MCP.md`.

## Per-tool setup (each person, on their own machine)

### Claude Code

- Use the default permission mode. Never `bypassPermissions` or `--dangerously-skip-permissions`.
- Keep personal overrides in `.claude/settings.local.json` (gitignored). Don't add allow rules that undo the project deny list.

### Codex

- Mark the project as trusted only after reading `.codex/config.toml`, so the config applies.
- Never run with `--yolo` / `--dangerously-bypass-approvals-and-sandbox`.

### Antigravity

- Security preset: **Default** or **Request Review**. Never Turbo. When asked, choose "allow this time", not "always allow".
- Add this user-level deny list:

  ```
  read_file(.env)
  read_file(.env.local)
  write_file(.env)
  command(sudo)
  command(rm -rf)
  command(regex:firebase deploy.*)
  ```

## gitleaks pre-commit setup (Mac)

```bash
brew install pre-commit gitleaks
```

```bash
pre-commit install
```

Run it on demand with `pre-commit run gitleaks --all-files`. If it flags something that is truly not a secret, raise it in the PR. Any allowlist entry goes in `.gitleaks.toml`, scoped to one path and one rule, with a reason. Never allowlist a real secret: rotate it instead.

## Known findings in old history

A full-history scan (manual run of "Secret scan") currently reports findings that are not secrets:

- `generic-api-key` on public Firebase Storage media download URLs (`…?alt=media&token=…`) in `src/` pages and layout components.
- `gcp-api-key` on the Firebase web API key in `src/lib/firebase.ts`. Firebase web API keys are public identifiers, not credentials; access is controlled by security rules and API key restrictions.

Pull request and push scans only look at new commits, so these don't affect them. A change that adds a new line of either kind will be flagged; at that point add a narrowly scoped `.gitleaks.toml` (`[extend] useDefault = true`, allowlist by path + rule) as described above.

## Branch protection

Branch protection is a GitHub setting; agents don't change it. When Camilo updates it for `main`, the required status checks are:

- `gitleaks` (Secret scan)
- `static-site` (Informational website checks)
