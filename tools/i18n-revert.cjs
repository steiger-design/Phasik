// Macht tx("schlüssel") für reine Strings wieder zum Literal (für Fehltreffer: Bezeichner, Code-Bausteine).
// node tools/i18n-revert.cjs <datei> key1 key2 …
const fs = require("fs"), path = require("path")
const [file, ...keys] = process.argv.slice(2)
const dePath = path.join(__dirname, "../src/i18n/de.json"), DE = JSON.parse(fs.readFileSync(dePath, "utf8"))
let src = fs.readFileSync(file, "utf8")
for (const k of keys) {
  if (!(k in DE)) { console.error("unbekannt:", k); continue }
  const re = new RegExp(`tx\\(${JSON.stringify(k).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\)`, "g")
  const n = (src.match(re) || []).length; src = src.replace(re, () => JSON.stringify(DE[k]))
  if (/tx\(/.test(src) && src.includes(`"${k}"`)) console.error("noch in Gebrauch (mit Werten?):", k)
  else delete DE[k]
  console.error(k, "→", n, "×")
}
fs.writeFileSync(file, src); fs.writeFileSync(dePath, JSON.stringify(DE, null, 1) + "\n")
