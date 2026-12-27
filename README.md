# Marvie UI Kit

React Native components for Expo, copied into your app as source code, like shadcn/ui. Light and dark
themes and right-to-left layout are built in.

> **Status: early rebuild.** The registry is not published yet, so the commands below only work with
> the kit running on your own computer. Tested on Android; not yet on iOS. The 2022 version is in this
> repository's history.

## Components

| Group       | Items                                                                                                                                                                                              |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Basics      | `text` `button` `icon-button` `icon-tile` `icons` `avatar` `badge` `switch` `card` `sheet`                                                                                                         |
| Inputs      | `field` `phone-field` `otp-input` `search-bar` `select-row` `chips` `progress-tile` `stepper` `radio-list` `rating`                                                                                |
| Navigation  | `tab-bar` `header` `side-menu` `radial-menu` `page-dots` `carousel`                                                                                                                                |
| Lists       | `list-row` `contact-row` `chat-bubble` `steps` `empty-state`                                                                                                                                       |
| Cards       | `promo-card` `action-card` `media-card` `media-row` `booked-card` `place-card` `hero-card` `post-card` `comment-field` `upload-card` `add-card`                                                    |
| Store       | `product-card` `product-banner` `cart-item` `cart-summary` `payment-card`                                                                                                                          |
| Special     | `calendar` `waveform` `waveform-trimmer`                                                                                                                                                           |
| Small parts | `like-button` `halo`                                                                                                                                                                               |
| Charts      | `ring-progress` `donut-chart` `gauge` `progress-bar` `progress-stat` `line-chart` `bars` `stacked-bars` `range-bars` `diverging-bars` `pyramid-chart` `heatmap` `chart-card` `legend` `chart-plot` |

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

5. Some components also need native packages. The CLI prints which ones after it adds them. Install
   them with Expo, not the shadcn CLI, so you get the versions your SDK supports. For everything:

   ```sh
   npx expo install react-native-svg react-native-reanimated react-native-worklets react-native-gesture-handler react-native-safe-area-context
   ```

6. Some components need something around your app, in `src/app/_layout.tsx`: `Sheet`, `TabBar` and
   `SideMenu` need `SafeAreaProvider` from `react-native-safe-area-context`, and `Carousel` and
   `WaveformTrimmer` need `GestureHandlerRootView` from `react-native-gesture-handler`.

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
bun run check:clean-install   # installs every item into a new Expo app and type-checks it
```

CI runs the same four checks on every pull request.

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

## Credits

Code: [MIT](LICENSE). Design adapted from
[Marvie iOS UI Kit](https://www.figma.com/community/file/827876058453173134) by Toma Li,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [NOTICE](NOTICE).
