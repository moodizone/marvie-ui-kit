# Testing

Tests say what a component does. They do not see how it looks: jest has no styles and no layout. So every
visual change also needs a person who looks at it.

## Rules

| ID      | Rule                                                                                                                                        | Why                                                    | Checked by |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ---------- |
| TEST-01 | Every fixed bug gets a test that fails without the fix, if a test can see it.                                                               | Otherwise it comes back.                               | review     |
| TEST-02 | Find things by role and name, as a screen reader does: `getByRole('button', { name: 'Save' })`. Use `testID` only if there is no other way. | The test then also proves that the control has a name. | review     |
| TEST-03 | Look at a visual change in light, dark and right to left, and say in the pull request where you did.                                        | Android, iOS and browsers do not behave the same.      | review     |
| TEST-04 | Test behaviour, not class names. `className` winning over the defaults is an exception.                                                     | A test should not fail because a colour changed.       | review     |

## What runs

| Command                       | What it proves                                                                       |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| `bun run typecheck`           | Types, in the kit and the playground                                                 |
| `bun run lint`                | Biome: formatting and common mistakes                                                |
| `bun run test`                | Components (jest), the npm command and the repository check (Node's own test runner) |
| `bun run check:clean-install` | Every item installs into a new Expo app with the real command, and type-checks there |

GitHub runs all four on every pull request. The clean install takes its config files from the README's code
blocks, so it notices when those stop working. It does not start the app, and does not run `npx marvie-ui-kit`: try both by
hand before a [release](releasing.md). On your own computer it also needs Python 3, `curl` and Bash 4. The Bash that comes
with macOS is older.

To run one test file: `bun run --cwd apps/playground test sheet`.

## In a real app, before it is published

1. Run `bun run registry:serve`. It serves your version of the components on port 4874.
2. In the test app's `components.json`, change the `@marvie` address to `http://localhost:4874/r/{name}.json`.
3. `npx shadcn@latest add @marvie/button --overwrite`.

## On a phone

1. Connect the phone and the computer to the same network, and run `bun run playground`.
2. Open the code in Expo Go. It has to be the version for the SDK in `apps/playground/package.json`.
3. Use the buttons on each page for dark and right to left.

Expo Go is not a finished app. If something looks wrong only there, see [Platform notes](platform-notes.md).

## What has been tested

On a Galaxy A54 with Android 16, in Expo Go and as an installed release build of the
[showcase app](https://github.com/moodizone/expo-show-case), and in Chrome. Not on iOS, and not by listening to a
screen reader.
