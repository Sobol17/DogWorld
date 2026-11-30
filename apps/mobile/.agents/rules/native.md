# Native behavior and runtime

Applies to `app.config.ts`, `eas.json`, `plugins/**`, `modules/**`, and dependency or lockfile changes with native impact.

- Use a config plugin or local Expo Module for custom native code. Expose the typed interface through a testable adapter in `src/core/`.
- Compare native build inputs and fingerprint with the task's actual base. Check external signing and EAS settings separately when they change.
- Use a new installed build for a changed native contract. Verify behavior on the affected platforms and use physical hardware if the capability requires it.
- For any OTA follow the [release contract](../../../../tech.md#8-окружения-и-релиз) and check the update on a compatible installed build. Publish builds or updates only with owner authorization.
