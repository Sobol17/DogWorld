# DogWorld Telegram Mini App

Read the [pilot spec](../../.scratch/telegram-mini-app/spec.md) for scope, mockups and acceptance. This workspace area owns the visitor-facing Next.js App Router client. The operator console lives in [apps/web](../web/AGENTS.md).

- Use strict TypeScript and Tailwind CSS with the shelter’s design tokens. Use TanStack Query for client-side requests and mutations.
- Read the Telegram WebApp bridge after mounting on the client. Keep routes usable in a local browser preview. In Telegram, coordinate BackButton with navigation and check the available viewport and safe areas.
- Build every screen and state listed in the Pencil coverage table. Run [the final acceptance pass](../../.scratch/telegram-mini-app/issues/11-final-acceptance.md) in the browser and in Telegram on iPhone after the full UI is implemented. Record user observations separately from rendering checks.
- When a feature needs identity, validate Telegram launch data in the API before granting access to a curator’s assigned dogs. Keep bot credentials server-side.
