# Shared entities

Applies to `src/entities/**` and the introduction of a second feature consumer.

- Move an entity here when multiple features use it. Record its consumers in [tech.md](../../../../tech.md#2-стек-и-архитектура).
- Export entity types and pure functions from the public entry point. Keep HTTP calls, React, stores and feature imports out.
- Place a shared parser in the entity API only when several features consume the same shape. Compose reusable schemas and keep DTOs at their API boundary.
- Test observable domain invariants and fixture-to-entity parsing. Use the agreed decimal units and rounding for any monetary values.
