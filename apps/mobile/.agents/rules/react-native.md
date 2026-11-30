# React Native components

Applies to `src/**/*.tsx` and `src/shared/ui/**`, especially lists, input and gestures.

- Use shared pressable and text primitives. Give icon-only controls accessibility labels and at least 44 × 44 logical units of touch area, using hit slop where needed.
- Use `FlatList` for long or paginated lists, `ScrollView` for short bounded content. Use stable IDs and named row components. Avoid same-axis nesting of a virtual list inside a scroll view.
- Resolve safe areas, keyboard behavior and responsive dimensions through shared primitives and reactive dimensions. Verify that submit controls remain reachable.
- Use `react-native-safe-area-context` for insets, `react-native-keyboard-controller` for keyboard handling and `expo-image` for image primitives.
- Use Reanimated, Worklets and Gesture Handler for animation and gestures. Use the shared sheet primitive backed by `@gorhom/bottom-sheet` for bottom panels.
- Render raw text inside a text primitive. Use explicit boolean expressions for conditional rendering.
- Keep work off the JavaScript hot path during scrolling and gestures. Respect reduced motion.
- Isolate platform differences in adapters or platform files. Verify Android Back and iOS navigation gestures where applicable.
