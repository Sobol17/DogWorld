---
name: dogworld-mobile-verify
description: Verify DogWorld mobile changes on the applicable runtime and platforms before handoff.
---

# Verify DogWorld mobile

Inputs are the task, final diff and its actual Git base. Use [mobile guardrails](../../guardrails.md) and the [general check](../../../../../.agents/skills/dogworld-verify/SKILL.md). Run shared checks once.

1. For Expo or native dependency changes, run `pnpm expo install --check` and `pnpm dlx expo-doctor@latest` from `apps/mobile` once the workspace exists.
2. Compare native fingerprints against the base when relevant. If the base or tooling is unavailable, mark compatibility unverified and explain what would establish it.
3. Run affected [platform and Maestro scenarios](../../../docs/tech/testing.md). Reuse the RED scenario for GREEN. For native changes use an installed build that contains the change.
4. Record target platform, build, scenario and result. Report native rebuild requirement, local tests, CI, E2E and owner acceptance individually. Leave pending hardware or acceptance checks marked as such.

Resolve evidenced failures within the task. Record remaining blockers directly; keep checks and assertions intact.
