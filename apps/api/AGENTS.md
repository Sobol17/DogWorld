# DogWorld API

Apply the [root instructions](../../AGENTS.md) and the relevant [contracts](../../tech.md#4-api).

- Export `AppType` from the final chained Hono router through the documented type-only entry point.
- Keep routes, application services, and integrations in separate modules. Put business rules in services and use Drizzle through `packages/db`.
- Validate route parameters, query, body and relevant headers at the boundary. Verify access to the operation and affected records even if both clients guard the UI.
- Return the domain error envelope from [tech.md](../../tech.md#4-api). Preserve the protocols of Better Auth and webhooks.
- Use transactions and documented idempotency for writes that can be retried or delivered twice.
- Write tests with `app.request()` against test PostgreSQL. Fake remote integrations at their interfaces and exercise expected failures.
- Follow the [verification gate](../../tech.md#9-проверки). Never expose credentials, session details or private record content in logs.
