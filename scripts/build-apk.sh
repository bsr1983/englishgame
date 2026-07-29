#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "[1/3] Building uni-app assets for App..."
cd "$ROOT_DIR"
npx uni build -p app

echo "[2/3] Checking HBuilderX installation..."
HBX_APP="/Applications/HBuilderX.app"
HBX_BIN="$HBX_APP/Contents/MacOS/HBuilderX"

if [[ -x "$HBX_BIN" ]]; then
  echo "HBuilderX detected: $HBX_APP"
  echo "[3/3] Opening project in HBuilderX for cloud packaging..."
  open -a "$HBX_APP" "$ROOT_DIR"
  cat <<'EOF'

Next in HBuilderX:
1. Login to DCloud account
2. Click: Release -> Native App-Cloud Packaging
3. Select Android and start cloud packaging
4. Download generated APK and install on device

EOF
else
  cat <<'EOF'
HBuilderX is not installed in /Applications.
Please install HBuilderX first: https://www.dcloud.io/hbuilderx.html
Then run this script again.
EOF
  exit 1
fi
