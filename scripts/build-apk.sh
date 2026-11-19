#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT_DIR"

if [[ ! -x "$ROOT_DIR/node_modules/.bin/uni" ]]; then
  echo "uni CLI is missing. Run: npm install" >&2
  exit 1
fi

echo "Building uni-app resources for App..."
npm run build:app

APP_DIST="$ROOT_DIR/dist/build/app"
if [[ ! -d "$APP_DIST" ]] || [[ -z "$(find "$APP_DIST" -mindepth 1 -maxdepth 1 -print -quit)" ]]; then
  echo "App resources were not generated at $APP_DIST; this is not an APK." >&2
  exit 1
fi

echo "App resources are ready at $APP_DIST"

HBX_APP="${HBX_APP:-/Applications/HBuilderX.app}"
HBX_BIN="$HBX_APP/Contents/MacOS/HBuilderX"
if [[ ! -d "$HBX_APP" || ! -x "$HBX_BIN" ]]; then
  echo "App resources were built successfully, but HBuilderX was not found at: $HBX_APP" >&2
  echo "Install HBuilderX or run: HBX_APP=/path/to/HBuilderX.app npm run build:apk" >&2
  exit 1
fi

echo "Opening project in HBuilderX for cloud packaging: $HBX_APP"
open -a "$HBX_APP" "$ROOT_DIR"
cat <<'EOF'

Resources are ready. In HBuilderX:
1. Log in to your DCloud account.
2. Choose Release -> Native App-Cloud Packaging.
3. Select Android and start cloud packaging.
4. Download the generated APK.
5. Verify it with: APK_DIR="$HOME/Downloads" npm run check:apk

This script does not generate or claim an APK. APK generation is completed by HBuilderX cloud packaging.
EOF
