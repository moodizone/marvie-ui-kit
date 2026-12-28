# marvie-ui-kit

Adds [Marvie UI Kit](https://github.com/moodizone/marvie-ui-kit) components to an Expo app. They are React
Native components with light and dark themes and right-to-left layout. The source code is copied into your
app, like shadcn/ui, so you can change anything.

The design is by **[Toma Li](https://www.figma.com/@TomaLi)**, who shares the [Marvie iOS UI Kit](https://www.figma.com/community/file/827876058453173134)
for free on Figma. This project turns that design into code.

**[See the components in your browser](https://moodizone.github.io/marvie-ui-kit/)**

## Use it

You need Expo SDK 58 and a `src` folder, as in a new Expo app.

```sh
npx marvie-ui-kit init
npx marvie-ui-kit add button ring-progress
```

`init` creates the config files that are missing and adds the theme. It never replaces a config file you
already have: it tells you what to add. `add` copies the components and installs the native packages they
need, in the versions your Expo SDK expects.

| Command                              | What it does                        |
| ------------------------------------ | ----------------------------------- |
| `npx marvie-ui-kit list`             | Shows every component               |
| `npx marvie-ui-kit add --all`        | Adds every component                |
| `npx marvie-ui-kit add button --yes` | Adds a component, without questions |
| `npx marvie-ui-kit add button -o`    | Replaces the copy you already have  |

You do not need to add this package to your app: `npx` runs it once.

## Coming from `@moodizone/marvie-ui-kit`?

That is the version from 2022, and it gets no more updates. This one replaces it. The components are new,
so there is no automatic upgrade.

## Credits

Code: MIT. Design adapted from
[Marvie iOS UI Kit](https://www.figma.com/community/file/827876058453173134) by [Toma Li](https://www.figma.com/@TomaLi),
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
