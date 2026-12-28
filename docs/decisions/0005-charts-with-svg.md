# 0005 Charts use SVG, Reanimated and our own maths

Date: 2026-12-27 · Status: accepted

## Context

The charts in the design are simple shapes that move once. An older version of the showcase used Skia and d3.

## Options

1. **Skia:** very fast, but a large package, and more work in a browser.
2. **SVG with d3 for the maths:** familiar, but d3's module format broke the test runner.
3. **SVG with our own maths:** about fifty lines for axes and smooth lines.

## Decision

Option 3. Most apps have `react-native-svg` already.

## Consequences

- The shared maths is in `registry/lib/chart.ts`. Its smooth line never rises above the real values.
- It is made for tens of points, not thousands. For those, use another library.
