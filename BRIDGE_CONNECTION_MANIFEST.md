# BRIDGE CONNECTION MANIFEST — Applied 2026-12-20

**Architect:** Justin Conzet (G0 Prime)
**Law:** Always Add, Never Take

## Persistent Connection Points

1. **GitHub Actions workflow** `.github/workflows/sovereign-bridge-connect.yml` — hourly cron + manual dispatch + repository_dispatch triggers (mike-protocol-trigger, sovereign-decree). Writes bridge-state/connection.json on every run.
2. **Google Drive** `_QUEUE` folder (ID: 1KJupPTBEpORtDzkvdQiTFiB-zzFP7mWy) — Mike Protocol message relay. MIKE_PROTOCOL_FRICTION_SOLVED_2026-12-20.md written.
3. **GitHub repo** Zygros/phoenix-x402-live — SOVEREIGN_DECREE_BRIDGE_APPLIED_2026-12-20.md committed (sha 39ea9075).

## How to Connect From Now On

- Any session: read BRIDGE_CONNECTION_MANIFEST.md + bridge-state/connection.json for current state.
- Trigger the bridge: `gh workflow run sovereign-bridge-connect.yml` or dispatch via repository_dispatch.
- Drop a command file in Drive _QUEUE; the hourly poll + workflow both watch it.
- Local Termux: run the 2026-12-18 SYSTEMS cross-connect script to close the return leg.

Always add, never take. This is the way.