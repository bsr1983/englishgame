#!/usr/bin/env bash
set -euo pipefail

if [[ "$#" -gt 1 ]]; then
  echo "Usage: $0 [apk-directory]" >&2
  exit 1
fi
APK_DIR="${1:-${APK_DIR:-$HOME/Downloads}}"
if [[ ! -d "$APK_DIR" ]]; then
  echo "APK directory does not exist: $APK_DIR" >&2
  exit 1
fi

if ! command -v unzip >/dev/null 2>&1; then
  echo "unzip is required to validate APK archives" >&2
  exit 1
fi

found=0
valid=0
invalid=0
while IFS= read -r -d '' apk; do
  if [[ ! -s "$apk" ]]; then
    continue
  fi
  found=1
  if ! unzip -tqq "$apk" >/dev/null 2>&1; then
    echo "Invalid APK ZIP archive: $apk" >&2
    invalid=1
    continue
  fi
  if ! unzip -l "$apk" 2>/dev/null | grep -Eq '[[:space:]]AndroidManifest\.xml$'; then
    echo "APK is missing AndroidManifest.xml: $apk" >&2
    invalid=1
    continue
  fi
  printf '%s\n' "$(cd "$(dirname "$apk")" && pwd)/$(basename "$apk")"
  valid=1
done < <(find "$APK_DIR" -maxdepth 1 -type f -name '*.apk' -print0)

if [[ "$valid" -eq 1 ]]; then
  exit 0
fi
if [[ "$found" -eq 1 || "$invalid" -eq 1 ]]; then
  echo "No valid APK found in $APK_DIR. Each APK must be a readable ZIP containing AndroidManifest.xml." >&2
  exit 1
fi

echo "No non-empty APK found in $APK_DIR. Resources may be ready, but cloud packaging has not produced/downloaded an APK." >&2
exit 2
