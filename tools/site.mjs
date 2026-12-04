// Schlanke Live-Seite für GitHub Pages: zieht die großen Inline-Blöcke aus dist/phasik.html in eigene Dateien.
// Grund: Link-Vorschauen (LinkedIn max. 3 MB, andere 5 MB) lesen die 6-MB-Datei nicht. Die Download-Datei bleibt all-in-one.
// node tools/site.mjs <dist/phasik.html> <ausgabeordner>
import fs from "fs"
import path from "path"
import crypto from "crypto"

const [src, out] = process.argv.slice(2)
if (!src || !out) throw new Error("Aufruf: node tools/site.mjs <dist/phasik.html> <ausgabeordner>")
let html = fs.readFileSync(src, "utf8")
fs.mkdirSync(path.join(out, "assets"), { recursive: true })

function emit(name, ext, body) {
  const hash = crypto.createHash("sha256").update(body).digest("hex").slice(0, 10)
  const file = `assets/${name}.${hash}.${ext}`
  fs.writeFileSync(path.join(out, file), body)
  return file
}
function take(re, label) {
  const m = html.match(re)
  if (!m) throw new Error(`site.mjs: Block „${label}“ nicht gefunden – Aufbau von src/index.html geändert?`)
  if (html.match(new RegExp(re.source, "g")).length !== 1) throw new Error(`site.mjs: Block „${label}“ mehrfach gefunden`)
  return m
}

const fonts = take(/<script type="application\/json" id="phFonts">([\s\S]*?)<\/script>/, "phFonts")
const fontsFile = emit("fonts", "json", fonts[1])
html = html.replace(fonts[0], () => `<script type="application/json" id="phFonts"></script>\n<script>window.__phFonts=fetch(${JSON.stringify(fontsFile)}).then(function(r){if(!r.ok)throw new Error(r.status);return r.text()})</script>`)

const ot = take(/<script>(var opentype=[\s\S]*?)<\/script>/, "opentype")
const otFile = emit("opentype", "js", ot[1])
html = html.replace(ot[0], () => `<script src="${otFile}"></script>`)

const main = take(/<script type="module">([\s\S]*?)<\/script>(?![\s\S]*<script type="module">)/, "main")
if (main[1].length < 500000) throw new Error("site.mjs: letztes Modul ist unerwartet klein – ist das wirklich die App?")
const mainFile = emit("phasik", "js", main[1])
html = html.replace(main[0], () => `<link rel="modulepreload" href="${mainFile}">\n<script type="module">try{document.getElementById("phFonts").textContent=await window.__phFonts}catch(e){console.warn("Phasik: Schriften nicht geladen",e)}await import(${JSON.stringify("./" + mainFile)})</script>`)

fs.writeFileSync(path.join(out, "index.html"), html)
const kb = (f) => (fs.statSync(path.join(out, f)).size / 1024).toFixed(0) + " KB"
console.log(`site: index.html ${kb("index.html")} · ${mainFile} ${kb(mainFile)} · ${otFile} ${kb(otFile)} · ${fontsFile} ${kb(fontsFile)}`)
