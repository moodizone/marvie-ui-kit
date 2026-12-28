import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const SITE = 'https://moodizone.github.io/marvie-ui-kit';
const REGISTRY_URL = `${SITE}/r/{name}.json`;

// these three match the code blocks in the repository's README; a test compares them
export const CSS_IMPORTS = `@import 'tailwindcss';
@import 'uniwind';
`;

export const METRO_CONFIG = `const { getDefaultConfig } = require('expo/metro-config');
const { withUniwindConfig } = require('uniwind/metro');

module.exports = withUniwindConfig(getDefaultConfig(__dirname), {
  cssEntryFile: './src/global.css',
  dtsFile: './src/uniwind-types.d.ts',
});
`;

export const COMPONENTS_JSON = {
  $schema: 'https://ui.shadcn.com/schema.json',
  style: 'new-york',
  rsc: false,
  tsx: true,
  tailwind: { config: '', css: 'src/global.css', baseColor: 'neutral', cssVariables: true },
  aliases: {
    components: '@/components',
    ui: '@/components/ui',
    lib: '@/lib',
    utils: '@/lib/utils',
    hooks: '@/hooks',
  },
  registries: { '@marvie': REGISTRY_URL },
};

/** An error the user can fix. It is shown without a stack trace. */
export class UserError extends Error {}

function readJson(path, name) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    throw new UserError(`Could not read ${name}. Is it valid JSON?`);
  }
}

export function checkExpoApp(root) {
  const path = join(root, 'package.json');
  const app = existsSync(path) ? readJson(path, 'package.json') : {};
  if (!app.dependencies?.expo) {
    throw new UserError(
      'Run this in the folder of an Expo app. To make one: npx create-expo-app@latest',
    );
  }
}

/** Makes sure components.json knows where @marvie is. Returns what it did, or null. */
export function addRegistry(root) {
  const path = join(root, 'components.json');
  if (!existsSync(path)) {
    throw new UserError('This app is not set up yet. Run: npx marvie-ui-kit init');
  }
  const config = readJson(path, 'components.json');
  if (config.registries?.['@marvie']) return null;
  config.registries = { ...config.registries, '@marvie': REGISTRY_URL };
  writeFileSync(path, `${JSON.stringify(config, null, 2)}\n`);
  return 'Added @marvie to components.json';
}

/** Any file will do: Expo's own template imports it in src/constants/theme.ts. */
function importsCss(folder) {
  return readdirSync(folder, { recursive: true })
    .filter((name) => /\.[jt]sx?$/.test(name))
    .some((name) =>
      /import\s+['"][^'"]*global\.css['"]/.test(readFileSync(join(folder, name), 'utf8')),
    );
}

/** Creates the files that are missing. Never replaces one: `todo` lists what is left to do by hand. */
export function setUp(root) {
  if (!existsSync(join(root, 'src'))) {
    throw new UserError(`This app has no src folder, so set it up by hand: ${SITE}/`);
  }
  const done = [];
  const todo = [];

  const componentsPath = join(root, 'components.json');
  if (existsSync(componentsPath)) {
    const change = addRegistry(root);
    if (change) done.push(change);
  } else {
    writeFileSync(componentsPath, `${JSON.stringify(COMPONENTS_JSON, null, 2)}\n`);
    done.push('Created components.json');
  }

  const cssPath = join(root, 'src/global.css');
  const css = existsSync(cssPath) ? readFileSync(cssPath, 'utf8') : '';
  const missing = CSS_IMPORTS.trim()
    .split('\n')
    .filter((line) => !new RegExp(`@import\\s+["']${line.split("'")[1]}["']`).test(css));
  if (missing.length > 0) {
    writeFileSync(cssPath, `${missing.join('\n')}\n${css}`);
    done.push('Added Tailwind and Uniwind to src/global.css');
  }

  const metroPath = join(root, 'metro.config.js');
  if (!existsSync(metroPath)) {
    writeFileSync(metroPath, METRO_CONFIG);
    done.push('Created metro.config.js');
  } else if (!readFileSync(metroPath, 'utf8').includes('withUniwindConfig')) {
    todo.push(`Your metro.config.js was left alone. Wrap its config like this:\n\n${METRO_CONFIG}`);
  }

  if (!importsCss(join(root, 'src'))) {
    todo.push("Add this line at the top of src/app/_layout.tsx:\n\nimport '@/global.css';\n");
  }
  return { done, todo };
}
