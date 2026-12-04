---
trigger: always_on
description: Security guardrails for the public MerkadAgency repo (CAM-451). Applies to every task.
---

# Security guardrails (CAM-451)

- Never read, print, copy, or commit secret files (`.env*`, `*.pem`, `*.key`, service-account / `serviceAccountKey*.json`). This repo is public: anything committed is world-readable. If a task needs a secret value, stop and ask Camilo.
- Keep ask-before-run: Claude Code default mode (never bypassPermissions), Codex on-request + workspace-write (never --yolo), Antigravity Default or Request Review (never Turbo; "allow this time" only).
- MCP: no committed `.mcp.json`; local servers are opt-in from `.mcp.example.json`, never with an admin key; pin exact versions, never @latest; no auto-approve.
- Firebase: agents use the emulators; never deploy.
- Don't mix reading untrusted content with write or deploy actions.
- gitleaks pre-commit + Secret scan CI; never allowlist real secrets.
