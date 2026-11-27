<h1 align="center"><img src=".github/readme/wordmark.svg" alt="Phasik" width="360"></h1>

**A particle instrument for designers.** Turn SVGs, shapes and type into living 3D particle clouds – then export them as images, vector files, video or a ready-made Framer component.

Free, open source, no account. Runs entirely in your browser.

<!-- TODO: hero GIF / short video (6–10 s loop) -->

**[Try it live →](#)** <!-- TODO: link once hosted -->

> **Beta.** This is `v0.1.0-beta.1` – the first public version. Things may still break. If they do, the **Feedback** button in the bottom-left corner tells us about it in under a minute.

---

## What it does

Bring in a shape, give it a material, make it move, take it somewhere else.

**Sources**
- Your own **SVG** (logos, icons, lettering) – drag it in
- **Basic shapes**: sphere, cube, torus or a flat surface – and you can combine several shapes in one layer
- **Type**: 30+ freely licensed typefaces from grotesk to blackletter, converted to outlines in the browser
- Up to 8 **layers** on desktop, each with its own look and effects

**Look**
- **Particles** as dots, grain, lit spheres, flakes that flash in the light, brush strokes, chalk – or your own SVG
- **Glow** with light rays and sparkle
- **Fur** that reacts to wind and force points – comb it with a brush
- **Fill** with smear trails and thickness
- **Light** you can move around the object, with a shadow side and backlight
- **Growth**: woven strands, lightning and neural nets that grow from points you set
- **Glitch** and **Scan** with HUD markers and wireframe

**Motion**
- **Wind**, flow and force points (pull, vortex)
- **Deform**: bend, twist, taper, wave – or sculpt by hand
- **Touch**: tap the shape and it glows, strikes lightning or sends a storm through the net
- **Reveal** animation and auto-rotate

**Fast results**
- **Looks** – curated starting points
- **Randomize** – rolls a new variation and keeps your shape; the history lets you jump back

**Stage**
- Formats for social (e.g. Story 9:16), desktop and print at 300 dpi; backgrounds (solid, linear, radial), room, floor shadow

## Export

| Output | What you get |
|---|---|
| **PNG** | Still image in high resolution |
| **SVG** | Real vectors, grouped by layer and effect – editable in Illustrator or Figma, or flattened per color |
| **Video** | MP4 or WebM, optionally as a seamless loop |
| **Framer** | A code component (`.tsx`) for your Framer site |
| **Preset** | Your whole scene as a preset – share it or load it again later |

## Who it's for

Designers, art directors and motion people who want a striking particle visual without writing shader code – for a landing page, a key visual, a social post or a logo animation.

## Getting started

**Online:** open the live version and start playing. <!-- TODO: link -->

**Offline:** Phasik is a single HTML file. Download `phasik.html` from the [latest release](#) <!-- TODO: link --> and open it in your browser – that's it. No install, no internet connection needed.

Works best in a current Chrome, Edge, Safari or Firefox on desktop or tablet. Phones work too, with fewer layers.

Press **?** in the app for navigation and shortcuts. The interface is available in **English and German**.

## Privacy

Everything happens on your device. Your files are not uploaded anywhere. The only data that leaves your browser is what you choose to send through the feedback form.

## Roadmap

Planned after the beta:
- Upload your own fonts (with credits)
- Background element blur
- Loops and more animation presets
- Next version of the Framer component
- More languages
- A how-to section in the help

## Build from source

```sh
npm install
npm run build      # → dist/phasik.html (single file, works offline – just open it)
```

```
src/index.html        page skeleton (placeholders @@…@@ are filled by the build)
src/main.js           entry
src/engine/           particle engine (three.js) – no editor dependencies
src/app/editor.js     editor UI
src/app/i18n.js       translations (src/i18n/de.json, en.json)
src/mark.js           animated wordmark / loader
src/framer/           Framer code component (exported from the editor)
styles/               CSS
fonts/                typefaces for the text tool + licenses
vendor/               opentype.js, UI fonts
tools/                build, smoke test, click test
```

Contributions, bug reports and ideas are welcome – open an issue or use the feedback button in the app.

## Credits

- Built with [three.js](https://threejs.org) and [opentype.js](https://opentype.js.org)
- Typefaces: see [fonts/README.md](fonts/README.md) for every font, its designer and license
- UI type: IBM Plex Mono and Silkscreen

## License

<!-- TODO: add LICENSE file (MIT) before the repo goes public -->
MIT © 2026 [Arne Steiger](https://arnesteiger.de)

Phasik is free to use for personal and commercial work. The bundled typefaces keep their own licenses – see [fonts/README.md](fonts/README.md).
