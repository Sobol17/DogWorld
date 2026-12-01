# DogWorld mobile

The Expo bootstrap is available for future native work. Resume native screens and store releases when the owner reopens this track after the [Telegram Mini App pilot](../../.scratch/telegram-mini-app/spec.md).

Apply the [root instructions](../../AGENTS.md). Before editing, select the contract and check in the [reading map](docs/tech/README.md). Apply the matching [guardrails](.agents/guardrails.md) throughout design, implementation, and review.

## Architecture

- Keep routes in `src/app/` and screen implementation in `src/features/`.
- Keep imports directed down `app → features → entities → core → shared`.
- Import another feature through its public entry point when [tech.md](../../tech.md) lists the dependency.
- Use feature-local models until a second feature needs the entity.
- Route typed Hono RPC through the shared Ky transport and parse consumed responses into app models.
- Keep server state in TanStack Query and form state in react-hook-form.
- Apply Unistyles theme tokens and variants through shared UI primitives.

## Commands and verification

The [command table](../../tech.md#9-проверки) describes the planned scripts. Metro starts with `pnpm start` from this app once scaffolded. Install Expo SDK dependencies with `pnpm expo install`.

Use [dogworld-mobile-verify](.agents/skills/dogworld-mobile-verify/SKILL.md) before handoff. Reproduce and verify UI, gestures, or native regressions on the affected platform. Assess native compatibility before promising availability through OTA.

## Rules by path

Read every matching rule before editing. Apply additional rules by task when a change affects an adjacent contract.

| Editing | Read |
|---|---|
| `src/**`, `modules/**/*.ts` | [Code](.agents/rules/code.md) |
| `src/**/*.tsx`, `src/shared/ui/**` | [React Native](.agents/rules/react-native.md) |
| `src/features/**` | [Features](.agents/rules/features.md) |
| `src/entities/**` | [Entities](.agents/rules/entities.md) |
| `src/core/api/**`, `src/**/api/**` | [API](.agents/rules/api.md) |
| `src/**/ui/**`, `src/shared/theme/**` | [UI](.agents/rules/ui.md) |
| `src/app/**`, `src/core/links/**` | [Routes](.agents/rules/routes.md) |
| `app.config.ts`, `eas.json`, `package.json`, `plugins/**`, `modules/**`, `src/app/**`, `src/core/config/**`, `metro.config.*`, `babel.config.*` | [Expo](.agents/rules/expo.md) |
| `app.config.ts`, `eas.json`, `plugins/**`, `modules/**`, `package.json` or workspace lockfile when native dependencies change | [Native](.agents/rules/native.md) |
| `**/*.test.ts`, `**/*.test.tsx`, `src/test/**`, `.maestro/**` | [Tests](.agents/rules/tests.md) |
