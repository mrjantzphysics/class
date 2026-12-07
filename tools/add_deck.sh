#!/bin/sh
# Turn a slide deck PDF into the site's slide images.
#   sh tools/add_deck.sh <deck-id> <path/to/deck.pdf>
# Makes slides/<deck-id>/01.jpg, 02.jpg, ... (1000 px wide) and prints the slide count.
# Then add the deck to its unit file:  Object.assign(DECKS, { <deck-id>: { n: <count>, src: "<name>" } });
# and set deck: "<deck-id>" on the section. Deck ids: h = honors, g = general, then unit + section (h31, g33).
set -e
id="$1"; pdf="$2"
[ -n "$id" ] && [ -f "$pdf" ] || { echo "usage: sh tools/add_deck.sh <deck-id> <deck.pdf>"; exit 1; }
cd "$(dirname "$0")/.."
tmp=$(mktemp -d); cp "$pdf" "$tmp/deck.pdf"
rm -rf "slides/$id"; mkdir -p "slides/$id"
pdftoppm -jpeg -jpegopt quality=72 -scale-to-x 1000 -scale-to-y -1 "$tmp/deck.pdf" "slides/$id/s"
i=1; for f in $(ls "slides/$id" | sort); do mv "slides/$id/$f" "slides/$id/$(printf %02d $i).jpg"; i=$((i+1)); done
rm -rf "$tmp"
echo "$id: $((i-1)) slides"
