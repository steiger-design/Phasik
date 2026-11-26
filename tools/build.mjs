// Baut aus den Quellen eine einzige, eigenständige HTML-Datei: dist/phasik.html
// Läuft ohne Server und ohne Netz (Doppelklick genügt).
import fs from "fs"
import path from "path"
import zlib from "zlib"
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const read = (f, enc = "utf8") => fs.readFileSync(path.join(root, f), enc)

// Schriften für das Texttool: fonts/fonts.json + Dateien → kompaktes JSON (gzip + base64), wie es src/main.js erwartet
function phFonts() {
  const man = JSON.parse(read("fonts/fonts.json"))
  const fonts = man.fonts.map((f) => ({
    id: f.id, n: f.n, g: f.g,
    s: Object.fromEntries(Object.entries(f.s).map(([k, file]) => [k, zlib.gzipSync(read("fonts/" + file, null), { level: 9 }).toString("base64")])),
  }))
  return JSON.stringify({ groups: man.groups, fonts })
}

const gen = { phfonts: phFonts }
let html = read("src/index.html")
html = html.replace(/@@([^@\s]+)@@/g, (_, f) => (f.startsWith("gen:") ? gen[f.slice(4)]() : read(f)))
fs.mkdirSync(path.join(root, "dist"), { recursive: true })
fs.writeFileSync(path.join(root, "dist/phasik.html"), html)
console.log(`dist/phasik.html · ${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB`)
