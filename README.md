<p align="center">
  <img src=".github/readme/hero.webp" alt="The Phasik wordmark as a living particle cloud with fur, glow and a growing net" width="100%">
</p>

<h3 align="center">A particle instrument for designers.</h3>

<p align="center">
  Turn SVGs, shapes and type into living 3D particle clouds –<br>
  then take them out as images, vectors, video or a Framer component.
</p>

<p align="center">
  <!-- TODO: link once hosted -->
  <a href="#"><img src=".github/readme/btn-try.svg" alt="Try it live" height="48"></a>
  &nbsp;
  <!-- TODO: link to the latest release -->
  <a href="#"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/btn-download-dark.svg"><img src=".github/readme/btn-download-light.svg" alt="Download" height="48"></picture></a>
</p>

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/badges-dark.svg"><img src=".github/readme/badges-light.svg" alt="v0.1 beta · MIT · no account · works offline · DE · EN" height="26"></picture>
</p>

<br>

<img src=".github/readme/h-states.svg" alt="One shape, many states" height="34">

Bring in a shape, give it a material, make it move. Every effect works on every shape – mix them on up to eight layers.

<table>
  <tr>
    <td width="33%"><img src=".github/readme/tile-fur.webp" alt="A cube with glowing fur" width="100%"><br><img src=".github/readme/l-fur.svg" alt="Fur" height="22"></td>
    <td width="33%"><img src=".github/readme/tile-growth.webp" alt="A torus with lightning growing across it" width="100%"><br><img src=".github/readme/l-growth.svg" alt="Growth" height="22"></td>
    <td width="33%"><img src=".github/readme/tile-wind.webp" alt="A sphere scattering in the wind" width="100%"><br><img src=".github/readme/l-wind.svg" alt="Wind" height="22"></td>
  </tr>
  <!-- TODO: second row – Glow · Glitch · Touch or Randomize -->
</table>

<br>

<img src=".github/readme/h-inout.svg" alt="In · Out" height="34">

<picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/in-out-dark.svg"><img src=".github/readme/in-out-light.svg" alt="In: your SVG, a basic shape or type. Out: PNG, SVG, MP4, WebM, a Framer component or a preset" width="760"></picture>

SVG exports are real vectors, grouped by layer and effect – editable in Illustrator or Figma. Videos loop seamlessly. The Framer component drops straight into your site.

<br>

<img src=".github/readme/h-start.svg" alt="Get started" height="34">

**Online** – open the live version and start playing. <!-- TODO: link -->

**Offline** – Phasik is a single HTML file. Download it from the [latest release](#) <!-- TODO: link --> and open it in your browser. No install, no account, no internet needed.

Works best in a current Chrome, Edge, Safari or Firefox on desktop or tablet; phones work too, with fewer layers. Press <kbd>?</kbd> in the app for navigation and shortcuts.

**Your files stay on your device.** Nothing is uploaded. The only data that leaves your browser is what you choose to send through the feedback form.

> **Beta.** This is `v0.1.0-beta.1`. Things may still break – the **Feedback** button in the bottom-left corner tells us about it in under a minute.

<br>

<details>
<summary><b>Everything it can do</b></summary>
<br>

**Sources** – your own SVG (logos, icons, lettering) · sphere, cube, torus or a flat surface, several per layer · 30+ freely licensed typefaces from grotesk to blackletter · up to 8 layers on desktop

**Look** – particles as dots, grain, lit spheres, flakes that flash in the light, brush strokes, chalk or your own SVG · glow with light rays and sparkle · fur that reacts to wind and force points, combed with a brush · fill with smear trails and thickness · light you move around the object · growth: woven strands, lightning and neural nets · glitch and scan with HUD markers and wireframe

**Motion** – wind, flow and force points · bend, twist, taper, wave or sculpt by hand · touch: tap the shape and it glows, strikes lightning or sends a storm through the net · reveal animation and auto-rotate

**Fast results** – Looks as starting points · Randomize rolls a new variation and keeps your shape, with a history to jump back

**Stage** – formats for social, desktop and print at 300 dpi · solid, linear and radial backgrounds · room · floor shadow

**Export** – PNG in high resolution · SVG, editable or flattened per color · MP4 or WebM, optionally as a seamless loop · Framer code component (`.tsx`) · your whole scene as a preset
</details>

<details>
<summary><b>Roadmap</b></summary>
<br>

- Upload your own fonts (with credits)
- Background element blur
- Loops and more animation presets
- Next version of the Framer component
- More languages
- A how-to section in the help
</details>

<details>
<summary><b>Build from source</b></summary>
<br>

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
tools/                build, smoke test, click test, README graphics
```

Contributions, bug reports and ideas are welcome – open an issue or use the feedback button in the app.
</details>

<details>
<summary><b>Credits and license</b></summary>
<br>

Built with [three.js](https://threejs.org) and [opentype.js](https://opentype.js.org). UI type: IBM Plex Mono and Silkscreen. Every typeface in the text tool, its designer and license: [fonts/README.md](fonts/README.md).

<!-- TODO: add LICENSE file (MIT) before the repo goes public -->
MIT © 2026 Arne Steiger. Free for personal and commercial work. The bundled typefaces keep their own licenses.
</details>

<br>

<p align="center">
  <img src=".github/readme/outro.webp" alt="The Phasik wordmark melting into streaks of light" width="100%">
</p>

<p align="center"><img src=".github/readme/wordmark.svg" alt="Phasik" width="140" height="23"></p>
<p align="center"><sub>made in Hamburg by <a href="https://arnesteiger.de">Arne Steiger</a></sub></p>
