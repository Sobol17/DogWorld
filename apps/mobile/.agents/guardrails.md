# Mobile guardrails

Select the applicable groups before designing or editing. Carry their checks into the plan, review, and handoff.

| ID | Contract and source | Evidence and limit |
|---|---|---|
| GR-ARCH | [Layers and ownership](../../../tech.md#2-стек-и-архитектура), [feature rules](rules/features.md) | Import check and diff review. Imports alone cannot prove placement or purity |
| GR-API | [API contract](../../../tech.md#4-api), [API rules](rules/api.md) | Request and fixture tests. Fixtures cover known shapes; a live contract needs independent evidence |
| GR-STATE | [API rules](rules/api.md) for cache, session and mutations | Exercise relevant stale responses, double submits, and rollback. A happy path leaves races unverified |
| GR-UI | [UI](rules/ui.md), [navigation](../docs/tech/navigation.md) | Screen states, platform E2E and owner review. Static checks leave rendering and gestures unverified |
| GR-NATIVE | [Native rules](rules/native.md), [release contract](../../../tech.md#8-окружения-и-релиз) | SDK checks, fingerprint comparison and installed build scenarios. Fingerprints establish compatibility, device tests establish behavior |
| GR-QUALITY | [Mobile testing](../docs/tech/testing.md) and [verification](skills/dogworld-mobile-verify/SKILL.md) | Report local tests, final-SHA CI, platform checks and manual acceptance from their respective evidence |
| GR-SAFETY | [Security](../../../tech.md#6-безопасность-аутентификация-и-права), [root guardrails](../../../.agents/guardrails.md) | Inspect final diff and fixtures. Confirm relevant server access failures with tests |
