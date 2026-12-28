import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { nativePackages, parseAdd } from './cli.js';
import {
  addRegistry,
  COMPONENTS_JSON,
  CSS_IMPORTS,
  checkExpoApp,
  METRO_CONFIG,
  setUp,
} from './setup.js';

let root;
const file = (name) => join(root, name);
const read = (name) => readFileSync(file(name), 'utf8');

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'marvie-cli-'));
  mkdirSync(file('src/app'), { recursive: true });
});
afterEach(() => rmSync(root, { recursive: true }));

test('the files are the ones in the README', () => {
  const readme = readFileSync(new URL('../../README.md', import.meta.url), 'utf8');
  const block = (language) => {
    const body = readme.match(new RegExp(` *\`\`\`${language}\\n([\\s\\S]*?)\`\`\``))[1];
    return body.replace(/^ {3}/gm, '');
  };
  assert.equal(CSS_IMPORTS, block('css'));
  assert.equal(METRO_CONFIG, block('js'));
  assert.deepEqual(COMPONENTS_JSON, JSON.parse(block('json')));
});

test('sets up a new app, and changes nothing the second time', () => {
  writeFileSync(file('src/global.css'), ':root { --font: serif; }\n');
  mkdirSync(file('src/constants'));
  writeFileSync(file('src/constants/theme.ts'), "import '@/global.css';\n");
  const first = setUp(root);
  assert.equal(first.done.length, 3);
  assert.deepEqual(first.todo, []);
  assert.equal(read('src/global.css'), `${CSS_IMPORTS}:root { --font: serif; }\n`);
  assert.deepEqual(setUp(root), { done: [], todo: [] });
});

test('leaves existing config files alone and says what to do', () => {
  writeFileSync(file('metro.config.js'), 'module.exports = {};\n');
  const { todo } = setUp(root);
  assert.equal(read('metro.config.js'), 'module.exports = {};\n');
  assert.equal(todo.length, 2);
});

test('does not add an import twice when it is written with double quotes', () => {
  writeFileSync(file('src/global.css'), '@import "tailwindcss";\n');
  setUp(root);
  assert.equal(read('src/global.css'), '@import \'uniwind\';\n@import "tailwindcss";\n');
});

test('keeps other registries in components.json', () => {
  writeFileSync(
    file('components.json'),
    JSON.stringify({ style: 'mine', registries: { '@other': 'x' } }),
  );
  addRegistry(root);
  const config = JSON.parse(read('components.json'));
  assert.equal(config.style, 'mine');
  assert.deepEqual(Object.keys(config.registries), ['@other', '@marvie']);
  assert.equal(addRegistry(root), null);
});

test('stops outside an Expo app, before setup, and on broken JSON', () => {
  assert.throws(() => checkExpoApp(root), /Expo app/);
  assert.throws(() => addRegistry(root), /init/);
  writeFileSync(file('components.json'), '{');
  assert.throws(() => addRegistry(root), /valid JSON/);
  rmSync(file('src'), { recursive: true });
  assert.throws(() => setUp(root), /src folder/);
  assert.equal(existsSync(file('metro.config.js')), false);
});

test('reads names and options', () => {
  assert.deepEqual(parseAdd(['button', '@marvie/button', 'card', '-y']), {
    names: ['button', 'card'],
    flags: ['--yes'],
    all: false,
  });
  assert.throws(() => parseAdd([]), /Which component/);
  assert.throws(() => parseAdd(['button', '--nope']), /Unknown option/);
});

test('finds native packages through other components', () => {
  const { items } = JSON.parse(
    readFileSync(new URL('../../registry.json', import.meta.url), 'utf8'),
  );
  assert.ok(nativePackages(items, ['ring-progress']).includes('react-native-svg'));
  const loop = [
    { name: 'a', registryDependencies: ['@marvie/b'] },
    { name: 'b', registryDependencies: ['@marvie/a'], docs: 'Run: npx expo install one two' },
  ];
  assert.deepEqual(nativePackages(loop, ['a']), ['one', 'two']);
});
