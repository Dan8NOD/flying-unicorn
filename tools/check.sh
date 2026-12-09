#!/bin/sh
# Toll booth: every change must pass this before it is committed (installed as .git/hooks/pre-commit).
#   tools/check.sh          run all checks
# Checks: JS parses, smoke tests pass, no API keys in tracked files, no oversized files.
# As a hook, $0 is the symlink .git/hooks/pre-commit, so "$(dirname "$0")/.." would be .git, where no game files are.
# Git runs hooks from the top of the work tree, so ask git first and fall back to the script's own folder.
top=$(git rev-parse --show-toplevel 2>/dev/null)
[ -n "$top" ] && [ -f "$top/tools/check.sh" ] || top="$(dirname "$0")/.."
cd "$top" || exit 1
fail=0
# osascript is the Mac's built-in JavaScript; a machine without it (Windows, Linux) uses Node, the same way CI does.
if ! command -v osascript >/dev/null 2>&1; then
  for f in game.js stages.js audio.js net.js sw.js; do node --check "$f" || fail=1; done
  # Judge by the exit code too: a test file that crashes prints no FAIL line.
  if ! out=$(node tools/test.js 2>&1); then echo "$out" | grep -E "FAIL|failed|Error"; echo "TESTS: node tools/test.js did not pass"; fail=1; fi
else
for f in game.js stages.js audio.js net.js sw.js; do
  osascript -l JavaScript -e "ObjC.import('Foundation'); var s=\$.NSString.stringWithContentsOfFileEncodingError('$PWD/$f',4,null).js; try { new Function(s); '' } catch(e) { 'SYNTAX $f: ' + e }" | grep SYNTAX && fail=1
done
if ! out=$(osascript -l JavaScript tools/test.js 2>&1); then printf '%s\n' "$out"; echo "TESTS: osascript tools/test.js did not pass"; fail=1; fi
fi
if git grep -nE "msy_[A-Za-z0-9]{20,}|sk_[a-f0-9]{30,}" -- . ':!tools/check.sh' >/dev/null 2>&1; then echo "KEYS: an API key is in a tracked file"; fail=1; fi
big=$(git ls-files -z | xargs -0 ls -l 2>/dev/null | awk '$5 > 1572864 {print $9}')
[ -n "$big" ] && { echo "SIZE: files over 1.5 MB:"; echo "$big"; fail=1; }
[ $fail = 0 ] && echo "toll booth: all checks passed" || echo "toll booth: FAILED (fix the items above)"
exit $fail
