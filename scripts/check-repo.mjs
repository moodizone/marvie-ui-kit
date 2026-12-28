// The repository checking itself: docs that point at things that moved, and rules that nothing else can
// check. Part of `bun run test`. The rules and their IDs are in docs/.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const exists = (path) => existsSync(join(root, path));
const read = (path) => readFileSync(join(root, path), 'utf8');

// also files that are new and not committed yet
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
  cwd: root,
  encoding: 'utf8',
})
  .split('\n')
  .filter((path) => path && exists(path));

/** Fails with the whole list, so that everything can be fixed at once. */
const none = (problems, message) => assert.deepEqual(problems, [], message);

const withoutCode = (text) => text.replace(/^ *```[\s\S]*?^ *```/gm, '');
const markdown = files.filter((path) => path.endsWith('.md'));

/** The links to other files in this repository. */
const links = (path) =>
  [...withoutCode(read(path)).matchAll(/\]\(([^)\s]+)\)/g)]
    .map(([, target]) => target)
    .filter((target) => !/^(https?|mailto):/.test(target))
    .map((target) => {
      const [file, heading] = target.split('#');
      return { target, heading, to: file ? normalize(join(dirname(path), file)) : path };
    });

/** The `#names` GitHub gives to the headings of a page. */
const headings = (path) =>
  [...withoutCode(read(path)).matchAll(/^#+ +(.+)$/gm)].map(([, heading]) =>
    heading
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, '')
      .replace(/\s/g, '-'),
  );

