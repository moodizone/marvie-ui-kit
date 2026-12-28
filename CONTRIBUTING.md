# Contributing

Bug reports, fixes and new components are welcome. For anything big, such as a new component or a new
dependency, open an issue first, so that you do not build something that will not be merged.

## Set up

You need Node 24 (`nvm use`) and [Bun](https://bun.sh). Then:

```sh
bun install
bun run playground
```

Scan the code with Expo Go on a phone, or press `w` for a browser. The other commands are in
[AGENTS.md](AGENTS.md#commands).

## From an idea to a release

1. **Branch** from `main` with a short name, such as `fix-chip-scroll`. Without write access, fork first.
2. **Read the page for what you change**, in the [table in AGENTS.md](AGENTS.md#before-you-change-it-read-this).
   To add a component, follow [these steps](docs/components.md#add-a-component).
3. **Commit** small steps. The message says what the commit does, starting with a lowercase verb:
   `add a stepper`, `fix the gap above the keyboard`.
4. **Check** your work against [Done means](AGENTS.md#done-means).
5. **Open a pull request** into `main` and fill in the template. GitHub runs the type-check, lint, tests
   and a clean install into a new Expo app.
6. **Merge** once the checks pass and a maintainer agrees.
7. **Release**: merging publishes nothing. A maintainer does that, see [Releasing](docs/releasing.md).

## Using a coding agent

Agents read `AGENTS.md`, so there is nothing to set up. You are the author of what they write: read it,
run it, and look at the result yourself.

## Changing a rule

The rules are not fixed. Change the row in the doc and, if there is one, its check in
`scripts/check-repo.mjs` in the same pull request, and say why.

## Security

The kit has no server and collects nothing. If you find a security problem, for example in the npm
command, do not put the details in a public issue. Open one that only asks for a private contact.

## Licence

What you contribute is published under the [MIT licence](LICENSE). Only add code, pictures and icons that
you made or that may be used this way.
