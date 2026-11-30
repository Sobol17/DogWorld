# DogWorld shared contracts

Apply the [root instructions](../../AGENTS.md) and the [architecture boundaries](../../tech.md#2-стек-и-архитектура).

- Export platform-neutral schemas and inferred types through explicit public entry points.
- Keep dependencies limited to platform-neutral libraries. Code in this package uses no React, DOM, Node APIs, database access or server runtime imports.
- Store a schema here when multiple packages consume the same contract. Keep transport-specific mappers near the consumer.
- Keep supported client contracts compatible. Document and test intentional changes before publishing.
