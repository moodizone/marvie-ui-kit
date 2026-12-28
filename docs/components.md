# Components

These rules are for new code. A few older components do not follow all of them yet: the
[roadmap](roadmap.md#known-gaps) names the ones that matter to users.

## Rules

| ID     | Rule                                                                                                                                                                                         | Why                                                                                                     | Checked by                           |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| CMP-01 | One file for each component, with its props type exported. Only what an app needs.                                                                                                           | People read and edit these files, so short beats complete.                                              | review                               |
| CMP-02 | Pass `className` through `cn()` last, and spread the remaining props on the outer view, or on the text input or button when the component is built around one.                               | People can change anything without editing the file.                                                    | review                               |
| CMP-03 | Use `cva` when a component has several variants. Use the names `variant`, `size` and `tone` as the other components do.                                                                      | Knowing one component is knowing the next.                                                              | review                               |
| CMP-04 | The app owns the state: a prop and its `on…Change`, such as `value` with `onValueChange` or `open` with `onOpenChange`.                                                                      | It works with any form library or store.                                                                | review                               |
| CMP-05 | Use `ps-`, `me-`, `start-`, `text-start`, never `pl-`, `mr-`, `left-`, `text-left`.                                                                                                          | Sides turn around in right-to-left apps.                                                                | repo check (class names) · review    |
| CMP-06 | Do not move things sideways with `translate-x`. Animate `start` instead. If only a transform will do, as in `carousel.tsx` and `side-menu.tsx`, take an `rtl` prop and turn the sign around. | Transforms do not turn around.                                                                          | repo check (class names) · review    |
| CMP-07 | Text inputs need `android:rtl:text-right` next to `text-start`.                                                                                                                              | On Android, `text-start` in an input follows the language of the text.                                  | review                               |
| CMP-08 | Every control has an `accessibilityRole`, a name, and its state (`selected`, `checked`, `disabled`). Make `accessibilityLabel` a required prop when there is no visible text to use.         | An icon alone says nothing to a screen reader.                                                          | tsc (required props) · test · review |
| CMP-09 | Touch areas are at least 48 by 48. Use `hitSlop` when the drawing is smaller.                                                                                                                | Smaller ones are hard to hit.                                                                           | review                               |
| CMP-10 | Never put a control inside another one. Lay it on top, as the heart on a card.                                                                                                               | A screen reader cannot reach the inner one.                                                             | review                               |
| CMP-11 | Pictures are a slot (`ReactNode`) that the app fills. The kit ships no artwork, photos or brand names.                                                                                       | The rights to those in the design are not clear. ([0008](decisions/0008-no-artwork-from-the-design.md)) | review                               |
| CMP-12 | Text that is read or shown is a prop with an English default.                                                                                                                                | Apps have to translate it.                                                                              | review                               |

## Add a component

1. Look for one that already does it with another variant. If the new one is only useful for one app, it
   belongs in that app.
2. Write it in `registry/ui/`, or `registry/charts/` for a chart. `button.tsx` is a good simple example, and `sheet.tsx` one with animation and a keyboard. Install a new package in `apps/playground/` with
   `bunx expo install`, so that it works there too.
3. Add it to `registry.json`: copy a similar item, then follow [ARC-01 to ARC-06](architecture.md#rules).
4. Give it an example in `apps/playground/src/demos/` and list it in `index.ts` there. A small part can be
   shown inside another example.
5. Test what it does in `registry/__tests__/`. See [Testing](testing.md). Then run `bun run check:clean-install`.
6. Look at it in light, dark and right to left. The playground has a button for each.
7. Add its name to the table in the README. If it needs something around the app, such as `SafeAreaProvider`, add that to
   the README too.

If the linter complains about text inside your component, although it puts that text in a `Text` itself, add its name to
`skip` in `biome.json`, next to `Button`.

## Right to left

A phone in Persian or Arabic mirrors the whole layout, and logical class names follow by themselves. The rest
needs a decision each time:

- **Icons that point somewhere**, such as an arrow or Back, turn around: `rtl:-scale-x-100`, or `directional`
  in `icons.tsx`. Others, such as a clock or a heart, do not.
- **SVG charts with a horizontal axis** are drawn from left to right, and the whole drawing is turned around with
  `rtl:-scale-x-100`. Round charts run clockwise in every language. Labels and touch areas are normal views, which turn around by themselves.
- **Numbers and phone numbers** keep their order. `phone-field.tsx` shows how, with an invisible mark.
- **In a browser**, `I18nManager.isRTL` is always false. Components that need the direction in code take an
  `rtl` prop, or read the style of the page, as `chips.tsx` does.

## Charts

- A chart is one image for a screen reader, with a label that says its values. A chart that people can touch, such as
  `line-chart.tsx`, has one element for each value instead.
- Colours come from `useThemeColors`, because SVG cannot use class names. The defaults are `--color-chart-1` to
  `--color-chart-5`.
- An SVG needs its width as a number: `useLayoutWidth` in `chart.ts`.
- Animations stop when the phone asks for less motion. Reanimated does this by itself.
