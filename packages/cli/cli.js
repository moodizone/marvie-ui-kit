#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { addRegistry, checkExpoApp, SITE, setUp, UserError } from './setup.js';

const HELP = `Marvie UI Kit: React Native components for Expo, copied into your app.

  npx marvie-ui-kit init              set up this app and add the theme
  npx marvie-ui-kit add button card   add components
  npx marvie-ui-kit add --all         add every component
  npx marvie-ui-kit list              show what you can add

Options for add:
  -y, --yes         do not ask questions
  -o, --overwrite   replace files you already have

${SITE}/`;

const FLAGS = {
  '-y': '--yes',
  '--yes': '--yes',
  '-o': '--overwrite',
  '--overwrite': '--overwrite',
};

export function parseAdd(args) {
  const flags = new Set();
  const names = new Set();
  let all = false;
  for (const arg of args) {
    if (arg === '--all') all = true;
    else if (FLAGS[arg]) flags.add(FLAGS[arg]);
    else if (arg.startsWith('-')) throw new UserError(`Unknown option: ${arg}`);
    else names.add(arg.replace(/^@marvie\//, ''));
  }
  if (!all && names.size === 0) {
    throw new UserError('Which component? For example: npx marvie-ui-kit add button');
  }
  return { names: [...names], flags: [...flags], all };
}

/** The native packages these components need, also through the components they are built from. */
export function nativePackages(items, names) {
  const byName = new Map(items.map((item) => [item.name, item]));
  const seen = new Set();
  const packages = new Set();
  const visit = (name) => {
    const item = byName.get(name);
    if (!item || seen.has(name)) return;
    seen.add(name);
    for (const [, list] of (item.docs ?? '').matchAll(/npx expo install (.+)/g)) {
      for (const pkg of list.trim().split(/\s+/)) packages.add(pkg);
    }
    for (const dependency of item.registryDependencies ?? [])
      visit(dependency.replace(/^@marvie\//, ''));
  };
  names.forEach(visit);
  return [...packages];
}

async function fetchItems() {
  try {
    const response = await fetch(`${SITE}/r/registry.json`);
    if (!response.ok) throw new Error(String(response.status));
    return (await response.json()).items;
  } catch {
    throw new UserError(`Could not load the list of components from ${SITE}. Are you online?`);
  }
}

function npx(...args) {
  // `npx --package=marvie-ui-kit ...` hands its option down, and the npx below would use it as well
  const { npm_config_package: _, ...env } = process.env;
  // Windows starts npx through a shell. Everything passed here is a fixed word or a name from the registry.
  const shell = process.platform === 'win32';
  const { status, error } = spawnSync('npx', args, { stdio: 'inherit', shell, env });
  if (error) throw new UserError(`Could not start npx: ${error.message}`);
  if (status !== 0) throw new UserError(`This command failed: npx ${args.join(' ')}`);
}

async function add(names, flags) {
  const items = await fetchItems();
  const known = new Set(items.map((item) => item.name));
  const unknown = names.filter((name) => !known.has(name));
  if (unknown.length > 0) {
    throw new UserError(
      `No such component: ${unknown.join(', ')}. To see them all: npx marvie-ui-kit list`,
    );
  }
  npx('--yes', 'shadcn@4', 'add', ...names.map((name) => `@marvie/${name}`), ...flags);

  // Expo picks the versions that fit the app's SDK; the shadcn CLI would take the newest
  const packages = nativePackages(items, names);
  const strange = packages.find((name) => !/^@?[a-z0-9][a-z0-9._/-]*$/.test(name));
  if (strange) throw new UserError(`Not a package name: ${strange}`);
  if (packages.length > 0) npx('expo', 'install', ...packages);
}

async function main([command, ...args]) {
  if (command === undefined || command === 'help' || command === '--help' || command === '-h') {
    console.log(HELP);
  } else if (command === 'list') {
    const items = await fetchItems();
    const width = Math.max(...items.map((item) => item.name.length));
    for (const item of items) console.log(`${item.name.padEnd(width)}  ${item.description ?? ''}`);
  } else if (command === 'init') {
    if (args.length > 0) throw new UserError('init takes no options.');
    checkExpoApp(process.cwd());
    const { done, todo } = setUp(process.cwd());
    for (const line of done) console.log(line);
    await add(['theme'], ['--yes']);
    for (const line of todo) console.log(`\nTo do: ${line}`);
    console.log('\nReady. Next: npx marvie-ui-kit add button');
  } else if (command === 'add') {
    const { names, flags, all } = parseAdd(args);
    checkExpoApp(process.cwd());
    const change = addRegistry(process.cwd());
    if (change) console.log(change);
    await add(all ? (await fetchItems()).map((item) => item.name) : names, flags);
  } else {
    throw new UserError(`Unknown command: ${command}\n\n${HELP}`);
  }
}

// npx starts this file through a link, so compare the real paths
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => {
    console.error(error instanceof UserError ? error.message : error);
    process.exitCode = 1;
  });
}
