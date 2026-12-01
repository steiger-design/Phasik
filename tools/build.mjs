// Baut aus den Quellen eine einzige, eigenständige HTML-Datei: dist/phasik.html
// Läuft ohne Server und ohne Netz (Doppelklick genügt).
import fs from "fs"
import path from "path"
import zlib from "zlib"
import * as esbuild from "esbuild"
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const read = (f, enc = "utf8") => fs.readFileSync(path.join(root, f), enc)
const pkg = JSON.parse(read("package.json"))

// Schriften für das Texttool: fonts/fonts.json + Dateien → kompaktes JSON (gzip + base64), wie es src/main.js erwartet
function phFonts() {
  const man = JSON.parse(read("fonts/fonts.json"))
  const fonts = man.fonts.map((f) => ({
    id: f.id, n: f.n, g: f.g,
    s: Object.fromEntries(Object.entries(f.s).map(([k, file]) => [k, zlib.gzipSync(read("fonts/" + file, null), { level: 9 }).toString("base64")])),
  }))
  return JSON.stringify({ groups: man.groups, fonts })
}

// Hauptskript samt three.js und Muxern zu einem Modul bündeln (keine Abhängigkeit zur Laufzeit aus dem Netz)
function main() {
  const r = esbuild.buildSync({
    entryPoints: [path.join(root, "src/main.js")], bundle: true, format: "esm", target: "es2020",
    write: false, charset: "utf8", define: { __PHASIK_VERSION__: JSON.stringify(pkg.version) }, legalComments: "inline", logLevel: "warning",
  })
  return "\n" + r.outputFiles[0].text
}

// CSS mit url(...) → Daten-URI (Schriften landen in der Datei)
const mime = { woff2: "font/woff2", woff: "font/woff", ttf: "font/ttf", otf: "font/otf", svg: "image/svg+xml", png: "image/png" }
function css(file) {
  return read(file).replace(/url\(([^)"']+)\)/g, (m, u) => {
    if (/^(data:|https?:)/.test(u)) return m
    const f = path.join(path.dirname(file), u), ext = path.extname(f).slice(1)
    return `url(data:${mime[ext]};base64,${read(f, null).toString("base64")})`
  })
}

// Texte: jeder Schlüssel im Gerüst muss in de.json stehen, und der Text im Gerüst muss dem Wörterbuch entsprechen
function checkTexts(html) {
  const de = JSON.parse(read("src/i18n/de.json")), bad = []
  const unesc = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
  for (const m of html.matchAll(/data-t(-html|-title|-aria|-ph)?="([^"]+)"/g)) if (!(m[2] in de)) bad.push("fehlt in de.json: " + m[2])
  for (const m of html.matchAll(/<(\w+)[^<>]*\sdata-t="([^"]+)"[^<>]*>([^<]*)<\/\1>/g)) if (m[2] in de && unesc(m[3]) !== de[m[2]]) bad.push(`weicht ab: ${m[2]} „${m[3]}“ ≠ „${de[m[2]]}“`)
  if (bad.length) console.warn("Texte:\n  " + bad.join("\n  "))
}

// Phasik_04: Die Engine für Framer (Player + Engine + three.js) wird als eigenes ES-Modul mit fester Version gebaut
// und über GitHub Pages ausgeliefert: site/player/<version>/phasik-player.js (bleibt im Repo, alte Versionen bleiben erreichbar).
// Die Framer-Datei selbst enthält nur noch Szene + Hülle – klein genug zum Einfügen im Framer-Editor.
const PLAYER_URL = `https://steiger-design.github.io/Phasik/player/${pkg.version}/phasik-player.js`
function buildPlayer() {
  const out = path.join(root, "site/player", pkg.version, "phasik-player.js")
  const r = esbuild.buildSync({
    entryPoints: [path.join(root, "src/player/framer-entry.js")], bundle: true, format: "esm", minify: true, target: "es2019",
    write: false, charset: "utf8", legalComments: "none", logLevel: "warning",
  })
  const lic = read("node_modules/three/LICENSE").trim().split("\n").map((l) => " * " + l).join("\n")
  const head = `/*! Phasik Player ${pkg.version} · © 2026 Arne Steiger · MIT · https://github.com/steiger-design/Phasik\n * Enthält three.js:\n${lic}\n */\n`
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, head + r.outputFiles[0].text)
  console.log(`site/player/${pkg.version}/phasik-player.js · ${(fs.statSync(out).size / 1024).toFixed(0)} KB`)
}
function framerTemplate() {
  const tpl = read("src/framer/Phasik04.tsx")
  if (!tpl.includes("@@PLAYER_URL@@")) throw new Error("Phasik04.tsx: Platzhalter fehlt")
  return tpl.replace("@@PLAYER_URL@@", PLAYER_URL)
}
function phFramer() { buildPlayer(); return JSON.stringify(zlib.gzipSync(framerTemplate(), { level: 9 }).toString("base64")) }
const gen = { phfonts: phFonts, main, phframer: phFramer }
let html = read("src/index.html")
checkTexts(html)
html = html.replace(/@@([^@\s]+)@@/g, (_, f) => (f.startsWith("gen:") ? gen[f.slice(4)]() : f.startsWith("css:") ? css(f.slice(4)) : read(f)))
fs.mkdirSync(path.join(root, "dist"), { recursive: true })
fs.writeFileSync(path.join(root, "dist/phasik.html"), html)
console.log(`dist/phasik.html · ${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB`)
