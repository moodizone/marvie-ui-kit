# Marvie UI Kit

React Native components for Expo, copied into your app as source code, like shadcn/ui. Light and dark
themes and right-to-left layout are built in.

The design is by **[Toma Li](https://www.figma.com/@TomaLi)**, who shares the [Marvie iOS UI Kit](https://www.figma.com/community/file/827876058453173134)
for free on Figma. This project turns that design into code.

![Screens built with the kit, in light and dark](docs/screens.png)

**[See the components in your browser](https://moodizone.github.io/marvie-ui-kit/)**

> **Status:** the components were tested on an Android phone, in Expo Go and in the installed showcase app
> below. Not tested: iOS and a screen reader. The 2022 version is in this repository's history.

[`expo-show-case`](https://github.com/moodizone/expo-show-case) is a complete app built with it.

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

```sh
npx marvie-ui-kit init
npx marvie-ui-kit add button ring-progress
```

`init` creates the config files that are missing, installs Uniwind and adds the theme. It never replaces a
config file you already have: it tells you what to add. `add` also installs the native packages a
component needs. `npx marvie-ui-kit list` shows all of them.

Some components need something around your app, in `src/app/_layout.tsx`: `Sheet`, `TabBar` and `SideMenu`
need `SafeAreaProvider` from `react-native-safe-area-context`, and `Carousel` and `WaveformTrimmer` need
`GestureHandlerRootView` from `react-native-gesture-handler`.

### Or do it by hand

The same with only the shadcn CLI:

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
     "registries": { "@marvie": "https://moodizone.github.io/marvie-ui-kit/r/{name}.json" }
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

Start the app once before type-checking (`npx expo start`): Expo and Uniwind generate the types for
CSS imports and `className` on first run.

The theme is now `src/lib/marvie-theme.css`. Edit it freely: adding more components does not touch it.

## Make it yours

Every component is a file in your app, so change whatever you like. For colours, edit
`src/lib/marvie-theme.css`. Each variable has a light and a dark value:

```css
@variant light {
  --color-primary: #3dd598;
  --color-primary-start: #40df9f; /* buttons fade from this colour */
  --color-primary-end: #3ed598; /* to this one */
  --color-primary-foreground: #1a3b34; /* text on them */
}
```

Charts take their colours from `--color-chart-1` to `--color-chart-5`. All components also accept
`className`, and what you pass wins over the component's own classes.

### Accessibility

Controls have names, roles and states for screen readers, and small ones have a larger touch area.
Charts are read out as text. Two things to know:

- **Contrast:** text on green is dark, about 6.5:1. The design has white there, which is only about 1.9:1.
  Other pairs still follow the design and are weaker: white on yellow (1.6:1), on orange (2.1:1) and on red
  (3.1:1), green text on white (1.9:1) and on the light secondary button (1.6:1), and grey text in the light
  theme (2.9:1). `--color-sunglow-foreground` and its siblings in the theme change most of the text on
  each colour. A few components have white icons or text written in them.
- Listening to the components with TalkBack and VoiceOver has not been done yet.

### Right to left

Nothing to set up: the components follow the direction of the phone. In a browser React Native does not
know the direction, so pass `rtl` to `SideMenu` and `Carousel` there.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) explains how to run the playground and send a change. How the kit is built,
why, and what is planned is in [docs](docs/README.md). To continue it under your own name, read
[Forking](docs/forking.md).

## Credits

Code: [MIT](LICENSE). Design adapted from
[Marvie iOS UI Kit](https://www.figma.com/community/file/827876058453173134) by [Toma Li](https://www.figma.com/@TomaLi),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See [NOTICE](NOTICE).
