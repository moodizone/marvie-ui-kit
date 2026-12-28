# AGENTS.md

The entry point for anyone who changes this repository, people and coding agents alike. It has the
commands, the rules that matter most, and the page to read for each kind of change. `CLAUDE.md` only
imports this file.

Marvie UI Kit is a set of React Native components that people copy into their own Expo app with the
shadcn command, so the source files in `registry/` are the product. There is no library to import.

## Commands

```sh
nvm use                       # Node 24
bun install
bun run playground            # the demo app, for Expo Go or a browser
bun run typecheck
bun run lint                  # `bun run format` also fixes what it can
bun run test                  # component tests, the npm command's tests and the repository check
bun run check:repo            # only the repository check: docs, registry.json and class names
bun run check:clean-install   # installs every item into a new Expo app; takes a few minutes
bun run site:build            # the website, in site/
```

## Before you change it, read this

| When you change…                                   | Read                                                                   |
| -------------------------------------------------- | ---------------------------------------------------------------------- |
| Folders, `registry.json`, how items are installed  | [Architecture](docs/architecture.md) (ARC)                             |
| A component, or adding one                         | [Components](docs/components.md) (CMP)                                 |
| Colours, `marvie-theme.css`                        | [Theme](docs/theme.md) (THM)                                           |
| A test                                             | [Testing](docs/testing.md) (TEST)                                      |
| Keyboard, right to left, shadows, fonts, animation | [Platform notes](docs/platform-notes.md): traps that already cost time |
| The website, the npm command, a new Expo SDK       | [Releasing](docs/releasing.md) (REL)                                   |
| A library or a pattern everyone will live with     | [Decisions](docs/decisions/README.md)                                  |
| What to work on next                               | [Roadmap](docs/roadmap.md)                                             |

All pages are listed in [docs/README.md](docs/README.md). How a change gets merged is in
[CONTRIBUTING.md](CONTRIBUTING.md), and who decides is in [GOVERNANCE.md](GOVERNANCE.md).

## The rules that matter most

1. Theme variables go in `marvie-theme.css`, never in `cssVars` or nested `css` in `registry.json`. ([ARC-03](docs/architecture.md))
2. Packages that Expo pins go in an item's `docs`, never in `dependencies`. ([ARC-04](docs/architecture.md))
3. Every `@/…` import is listed in `registryDependencies`. ([ARC-02](docs/architecture.md))
4. Use `ps-`, `me-`, `start-` and `text-start`, never a left or right side. ([CMP-05](docs/components.md))
5. Every control has a role, a name and its state. ([CMP-08](docs/components.md))
6. Look at every visual change in light, dark and right to left, on a phone if you can. ([TEST-03](docs/testing.md))
7. No artwork, photos, characters or brand names from the design. ([CMP-11](docs/components.md))

## Done means

- `bun run typecheck`, `bun run lint` and `bun run test` pass.
- `bun run check:clean-install` passes if `registry/`, `registry.json` or the README's setup changed.
- A visual change was looked at, and the pull request says where: Android, iOS or a browser.
- A doc that the change made wrong is fixed in the same pull request.

Never write that a check passed if you did not run it. Say which one you skipped, and why.
