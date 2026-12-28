# 0001 Components are copied into apps, not imported from a package

Date: 2026-12-27 · Status: accepted

## Context

The first version of this kit, from 2022, was a normal npm package. Changing how a button looked meant asking the
package for another prop, and an old package on a new React Native stopped working.

## Options

1. **An npm library:** one command to update, but every change goes through its props, and each new React Native needs
   a new release.
2. **Copied source, with the shadcn command and a registry of static files:** people own and edit the code. Hosting is
   free, but updates do not arrive by themselves.

## Decision

Option 2. React developers know it from shadcn/ui, and an app keeps working if this project stops.

## Consequences

- The files must be easy to read, because reading them is how people use them.
- A fix only reaches those who add the component again.
- ARC-01 to ARC-06 keep the registry correct, and the clean install proves it.
- The old version is still in the history, under the tag `v0-legacy`.
