# 0002 Styling with Uniwind and Tailwind 4

Date: 2026-12-27 · Status: accepted

## Context

Copied components need styling that people can read and change, that works in Expo Go and in browsers, and that switches
between light and dark.

## Options

1. **React Native's `StyleSheet`:** no dependency, but themes and dark mode have to be built by hand in every app.
2. **NativeWind 4:** well known, on Tailwind 3.
3. **Uniwind:** free under MIT, on Tailwind 4, with themes in CSS as on the web. Younger, with fewer users.

## Decision

Option 3, after building a button and a chart with it first and trying both on a phone in light, dark and right to left.

## Consequences

- Web developers know the class names.
- The kit depends on a young library. If it stops, NativeWind is the way out: the class names mostly stay, and
  `useThemeColors` is one of the few files that import Uniwind.
- Its surprises are in [Platform notes](../platform-notes.md#uniwind).
