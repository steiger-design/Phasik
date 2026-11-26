// Findet UI-Texte (Stringliterale + Template-Strings) in einer JS-Datei.
// node tools/i18n-scan.cjs src/app/editor.js [vonZeile] [bisZeile] → JSON-Liste auf stdout
const acorn = require(process.env.ACORN || "/opt/npm-tools/node_modules/acorn")
const walk = require(process.env.ACORN_WALK || "/opt/npm-tools/node_modules/acorn-walk")
const fs = require("fs")
const [file, from = 0, to = 1e9] = process.argv.slice(2)
const src = fs.readFileSync(file, "utf8")
const ast = acorn.parse(src, { ecmaVersion: 2023, sourceType: "module", locations: true, ranges: true })
const GERMAN = /[äöüÄÖÜß„“]|\b(der|die|das|den|dem|und|oder|nicht|ist|mit|auf|für|ein|eine|einer|aus|an|zu|im|in|vom|von|bei|nach|nur|alle|wie|wird|werden|kein|keine|lang|drücken|ziehen|Ebene|Ebenen|Form|Farbe|Stärke|Größe|Richtung|Menge|Dichte|Länge|Tempo|Hintergrund|Rahmen|Licht|Fläche|Zufall|Wachstum|Bühne|Werkzeug|Schatten|Fell|Haare|Deckkraft|Weite|Dicke|Abstand|Glühen|Blitz|Gewitter|Kraftfelder|Wirbel|Punkte|Partikel|Ausrichtung|Verlauf|Raster|Lineal|Neu|neu|Zurück|zurück|Löschen|Kopie|Quelle|Darstellung|Funkeln|Strahlen|Schliere[n]?|Eigene|eigene|Auto|Aus|An|Vorn|Hinten|Oben|Unten|Links|Rechts|Mitte|Innen|Außen|Weich|Hart|Fein|Grob|Sehr)\b/
const UIKEYS = new Set(["label", "title", "tip", "name", "hint", "sub", "text", "note", "desc", "ph", "placeholder", "aria", "head", "info", "lbl", "msg", "help", "caption", "unitLabel", "off", "on"])
const NOCALL = /^(\$|\$\$|querySelector|querySelectorAll|getElementById|closest|matches|addEventListener|removeEventListener|getItem|setItem|removeItem|createElement|createElementNS|getAttribute|removeAttribute|hasAttribute|toggleAttribute|contains|add|remove|toggle|replace|import|require|getContext|postMessage|dispatchEvent|getPropertyValue|setProperty|split|join|indexOf|includes|startsWith|endsWith|match|test|padStart|toString|fetch|Error|Blob|RegExp|DOMParser|parseFromString|URL|Worker)$/
const out = []
function calleeName(c) { return c.type === "Identifier" ? c.name : c.type === "MemberExpression" && !c.computed ? c.property.name : "" }
walk.fullAncestor(ast, (node, anc) => {
  if (node.type !== "Literal" && node.type !== "TemplateLiteral") return
  if (node.type === "Literal" && typeof node.value !== "string") return
  const L = node.loc.start.line; if (L < +from || L > +to) return
  const parent = anc[anc.length - 2]; if (!parent) return
  if (parent.type === "TaggedTemplateExpression") return
  const raw = node.type === "Literal" ? node.value : node.quasis.map((q) => q.value.cooked).join("${}")
  const text = raw.replace(/<[^>]+>/g, " ").replace(/\$\{\}/g, " ").trim()
  if (!/[A-Za-zÄÖÜäöü]{2,}/.test(text)) return
  if (/^<(svg|path|g |circle|rect|line|polyline|polygon|ellipse|defs|filter|feGaussian|linearGradient|radialGradient|stop|text|use|mask|clipPath|pattern|metadata|!--)/.test(raw.trim()) && !GERMAN.test(text)) return
  // Kontext
  if (parent.type === "Property" && parent.key === node) return
  if (parent.type === "MethodDefinition" || parent.type === "ImportDeclaration" || parent.type === "ExportNamedDeclaration") return
  if (parent.type === "BinaryExpression" && /^(===|!==|==|!=|in|instanceof)$/.test(parent.operator)) return
  if (parent.type === "SwitchCase") return
  if (parent.type === "MemberExpression" && parent.property === node) return
  if (parent.type === "CallExpression" || parent.type === "NewExpression") {
    const nm = calleeName(parent.callee)
    if (NOCALL.test(nm)) return
    if (nm === "setAttribute" && parent.arguments[0] === node) return
  }
  const prop = parent.type === "Property" ? (parent.key.name || parent.key.value) : null
  const uiByKey = prop && UIKEYS.has(prop)
  const german = GERMAN.test(text)
  if (!german && !uiByKey) return
  // reine Bezeichner / CSS / Pfade raus
  if (/^[\w.#:\-\[\]=" >*,()%]+$/.test(raw) && !/\s/.test(raw.trim()) && !german) return
  out.push({ line: L, start: node.start, end: node.end, kind: node.type === "Literal" ? "str" : "tpl", prop, raw: raw.length > 200 ? raw.slice(0, 200) + "…" : raw })
})
out.sort((a, b) => a.start - b.start)
console.log(JSON.stringify(out, null, 0).replace(/},{/g, "},\n{"))
