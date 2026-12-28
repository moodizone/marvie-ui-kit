# 0007 A small npm command on top of the shadcn command

Date: 2026-12-28 · Status: accepted

## Context

Setting up an app by hand takes three config files and two install commands. Most people stop before the first button.

## Options

1. **Only document it.**
2. **Our own installer:** full control, but it would repeat what the shadcn command already does well.
3. **A thin command** that creates the missing files, then runs the shadcn command and `expo install`.

## Decision

Option 3, published on npm as `marvie-ui-kit`.

## Consequences

- `npx marvie-ui-kit init` and `add button` are enough.
- The manual way stays in the README, and a test keeps both the same.
- The command has no dependencies and reads the list of components from the website, so it rarely needs a release.
