# 0003 The theme is a CSS file, not registry variables

Date: 2026-12-27 · Status: accepted

## Context

A shadcn registry has its own fields for theme variables. They are made for the web.

## Options

All four were tried with the real command, and built for Android:

1. **`css` as Uniwind's docs write it:** the command flattens it, and every colour is empty. No error.
2. **`css` with the themes at the top level:** looks right, but the colours are still empty on a phone.
3. **`cssVars`:** phones only get the light colours.
4. **A CSS file, and one `@import` line:** works on phones and in browsers.

## Decision

Option 4.

## Consequences

- People have one file with all their colours, and adding components does not touch it.
- `global.css` has to be next to the `lib` folder, as in Expo's template.
- ARC-03 and ARC-05, both checked.
