# Releasing

Merging into `main` publishes nothing. There are two things to publish, and they are separate.

## Rules

| ID     | Rule                                                                                                                                                              | Why                                                | Checked by |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ---------- |
| REL-01 | Publish only from `main`, after its checks have passed.                                                                                                           | What people install is then always in the history. | review     |
| REL-02 | Do not rename or remove an item without a note in the README.                                                                                                     | People and docs refer to it by name.               | review     |
| REL-03 | Raise the npm version for every change in `packages/cli/`: the last number for a fix, the middle one for something new, the first one if something stops working. | npm refuses the same version twice.                | review     |

## The website and the components

This makes new and changed components available to everyone.

1. On GitHub: **Actions → Publish the website → Run workflow**, on `main`.
2. Check that the demo opens, and that a changed component is there:
   `https://moodizone.github.io/marvie-ui-kit/r/button.json`.
3. In a test app, add it with `npx marvie-ui-kit add button --overwrite`.

## The npm command

Only needed when `packages/cli/` itself changed. It reads the components from the website.

1. Raise `version` in `packages/cli/package.json`, and merge. Then get the newest `main` on your computer.
2. Look at what will be in the package: `npm pack --dry-run ./packages/cli`.
3. `npm login`, and then `npm publish ./packages/cli`. You need to be an owner of `marvie-ui-kit` on npm.
4. Try it in a new app: `npx marvie-ui-kit@latest init`.

## A new Expo SDK

1. In `apps/playground/`: `bunx expo install expo@^59.0.0`, then `bunx expo install --fix` and `bunx expo-doctor`.
   Replace 59 with the SDK you are moving to.
2. Set `SDK` in `scripts/check-clean-install.sh`, and change the SDK in the README, [Platform notes](platform-notes.md) and
   `packages/cli/README.md`. That last one is shown on npm, so publish the command again.
3. Run every check, then look at the components on a phone. Go through [Platform notes](platform-notes.md): some of
   them may be solved.
4. Move the [showcase app](https://github.com/moodizone/expo-show-case) too. It finds the problems that single
   components hide.
