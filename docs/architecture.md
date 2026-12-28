# Architecture

## How a component gets into an app

```text
registry/ui/button.tsx     the source, and what people receive
registry.json              says which files, packages and other items "button" needs
        │  shadcn build
        ▼
public/r/button.json       the source packed as JSON (generated, not in git)
        │  GitHub Pages
        ▼
moodizone.github.io/marvie-ui-kit/r/button.json
        │  npx marvie-ui-kit add button   or   npx shadcn add @marvie/button
        ▼
src/components/ui/button.tsx     in someone's app. From here on it is theirs.
```

After that the kit has no connection to the app. An update only arrives when somebody adds the component
again, so there are no breaking releases, but also no way to fix something for people who already have it.

## Folders

| Folder             | Holds                                                                         |
| ------------------ | ----------------------------------------------------------------------------- |
| `registry/ui/`     | Components, one file each. Installed in `components/ui`                       |
| `registry/charts/` | Charts and their parts. Installed in `components/charts`                      |
| `registry/lib/`    | Helpers that several components share. Installed in `lib`                     |
| `registry/theme/`  | `marvie-theme.css`, the colours, corner sizes and shadows                     |
| `registry.json`    | The list of installable items                                                 |
| `apps/playground/` | An Expo app with an example of each component. Its web version is the website |
| `packages/cli/`    | The npm package `marvie-ui-kit`: sets up an app, then runs the shadcn command |
| `scripts/`         | The website build, the clean install and the repository check                 |

The playground reads the components straight from `registry/` through the `paths` in its `tsconfig.json`, so
you see an edit right away. `@/components/ui/button` means the same file there as in a user's app.

## Rules

| ID     | Rule                                                                                                                                            | Why                                                                                                                                       | Checked by |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| ARC-01 | Every file in `registry/`, except tests, belongs to an item in `registry.json`.                                                                 | A file that is not listed is never installed.                                                                                             | repo check |
| ARC-02 | List every `@/…` import in `registryDependencies`, with its `@marvie/` name, and nothing else.                                                  | The component would arrive without the files it needs.                                                                                    | repo check |
| ARC-03 | Ship theme variables in `marvie-theme.css`, never in `cssVars` or nested `css`.                                                                 | The shadcn command rewrites both, and colours are then wrong on phones without any error. ([0003](decisions/0003-theme-as-a-css-file.md)) | repo check |
| ARC-04 | Name packages that Expo pins, such as `react-native-svg`, in the item's `docs` as an `npx expo install` line. Never put them in `dependencies`. | The shadcn command installs the newest version instead of the one the SDK supports. ([0004](decisions/0004-native-packages-in-docs.md))   | repo check |
| ARC-05 | No item depends on `@marvie/theme`.                                                                                                             | People who edited their theme would be asked to overwrite it each time.                                                                   | repo check |
| ARC-06 | Import only through `@/lib/…`, `@/components/ui/…` and `@/components/charts/…`.                                                                 | The shadcn command rewrites these to fit the app. Relative paths break.                                                                   | repo check |
| ARC-07 | A component knows nothing about its app: no navigation, no storage, no requests. It gets values and calls back.                                 | It has to fit in any app.                                                                                                                 | review     |
| ARC-08 | Add a dependency only if writing it yourself would be clearly worse, with a decision record.                                                    | Everyone who installs the component gets it too.                                                                                          | review     |

## The npm command

`packages/cli/` is small on purpose, has no dependencies, and copies no components itself. `init` creates the
config files that are missing and never replaces one. `add` runs `shadcn add`, reads the `npx expo install`
lines from the items' `docs`, and runs those too. It reads the list from the website, so a new component needs
no new npm version.

The setup files exist twice: in the README, for people who do it by hand, and in `packages/cli/setup.js`. A
test compares them.
