# TypeScript and component code

Applies to `src/**` and `modules/**/*.ts`.

- Use named exports except default exports required by Expo Router. Public barrels belong at approved feature, entity, or module boundaries.
- Name hooks `use*`; call hooks only in components and other hooks. Keep every hook focused and return named values when returning several values.
- Render purely. Put effects caused by an interaction in the event handler; use effects to synchronize with external systems and clean up listeners, timers, and subscriptions.
- Accept `unknown` at external boundaries and narrow or parse it. Use strict typing. Avoid `any`, unsafe assertions, non-null assertions, and suppression comments.
- Keep domain transformations pure. Pass time and IDs as inputs when relevant.
- Use `consts/` for reusable keys, limits, timings and lookup tables. Keep user-facing copy close to its component.
- Handle, propagate, or report errors through the appropriate boundary with sensitive values removed.
