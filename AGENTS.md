# DogWorld

Start with [PROJECT_MAP.md](PROJECT_MAP.md). Before editing, read the task, [workflow](docs/agents/workflow.md), [guardrails](.agents/guardrails.md), and the affected contracts in [tech.md](tech.md).

Build the first visitor-facing experience as the [Telegram Mini App pilot](.scratch/telegram-mini-app/spec.md). React Native screens, the 13 native tickets and store releases are deferred until the owner reviews the pilot and resumes native development.

## Scoped instructions

| Area | Read before editing |
|---|---|
| `apps/mini-app/**` | [Visitor-facing Telegram Mini App instructions](apps/mini-app/AGENTS.md) |
| `apps/mobile/**` | [Mobile instructions](apps/mobile/AGENTS.md) and their matching path rules |
| `apps/web/**` | [Management web instructions](apps/web/AGENTS.md) |
| `apps/api/**` | [API instructions](apps/api/AGENTS.md) |
| `packages/db/**` | [Database instructions](packages/db/AGENTS.md) |
| `packages/shared/**` | [Shared contracts instructions](packages/shared/AGENTS.md) |
| Root config, CI, tools, `.agents/**`, or `.codex/**` | [Workspace rules](.agents/rules/workspace.md) |

## Engineering rules

- Keep business rules and authorization in the API. Validate external inputs at the boundary.
- Keep credentials and private data out of Git, client bundles, fixtures, and logs.
- When a decision exceeds the agreed contract, report `CONTRACT GAP` and continue independent work.
- Update an agreed contract and its implementation in the same task.
- Use the [verification skill](.agents/skills/dogworld-verify/SKILL.md) and report local checks, CI, devices, and owner acceptance with actual results.
- Use the [Git conventions](tech.md#git). Write code, comments, commit subjects and PR titles in English. Write PR descriptions and replies to the owner in Russian.
- Publish deployments, builds, or OTA updates only when the owner asks.

## Agent skills

### Issue tracker

Track DogWorld specs and tickets as local Markdown files under `.scratch/`. See `docs/agents/issue-tracker.md` before publishing or fetching work.

### Triage labels

Use the standard triage roles in each ticket’s `Status:` field. See `docs/agents/triage-labels.md` before assigning a triage status.

### Domain docs

DogWorld uses a single domain context. See `docs/agents/domain.md` before exploring the project or proposing domain changes.
