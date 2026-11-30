# DogWorld workspace guardrails

Apply the relevant groups in design, implementation, review and verification.

| ID | Contract | Evidence |
|---|---|---|
| GR-ARCH | Each app owns its behavior; the API owns domain rules and authorization; shared code is platform-neutral | Review module boundaries and run applicable import checks |
| GR-API | External inputs are validated and access is enforced for operations and records | Request and authorization tests against test PostgreSQL; review contract changes |
| GR-NATIVE | Runtime compatibility and release authorization follow [tech.md](../tech.md#8-окружения-и-релиз) | Compare native inputs and use installed builds on the affected platforms |
| GR-QUALITY | The [project gate](skills/dogworld-verify/SKILL.md) preserves existing assertions and checks the final diff | Report local results, final-SHA CI, device evidence, and owner acceptance |
| GR-SAFETY | Credentials, real user data and generated native projects stay out of Git; preserve other sessions' edits | Inspect the diff, staged paths and fixtures |

For mobile, apply its [full guardrail map](../apps/mobile/.agents/guardrails.md) for state, UI and platform behavior.
