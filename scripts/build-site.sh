#!/usr/bin/env bash
# Builds the website into site/: the playground as a demo, and the registry in r/.
#
# The site is published under a folder named after the repository. For another address, set BASE_URL,
# for example BASE_URL= for the root of a domain.
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
site=$root/site
export BASE_URL=${BASE_URL-/marvie-ui-kit}

rm -rf "$site"
(cd "$root" && bun run registry:build)
(cd "$root/apps/playground" && bunx expo export --platform web --output-dir "$site")

cp -r "$root/public/r" "$site/r"
# GitHub Pages shows this file for addresses it does not know. The app then opens the right page itself.
cp "$site/index.html" "$site/404.html"

echo "Built $site for the address ${BASE_URL:-/}"
