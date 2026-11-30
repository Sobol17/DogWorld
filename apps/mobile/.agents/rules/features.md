# Features

Applies to `src/features/**` and work that changes a feature boundary.

- Create only the folders the feature needs: `model/`, `consts/`, `api/`, `ui/`, and an `index.ts` for its public API.
- Keep form state, request payloads and single-consumer entities inside their feature. Keep model rules pure and keep I/O at the API boundary.
- Use relative imports inside a feature and `@/` across layers. Approved cross-feature dependencies enter through a public `index.ts` and are recorded in [tech.md](../../../../tech.md#2-стек-и-архитектура).
- Read data through query and mutation hooks. Keep transport payloads outside the UI and server data in Query.
- Promote domain-free primitives to shared when reused. Move a shared domain entity according to the [entity rules](entities.md).