describe('docs', () => {
  test('link only to files and headings that exist', () => {
    const broken = markdown.flatMap((path) =>
      links(path)
        .filter(
          ({ to, heading }) =>
            !exists(to) || (heading && to.endsWith('.md') && !headings(to).includes(heading)),
        )
        .map(({ target }) => `${path}: ${target}`),
    );
    none(broken, 'broken links');
  });

  test('name only files and scripts that exist', () => {
    const scripts = Object.keys(JSON.parse(read('package.json')).scripts);
    const wrong = markdown.flatMap((path) => [
      ...[
        ...withoutCode(read(path)).matchAll(
          /`((?:registry|apps|packages|scripts|docs)\/[^`\s]*)`/g,
        ),
      ]
        .map(([, name]) => name)
        // `…` and `<name>` describe a form, not a file
        .filter((name) => !/[…<>*{]/.test(name) && !exists(name))
        .map((name) => `${path}: ${name}`),
      ...[...read(path).matchAll(/\bbun run (?!-)([a-z:-]+)/g)]
        .filter(([, name]) => !scripts.includes(name))
        .map(([command]) => `${path}: ${command}`),
    ]);
    none(wrong, 'names of things that do not exist');
  });

  test('can all be reached from AGENTS.md', () => {
    const reached = new Set(['AGENTS.md']);
    for (const path of reached) {
      for (const { to } of links(path)) if (to.endsWith('.md') && exists(to)) reached.add(to);
    }
    none(
      markdown.filter((path) => path.startsWith('docs/') && !reached.has(path)),
      'pages nobody can find',
    );
  });

  test('have rules with their own ID and a check that exists', () => {
    const known = /^(tsc|repo check|clean install|test|review)( \([^)]*\))?$/;
    const seen = new Set();
    const wrong = [];
    for (const path of markdown) {
      for (const [, id, checks] of read(path).matchAll(
        /^\| ([A-Z]+-\d+) +\|.*\| ([^|]+?) +\|$/gm,
      )) {
        if (seen.has(id)) wrong.push(`${id} is used twice`);
        seen.add(id);
        for (const check of checks.split(' · ')) {
          if (!known.test(check)) wrong.push(`${id}: no such check as "${check}"`);
        }
      }
    }
    assert.ok(seen.size > 0, 'found no rules');
    for (const path of markdown) {
      for (const [id] of withoutCode(read(path)).matchAll(/\b(?:ARC|CMP|THM|TEST|REL)-\d+\b/g)) {
        if (!seen.has(id)) wrong.push(`${path}: there is no rule ${id}`);
      }
    }
    none(wrong, 'rules');
  });
});

const { items } = JSON.parse(read('registry.json'));
const sources = files.filter(
  (path) => path.startsWith('registry/') && !path.includes('/__tests__/'),
);
const itemOf = new Map(items.flatMap((item) => item.files.map(({ path }) => [path, item.name])));

/** `@/lib/utils` is `registry/lib/utils`, and so on. */
const toSource = (name) =>
  sources.find((path) => {
    const base = name.replace('@/components/', 'registry/').replace('@/lib/', 'registry/lib/');
    return path.replace(/\.tsx?$/, '') === base;
  });

const importsOf = (item) =>
  item.files
    .filter(({ path }) => /\.tsx?$/.test(path))
    .flatMap(({ path }) =>
      [...read(path).matchAll(/(?:from|import) '([^']+)'/g)].map(([, name]) => name),
    );

/** What the item's docs ask people to install with Expo. */
const nativePackages = (item) =>
  [...(item.docs ?? '').matchAll(/npx expo install (.+)/g)].flatMap(([, list]) => list.split(' '));

describe('registry.json', () => {
  test('ARC-01: lists every file', () => {
    none(sources.filter((path) => !itemOf.has(path)));
    none([...itemOf.keys()].filter((path) => !sources.includes(path)));
  });

  test('ARC-02, ARC-05, ARC-06: names the items that each item imports, and no others', () => {
    const wrong = items.flatMap((item) => {
      const own = importsOf(item).filter((name) => /^[@.]\.?\//.test(name));
      const needed = own.map((name) => itemOf.get(toSource(name)) ?? `(not found: ${name})`);
      const expected = [...new Set(needed)].filter((name) => name !== item.name).sort();
      const listed = (item.registryDependencies ?? [])
        .map((name) => name.replace(/^@marvie\//, ''))
        .sort();
      return expected.join() === listed.join()
        ? []
        : [`${item.name}: needs [${expected}], lists [${listed}]`];
    });
    none(wrong);
  });

  test('ARC-03: keeps theme variables in the CSS file', () => {
    none(items.filter((item) => item.cssVars).map(({ name }) => name));
    none(
      items
        .filter(({ css = {} }) => Object.keys(css).some((key) => !key.startsWith('@import ')))
        .map(({ name }) => name),
    );
  });

  test('ARC-04: names every package, and leaves the ones that Expo pins to Expo', () => {
    const wrong = items.flatMap((item) => {
      const dependencies = item.dependencies ?? [];
      const packages = importsOf(item)
        .filter((name) => !name.startsWith('@/') && !['react', 'react-native'].includes(name))
        .map((name) => name.match(/^(@[^/]+\/)?[^/]+/)[0]);
      return [
        ...packages
          .filter((name) => !dependencies.includes(name) && !nativePackages(item).includes(name))
          .map((name) => `${item.name}: does not name ${name}`),
        ...dependencies
          .filter((name) => /^(expo|react-native|@react-native|@expo)\b/.test(name))
          .map((name) => `${item.name}: move ${name} to docs`),
      ];
    });
    none(wrong);
  });

  test('shows every component in the README', () => {
    const readme = read('README.md');
    none(
      items
        .filter(({ type }) => type === 'registry:ui' || type === 'registry:component')
        .filter(({ name }) => !readme.includes(`\`${name}\``))
        .map(({ name }) => name),
    );
  });
});

describe('code', () => {
  test('CMP-05, CMP-06: class names have no left or right', () => {
    const sided = [
      /(?<![\w-])-?(?:p[lr]|m[lr]|left|right|translate-x)-(?:\[|\d|px|full|auto)/,
      /(?<![\w-])(?:border-[lr]|rounded-(?:[lr]|[tb][lr]))\b/,
      // Android's text inputs need this one, see the rule
      /(?<!android:rtl:|[\w-])text-(?:left|right)\b/,
    ];
    const wrong = files
      .filter((path) => /^(registry|apps)\/.+\.tsx$/.test(path))
      .flatMap((path) =>
        read(path)
          .split('\n')
          .flatMap((line, i) =>
            sided.some((pattern) => pattern.test(line)) ? [`${path}:${i + 1} ${line.trim()}`] : [],
          ),
      );
    none(wrong);
  });

  test('THM-01: every colour is in the light and the dark theme', () => {
    const css = read('registry/theme/marvie-theme.css');
    const names = (theme) => {
      const block = css.match(new RegExp(`@variant ${theme} \\{([^}]*)\\}`))[1];
      return [...block.matchAll(/^\s*(--[\w-]+):/gm)].map(([, name]) => name).sort();
    };
    assert.ok(names('light').length > 0);
    assert.deepEqual(names('light'), names('dark'));
  });
});
