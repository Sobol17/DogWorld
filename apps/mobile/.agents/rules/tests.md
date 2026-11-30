# Mobile tests

Applies to `**/*.test.ts`, `**/*.test.tsx`, `src/test/**`, `.maestro/**`, and changes to observable behavior.

- Derive RED/GREEN checks from acceptance criteria. Focus on observable behavior, contract changes and relevant races.
- Use Jest/React Native Testing Library for UI states and model rules. Test a consumed response with synthetic full, empty and conflicting-type fixtures according to its contract.
- Fake transport and native adapters at their public boundaries. Fail on unexpected requests. Keep fixtures free of real user information.
- Check request payloads, duplicate submissions, stale results and optimistic rollback where applicable.
- Run Maestro for affected key flows on an installed build. See [testing.md](../../docs/tech/testing.md) for evidence and platform scenarios.
