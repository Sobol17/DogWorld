# Navigation

Applies to `src/app/**`, `src/core/links/**`, and changes to public links or route access.

- Keep route files to screen composition and navigation options. Use typed routes and centralized link builders.
- Pass IDs, then load a screen with an empty stack. Keep object payloads out of route params.
- Take paths and access rules from [navigation.md](../../docs/tech/navigation.md). Update the document alongside agreed route changes and preserve supported deep links.
- Centralize session guards and redirect validation. Allowlist external schemes and destinations. The API verifies protected operations and records.
- Place tests outside the Expo Router file tree.
