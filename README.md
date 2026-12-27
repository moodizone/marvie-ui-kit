# Marvie UI Kit

React Native components for Expo, copied into your app as source code, like shadcn/ui. Light and dark
themes and right-to-left layout are built in.

> **Status: early rebuild.** The registry is not published yet. Only the theme, Button and
> RingProgress exist. The 2022 version is in this repository's history.

## Add it to an Expo app

You need Expo SDK 58 and [Uniwind](https://docs.uniwind.dev/quickstart), which brings Tailwind 4 to
React Native.

1. Put these lines at the top of `src/global.css`, and import that file in `src/app/_layout.tsx`:

   ```css
   @import 'tailwindcss';
   @import 'uniwind';
   ```

2. Create `metro.config.js` (Metro is React Native's bundler):

   ```js
   const { getDefaultConfig } = require('expo/metro-config');
   const { withUniwindConfig } = require('uniwind/metro');

   module.exports = withUniwindConfig(getDefaultConfig(__dirname), {
     cssEntryFile: './src/global.css',
     dtsFile: './src/uniwind-types.d.ts',
   });
   ```

3. Create `components.json`. Do not run `shadcn init`: it adds web-only packages and theme CSS.

   ```json
   {
     "$schema": "https://ui.shadcn.com/schema.json",
     "style": "new-york",
     "rsc": false,
     "tsx": true,
     "tailwind": { "config": "", "css": "src/global.css", "baseColor": "neutral", "cssVariables": true },
     "aliases": {
       "components": "@/components",
       "ui": "@/components/ui",
       "lib": "@/lib",
       "utils": "@/lib/utils",
       "hooks": "@/hooks"
     },
     "registries": { "@marvie": "http://localhost:4874/r/{name}.json" }
   }
   ```

4. Add the theme once, then any component:

   ```sh
   npx shadcn@latest add @marvie/theme
   npx shadcn@latest add @marvie/button @marvie/ring-progress
   ```

5. Charts also need native packages. Install them with Expo, not the shadcn CLI, so you get the
   versions your SDK supports:

   ```sh
   npx expo install react-native-svg react-native-reanimated react-native-worklets
   ```

Start the app once before type-checking (`npx expo start`): Expo and Uniwind generate the types for
CSS imports and `className` on first run.

The theme is now `src/lib/marvie-theme.css`. Edit it freely: adding more components does not touch it.

## Work on the kit

Use Node 24 (`nvm use`) and [Bun](https://bun.sh).

```sh
bun install
bun run playground       # the demo app
bun run registry:serve   # builds the registry and serves it on port 4874
bun run typecheck && bun run lint && bun run test
```

| Folder             | Contents                                      |
| ------------------ | --------------------------------------------- |
| `registry.json`    | the list of installable items                 |
| `registry/`        | component source, which is what users receive |
| `apps/playground/` | Expo app that shows every component           |

Rules for `registry.json`, each learned from a failure:

- Ship theme variables in `marvie-theme.css`, never in `cssVars` or nested `css`. The CLI writes both in
  a form that leaves colours wrong on native without an error.
- Do not list packages that Expo pins (such as `react-native-svg`) in `dependencies`. The CLI installs
  their newest version instead of the one the SDK supports. Put the `npx expo install` line in `docs`.
- Do not make components depend on `@marvie/theme`, or users who edited their theme are asked to
  overwrite it each time.

## Credits

Code: [MIT](LICENSE). Design adapted from
[Marvie iOS UI Kit](https://www.figma.com/community/file/827876058453173134) by Toma Li,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [NOTICE](NOTICE).
