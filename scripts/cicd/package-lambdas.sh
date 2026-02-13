#!/usr/bin/env bash
set -e

SKIP_LAYER=false
APPS=()

# Parse arguments
while [[ $# -gt 0 ]]; do
  case $1 in
    --skip-layer)
      SKIP_LAYER=true
      shift
      ;;
    *)
      APPS+=("$1")
      shift
      ;;
  esac
done

if [ ${#APPS[@]} -lt 1 ]; then
  echo "Usage: $0 [--skip-layer] <app-name> [<app-name> ...]"
  echo ""
  echo "Options:"
  echo "  --skip-layer    Skip Lambda layer creation if layer zip already exists"
  exit 1
fi

WORKSPACE_ROOT=$(pwd)
DIST_DIR="$WORKSPACE_ROOT/dist/apps"
LAYER_DIR="$WORKSPACE_ROOT/.lambda_layer_temp"
LAYER_ZIP="$WORKSPACE_ROOT/lambda-layer.zip"

echo "DIST_DIR: $DIST_DIR"
echo "LAYER_DIR: $LAYER_DIR"
echo "LAYER_ZIP: $LAYER_ZIP"
echo "WORKSPACE_ROOT: $WORKSPACE_ROOT"
echo "APPS: ${APPS[@]}"

# Ensure bestzip exists (local install)
if ! npx --no-install bestzip --version >/dev/null 2>&1; then
  echo "Installing bestzip..."
  npm install --no-save bestzip
fi

echo "Using bestzip version: $(npx bestzip --version)"

# =========================
# 1️⃣ Build and zip each app
# =========================
for APP in "${APPS[@]}"; do
  echo "=== Building $APP ==="

  ZIP_FILE="$WORKSPACE_ROOT/$APP.zip"
  # Remove existing zip file before building (works on both Windows Git Bash/WSL and Linux)
  rm -f "$ZIP_FILE"

  npx nx build "$APP"

  APP_DIST="$DIST_DIR/$APP"
  MAIN_FILE="$APP_DIST/main.js"
  MAP_FILE="$APP_DIST/main.js.map"

  if [ ! -f "$MAIN_FILE" ]; then
    echo "Error: $MAIN_FILE not found"
    exit 1
  fi

  echo "Zipping $APP -> $ZIP_FILE"

  # Change to app dist directory to zip only the files without full paths
  cd "$APP_DIST"
  if [ -f "main.js.map" ]; then
    npx bestzip "$ZIP_FILE" "main.js" "main.js.map"
  else
    npx bestzip "$ZIP_FILE" "main.js"
  fi
  cd "$WORKSPACE_ROOT"

  echo "✅ $ZIP_FILE created"
done

# =========================
# 2️⃣ Create production Lambda Layer
# =========================
if [ "$SKIP_LAYER" = true ] && [ -f "$LAYER_ZIP" ]; then
  echo "⏭️  Skipping Lambda Layer creation (--skip-layer flag set and $LAYER_ZIP already exists)"
  echo "✅ Using existing Lambda Layer: $LAYER_ZIP"
else
  echo "Creating production Lambda Layer zip -> $LAYER_ZIP"

  # Remove existing lambda layer zip file before creating (works on both Windows Git Bash/WSL and Linux)
  rm -f "$LAYER_ZIP"

  rm -rf "$LAYER_DIR"
  mkdir -p "$LAYER_DIR"

  # Copy package files to layer directory for npm ci
  if [ ! -f "$WORKSPACE_ROOT/package-lock.json" ]; then
    echo "Error: package-lock.json not found. Please run 'npm install' first."
    exit 1
  fi

  cp "$WORKSPACE_ROOT/package.json" "$LAYER_DIR/"
  cp "$WORKSPACE_ROOT/package-lock.json" "$LAYER_DIR/"

  echo "Installing production dependencies..."
  npm ci --omit=dev --prefix "$LAYER_DIR"

  # Lambda layer structure: nodejs/node_modules/*
  mkdir -p "$LAYER_DIR/nodejs"
  mv "$LAYER_DIR/node_modules" "$LAYER_DIR/nodejs"

  # Change to layer directory to zip only nodejs/ without full paths
  cd "$LAYER_DIR"
  npx bestzip "$LAYER_ZIP" "nodejs"
  cd "$WORKSPACE_ROOT"

  rm -rf "$LAYER_DIR"

  echo "✅ Lambda Layer zip created: $LAYER_ZIP"
fi
