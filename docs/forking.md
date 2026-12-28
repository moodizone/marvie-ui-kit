# Forking

You may copy, change, rename and publish this kit. To change some components in your own app you do not need a fork:
those files are already yours. Fork when you want to publish your own version for others.

## What has to stay

- **The code** is [MIT](../LICENSE): keep the licence text with its copyright line. Add your own line below it.
- **The design** is by Toma Li under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): keep the credit, the
  link and the note that the design was changed. [NOTICE](../NOTICE) has all of it, and the README and the
  theme file a short form.

## What to change

| Where                                          | What                                                                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `registry.json`                                | `name` and `homepage` at the top                                                                                               |
| `packages/cli/setup.js`                        | `SITE`, the address the command reads from. Change the address in the README's `components.json` with it: a test compares them |
| `packages/cli/cli.js`, `packages/cli/setup.js` | The command's name in the help and the messages. Otherwise they send your users to this project                                |
| `packages/cli/package.json`                    | `name`, `homepage`, `repository`, `bugs`, and `bin` for the command's name                                                     |
| `scripts/build-site.sh`                        | The default `BASE_URL`, the name of your repository                                                                            |
| `README.md`, `packages/cli/README.md`          | The addresses, and who maintains it                                                                                            |
| `GOVERNANCE.md`                                | Who decides                                                                                                                    |
| `docs/`, `.github/ISSUE_TEMPLATE/`             | The addresses                                                                                                                  |

People see the name `@marvie` when they install. To change it as well, replace `@marvie` everywhere: in
`registry.json`, `packages/cli/`, `scripts/` and the READMEs. This shows what is left. Keep the credits:

```sh
git grep -n -i -E 'marvie|moodizone'
```

Then:

1. On GitHub, turn on **Settings → Pages → Source: GitHub Actions**. Also turn on Actions and Issues, which are off in a new
   fork.
2. Run `bun run test` and `bun run check:clean-install`.
3. Publish the website first and the npm command second, as in [Releasing](releasing.md).
