// Zieht UI-Texte aus einer JS-Datei in src/i18n/de.json und ersetzt sie durch tx("schlüssel", {werte}).
// node tools/i18n-extract.cjs <datei> <vonZeile> <bisZeile> <präfix> [--dry]
// Regeln: Klartext-Strings immer; Template-Strings nur, wenn sie kein HTML-Gerüst (Tags mit Attributen)
// und keine geschweiften Klammern enthalten. Kurze Texte (≤ 3 Wörter) teilen sich einen Schlüssel ui.*.
const acorn = require(process.env.ACORN || "/opt/npm-tools/node_modules/acorn")
const walk = require(process.env.ACORN_WALK || "/opt/npm-tools/node_modules/acorn-walk")
const fs = require("fs"), path = require("path")
const [file, from, to, prefix] = process.argv.slice(2), dry = process.argv.includes("--dry")
const root = path.resolve(__dirname, ".."), dePath = path.join(root, "src/i18n/de.json")
const DE = JSON.parse(fs.readFileSync(dePath, "utf8"))
const src = fs.readFileSync(file, "utf8")
const ast = acorn.parse(src, { ecmaVersion: 2023, sourceType: "module", locations: true })
const GERMAN = /[äöüÄÖÜß„“]|\b(der|die|das|den|dem|und|oder|nicht|ist|mit|auf|für|ein|eine|einer|aus|an|zu|im|vom|von|bei|nach|nur|alle|wie|wird|werden|kein|keine|lang|drücken|ziehen|Ebene|Ebenen|Form|Farbe|Stärke|Größe|Richtung|Menge|Dichte|Länge|Tempo|Hintergrund|Rahmen|Licht|Fläche|Zufall|Wachstum|Bühne|Werkzeug|Schatten|Fell|Haare|Deckkraft|Weite|Dicke|Abstand|Glühen|Blitz|Gewitter|Kraftfelder|Wirbel|Punkte|Partikel|Ausrichtung|Verlauf|Raster|Lineal|Neu|neu|Zurück|zurück|Löschen|Kopie|Quelle|Darstellung|Funkeln|Strahlen|Schliere[n]?|Eigene|eigene|Aus|An|Vorn|Hinten|Oben|Unten|Links|Rechts|Mitte|Innen|Außen|Weich|Hart|Fein|Grob|Sehr|gesetzt|frontal|neutral|Ecke|Würfel|Kugel|Bild|Objekt|Text)\b/
const UIKEYS = new Set(["label", "title", "tip", "name", "hint", "sub", "text", "note", "desc", "ph", "placeholder", "aria", "head", "info", "lbl", "msg", "help", "caption"])
const NOCALL = /^(\$|\$\$|querySelector|querySelectorAll|getElementById|closest|matches|addEventListener|removeEventListener|getItem|setItem|removeItem|createElement|createElementNS|getAttribute|removeAttribute|hasAttribute|toggleAttribute|contains|add|remove|toggle|replace|replaceAll|import|require|getContext|postMessage|dispatchEvent|getPropertyValue|setProperty|split|join|indexOf|includes|startsWith|endsWith|match|test|padStart|toString|fetch|Error|Blob|RegExp|DOMParser|parseFromString|URL|Worker|tx|edit|get|set|path|fold|ctl)$/
const calleeName = (c) => (c.type === "Identifier" ? c.name : c.type === "MemberExpression" && !c.computed ? c.property.name : "")
const slug = (s) => s.replace(/<[^>]+>/g, " ").replace(/\{(\w+)\}/g, " ").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/Ä/g, "ae").replace(/Ö/g, "oe").replace(/Ü/g, "ue")
  .normalize("NFKD").replace(/[^\x00-\x7f]/g, "").toLowerCase().match(/[a-z0-9]+/g)?.slice(0, 4).join("_") || "x"
