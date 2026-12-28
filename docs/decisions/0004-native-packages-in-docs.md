# 0004 Native packages are named in `docs`, not in `dependencies`

Date: 2026-12-27 · Status: accepted

## Context

Each Expo SDK works with certain versions of native packages, such as Reanimated. `npx expo install` picks the right one.
The shadcn command calls it with an extra `--`, and Expo then takes the newest version: Reanimated went from 4.7.1 to
4.9.0 in a test, which SDK 58 does not support.

## Options

1. **List them in `dependencies`** and tell people to repair the versions afterwards.
2. **Leave them out**, and put the right command in the item's `docs`, which the shadcn command prints.

## Decision

Option 2.

## Consequences

- With only the shadcn command, people have to run one more line. `npx marvie-ui-kit add` reads that line and runs it
  for them, so its form, `npx expo install a b`, matters.
- ARC-04, checked.
- If the shadcn command is fixed, this can be undone.
