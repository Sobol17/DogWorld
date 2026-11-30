# UI and styling

Applies to `src/**/ui/**` and `src/shared/theme/**`.

- Follow the agreed design. Define styles with `StyleSheet.create((theme) => ...)` from `react-native-unistyles`. Read colors and typography from theme tokens and use Unistyles `variants` for component variations.
- Keep reusable styles in shared primitives and preserve the existing UX outside the task.
- Use shared components for text, buttons, input, safe areas and overlays. Set accessible names and roles for icon-only controls.
- Cover loading, success, empty and error with retry where applicable. Preserve input on failure and prevent duplicate submits while a mutation is pending.
- Test scoped UI with the keyboard and target platform navigation. Respect reduced motion and readable text sizing.
