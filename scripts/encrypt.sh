#!/usr/bin/env bash
# Encrypt every HTML page in _site/ into encrypted/ with StatiCrypt.
# The password comes from the environment only: STATICRYPT_PASSWORD.
# 404.html stays unencrypted (it has no content; the server returns it for any
# unknown URL, where a password prompt would make no sense).
set -euo pipefail
cd "$(dirname "$0")/.."

: "${STATICRYPT_PASSWORD:?Set STATICRYPT_PASSWORD (16+ random characters) in the environment.}"
[ -f .staticrypt.json ] || { echo "Missing .staticrypt.json (the committed salt). Do not regenerate it." >&2; exit 1; }
[ -d _site ] || { echo "No _site/. Run 'npm run build' first." >&2; exit 1; }

# Custom prompt template = StatiCrypt's own, with two changes: the page has a
# language, and "Remember me" is checked by default (decision 8).
tmpl=$(mktemp --suffix=.html)
trap 'rm -f "$tmpl"' EXIT
sed -e 's|<html class="staticrypt-html">|<html lang="en" class="staticrypt-html">|' \
    -e 's|name="remember" />|name="remember" checked />|' \
    node_modules/staticrypt/lib/password_template.html > "$tmpl"
grep -q '<html lang="en"' "$tmpl" && grep -q 'name="remember" checked' "$tmpl" \
  || { echo "Template patch did not apply: StatiCrypt's template changed." >&2; exit 1; }

rm -rf encrypted
# Run from inside _site and pass its entries one by one, so the output is flat
# (a directory argument would add "_site/" to every output path). 404.html is
# left out of the list and copied as-is below.
(cd _site && npx --no-install staticrypt $(ls | grep -vx '404.html') -r -d ../encrypted -c ../.staticrypt.json \
  --template "$tmpl" \
  --template-title "Private preview" \
  --template-instructions "This is a private preview. Enter the password you were given." \
  --template-placeholder "Password" \
  --template-color-primary "#0b5563" \
  --template-color-secondary "#f4f4f4" \
  --remember 0)

cp _site/404.html encrypted/404.html
echo "Encrypted $(find encrypted -name '*.html' | wc -l) HTML files into encrypted/"
