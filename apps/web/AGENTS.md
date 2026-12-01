# DogWorld management web

This area belongs to shelter operators. For the visitor-facing pilot, use the [Telegram Mini App instructions](../mini-app/AGENTS.md).

Apply the [root instructions](../../AGENTS.md) and [client and environment contracts](../../tech.md#7-клиенты).

- Use Next.js App Router under `src/app/`. Keep feature logic under `src/features/`.
- Prefer Server Components for rendering that requires no browser state. Mark narrow interactive boundaries as Client Components.
- Read and mutate data through `hc<AppType>`. Browser requests use the same-origin `/api` proxy. Server calls forward the incoming session cookie only to the trusted API.
- Keep operator sessions in Better Auth cookies. API authorization decides which operations and records each operator may access.
- Use Tailwind and shadcn/ui primitives. Keep forms in react-hook-form and validation in Zod. Preserve input on failure and prevent duplicate submission.
- Use Playwright for operator flows. Confirm the matching direct API call is rejected without permission.
