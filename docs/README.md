# Docs

[`AGENTS.md`](../AGENTS.md) is the entry point. To _use_ the kit, the main [README](../README.md) is enough:
these pages are for changing it.

| Page                                | Covers                                                            |
| ----------------------------------- | ----------------------------------------------------------------- |
| [Architecture](architecture.md)     | How a component gets into someone's app, folders, `registry.json` |
| [Components](components.md)         | Adding one, props, right to left, accessibility                   |
| [Theme](theme.md)                   | Colours, light and dark, contrast                                 |
| [Testing](testing.md)               | What to test where, and looking at the result                     |
| [Platform notes](platform-notes.md) | Surprises in Android, Expo Go, browsers and the tools             |
| [Releasing](releasing.md)           | The website, the npm command, a new Expo SDK                      |
| [Roadmap](roadmap.md)               | Known gaps, direction, and what is not planned                    |
| [Forking](forking.md)               | Continuing the kit under your own name                            |
| [Decisions](decisions/README.md)    | Why it is built this way                                          |

## How the rules work

Some pages start with a table: **ID · Rule · Why · Checked by**. Use the ID in reviews ("breaks CMP-05").
An ID is never used again for another rule.

"Checked by" says what catches a mistake:

- `tsc`: `bun run typecheck`
- `repo check`: [`scripts/check-repo.mjs`](../scripts/check-repo.mjs), part of `bun run test`
- `clean install`: `bun run check:clean-install`
- `test`: the component tests, or the npm command's own
- `review`: only a person. If you can turn one of these into a check, please do.

## Keeping the docs true

- Fix a doc in the pull request that makes it wrong.
- Say each thing once, and link to it.
- Leave out counts and lists that go out of date.

The repository check fails when a link or heading does not exist, when a page cannot be reached from
`AGENTS.md`, or when a rule names a check that does not exist.
