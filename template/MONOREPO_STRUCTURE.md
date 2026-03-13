# Monorepo Structure

```text
__PROJECT_SLUG__/
├─ .agents/
├─ .codex/
├─ .github/
├─ apps/
│  ├─ api/
│  ├─ web/
│  ├─ worker-node/
│  └─ admin-cli/
├─ services/
│  ├─ scheduler/
│  ├─ approvals/
│  ├─ verification/
│  ├─ reduction/
│  ├─ reliability/
│  ├─ simulation/
│  ├─ pricing/
│  ├─ ledger/
│  └─ notifications/
├─ pkg/
├─ integrations/
├─ docs/
├─ deploy/
├─ migrations/
├─ scripts/
└─ test/
```

## Dependency Rules

- `apps -> services/pkg/integrations`
- `services -> pkg/integrations`
- `integrations -> pkg`
- `pkg -> pkg only`

Disallow:
- service-to-service direct imports
- frontend direct DB access
- undocumented architecture drift
