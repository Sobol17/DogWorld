# HTTP, parsing and state

Applies to `src/core/api/**`, `src/**/api/**`, and changes to remote state or session handling.

- Place the typed `hc<AppType>` client and its Ky-backed `fetch` adapter in `src/core/api/`. Forward the abort signal and preserve error responses for centralized session and domain error handling. Use the confirmed payload and error contract in [tech.md](../../../../tech.md#4-api).
- Assemble payloads in the feature API. Parse consumed response data with Zod into a model. A documented status-only mutation can return `void`. Keep DTOs within `api/`.
- Preserve agreed defaults, coercions, omitted keys and `null` semantics. Use `big.js` for agreed money or fractional quantity calculations.
- Build queries and mutations with `queryOptions()` and `mutationOptions()`. Include every result-affecting input in the key and pass the query abort signal.
- Roll back optimistic updates on failure. Retry writes only where idempotency is documented. Keep server state in Query and clear private caches on session teardown from `src/core/session/`. Use Zustand only for client state documented to outlive a screen.
- If mobile sign-in is enabled, read Better Auth's SecureStore-backed session cookie only for requests to the trusted API.
