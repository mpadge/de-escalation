#!/usr/bin/env bash
# Compare {% placeholder "..." %} in site/ with the ids listed in PLACEHOLDERS.md.
set -euo pipefail
cd "$(dirname "$0")/.."

in_src=$(grep -rhoE '\{% placeholder "[^"]+"' site | sed -E 's/.*placeholder "([^"]+)"/\1/' | sort -u)
in_doc=$(grep -oE '^\| `[a-z0-9-]+`' PLACEHOLDERS.md | sed -E 's/^\| `([^`]+)`/\1/' | sort -u)

missing=$(comm -23 <(echo "$in_src") <(echo "$in_doc"))
stale=$(comm -13 <(echo "$in_src") <(echo "$in_doc"))
status=0
if [ -n "$missing" ]; then echo "In site/, not in PLACEHOLDERS.md:"; echo "$missing"; status=1; fi
if [ -n "$stale" ]; then echo "In PLACEHOLDERS.md, not in site/:"; echo "$stale"; status=1; fi
[ $status -eq 0 ] && echo "OK: $(echo "$in_src" | wc -l) placeholders match."
exit $status
