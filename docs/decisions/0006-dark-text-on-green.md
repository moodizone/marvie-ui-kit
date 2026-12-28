# 0006 Text on green is dark, not white as in the design

Date: 2026-12-28 · Status: accepted

## Context

The design has white text on its green buttons. That is a contrast of about 1.9:1, and 4.5:1 is the accepted minimum for
normal text.

## Options

1. **Follow the design.**
2. **A darker green:** readable with white, but it changes the colour the whole design is known for.
3. **Dark text on the same green:** about 6.5:1.

## Decision

Option 3. Buttons are the most used thing in the kit, so they have to be readable.

## Consequences

- Buttons look slightly different from the design. `--color-primary-foreground` brings white back in one line.
- The other weak pairs still follow the design. They are in the [roadmap](../roadmap.md).
