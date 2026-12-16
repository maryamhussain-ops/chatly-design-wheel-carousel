#!/bin/zsh
D="$1"; shift
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
URL="file://$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$D/src/index.html")"
PROF=/private/tmp/claude-501/s/209735056633/scratchpad/chprof
for s in "$@"; do
  "$CH" --headless=new --disable-gpu --hide-scrollbars --user-data-dir=$PROF --force-device-scale-factor=1 --window-size=1080,1350 --virtual-time-budget=1500 --screenshot="$D/mockups/slide-$(printf %02d $s).png" "$URL?s=$s" >/dev/null 2>&1
done
ls -la "$D/mockups"
