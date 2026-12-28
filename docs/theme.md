# Theme

The colours, corner sizes and shadows are in `registry/theme/marvie-theme.css`. The values were measured in
the design. An app gets its own copy, and people are meant to edit it.

## Rules

| ID     | Rule                                                                                                    | Why                                                                                                                                       | Checked by |
| ------ | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| THM-01 | Every variable in the light block is also in the dark block, and the other way around.                  | Uniwind needs both.                                                                                                                       | repo check |
| THM-02 | Components use theme names (`bg-card`, `text-muted-foreground`), not a plain colour such as `bg-white`. | They have to follow the theme. Several components still have white in them, mostly on top of a picture or a full colour. Do not add more. | review     |
| THM-03 | Write class names out in full. Never build one, such as `bg-${tone}-300`.                               | Tailwind finds them by reading the file. `tones.ts` has them ready.                                                                       | review     |
| THM-04 | A new pair of text and background has a contrast of at least 4.5:1, or 3:1 for large text.              | People have to be able to read it. Some older pairs do not pass, see the [roadmap](roadmap.md).                                           | review     |
| THM-05 | Add a variable only when no existing one means the same.                                                | Everyone who rebrands has to fill it in.                                                                                                  | review     |

## How it is organised

- **Palette:** six colours (`coral`, `carrot`, `sunglow`, `meadow`, `cobalt`, `royal`), the same in light and
  dark. Each has a 300, a darker 400, a `-foreground` for text on top, and a `-soft` tint that differs per theme.
- **Meanings:** `background`, `card`, `primary`, `muted`, `border` and so on, with the names shadcn uses. That
  way the theme also fits other components with those names.
- **Charts:** `--color-chart-1` to `--color-chart-5`, and `--color-chart-track` behind them.

`Tone` in `registry/lib/tones.ts` is the type for a palette colour in a prop.

A new corner size, shadow or text size also has to be named in `registry/lib/utils.ts`. Otherwise `cn()` does not know that
`rounded-tile` and `rounded-lg` are the same kind of thing, and a `className` no longer replaces it.

## Where it differs from the design

- Text on green is dark. White, as in the design, is only about 1.9:1.
  ([0006](decisions/0006-dark-text-on-green.md))
- The font is the phone's own. The design uses SF Pro, which may not be shipped with other apps.
- On Android, semibold is drawn as bold, because many phones have no semibold.
