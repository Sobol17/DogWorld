# Expo configuration

Applies to `app.config.ts`, `eas.json`, `package.json`, `plugins/**`, `modules/**`, `src/app/**`, `src/core/config/**`, `metro.config.*`, and `babel.config.*`.

- Use Continuous Native Generation. Keep build inputs in app config, idempotent config plugins and local Expo Modules. Exclude generated `ios/` and `android/` from Git.
- Install SDK dependencies with `pnpm expo install`. From `apps/mobile`, run `pnpm expo install --check` and `pnpm dlx expo-doctor@latest` when they change.
- Validate configuration with Zod in one module. Read public variables through literal `process.env.EXPO_PUBLIC_*` references. Treat all bundle values as public.
- Reuse SDK capabilities and check New Architecture support for other packages. Document significant new dependencies in [tech.md](../../../../tech.md#2-стек-и-архитектура).
