// Baut aus den Quellen eine einzige, eigenständige HTML-Datei: dist/phasik.html
// Läuft ohne Server und ohne Netz (Doppelklick genügt).
import fs from "fs"
import path from "path"
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const read = (f) => fs.readFileSync(path.join(root, f), "utf8")
let html = read("src/index.html")
html = html.replace(/@@([^@\s]+)@@/g, (_, f) => read(f))
fs.mkdirSync(path.join(root, "dist"), { recursive: true })
fs.writeFileSync(path.join(root, "dist/phasik.html"), html)
console.log(`dist/phasik.html · ${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB`)
