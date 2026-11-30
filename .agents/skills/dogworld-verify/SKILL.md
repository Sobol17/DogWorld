---
name: dogworld-verify
description: Verify the final DogWorld diff and record local, CI, device, and acceptance evidence before handoff.
---

# Verify DogWorld

Inputs are the task, applicable [guardrails](../../guardrails.md), and final diff. Use [tech.md](../../../tech.md#9-проверки) to resolve planned and actual commands.

1. For documentation, check links, instructions and contract consistency. Run `git diff --check` and check new files that are outside its diff.
2. For executable changes after scaffolding, run applicable root and package checks. The planned CI gate is `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm deps:check` and `pnpm build`. Check that each script exists before running it. Mark absent tooling as unavailable.
3. For runtime-sensitive mobile work, use [dogworld-mobile-verify](../../../apps/mobile/.agents/skills/dogworld-mobile-verify/SKILL.md). For shared contract changes, run the relevant tests on each side. For hook work, verify script behavior and record observed client activation separately.
4. Compare the diff with both the agreed task and project rules. Fix reproducible failures in scope and rerun affected checks. Record unresolved failures with their source.
5. Report local checks, exact-SHA CI, build/device/E2E, and owner acceptance when relevant. Use passed, failed, not applicable or unverified with a reason. A local result cannot establish a CI or device result.
