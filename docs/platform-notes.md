# Platform notes

Things that surprised us while building the kit. They were true with Expo SDK 58, React Native 0.88 and Uniwind
1.14. If one is no longer true, remove it.

## Android

- **Corners stay square** on a view that gets its background after the first render. Always give it one, as
  `sheet.tsx` does.
- **The keyboard:** Android makes a `Modal`'s window smaller by itself, so `KeyboardAvoidingView` in there is for
  iOS only. On a normal screen, Android needs it too, with `behavior="padding"`.
- **`text-transparent`** on a `TextInput` still draws the text. The code input makes it almost invisible with
  opacity instead.
- **Semibold** (600) is drawn as normal text on many phones. The theme uses 700 there.
- **Cards without `onPress`** are still marked as clickable, so TalkBack may offer to activate them.

## Every platform

- React Native ignores the parent's padding for views with an absolute position.
- Scroll positions in right-to-left lists differ between Android, iOS and browsers. That is why `Carousel` moves its
  slides with a gesture instead of a `ScrollView`.
- Icons that people pass in need a real colour from `useThemeColors`. Only the kit's own icons know theme names.

## Expo Go

- It ignores a change of direction in code. To see right to left there, set `extra.forcesRTL` in the app config.
- It can hang when you switch from one project to another. Close it completely and open the link again.
- It does not always notice an edit. Restart it before you decide that a fix does not work.

## Uniwind

- `LayoutDirection` with `rtl` does not mirror `ps-` or `ms-` on Android. Set `direction: 'rtl'` on a normal view as well.
- It only scans the app's own folder for class names. The playground adds `registry/` with `@source`.

## Metro, Bun and jest

- Metro does not watch `registry/` by itself. The playground's `metro.config.js` adds it.
- `CI=1 expo start` turns off reloading.
- Bun needs `linker = "hoisted"` in `bunfig.toml`, because React Native's tools expect one flat `node_modules`.
- jest needs Reanimated's resolver, a stand-in for worklets, and a longer `transformIgnorePatterns`. See
  `apps/playground/package.json` and `jest.setup.ts`.

## The shadcn command

- It runs `npx expo install -- <packages>`, and with that `--` Expo no longer picks the version for the SDK. See
  [0004](decisions/0004-native-packages-in-docs.md).
- It drops a comment on the very first line of a file. Put an import or a type first if the comment matters.
- `shadcn init` adds packages and a theme for the web. Never run it in an Expo app.
