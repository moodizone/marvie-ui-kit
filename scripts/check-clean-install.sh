#!/usr/bin/env bash
# Installs every registry item into a new Expo app with the real shadcn CLI, then type-checks it.
#
# The setup files come from the code blocks in README.md, so the instructions are tested as well.
# The app goes into a temporary folder that is removed at the end. Set KEEP_APP=1 to look at it.
# Set PORT=4875 if `bun run registry:serve` is already using the usual port.
set -euo pipefail

SDK=58
PORT=${PORT:-4874}
root=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/marvie-clean-XXXXXX")
app=$work/app
server=

cleanup() {
  if [ -n "$server" ]; then kill "$server" 2>/dev/null || true; fi
  if [ -n "${KEEP_APP:-}" ]; then echo "Kept $app"; else rm -rf "$work"; fi
}
trap cleanup EXIT

step() { printf '\n== %s\n' "$1"; }

# Prints the first code block of a language in the README.
readme_block() {
  awk -v open="\`\`\`$1" '
    { line = $0; sub(/^ +/, "", line) }
    !inside && line == open { inside = 1; next }
    inside && line == "```" { exit }
    inside { sub(/^   /, ""); print }
  ' "$root/README.md"
}

# Reads a value out of registry.json or package.json.
read_json() { node -p "const r = require('$root/$1'); $2"; }

step 'Build and serve the registry'
(cd "$root" && bun run registry:build >/dev/null)
python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$root/public" >/dev/null 2>&1 &
server=$!
for _ in $(seq 50); do curl -sf "http://localhost:$PORT/r/theme.json" >/dev/null && break; sleep 0.1; done
kill -0 "$server" || { echo "Port $PORT is in use."; exit 1; }

step "Create an Expo SDK $SDK app"
bunx create-expo-app@5 "$app" --template "default@sdk-$SDK" --yes
cd "$app"

step 'Set it up as the README says'
touch src/global.css
{ readme_block css; cat src/global.css; } >src/global.css.new && mv src/global.css.new src/global.css
readme_block js >metro.config.js
# The README names the published registry, or the local one before the launch. Test this copy instead.
readme_block json | sed -E "s#\"@marvie\": \"[^\"]+\"#\"@marvie\": \"http://localhost:$PORT/r/{name}.json\"#" >components.json
grep -q "localhost:$PORT" components.json

step 'Add every item'
mapfile -t items < <(read_json registry.json "r.items.map((item) => '@marvie/' + item.name).join('\n')")
bunx "shadcn@$(read_json package.json r.devDependencies.shadcn)" add "${items[@]}" --yes

step 'Install the native packages their docs ask for'
mapfile -t native < <(read_json registry.json "[...new Set(r.items.flatMap((item) =>
  [...(item.docs ?? '').matchAll(/npx expo install (.+)/g)].flatMap((m) => m[1].split(' '))))].join('\n')")
echo "${native[*]}"
bunx expo install "${native[@]}"

step 'Generate types, as the first start does'
bunx uniwind generate-artifacts --css ./src/global.css --dts ./src/uniwind-types.d.ts
bunx expo customize tsconfig.json

step 'Type-check'
bunx tsc --noEmit

step 'Check that every package has the version this SDK expects'
bunx expo install --check

echo
echo "All ${#items[@]} items install and type-check."
