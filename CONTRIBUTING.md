# Contributing

Use Node 24 (`nvm use`) and [Bun](https://bun.sh).

```sh
bun install
bun run playground       # the demo app, for Expo Go or a browser
bun run registry:serve   # builds the registry and serves it on port 4874
bun run typecheck && bun run lint && bun run test
bun run check:clean-install   # installs every item into a new Expo app and type-checks it
bun run site:build       # the website: the playground and the registry
```

CI runs the type-check, lint, tests and clean install on every pull request.

## Add a component

1. Write it in `registry/ui/` (or `cards/`, `charts/`). One file per component, and only what an app needs.
2. Add it to `registry.json`.
3. Give it a page in `apps/playground/src/demos/`.
4. Test what it does in `registry/__tests__/`: find things by their role and name, as a screen reader does.
5. Look at it in light, dark and right-to-left. The playground has a button for each.
6. Add its name to the table in the README.

In the pull request, say where you tried it: Android, iOS or a browser. They do not behave the same.

| Folder             | Contents                                      |
| ------------------ | --------------------------------------------- |
| `registry.json`    | the list of installable items                 |
| `registry/`        | component source, which is what users receive |
| `apps/playground/` | Expo app with a page for every component      |

Rules for `registry.json`, each learned from a failure:

- Ship theme variables in `marvie-theme.css`, never in `cssVars` or nested `css`. The CLI writes both in
  a form that leaves colours wrong on native without an error.
- Do not list packages that Expo pins (such as `react-native-svg`) in `dependencies`. The CLI installs
  their newest version instead of the one the SDK supports. Put the `npx expo install` line in `docs`.
- List every `@/…` import in `registryDependencies` with its `@marvie/` name.
- Do not make components depend on `@marvie/theme`, or users who edited their theme are asked to
  overwrite it each time.

Rules for components, so that they work in right-to-left apps:

- Use `ps-`, `me-`, `start-` and `text-start`, never `pl-`, `mr-`, `left-` and `text-left`.
- Do not move things sideways with `translate-x`: it does not turn around. Animate `start` instead.
- Text inputs need `android:rtl:text-right` as well as `text-start`.
- Draw SVG charts from left to right and turn the whole drawing around with `rtl:-scale-x-100`. Labels
  and touch areas are normal views, which turn around by themselves.

## Accessibility

- Every control has an `accessibilityRole` and a name. An icon alone is not a name.
- Say the state too: `accessibilityState={{ selected }}`, `checked` or `disabled`.
- Touch areas are at least 48 by 48. Use `hitSlop` when the drawing is smaller.
- A chart is an image with a sentence that says what it shows.
- Animations stop when the phone asks for less motion. Reanimated does this by itself.
