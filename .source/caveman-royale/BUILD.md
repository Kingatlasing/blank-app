# Building Caveman Royale

This folder is the game's source (Vite + three.js). The arcade serves the built game from `caveman-royale/`.
The models, textures and sounds are not copied here; they live once, in `caveman-royale/assets/`.

```
cd .source/caveman-royale
mkdir -p public/assets && cp -r ../../caveman-royale/assets/. public/assets/ && rm -f public/assets/index-* public/assets/arena-*
npm install
npm run dev      # play at the printed localhost link
npm run build    # then copy dist/ over ../../caveman-royale/ (delete the old index-*.js/css and arena-*.js/css first)
```

The folder name starts with a dot so the arcade does not list it as a game.
