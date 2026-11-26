# Phasik

Particle instrument for designers – turns SVGs, shapes and text into animated 3D particle clouds. Runs entirely in the browser, no account.

> Work in progress – first public beta (`v0.1.0-beta.1`) coming soon. A proper README follows.

## Build

```sh
npm install
npm run build      # → dist/phasik.html (single file, works offline – just open it)
```

## Project layout

```
src/index.html        page skeleton (placeholders @@…@@ are filled by the build)
src/main.js           entry
src/engine/           particle engine (three.js) – no editor dependencies
src/app/editor.js     editor UI
src/mark.js           animated wordmark / loader
src/framer/           Framer code component (exported from the editor)
styles/               CSS
fonts/                typefaces for the text tool + licenses
vendor/               opentype.js, UI fonts
tools/                build, smoke test, click test
```

© 2026 Arne Steiger
