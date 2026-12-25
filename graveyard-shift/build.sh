#!/bin/sh
# bundle: shares Runecode's engine code (../runecode/src); needs three from npm
cd "$(dirname "$0")" && NODE_PATH=${NODE_PATH:-/home/claude/tools/node_modules} npx --prefix /home/claude/tools esbuild src/main.js --bundle --format=esm --target=es2020 --minify --outfile=main.js