const hits = []
walk.fullAncestor(ast, (node, anc) => {
  if (node.type !== "Literal" && node.type !== "TemplateLiteral") return
  if (node.type === "Literal" && typeof node.value !== "string") return
  const L = node.loc.start.line; if (L < +from || L > +to) return
  const parent = anc[anc.length - 2]; if (!parent || parent.type === "TaggedTemplateExpression") return
  const raw = node.type === "Literal" ? node.value : node.quasis.map((q) => q.value.cooked).join("\u0001")
  const plain = raw.replace(/<[^>]+>/g, " ").replace(/\u0001/g, " ").trim()
  if (!/[A-Za-zÄÖÜäöü]{2,}/.test(plain)) return
  if (parent.type === "Property" && parent.key === node) return
  if (/^(ImportDeclaration|ExportNamedDeclaration|SwitchCase|MethodDefinition)$/.test(parent.type)) return
  if (parent.type === "BinaryExpression" && /^(===|!==|==|!=|in|instanceof)$/.test(parent.operator)) return
  if (parent.type === "MemberExpression" && parent.property === node) return
  if (parent.type === "AssignmentExpression" && parent.left.type === "MemberExpression" && /^(globalCompositeOperation|className|id|type|accept|key|cursor|lineCap|lineJoin|textAlign|textBaseline|font|fillStyle|strokeStyle|src|href|download)$/.test(parent.left.property.name || "")) return
  if (parent.type === "CallExpression" || parent.type === "NewExpression") {
    const nm = calleeName(parent.callee), isMember = parent.callee.type === "MemberExpression"
    if (isMember ? NOCALL.test(nm) : /^(\$|\$\$|tx|require|import|Blob|RegExp|URL|Worker|DOMParser|fetch|Error|fold|edit|get|set)$/.test(nm)) { if (!(nm === "fold" && parent.arguments[1] === node)) return }
    if (nm === "setAttribute" && parent.arguments[0] === node) return
  }
  const prop = parent.type === "Property" ? parent.key.name || parent.key.value : null
  // nie übersetzen: Bezeichner, Selektoren, Farben, CSS-Schriftangaben, Tag-Listen, interne Marker
  if (node.type === "Literal" && (/^[a-z]+[A-Z]\w*$/.test(raw) || /^[#.][\w-]+$/.test(raw) || /^#[0-9A-Fa-f]{3,8}$/.test(raw) || /^\d{3} \d+px /.test(raw) || /^[a-zA-Z]+(,[a-zA-Z]+)+$/.test(raw) || /^\|/.test(raw) || /(monospace|sans-serif|serif)\s*$/.test(raw) || /^\s*[\w-]+="[^"]*"\s*$/.test(raw))) return
  const german = GERMAN.test(plain) || (/[A-ZÄÖÜ][a-zäöüß]{2,}|[A-ZÄÖÜ]{4,}/.test(plain) && !/^[A-Z][a-z]+[A-Z]\w*$/.test(plain) && !/^[\w-]+\.\w+$/.test(plain) && !/^(Enter|Escape|Delete|Backspace|Space|Tab|Shift|Alt|Meta|Control|Arrow\w+|Key\w|Digit\d|MacIntel|Gray|RGB|CMYK|LAB|ASEF|IBM Plex Mono|Silkscreen|Phasik|PHASIK|SVG|PNG|MP4|WebM|ASE|HUD|JSON|Framer)$/.test(plain))
  if (!german && !(prop && UIKEYS.has(prop))) return
  if (node.type === "Literal" && /^[a-z][a-z0-9-]*$/.test(raw) && !german) return
  if (/<\w+[^>]*\s(class|style|id|data-[\w-]+|viewBox|role|tabindex|width|height|d|fill|stroke)=/.test(raw) || (node.type === "TemplateLiteral" && /[{}]/.test(raw.replace(/\u0001/g, "")))) { hits.push({ node, skip: "html" }); return }
  // Kontext für den Schlüssel
  let ctx = ""
  for (let i = anc.length - 2; i >= 0 && !ctx; i--) { const a = anc[i]; if (a.type === "SwitchCase" && a.test && typeof a.test.value === "string") ctx = a.test.value; else if (a.type === "FunctionDeclaration" && a.id) ctx = a.id.name; else if (a.type === "VariableDeclarator" && a.id.type === "Identifier" && /Function|Arrow/.test(a.init && a.init.type)) ctx = a.id.name; else if (a.type === "CallExpression" && calleeName(a.callee) === "fold" && a.arguments[0] && typeof a.arguments[0].value === "string") ctx = a.arguments[0].value }
  hits.push({ node, ctx: ctx || "x" })
})
// Platzhalter-Namen
function phName(e, used) {
  let n = e.type === "Identifier" ? e.name : e.type === "MemberExpression" && !e.computed ? e.property.name : e.type === "CallExpression" && e.arguments[0] ? (e.arguments[0].type === "Identifier" ? e.arguments[0].name : e.arguments[0].type === "MemberExpression" && !e.arguments[0].computed ? e.arguments[0].property.name : "") : ""
  n = (n || "v").replace(/[^A-Za-z0-9]/g, ""); if (!/^[A-Za-z]/.test(n)) n = "v" + n
  let k = n, i = 2; while (used.has(k)) k = n + i++; used.add(k); return k
}
const repl = hits.filter((h) => !h.skip), skipped = hits.filter((h) => h.skip)
const byStart = repl.sort((a, b) => a.node.start - b.node.start)
const newKeys = {}
function keyFor(text, ctx) {
  const words = text.replace(/<[^>]+>/g, " ").replace(/\{\w+\}/g, " ").trim().split(/\s+/).filter(Boolean).length
  const base = words <= 3 && !/\{\w+\}/.test(text) && !/^\s|\s$/.test(text) ? `ui.${slug(text)}` : `${prefix}.${ctx}.${slug(text)}`
  let k = base, i = 2
  while ((k in DE && DE[k] !== text) || (k in newKeys && newKeys[k] !== text)) k = base + i++
  newKeys[k] = text; return k
}
function render(start, end) {
  let out = "", pos = start
  for (const h of byStart) {
    const n = h.node; if (n.start < pos || n.end > end) continue
    out += src.slice(pos, n.start)
    if (n.type === "Literal") out += `tx(${JSON.stringify(keyFor(n.value, h.ctx))})`
    else {
      const used = new Set(), vars = []
      let text = ""
      n.quasis.forEach((q, i) => { text += q.value.cooked; if (i < n.expressions.length) { const e = n.expressions[i], nm = phName(e, used); vars.push(`${nm}: ${render(e.start, e.end)}`); text += `{${nm}}` } })
      out += vars.length ? `tx(${JSON.stringify(keyFor(text, h.ctx))}, { ${vars.join(", ")} })` : `tx(${JSON.stringify(keyFor(text, h.ctx))})`
    }
    pos = n.end
  }
  return out + src.slice(pos, end)
}
const result = render(0, src.length)
console.error(`${repl.length} ersetzt, ${Object.keys(newKeys).length} neue Schlüssel, ${skipped.length} HTML-Templates übersprungen (Zeilen: ${skipped.map((h) => h.node.loc.start.line).join(", ")})`)
if (dry) { console.log(JSON.stringify(newKeys, null, 1)); process.exit(0) }
fs.writeFileSync(file, result)
fs.writeFileSync(dePath, JSON.stringify({ ...DE, ...newKeys }, null, 1) + "\n")
