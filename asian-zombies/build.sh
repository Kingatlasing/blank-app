#!/bin/sh
# Bundles src/ into game.js. Needs: npm i three@0.180.0 esbuild (NODE_PATH points at that node_modules).
cd "$(dirname "$0")" && "${NODE_PATH:-node_modules}/.bin/esbuild" src/main.js --bundle --minify --format=esm --target=safari16 --outfile=game.js
