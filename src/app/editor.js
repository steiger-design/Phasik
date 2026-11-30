// Phasik-Editor: Preset-Schema, Bühne, Ebenen, Zustand, UI, Module, Export, Standbild, Video, Start
import { THREE, SHAPES, SHAPE_ORDER, parseColor, prepCustomShape, createEngine } from "../engine/engine.js"
import { hx2, toHex, bgStops, stopsAt, bgDrawStops } from "../engine/gradient.js"
import { t as tx, lang, setLang } from "./i18n.js"
const UNTITLED = new Set(["Unbenannt", "Untitled", ""])
// Zahlen in der Sprache der Oberfläche: Dezimalkomma bzw. -punkt, Tausender
const DEC = lang === "de" ? "," : ".", LOC = lang === "de" ? "de-DE" : "en-US"

// =====================================================================
// PRESET-SCHEMA v1 (siehe Doc „Preset-Schema & Framer-Brücke“)
// Der Editor-Zustand IST das Preset. Undo, Link und Export sind Nebenprodukte.
// =====================================================================
// Version kommt beim Bauen aus package.json (tools/build.mjs → __PHASIK_VERSION__)
const RELEASE = __PHASIK_VERSION__, APP = "Phasik " + RELEASE, ENGINE_V = "1.2", COPY = "© 2026 Arne Steiger"
const RELEASE_LABEL = RELEASE.replace(/^(\d+\.\d+)\.\d+-beta\.\d+$/, "$1 Beta") // 0.1.0-beta.1 → „0.1 Beta“
const today = new Date().toISOString().slice(0, 10)
const DEFAULT = {
  phasik: 1, engine: ENGINE_V,
  meta: { name: tx("ui.unbenannt"), created: today, app: APP },
  source: { type: "primitive", shape: "sphere" },
  form: { fill: "shell", extrusion: 0.5, relief: 0, dust: 0, dustR: 0.5, pointSize: 1, color: "auto", grad: { on: false, mode: "object", angle: 0, stops: [] }, depth: 0.7, core: 0, fog: 0,
          t: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, sx: 1, sy: 1, sz: 1 }, smooth: 0.15,
          particle: { shape: "dot", spin: 0.35, follow: false, align: "", glitter: 0.5, svg: "", name: "" }, edge: 0, back: 0.2,
          face: { on: false, mode: "original", color: "auto", stops: [], angle: 0, opacity: 1, blur: 0, place: "front", wave: 0, offset: 0, blend: "normal", depth: 0, smear: { on: false, angle: 0, len: 0.5, fade: 0.5, streak: 0.6, glow: 0.5 } } },
  forms: [],
  fx: { deform: true, paint: true }, // 18a: Verformer / Gemaltes je Ebene an/aus (Werte bleiben)
  grow: { on: false, seeds: [], kind: "vein", /* 26a3: Geflecht als Standard */ length: 0.5, branch: 0.5, strands: 3, thick: 0.35, curl: 0.5, sway: 0.4, mode: "reveal", speed: 0.5, color: "auto", opacity: 0.9, freq: 0.5, jag: 0.5, target: "out", boltSeed: 0, vDens: 0.7, vFine: 0.7, vReach: 0.4, vSpill: 0.25, hidePts: false, nDens: 0.5, nMesh: 0.6, nWeb: 0.5, light: true, imp: { on: false, freq: 0.5, speed: 0.5, bright: 0.8, flick: 0.3, color: "auto" } }, // 25a: Wachstum je Ebene
  deform: [], // 17a: Verformer-Stapel je Ebene [{ id, type, on, amt, axis, freq, speed }]
  paint: { v1: "", d: "", box: [0, 0, 0], inv: { dens: false }, color: "signal", furOnly: false, furColor: "#1A1816" }, // 16a/16b: Malvolumen je Ebene (d = alle Kanäle, v1 = Format 16a)
  glow: { enabled: false, beam: { on: false, length: 0.5, amount: 0.6, both: false, follow: true, angle: 315, kind: "one", glints: 0.5, arms: 4, rot: 0 }, like: false, light: "auto", outer: 0.5, inner: 0.3, radius: 0.5, color: "auto", furGrad: 0, pulse: 0, reach: 1, curve: "capped", blend: "auto", pulseSpeed: 0.45, pulseLength: 0.5, pulseCount: 1, pulseRandom: 1 },
  // Ebenen (10b): Reihenfolge = Tiefe (0 liegt ganz hinten). Die aktive Ebene steht oben im Preset (data: null),
  // alle anderen tragen ihre Werte in data. Szene (Hintergrund, Ausgabe, Kamera, HUD, Besucher) gilt für alle.
  layers: [{ id: "L1", name: "", visible: true, opacity: 1, motion: 1, blend: "normal", color: "signal", data: null }],
  layer: 0,
  wind: { enabled: true, show: true, strength: 0.5, gust: 0.4, turbulence: 0, swirl: 0.5, flow: 0, trails: 0.55, direction: 15, tilt: 0, vortices: [], spark: 0, sparkLife: 0.5, sparkCool: 0.4, sparkGrad: { on: false, stops: [] }, sparkColor: "auto" },
  fur: { catch: 0, light: "auto", enabled: false, points: true, mode: "fur", length: 0.45, share: 0.5, grow: 1, stiffness: 0.35, variance: 0.6, outliers: 0, tufts: 0, wave: 0.4, waber: 0.4, thickness: 1.2, taper: 0.85 },
  motion: { intro: true, introStyle: "cloud", drift: 0.5, settle: 4, returnHome: true, homeDelay: 4, spin: 0, direction: 1 },
  interaction: { drag: true, touch: "both", storm: { on: false }, bolt: { on: false, length: 0.5, color: "#BFE3FF" }, ember: { on: false, radius: 0.5, hold: 0.5 }, glitch: { colorA: "#FF4A5C", colorB: "#5FD4FF", look: "riss", strength: 1, radius: 1, dir: "h", scan: 0, noise: 0, shape: "rect" } },
  hud: { style: "tech", frame: "square", colors: { frame: "auto", line: "auto", text: "signal", mark: "signal" }, font: "mono", fontName: "", size: 10, stroke: 1, lineWidth: 1, fill: 0, count: 10,
         words: ["SIGNAL", "PHASE", "DRIFT", "NODE", "TRACE", "LOCK", "VECTOR", "FLUX", "STATE"], dingbats: true,
         mark: "auto", markWhere: "corner", markShare: 0.3, markSize: 1, markSvg: "", markName: "", fillGrad: false, fillColor2: "auto", fillBlend: "normal", // 19a: Zeichen + Füllung
         wire: { shape: "off", show: "always", div: 4, color: "auto", opacity: 0.6, stroke: 1, gap: 0.06 }, // 19c: Drahtgitter
         hero: { on: false, count: 3, size: 120, items: [{ label: "ART DIRECTION", img: "", name: "" }, { label: "CONCEPT", img: "", name: "" }, { label: "UX/UI", img: "", name: "" }] } }, // 19b: Hero-Tracker
  room: { on: false, style: "raster", depth: 0.5, horizon: 0.5, cells: 8, color: "auto", opacity: 0.35, stroke: 1, ceiling: false, blend: "normal", fade: 0 },
  bgEl: { on: false, svg: "", name: "", x: 0.5, y: 0.5, size: 0.6, rot: 0, opacity: 1, blend: "normal", tint: "auto" },
  cglitch: { on: false, style: "streifen", min: 5, max: 10, dir: "wind", strength: 0.6, amount: 0.45, barW: 0.35, fine: 0.6, near: 0.7, colorA: "#FF4A5C", colorB: "#3D8BFF", seed: 7 }, // 9b: Canvas-Glitch über alles (style: weitere Arten später)
  background: { enabled: false, type: "color", color: "#0B0C0F", color2: "#3A2E26", stops: [], angle: 180, cx: 0.5, cy: 0.45, spread: 1 },
  budget: "normal", // 24c: Punktdichte normal · fein · max (Desktop 24k · 60k · 120k, Tablet/Handy 12k · 24k · 40k)
  light: { enabled: true, x: -0.72, y: 0.42, back: false, depth: 0.8, hard: 0.45, color: "auto" }, // 24a: raumfestes Licht für alle Ebenen
  floor: { shadow: 0.85, size: 1, soft: 0.5, gap: 0.5, color: "auto" }, // 11b: Bodenschatten · 21c: auch im Export (Standbild + Video), Framer erst ab Phasik_04
  output: { aspect: "16:9", format: "web-hd", w: 1920, h: 1080 },
  camera: { zoom: 1, x: 0, y: 0 }, // Bildausschnitt: Zoom + Versatz (Anteil der Rahmenhöhe)
  expose: ["form.color", "wind.strength", "wind.direction"],
}
const INLINE_MAX = 20 * 1024
// 24f: Strahlrichtung auf dem Bildschirm – „folgt dem Licht“: weg von der Lichtquelle, sonst nach Winkel (0° = rechts, 90° = oben)
const beamKind = () => (S.glow.beam ? S.glow.beam.kind || (S.glow.beam.both ? "both" : "one") : "one") // 24i
function beamDirOf(p) {
  const B = p.glow && p.glow.beam; if (!B) return [0.7, -0.7]
  if (B.follow !== false && p.light) { const v = lightVec(p.light), m = Math.hypot(v[0], v[1]); if (m > 0.08) return [-v[0] / m, -v[1] / m] }
  const a = ((B.angle ?? 315) * Math.PI) / 180; return [Math.cos(a), Math.sin(a)]
}
// 24c: Partikelbudget je Dichte – [Rechner, Tablet/Handy]
const BUDGETS = { normal: [24000, 12000], fein: [60000, 24000], max: [120000, 40000] }
const smallDev = () => Math.min(innerWidth, innerHeight) < 700 || matchMedia("(pointer: coarse)").matches
const curBudget = () => (BUDGETS[S.budget] || BUDGETS.normal)[smallDev() ? 1 : 0]
// 24a: Licht-Richtung aus dem Punkt auf der Lichtkugel (x, y in der Scheibe; vorn bzw. Gegenlicht)
function lightVec(L) { let x = +L.x || 0, y = +L.y || 0; const m = Math.hypot(x, y); if (m > 1) { x /= m; y /= m } const z = Math.sqrt(Math.max(0, 1 - x * x - y * y)); return [x, y, L.back ? -z : z] }
const clone = (o) => JSON.parse(JSON.stringify(o))
const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? a : a[k]), o)
const set = (o, p, v) => { const ks = p.split("."); let a = o; ks.slice(0, -1).forEach((k) => (a = a[k] ??= {})); a[ks.at(-1)] = v }
function mergeDefaults(def, val) {
  if (Array.isArray(def)) return Array.isArray(val) ? val : clone(def)
  if (def && typeof def === "object") {
    const out = {}
    for (const k of Object.keys(def)) out[k] = mergeDefaults(def[k], val ? val[k] : undefined)
    if (val && typeof val === "object") for (const k of Object.keys(val)) if (!(k in def) && k === "source") out[k] = val[k]
    return out
  }
  return val === undefined || val === null || typeof val !== typeof def ? def : val
}
// HUD-Schrift: Mono (Plex) · Pixel (Silkscreen) · Grotesk · eigene (muss auf dem Rechner bzw. der Seite vorhanden sein)
const HUD_FONTS = { mono: "IBM Plex Mono, ui-monospace, Menlo, monospace", pixel: "Silkscreen, ui-monospace, monospace", grotesk: "'Helvetica Neue', Helvetica, Arial, sans-serif" }
function hudFontStack(h) { if (h.font === "custom") { const n = String(h.fontName || "").replace(/[;"{}<>]/g, "").trim(); return n ? `'${n}', ui-monospace, monospace` : HUD_FONTS.mono } return HUD_FONTS[h.font] || HUD_FONTS.mono }
function normalize(p) {
  // Migration: v1 ist aktuell. Unbekannte Felder werden ignoriert, fehlende fallen auf Standard.
  const out = mergeDefaults(DEFAULT, p || {})
  if (p && p !== DEFAULT && !p.light) out.light.enabled = false // 24a: ältere Szenen bleiben ohne Licht
  if (!BUDGETS[out.budget]) out.budget = "normal"
  // Migration Prototyp_03: hud.color / hud.accent → hud.colors (Rahmen+Linien / Schrift+Zeichen)
  const h = p && p.hud
  if (h && !h.colors && (h.color || h.accent)) {
    const c = h.color && h.color !== "auto" ? h.color : "auto", a = h.accent && h.accent !== "auto" ? h.accent : "signal"
    out.hud.colors = { frame: c, line: c, text: a, mark: a }
  }
  if (p && p.output && p.output.aspect && !(p.output.w > 0)) { const f = FMT_BY_ID[LEGACY_FMT[p.output.aspect]] || FMT_BY_ID["web-hd"]; Object.assign(out.output, { format: f[0], w: f[2], h: f[3] }) }
  out.output.w = Math.round(Math.min(8000, Math.max(16, +out.output.w || 1920))); out.output.h = Math.round(Math.min(8000, Math.max(16, +out.output.h || 1080)))
  out.output.aspect = ratioLabel(out.output.w, out.output.h)
  const s = p && p.source
  if (s && (s.type === "primitive" || s.type === "svg")) out.source = clone(s)
  if (s && s.type === "flat") out.source = { ...FLAT_DEF, ...clone(s) } // 15c
  // weitere Formen der Ebene: fehlende Felder auffüllen
  out.forms = (Array.isArray(out.forms) ? out.forms : []).filter((f) => f && f.source).slice(0, 5).map((f) => ({
    source: clone(f.source), op: ["union", "subtract", "intersect", "diff"].includes(f.op) ? f.op : "union", t: mergeDefaults(DEFAULT.form.t, f.t || {}), hidden: f.hidden === true }))
  out.form.hidden = !!(p && p.form && p.form.hidden === true)
  // Ebenen: Metadaten prüfen, Daten der inaktiven Ebenen wie ein eigenes Preset auffüllen
  const num = (v, d, lo, hi) => (typeof v === "number" && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d)
  let L = (Array.isArray(p && p.layers) ? p.layers : []).filter((l) => l && typeof l === "object").slice(0, MAX_LAYERS)
  const seen = new Set()
  L = L.map((l, i) => {
    let id = typeof l.id === "string" && l.id ? l.id : "L" + (i + 1)
    while (seen.has(id)) id += "x"
    seen.add(id)
    return { id, name: typeof l.name === "string" ? l.name.slice(0, 40) : "", visible: l.visible !== false, locked: l.locked === true, opacity: num(l.opacity, 1, 0, 1),
      motion: num(l.motion, 1, 0.05, 2), blend: BLENDS[l.blend] ? l.blend : "normal", color: LCOLS[l.color] ? l.color : "", empty: l.empty === true,
      link: typeof l.link === "string" && l.link ? l.link : "", density: BUDGETS[l.density] ? l.density : "", // 30.11.: Dichte je Ebene ("" = Szenen-Standard)
      hull: l.hull && typeof l.hull.id === "string" && l.hull.id ? { id: l.hull.id, mode: l.hull.mode === "wall" ? "wall" : "mask", soft: num(l.hull.soft, 0.12, 0, 0.5), gap: num(l.hull.gap, 0.02, 0, 0.2) } : null, data: l.data && typeof l.data === "object" ? l.data : null }
  })
  L.forEach((l, i) => { if (!l.color) l.color = i === 0 ? "signal" : freeColor(L.filter((q) => q.color)) })
  if (!L.length) L = [clone(DEFAULT.layers[0])]
  let a = p && Number.isInteger(p.layer) && p.layer >= 0 && p.layer < L.length ? p.layer : Math.max(0, L.findIndex((l) => !l.data))
  L.forEach((l, i) => { l.data = i === a ? null : layerData(normalize(l.data || {})) })
  out.layers = L; out.layer = a
  return out
}
const MAX_LAYERS = !matchMedia("(pointer: coarse)").matches ? 8 : Math.min(screen.width, screen.height) < 700 ? 4 : 6 // 15d: Desktop 8 (= Ebenenfarben) · 20c: Tablet 6, Handy 4 · 21c: das Gerät zählt (screen), nicht das Fenster – iPad bleibt Tablet, auch im kleinen App-Fenster
const LAYER_KEYS = ["source", "form", "forms", "glow", "wind", "fur", "motion", "paint", "deform", "fx", "grow"] // 26a: Wachstum gehört zur Ebene
// 11d: acht Modi wie in Photoshop/Illustrator – CSS auf der Bühne, Canvas im PNG, mix-blend-mode im SVG
const BLENDS = { normal: "normal", add: "plus-lighter", screen: "screen", multiply: "multiply", overlay: "overlay", soft: "soft-light", difference: "difference", exclusion: "exclusion" }
const BLEND_NAMES = { normal: tx("ui.normal"), add: tx("ui.addieren"), screen: tx("ui.negativ_multipl"), multiply: tx("ui.multiplizieren"), overlay: tx("ui.ineinanderkop"), soft: tx("ui.weiches_licht"), difference: tx("ui.differenz"), exclusion: tx("ui.ausschluss") }
const BLEND_INFO = [
  ["normal", tx("ui.normal"), tx("ed.x.deckt_einfach_ab_nur")],
  ["", tx("ui.aufhellen")],
  ["add", tx("ui.addieren"), tx("ed.x.licht_summiert_sich_ueberlappungen")],
  ["screen", tx("ui.negativ_multiplizieren"), tx("ed.x.hellt_auf_wie_addieren")],
  ["", tx("ui.abdunkeln")],
  ["multiply", tx("ui.multiplizieren"), tx("ed.x.dunkelt_ab_weiss_verschwindet")],
  ["", tx("ui.kontrast")],
  ["overlay", tx("ui.ineinanderkopieren"), tx("ed.x.mehr_kontrast_helles_wird")],
  ["soft", tx("ui.weiches_licht"), tx("ed.x.wie_ineinanderkopieren_nur_sanft")],
  ["", tx("ui.umkehren2")],
  ["difference", tx("ui.differenz"), tx("ed.x.kehrt_die_farben_um")],
  ["exclusion", tx("ui.ausschluss"), tx("ed.x.wie_differenz_nur_flauer")],
]
// 11d: Ebenenfarben – Kartenrand, Rahmen und Griffe auf der Bühne; neue Ebenen nehmen die erste freie
const LCOLS = { signal: ["var(--signal)", tx("ui.signal")], blau: ["#3D7FE0", tx("ui.blau")], gruen: ["#3E9B5C", tx("ui.gruen")], violett: ["#8E5BD6", tx("ui.violett")], gelb: ["#D9A11A", tx("ui.gelb")], tuerkis: ["#1E9E99", tx("ui.tuerkis")], rosa: ["#D9508A", tx("ui.rosa")], grau: ["var(--tinte2)", tx("ui.grau")] }
const LCOL_ORDER = Object.keys(LCOLS)
const lcolOf = (L) => (LCOLS[L && L.color] || LCOLS.signal)[0]
function freeColor(layers) { const used = new Set(layers.map((l) => l.color)); return LCOL_ORDER.find((c) => c !== "grau" && !used.has(c)) || "signal" }
function layerData(p) { const o = {}; for (const k of LAYER_KEYS) o[k] = clone(p[k]); return o }

let S = clone(DEFAULT)
const svgCache = {} // Name → SVG-Text (verknüpfte Quellen bleiben lokal, nicht im Preset)

// ---------- Hilfen ----------
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
const css = (n) => getComputedStyle(document.body).getPropertyValue(n).trim()
const isDark = () => document.body.classList.contains("dark")
// 26a: Ausgabe hängt am Hintergrund, nur ohne Hintergrund (transparent) an der UI
const outDark = (p = S) => (p.background && p.background.enabled ? lum(bgTone(p.background)) < 0.5 : isDark())
function lum(hex) { const n = parseInt(hex.slice(1), 16); return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255 }
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0).toString(36) }
function fmtKB(n) { return (n / 1024).toFixed(n < 10240 ? 1 : 0).replace(".", DEC) + " KB" }
// Ausgabe-Formate: Palette nach Einsatz (Pixelmaße; Print bei 300 dpi) + benutzerdefiniert
const FORMATS = [
  [tx("ui.web"), [["web-hd", tx("ui.desktop"), 1920, 1080], ["web-1610", tx("ui.hero_16_10"), 1440, 900], ["web-43", "4:3", 1600, 1200], ["web-21", tx("ui.breit_21_9"), 2560, 1080]]],
  [tx("ui.social"), [["soc-post", tx("ui.post_4_5"), 1080, 1350], ["soc-sq", tx("ui.quadrat"), 1080, 1080], ["soc-story", tx("ui.story_9_16"), 1080, 1920], ["soc-link", "LinkedIn", 1200, 627]]],
  [tx("ui.film"), [["film-hd", tx("ui.full_hd"), 1920, 1080], ["film-4k", "4K UHD", 3840, 2160], ["film-scope", tx("ui.scope_2_39"), 2560, 1071], ["film-vert", tx("ui.vertikal"), 1080, 1920]]],
  [tx("ui.print"), [["a4-p", "A4 " + tx("ed.fmt.hoch"), 2480, 3508], ["a4-l", "A4 " + tx("ed.fmt.quer"), 3508, 2480], ["a3-p", "A3 " + tx("ed.fmt.hoch"), 3508, 4961], ["a3-l", "A3 " + tx("ed.fmt.quer"), 4961, 3508]]],
]
const FMT_BY_ID = Object.fromEntries(FORMATS.flatMap(([, l]) => l.map((f) => [f[0], f])))
const LEGACY_FMT = { "16:9": "web-hd", "4:3": "web-43", "1:1": "soc-sq", "9:16": "soc-story" }
function gcd(a, b) { return b ? gcd(b, a % b) : a }
function ratioLabel(w, h) { const r = w / h; for (const [k, v] of Object.entries({ "16:9": 16 / 9, "16:10": 1.6, "4:3": 4 / 3, "4:5": 0.8, "1:1": 1, "9:16": 9 / 16, "21:9": 2560 / 1080, "2.39:1": 2.39, "A-hoch": 1 / Math.SQRT2, "A-quer": Math.SQRT2 })) if (Math.abs(r - v) < 0.012) return k.startsWith("A-") ? "√2" : k; const g = gcd(w, h); return `${w / g}:${h / g}` }
function aspectOf(o) { if (o && o.w > 0 && o.h > 0) return o.w / o.h; const m = String(o && o.aspect).match(/^([\d.]+):([\d.]+)$/); return m ? m[1] / m[2] : 16 / 9 }
function fmtName(o) { const f = FMT_BY_ID[o.format]; return f ? `${f[1]} · ${f[2]}×${f[3]}` : `${o.w}×${o.h}` }

// Haptik (Android vibrate, iOS Schalter-Trick)
const hl = document.createElement("label"), hi = document.createElement("input")
hi.type = "checkbox"; hi.setAttribute("switch", ""); hl.appendChild(hi)
hl.style.cssText = "position:absolute;left:-9999px;top:0;opacity:0;pointer-events:none"; document.body.appendChild(hl)
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
const canVibrate = !isIOS && typeof navigator.vibrate === "function" && navigator.maxTouchPoints > 0
function tick(ms = 8) { if (canVibrate) { try { navigator.vibrate(ms) } catch (e) {} } else if (isIOS) { try { hl.click() } catch (e) {} } }

// ---------- Farben auflösen ----------
function inkFor(p) {
  if (p.background.enabled) return lum(bgTone(p.background)) < 0.5 ? "#ECE6DB" : "#1A1816"
  return isDark() ? "#ECE6DB" : "#1A1816"
}
function resolved(p) {
  const ink = inkFor(p)
  const sig = p.background.enabled ? (lum(bgTone(p.background)) < 0.5 ? "#FF5A2A" : "#E8461E") : (isDark() ? "#FF5A2A" : "#E8461E")
  const hc = (v) => (v === "auto" ? ink : v === "signal" ? sig : v)
  const C = p.hud.colors
  return {
    sig, // 24a
    particle: p.form.color === "auto" ? ink : p.form.color,
    hudFrame: hc(C.frame), hudLine: hc(C.line), hudText: hc(C.text), hudMark: hc(C.mark),
    hudColor: hc(C.frame), hudAccent: hc(C.text), // für Phasik_03 (kennt nur zwei HUD-Farben)
    fog: p.background.enabled ? bgTone(p.background) : isDark() ? "#1A1816" : "#E6E1D8",
    // Glow: auf dunklem Grund leuchtet er, auf hellem wird er ein Hof in Tinte (automatisch)
    glowMode: (p.background.enabled ? lum(bgTone(p.background)) < 0.5 : isDark()) ? "light" : "haze",
    glow: p.glow.color === "auto" ? ink : p.glow.color === "signal" ? sig : p.glow.color,
    // Leuchten-Stempel: Glow-Farbe, solange sie sich von der Tinte abhebt – sonst Signalfarbe
    lit: p.glow.color === "auto" || p.glow.color === (p.form.color === "auto" ? ink : p.form.color) ? sig : p.glow.color === "signal" ? sig : p.glow.color,
    // Funkenflug: Auto = Leuchtfarbe (hebt sich von der Tinte ab)
    get spark() { const v = p.wind.sparkColor; return !v || v === "auto" ? this.lit : v === "signal" ? sig : v },
  }
}

// 15a: Ausrichtung länglicher Partikel – alte Presets kennen nur „folgt“ (= Wind)
// 15b: Fläche – Auto-Farbe = Partikelfarbe, Verlauf ohne Stopps = Partikelfarbe → Signal
function faceFlat(p, c) {
  const f = p.form.face
  if (!f || !f.on) return null
  const col = !f.color || f.color === "auto" ? c.particle : f.color === "signal" ? "#E8461E" : f.color
  const st = Array.isArray(f.stops) && f.stops.length >= 2 ? f.stops.map((x) => ({ p: +x.p, c: x.c })).sort((a, b) => a.p - b.p) : [{ p: 0, c: col }, { p: 1, c: "#E8461E" }]
  return { on: true, mode: f.mode || "original", color: col, stops: st, angle: f.angle || 0, opacity: f.opacity ?? 1, blur: f.blur || 0, place: f.place || "front", wave: f.wave || 0, offset: f.offset || 0, blend: f.blend || "normal", depth: f.depth || 0, smear: f.smear && f.smear.on ? { on: true, angle: f.smear.angle || 0, len: f.smear.len ?? 0.5, fade: f.smear.fade ?? 0.5, streak: f.smear.streak ?? 0.6, glow: f.smear.glow ?? 0.5 } : null } // 26d · 26f Dicke + Schmieren
}
const pAlign = (pt) => (pt && pt.align) || (pt && pt.follow ? "wind" : "random")
// ---------- Preset → flache Engine-Werte ----------
let missingLink = null
// ---------- Hintergrund: Farbe oder Verlauf (linear / radial) – Bühne (CSS), SVG und PNG zeichnen dasselbe ----------
const stopsCss = (st) => st.map((s) => `${s.c} ${(s.p * 100).toFixed(1)}%`).join(", ")
function bgTone(b) {
  if (!b || b.type === "color" || !b.type) return b ? b.color : "#000000"
  const st = bgStops(b), n = 9, acc = [0, 0, 0]
  for (let i = 0; i < n; i++) hx2(stopsAt(st, i / (n - 1))).forEach((v, k) => (acc[k] += v / n))
  return toHex(acc).toLowerCase()
}
function bgCss(b) {
  if (b.type === "linear") return `linear-gradient(${b.angle ?? 180}deg, ${stopsCss(bgDrawStops(b))})`
  if (b.type === "radial") { const r = Math.round((b.spread ?? 1) * 100); return `radial-gradient(ellipse ${r}% ${r}% at ${Math.round((b.cx ?? 0.5) * 100)}% ${Math.round((b.cy ?? 0.5) * 100)}%, ${stopsCss(bgDrawStops(b))})` }
  return b.color
}
function bgName(b) { return !b.enabled ? "transparent" : b.type === "linear" ? tx("ui.verlauf_linear") : b.type === "radial" ? tx("ui.verlauf_radial") : b.color }
// Geometrie wie CSS: linear = Winkel (0° = nach oben), Länge so, dass die Ecken getroffen werden; radial = Ellipse, Radius = spread × Breite bzw. Höhe
function bgGeo(b, W, H) {
  if (b.type === "linear") {
    const a = ((b.angle ?? 180) * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a), L = Math.abs((W / 2) * dx) + Math.abs((H / 2) * dy)
    return { x1: W / 2 - dx * L, y1: H / 2 - dy * L, x2: W / 2 + dx * L, y2: H / 2 + dy * L }
  }
  return { cx: (b.cx ?? 0.5) * W, cy: (b.cy ?? 0.5) * H, r: (b.spread ?? 1) * W, k: H / W }
}
function bgSvg(b, W, H) {
  if (b.type !== "linear" && b.type !== "radial") return `<rect width="${W}" height="${H}" fill="${b.color}"/>`
  const g = bgGeo(b, W, H), st = bgDrawStops(b).map((x) => `<stop offset="${+x.p.toFixed(4)}" stop-color="${x.c}"/>`).join("")
  const def = b.type === "linear"
    ? `<linearGradient id="phBg" gradientUnits="userSpaceOnUse" x1="${g.x1.toFixed(1)}" y1="${g.y1.toFixed(1)}" x2="${g.x2.toFixed(1)}" y2="${g.y2.toFixed(1)}">${st}</linearGradient>`
    : `<radialGradient id="phBg" gradientUnits="userSpaceOnUse" cx="${g.cx.toFixed(1)}" cy="${g.cy.toFixed(1)}" r="${g.r.toFixed(1)}" gradientTransform="translate(${g.cx.toFixed(1)} ${g.cy.toFixed(1)}) scale(1 ${g.k.toFixed(4)}) translate(${(-g.cx).toFixed(1)} ${(-g.cy).toFixed(1)})">${st}</radialGradient>`
  return `<defs>${def}</defs><rect width="${W}" height="${H}" fill="url(#phBg)"/>`
}
function bgPaint(ctx, b, W, H) {
  if (b.type === "linear") { const g = bgGeo(b, W, H), gr = ctx.createLinearGradient(g.x1, g.y1, g.x2, g.y2); bgDrawStops(b).forEach((x) => gr.addColorStop(x.p, x.c)); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); return }
  if (b.type === "radial") {
    const g = bgGeo(b, W, H); ctx.save(); ctx.translate(g.cx, g.cy); ctx.scale(1, g.k)
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, g.r); bgDrawStops(b).forEach((x) => gr.addColorStop(x.p, x.c))
    ctx.fillStyle = gr; ctx.fillRect(-g.cx, -g.cy / g.k, W, H / g.k); ctx.restore(); return
  }
  ctx.fillStyle = b.color; ctx.fillRect(0, 0, W, H)
}
// Text als Quelle: wird zu einem SVG und läuft danach durch dieselbe Pipeline wie jedes SVG (Extrusion, Fell, Glow …).
// 22a: Phasik-Schriften (alle OFL/CC0/CC BY-SA, im Prototyp eingebettet) werden mit opentype.js direkt in Pfade umgewandelt.
// Grund: ein SVG, das als Bild gezeichnet wird, sieht keine nachgeladenen Fonts – Pfade gehen überall durch,
// auch in den Framer-Export (dort landet nur die Form, keine Font-Datei). Systemschriften laufen wie bisher über <text>.
const PH_FONTS = (() => { try { return JSON.parse(document.getElementById("phFonts").textContent) } catch (e) { return { groups: [], fonts: [] } } })()
const PH_BY_ID = Object.fromEntries(PH_FONTS.fonts.map((f) => [f.id, f]))
const phCache = {}, phMissing = {}
async function phBuf(b64) { const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); return new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() }
// gewünschter Schnitt → vorhandene Datei; Kursiv ohne eigene Datei wird schräg gestellt
function phStyle(f, src) {
  const wb = src.weight !== "regular", wi = !!src.italic, s = f.s
  const key = wb && wi && s.bi ? "bi" : wi && s.i && !(wb && s.b) ? "i" : wb && s.b ? "b" : wi && s.i ? "i" : "r"
  return { key, fakeItalic: wi && key !== "i" && key !== "bi" }
}
function phLoad(id, st) {
  const k = id + ":" + st, v = phCache[k]
  if (v) return v instanceof Promise || v === "err" ? null : v
  phCache[k] = phBuf(PH_BY_ID[id].s[st]).then((buf) => {
    const w = console.warn; console.warn = () => {} // opentype meldet harmlose Tabellen-Eigenheiten einzelner Fonts
    try { phCache[k] = opentype.parse(buf) } finally { console.warn = w }
  }).catch((e) => { console.error(tx("ui.phasik_schrift"), id, e); phCache[k] = "err" }).then(phAfterLoad)
  return null
}
let phAfterT = 0
function phAfterLoad() { clearTimeout(phAfterT); phAfterT = setTimeout(() => { sceneSig = ""; apply(); renderPanel() }, 30) }
// eigene Ausgabe statt Path.toPathData – dessen Optimierung erzeugt bei manchen Fonts NaN-Koordinaten
function phPathD(cmds) {
  const n = (v) => Math.round(v * 10) / 10
  let d = ""
  for (const c of cmds) {
    if (c.type === "M" || c.type === "L") d += c.type + n(c.x) + " " + n(c.y)
    else if (c.type === "Q") d += "Q" + n(c.x1) + " " + n(c.y1) + " " + n(c.x) + " " + n(c.y)
    else if (c.type === "C") d += "C" + n(c.x1) + " " + n(c.y1) + " " + n(c.x2) + " " + n(c.y2) + " " + n(c.x) + " " + n(c.y)
    else if (c.type === "Z") d += "Z"
  }
  return d
}
function phTextSvg(src, font, fakeIt) {
  const size = 200, upm = font.unitsPerEm || 1000, kern = src.kern !== false, lead = src.leading || 1
  const trU = (src.tracking || 0) * upm // Laufweite in Font-Einheiten (wie bisher: Anteil der Schriftgröße)
  let lines = textLines(src.text); if (src.caps) lines = lines.map((l) => l.toUpperCase())
  const miss = new Set()
  const lay = lines.map((l) => {
    const gl = []; let x = 0, prev = null
    for (const ch of l) {
      const g = font.charToGlyph(ch)
      if (!g || !g.index) { if (ch.trim()) miss.add(ch); else x += upm * 0.28; continue } // fehlende Zeichen fallen weg
      if (prev && kern) x += font.getKerningValue(prev, g) || 0
      if (gl.length) x += trU
      gl.push([g, x]); x += g.advanceWidth || 0; prev = g
    }
    return { gl, w: (x * size) / upm }
  })
  phMissing[src.font] = [...miss].join(" ")
  const wMax = Math.max(1, ...lay.map((L) => L.w)), fit = !!src.fit && lines.length > 1
  const anchor = fit ? "middle" : src.align === "left" ? "start" : src.align === "right" ? "end" : "middle"
  const all = new opentype.Path(); let y = 0
  lay.forEach((L, i) => {
    const k = fit ? Math.min(4, wMax / Math.max(1, L.w)) : 1, fs = size * k, lw = L.w * k
    y += i ? fs * lead : fs * 0.8
    const x0 = anchor === "start" ? 0 : anchor === "end" ? wMax - lw : (wMax - lw) / 2
    for (const [g, gx] of L.gl) all.extend(g.getPath(x0 + (gx * fs) / upm, y, fs))
  })
  if (!all.commands.length) return null
  // Breite (horizontal skalieren) und Schrägstellung direkt in die Koordinaten, dann auf die Kontur zuschneiden
  const sx = Math.min(1.8, Math.max(0.5, src.width || 1)), sk = fakeIt ? 0.21 : 0
  const P = [["x", "y"], ["x1", "y1"], ["x2", "y2"]]
  for (const c of all.commands) for (const [a, b] of P) if (c[a] !== undefined) c[a] = (c[a] - sk * c[b]) * sx
  const bb = all.getBoundingBox(), pad = size * 0.15, dx = pad - bb.x1, dy = pad - bb.y1
  for (const c of all.commands) for (const [a, b] of P) if (c[a] !== undefined) { c[a] += dx; c[b] += dy }
  const W = Math.ceil(bb.x2 - bb.x1 + pad * 2), H = Math.ceil(bb.y2 - bb.y1 + pad * 2)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path fill="#000" d="${phPathD(all.commands)}"/></svg>`
}
const TEXT_FONTS = { grotesk: ["'Helvetica Neue', Helvetica, Arial, sans-serif", 700], heavy: ["'Arial Black', 'Helvetica Neue', Arial, sans-serif", 900], serif: ["Georgia, 'Times New Roman', serif", 700], mono: ["Menlo, 'Courier New', monospace", 700] }
const TEXT_DEF = { type: "text", text: "PHASIK", font: "grotesk", weight: "bold", italic: false, tracking: 0, leading: 1, width: 1, align: "center", fit: false, caps: false, kern: true }
// Leerzeichen am Zeilenanfang bleiben (Einzug), am Ende fallen sie weg
const textLines = (t) => { const l = String(t || "").split("\n").map((s) => s.replace(/\s+$/, "").slice(0, 24)).filter((s) => s.trim()).slice(0, 4); return l.length ? l : ["PHASIK"] }
let textCv = null
// Ein <text> mit einer <tspan> je Zeile (bleibt eine Form). „Gleiche Breite“: jede Zeile so groß, dass alle bündig sind – wie auf Typo-Plakaten.
function textSvg(src) {
  const ph = PH_BY_ID[src.font]
  if (ph) { const st = phStyle(ph, src), font = phLoad(src.font, st.key); if (font) { try { const s = phTextSvg(src, font, st.fakeItalic); if (s) return s } catch (e) { console.error(tx("ui.text_pfad"), e) } } }
  const f = TEXT_FONTS[src.font] || TEXT_FONTS.grotesk, wt = src.weight === "regular" ? 400 : f[1], it = src.italic ? "italic" : "normal"
  const size = 200, tr0 = (src.tracking || 0) * size, lead = src.leading || 1, kern = src.kern === false ? "none" : "normal"
  let lines = textLines(src.text); if (src.caps) lines = lines.map((l) => l.toUpperCase())
  textCv = textCv || document.createElement("canvas").getContext("2d")
  textCv.font = `${it} ${wt} ${size}px ${f[0]}`; try { textCv.fontKerning = kern } catch (e) {}
  const ws = lines.map((l) => textCv.measureText(l).width + tr0 * Math.max(0, l.length - 1)), wMax = Math.max(...ws)
  const fit = !!src.fit && lines.length > 1
  const anchor = fit ? "middle" : src.align === "left" ? "start" : src.align === "right" ? "end" : "middle"
  const pad = size * 0.15, x0 = anchor === "start" ? pad : anchor === "end" ? pad + wMax : pad + wMax / 2
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  let y = pad, last = 1
  const tsp = lines.map((l, i) => {
    const k = fit ? Math.min(4, wMax / Math.max(1, ws[i])) : 1, fs = size * k, tr = tr0 * k
    y += i ? fs * lead : fs * 0.8; last = k
    const x = x0 + (anchor === "middle" ? tr / 2 : anchor === "end" ? tr : 0)
    return `<tspan x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${fs.toFixed(1)}" letter-spacing="${tr.toFixed(1)}">${esc(l)}</tspan>`
  }).join("")
  const sx = Math.min(1.8, Math.max(0.5, src.width || 1)), W = Math.ceil(wMax + pad * 2), H = Math.ceil(y + size * last * 0.25 + pad)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(W * sx)} ${H}"><g transform="scale(${sx.toFixed(3)},1)"><text xml:space="preserve" text-anchor="${anchor}" font-family="${f[0]}" font-weight="${wt}" font-style="${it}" style="font-kerning:${kern};white-space:pre" fill="#000">${tsp}</text></g></svg>`
}
function srcName(s) {
  if (s.type === "text") { const l = textLines(s.text)[0]; return (l.length > 14 ? l.slice(0, 13) + "…" : l).toUpperCase() }
  if (s.type === "flat") return FLAT_NAMES[s.shape] || tx("ui.flaeche")
  return s.type === "svg" ? (s.name || "SVG").replace(/\.svg$/i, "").toUpperCase() : NAMES[s.shape] || tx("ui.form")
}
// ---------- 15c: flache Formen – als erzeugtes SVG, damit Kontur, Fläche, Anordnen, Kombinieren und Export einfach mitlaufen ----------
const FLAT_DEF = { type: "flat", shape: "circle", sides: 6, round: 0, ratio: 1 }
const FLAT_NAMES = { circle: tx("ui.kreis2"), rect: tx("ui.rechteck2"), poly: "N-ECK", diamond: tx("ui.raute2") }
function flatSvg(src) {
  const sh = src.shape || "circle", r = Math.min(4, Math.max(0.25, src.ratio || 1)), W = 200 * Math.max(1, r), H = 200 * Math.max(1, 1 / r)
  const cx = W / 2, cy = H / 2, hw = W / 2 - 4, hh = H / 2 - 4, rd = Math.min(1, Math.max(0, src.round || 0))
  let body
  if (sh === "circle") body = `<ellipse cx="${cx}" cy="${cy}" rx="${hw.toFixed(1)}" ry="${hh.toFixed(1)}"/>`
  else if (sh === "rect") { const k = (Math.min(hw, hh) * rd).toFixed(1); body = `<rect x="4" y="4" width="${(W - 8).toFixed(1)}" height="${(H - 8).toFixed(1)}" rx="${k}" ry="${k}"/>` }
  else {
    const n = sh === "diamond" ? 4 : Math.min(12, Math.max(3, Math.round(src.sides || 6))), off = sh === "diamond" ? 0 : n % 2 ? 0 : Math.PI / n
    const P = []
    for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + off + (i * 2 * Math.PI) / n; P.push([cx + Math.cos(a) * hw, cy + Math.sin(a) * hh]) }
    if (rd < 0.01) body = `<polygon points="${P.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ")}"/>`
    else {
      // Ecken abrunden: je Ecke Bogen über eine quadratische Kurve, Länge nach Rundung
      let d = ""
      for (let i = 0; i < n; i++) {
        const A = P[(i + n - 1) % n], B = P[i], C = P[(i + 1) % n], t = rd * 0.5
        const p1 = [B[0] + (A[0] - B[0]) * t, B[1] + (A[1] - B[1]) * t], p2 = [B[0] + (C[0] - B[0]) * t, B[1] + (C[1] - B[1]) * t]
        d += (i ? "L" : "M") + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + "Q" + B[0].toFixed(1) + " " + B[1].toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1)
      }
      body = `<path d="${d}Z"/>`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}"><g fill="#1A1816">${body}</g></svg>`
}
function resolveSrc(src) {
  let type = "sphere", svgText = "", svgKey = "", missing = null
  if (src.type === "flat") { type = "svg"; svgText = flatSvg(src); svgKey = "flat:" + hashStr(svgText) }
  else if (src.type === "primitive") type = src.shape
  else if (src.type === "text") { type = "svg"; svgText = textSvg(src); svgKey = "text:" + svgText.length + ":" + hashStr(svgText) }
  else if (src.type === "svg") {
    if (src.builtin) { type = "svg"; svgKey = "logo" }
    else {
      const t = src.inline || (src.link && svgCache[src.link.name])
      if (t) { type = "svg"; svgText = t; svgKey = (src.name || "svg") + ":" + t.length + ":" + hashStr(t) }
      else missing = src.link ? src.link.name : src.name || "SVG"
    }
  }
  return { type, svgText, svgKey, shapeMode: src.mode || "all", missing, frame: src.frame || null }
}
const isIdT = (t) => !t || (!t.x && !t.y && !t.z && !t.rx && !t.ry && !t.rz && (t.s ?? 1) === 1 && (t.sx ?? 1) === 1 && (t.sy ?? 1) === 1 && (t.sz ?? 1) === 1)
let formsDragging = false, FORM_MAP = [0]
const engIdx = (i) => FORM_MAP.indexOf(i) // Formnummer → Engine-Index (−1 = ausgeblendet)
// 13d: Funken-Verlauf – ohne eigene Stopps: Glut von hell über gelb und rot ins Dunkle
const SPARK_DEF = [{ p: 0, c: "#FFF4D6" }, { p: 0.25, c: "#F2C230" }, { p: 0.6, c: "#E8461E" }, { p: 1, c: "#3A1A0E" }]
function sparkStops(w) { const st = w.sparkGrad && Array.isArray(w.sparkGrad.stops) && w.sparkGrad.stops.length >= 2 ? w.sparkGrad.stops : SPARK_DEF; return st.map((x) => ({ p: +x.p, c: x.c })).sort((a, b) => a.p - b.p) }
// 13b: Partikel-Verlauf – ohne eigene Stopps: Partikelfarbe → Signal (bzw. Blau, wenn die Farbe schon Signal ist)
function partStops(form, ink) {
  const st = form.grad && Array.isArray(form.grad.stops) && form.grad.stops.length >= 2 ? form.grad.stops : null
  if (st) return st.map((x) => ({ p: +x.p, c: x.c })).sort((a, b) => a.p - b.p)
  const a = /^#/.test(ink) ? ink.toUpperCase() : "#ECE6DB"
  return [{ p: 0, c: a }, { p: 1, c: a === "#E8461E" ? "#2F7BD8" : "#E8461E" }]
}
// 25a: Wachstum → Engine
function growFlat(G) {
  G = G || DEFAULT.grow
  return { growOn: !!G.on, growSeeds: Array.isArray(G.seeds) ? G.seeds : [], growLen: G.length, growBranch: G.branch, growStrands: G.strands, growThick: G.thick, growCurl: G.curl, growSway: G.sway, growMode: G.mode, growSpeed: G.speed, growOpacity: G.opacity, growKind: G.kind || "tentacle", growFreq: G.freq ?? 0.5, growJag: G.jag ?? 0.5, growTarget: G.target || "out", growBoltSeed: G.boltSeed || 0, growVDens: G.vDens ?? 0.7, growVFine: G.vFine ?? 0.7, growVReach: G.vReach ?? 0.4, growVSpill: G.vSpill ?? 0.25, growLight: G.light !== false, growImpOn: !!(G.imp && G.imp.on), growImpFreq: G.imp ? G.imp.freq : 0.5, growImpSpeed: G.imp ? G.imp.speed : 0.5, growImpBright: G.imp ? G.imp.bright : 0.8, growImpFlick: G.imp ? G.imp.flick : 0.3, growImpColor: !G.imp || !G.imp.color || G.imp.color === "auto" ? "" : G.imp.color === "signal" ? "#E8461E" : G.imp.color, // 26b
    growNDens: G.nDens ?? 0.5, growNMesh: G.nMesh ?? 0.6, growNWeb: G.nWeb ?? 0.5, growHidePts: !!(G.on && G.hidePts && (G.kind === "vein" || G.kind === "net") && (G.seeds || []).length), // 26a2: nur beim Geflecht
    growColor: !G.color || G.color === "auto" ? "" : G.color === "signal" ? "#E8461E" : G.color }
}
function toFlat(p) {
  const src = p.source, base = resolveSrc(src)
  const source = base.type, svgText = base.svgText, svgKey = base.svgKey
  missingLink = base.missing
  // Formen der Ebene: Basis + weitere (nur wenn es etwas zu kombinieren oder zu verschieben gibt)
  // ausgeblendete Formen gehen nicht an die Engine; FORM_MAP übersetzt Engine-Index → Formnummer im Preset
  let forms = [], map = []
  const vis = []
  if (!p.form.hidden) vis.push([0, { type: base.type, svgText: base.svgText, svgKey: base.svgKey, shapeMode: base.shapeMode, op: "union", t: { ...p.form.t }, frame: base.frame }])
  p.forms.forEach((f, k) => { if (f.hidden) return; const r = resolveSrc(f.source); if (!r.missing) vis.push([k + 1, { type: r.type, svgText: r.svgText, svgKey: r.svgKey, shapeMode: r.shapeMode, op: f.op, t: { ...f.t }, frame: r.frame }]) })
  if (!vis.length) vis.push([0, { type: base.type, svgText: base.svgText, svgKey: base.svgKey, shapeMode: base.shapeMode, op: "union", t: { ...p.form.t }, frame: base.frame }])
  map = vis.map((v) => v[0])
  if (!(vis.length === 1 && vis[0][0] === 0 && isIdT(p.form.t))) { forms = vis.map((v) => v[1]); forms[0] = { ...forms[0], op: "union" } }
  if (p === S) FORM_MAP = map
  const c = resolved(p)
  return {
    forms, smooth: p.form.smooth, formsDragging,
    source, svgText, svgKey, shapeMode: src.mode || "all",
    fill: p.form.fill, extrude: p.form.extrusion, relief: p.form.relief, particleSize: p.form.pointSize,
    particleColor: c.particle, background: "rgba(0,0,0,0)",
    gradOn: !!p.form.grad.on, gradMode: p.form.grad.mode, gradAngle: p.form.grad.angle, gradStops: partStops(p.form, c.particle), glowLike: !!p.glow.like,
    glitchColorA: p.interaction.glitch.colorA, glitchColorB: p.interaction.glitch.colorB,
    dust: p.form.dust || 0, dustR: p.form.dustR ?? 0.5, glitter: p.form.particle.glitter ?? 0.5,
    lightOn: !!(p.light && p.light.enabled), lightDir: p.light ? lightVec(p.light) : null, lightDepth: p.light ? p.light.depth : 0.7, lightHard: p.light ? p.light.hard : 0.35, lightColor: !p.light || p.light.color === "auto" ? "auto" : p.light.color === "signal" ? c.sig : p.light.color, lightDark: c.glowMode === "light",
    wind: p.wind.enabled ? p.wind.strength : 0, windShow: p.wind.show !== false, windDirection: p.wind.direction, gust: p.wind.gust, trails: p.wind.enabled ? p.wind.trails : 0.2,
    turb: p.wind.enabled ? p.wind.turbulence : 0, turbSize: p.wind.swirl, flow: p.wind.flow, vortices: p.wind.enabled ? p.wind.vortices : [],
    furOn: p.fur.enabled, points: !p.fur.enabled || p.fur.points, furMode: p.fur.mode, furLen: p.fur.length, furShare: p.fur.share, furGrow: p.fur.grow,
    furStiff: p.fur.stiffness, furVar: p.fur.variance, furOutl: p.fur.outliers, furTufts: p.fur.tufts, furWave: p.fur.wave, furWaber: p.fur.waber, furThick: p.fur.thickness, furTaper: p.fur.taper, furCatch: p.fur.catch ?? 0, furLit: p.fur.light && p.fur.light !== "auto" ? (p.fur.light === "signal" ? "#E8461E" : p.fur.light) : "",
    depthCue: p.form.depth, core: p.form.core, fog: p.form.fog, fogColor: c.fog,
    shape: p.form.particle.shape, shapeSpin: p.form.particle.spin, follow: pAlign(p.form.particle) === "wind", align: pAlign(p.form.particle), edgeBoost: p.form.edge ?? 0, backShare: p.form.back ?? 0.2, face: faceFlat(p, c), svgFrame: base.frame,
    deform: p.fx && p.fx.deform === false ? [] : (p.deform || []).map((d) => ({ ...d })),
    paintOff: !!(p.fx && p.fx.paint === false),
    paintV1: (p.paint && p.paint.v1) || "", paintD: (p.paint && p.paint.d) || "", paintColor: p.paint && p.paint.color && p.paint.color !== "signal" && p.paint.color !== "auto" ? p.paint.color : "#E8461E", paintBox: p.paint && Array.isArray(p.paint.box) && p.paint.box[0] > 0 ? p.paint.box.slice(0, 3) : null, paintInv: [p.paint && p.paint.inv && p.paint.inv.dens ? 1 : 0, 0, 0, 0], furOnly: !!(p.paint && p.paint.furOnly), paintFurColor: furColHex(p), shapeSvg: p.form.particle.svg, shapeKey: p.form.particle.svg ? hashStr(p.form.particle.svg) : "",
    beamOn: !!(p.glow.beam && p.glow.beam.on && p.glow.beam.kind !== "glint"), beamLen: p.glow.beam ? p.glow.beam.length : 0.5, beamAmt: p.glow.beam ? p.glow.beam.amount : 0.6, beamBoth: !!(p.glow.beam && p.glow.beam.both), beamDir: beamDirOf(p),
    ...growFlat(p.grow), // 25a
    glintOn: !!(p.glow.beam && p.glow.beam.on && p.glow.beam.kind === "glint"), glintN: p.glow.beam ? p.glow.beam.glints ?? 0.5 : 0.5, glintLen: p.glow.beam ? p.glow.beam.length : 0.5, glintAmt: p.glow.beam ? p.glow.beam.amount : 0.6, glintArms: (p.glow.beam && +p.glow.beam.arms) || 4, glintCol: (() => { const m = (p.glow.beam && p.glow.beam.gcol) || "glow"; return m === "glow" ? "" : m === "particle" ? c.particle || "#ECE6DB" : m === "signal" ? "#E8461E" : m })(), /* 26c · 27b-Fix: //-Kommentar hatte glintRot stillgelegt */ glintRot: p.glow.beam ? p.glow.beam.rot ?? 0 : 0, // 24i
    glowOn: p.glow.enabled, glowOut: p.glow.outer, glowIn: p.glow.inner, glowRadius: p.glow.radius, glowColor: c.glow, glowMode: c.glowMode, litColor: c.lit, glowLight: p.glow.light || "auto", glowHot: c.lit,
    glowFurGrad: p.glow.furGrad, pulse: p.glow.pulse, pulseReach: p.glow.reach, glowCurve: p.glow.curve, glowBlend: p.glow.blend,
    pulseSpeed: p.glow.pulseSpeed, pulseLength: p.glow.pulseLength, pulseCount: p.glow.pulseCount, pulseRandom: p.glow.pulseRandom,
    glitchLook: p.interaction.glitch.look, glitchStrength: p.interaction.glitch.strength, glitchRadius: p.interaction.glitch.radius, glitchDir: p.interaction.glitch.dir, glitchScan: p.interaction.glitch.scan || 0, glitchNoise: p.interaction.glitch.noise || 0, glitchShape: p.interaction.glitch.shape || "rect", windTilt: p.wind.tilt,
    intro: p.motion.intro, introStyle: p.motion.introStyle, interactive: p.interaction.drag, settle: p.motion.settle, drift: p.motion.drift,
    returnHome: p.motion.returnHome, homeDelay: p.motion.homeDelay, spin: p.motion.spin, spinDir: p.motion.direction, allowScroll: false,
    touchEffect: p.interaction.touch,
    touchStorm: !!(p.interaction.storm && p.interaction.storm.on), touchBoltIn: !!(p.interaction.bolt && p.interaction.bolt.dir === "in"), // 26c · 26d
    touchBolt: !!(p.interaction.bolt && p.interaction.bolt.on), touchBoltLen: p.interaction.bolt ? p.interaction.bolt.length : 0.5, touchBoltCol: !p.interaction.bolt ? "#BFE3FF" : p.interaction.bolt.color === "signal" ? "#E8461E" : p.interaction.bolt.color, // 25c
    touchEmber: !!(p.interaction.ember && p.interaction.ember.on), touchEmberR: p.interaction.ember ? p.interaction.ember.radius : 0.5, touchEmberHold: p.interaction.ember ? p.interaction.ember.hold : 0.5, touchEmberCol: (() => { const m = (p.interaction.ember && p.interaction.ember.color) || "auto"; return m === "auto" ? "" : m === "grow" ? (p.grow && p.grow.color && p.grow.color !== "auto" ? (p.grow.color === "signal" ? "#E8461E" : p.grow.color) : c.particle || "#EBEAE4") : m === "glow" ? c.glow || "#E8461E" : m === "signal" ? "#E8461E" : m })(), // 26a3
    // An/Aus der Module (auch für gesetzte Stempel im Standbild – unabhängig von der aktiven Ebene)
    glitchOn: p.interaction.touch === "both" || p.interaction.touch === "glitch", scanOn: p.interaction.touch === "both" || p.interaction.touch === "scan",
    spark: p.wind.enabled ? (p.wind.spark || 0) : 0, sparkLife: p.wind.sparkLife ?? 0.5, sparkCool: p.wind.sparkCool ?? 0.4, sparkColor: c.spark, sparkGradOn: !!(p.wind.sparkGrad && p.wind.sparkGrad.on), sparkStops: sparkStops(p.wind),
    hudStyle: p.hud.style, hudFrame: p.hud.frame, hudColor: c.hudColor, hudAccent: c.hudAccent,
    hudColFrame: c.hudFrame, hudColLine: c.hudLine, hudColText: c.hudText, hudColMark: c.hudMark,
    hudFont: hudFontStack(p.hud), hudTextSize: p.hud.size, hudStroke: p.hud.stroke, hudLineW: p.hud.lineWidth, hudFill: p.hud.fill,
    hudCount: p.hud.count, hudWords: p.hud.words.join(", "), hudDingbats: p.hud.dingbats,
    hudMark: p.hud.dingbats === false && (p.hud.mark || "auto") === "auto" ? "off" : p.hud.mark || "auto", hudMarkWhere: p.hud.markWhere || "corner", hudMarkShare: p.hud.markShare ?? 0.3, hudMarkSize: p.hud.markSize ?? 1, hudMarkSvg: p.hud.markSvg || "",
    hudWire: (!(p.fx && p.fx.wire === false) && p.hud.wire && (p.hud.wire.show !== "scan" || ["scan", "both"].includes(p.interaction.touch)) && p.hud.wire.shape) || "off", /* 27b: eigener Schalter, „nur beim Scan“ braucht Scan · 27b-Fix: //-Kommentar hatte hudWireShow/hudWireDiv stillgelegt */ hudWireShow: (p.hud.wire && p.hud.wire.show) || "always", hudWireDiv: p.hud.wire ? p.hud.wire.div : 4, hudWireGap: p.hud.wire && p.hud.wire.gap != null ? p.hud.wire.gap : 0.06,
    hudWireCol: p.hud.wire && p.hud.wire.color && p.hud.wire.color !== "auto" ? (p.hud.wire.color === "signal" ? "#E8461E" : p.hud.wire.color) : "", hudWireA: p.hud.wire ? p.hud.wire.opacity : 0.6, hudWireW: p.hud.wire ? p.hud.wire.stroke : 1,
    hudHero: !!(p.hud.hero && p.hud.hero.on), hudHeroCount: p.hud.hero ? p.hud.hero.count : 0, hudHeroSize: p.hud.hero ? p.hud.hero.size : 120,
    hudHeroLabels: ((p.hud.hero && p.hud.hero.items) || []).map((x) => String(x.label || "").toUpperCase()), hudHeroImgs: ((p.hud.hero && p.hud.hero.items) || []).map((x) => x.img || ""),
    hudHeroFits: ((p.hud.hero && p.hud.hero.items) || []).map((x) => (x.fit === "fit" || x.fit === "fill" ? x.fit : x.alpha ? "fit" : "fill")), hudHeroZooms: ((p.hud.hero && p.hud.hero.items) || []).map((x) => x.zoom ?? 1),
    hudHeroXs: ((p.hud.hero && p.hud.hero.items) || []).map((x) => x.x || 0), hudHeroYs: ((p.hud.hero && p.hud.hero.items) || []).map((x) => x.y || 0),
    hudFillGrad: !!p.hud.fillGrad, hudFillCol2: p.hud.fillColor2 && p.hud.fillColor2 !== "auto" ? (p.hud.fillColor2 === "signal" ? "#E8461E" : p.hud.fillColor2) : "", hudFillBlend: BLENDS[p.hud.fillBlend] || "normal",
  }
}

// =====================================================================
// BÜHNE · Engine + Arbeitsansicht (verschieben/zoomen) + Ausgabe-Rahmen
// =====================================================================
const stage = $("#stage")
let baseZ = 6.2, frameFit = 0.6
const exportZ = (a) => Math.max(6.2, 5.6 / a) // identisch zur Framer-Komponente → Rahmen = Export-Kamera
let visitK = 0 // 0 = Bearbeiten, 1 = Vorschau (Rahmen-Passung wird dazwischen weich überblendet)
function fitCam(w, h) {
  const a = aspectOf(S.output)
  const narrow = w < 900
  const editFit = Math.min(narrow ? 0.5 : 0.6, (narrow ? 0.9 : 0.56) * w / (a * h))
  // Vorschau: keine Panels → Rahmen mittig und deutlich größer (Platz für die Kopfzeile bleibt)
  const visitFit = Math.min(narrow ? 0.72 : 0.78, (narrow ? 0.94 : 0.86) * w / (a * h))
  const e = visitK * visitK * (3 - 2 * visitK)
  const fit = editFit + (visitFit - editFit) * e
  baseZ = exportZ(a) / fit; frameFit = fit
  const fh = h * fit // Rahmenhöhe in px – Versatz ist relativ dazu, damit er im Export gleich wirkt
  return { z: baseZ, zoom: S.camera.zoom, panX: S.camera.x * fh, panY: S.camera.y * fh }
}
let engine = null
const ENGINE_OPTS = {
  onResize: fitCam,
  onLayout: () => layout(),
  onBuilt: () => drawMini(),
  onError: (e) => toast(e && /Formen ergeben/.test(e.message) ? tx("ed.x.formen_ergeben_nichts") : tx("ed.x.svg_konnte_nicht_gelesen")),
  onPause: (b) => syncTransport(),
  onArrange: (kind, fi, v) => arrangeEvent(kind, fi, v),
  onPaint: (kind) => {
    if (kind !== "end" || !engine) return; savePaint(engine.paintSerialize())
    // 17c1: Form komplett ausgedünnt (oft unbemerkt, weil Dichte der Start-Kanal ist) → sagen, wie es zurückgeht
    if (engine.paintVisible && engine.paintVisible() < 0.04) toast((S.paint.inv && S.paint.inv.dens ? tx("ed.x.maske_umkehren_ist_an") : tx("ed.x.die_form_ist_fast")) + tx("ed.x.zurueck_rueckgaengig_oder_malen"))
  },
  onStamp: (n, why) => {
    if (why === "miss") toast(tx("ed.x.leuchten_und_scan_sitzen"))
    if (why === "full-glitch") toast(tx("ed.x.8_8_glitch_gesetzt"))
    if (why === "full-light") toast(tx("ed.x.6_6_leuchten_gesetzt"))
    if (why === "removed") { tick(8); toast(tx("ui.effekt_entfernt")) }
    if (why === "select") tick(6)
    syncTransport()
  },
}
// =====================================================================
// EBENEN · eine Engine je Ebene, gestapelt auf der Bühne (CSS-Überblendung + Deckkraft)
// =====================================================================
let LE = [] // [{ id, eng, wrap, share }] – gleiche Reihenfolge wie S.layers
const hudLayer = document.createElement("div"); hudLayer.id = "hudLayer"; stage.insertBefore(hudLayer, $("#frame"))
// 11a (Handy): Tracker/HUD nicht durch Kopf- und Ausgabe-Leiste zeichnen – oben abschneiden, wo die Bedienleisten enden
function syncHudClip() {
  if (innerWidth >= 900) { hudLayer.style.clipPath = ""; return }
  let b = 0
  for (const e of document.querySelectorAll("body > .ui")) { const r = e.getBoundingClientRect(); if (r.height && r.width && r.top < innerHeight * 0.35 && r.bottom < innerHeight * 0.45 && getComputedStyle(e).display !== "none") b = Math.max(b, r.bottom) }
  const off = hudLayer.getBoundingClientRect().top
  hudLayer.style.clipPath = b ? `inset(${Math.max(0, b + 4 - off)}px 0 0 0)` : ""
}
addEventListener("resize", syncHudClip); setInterval(syncHudClip, 400)
// alle Engines gleichzeitig (Kamera, Pause, Einzelbild, Intro, Ansicht)
const ALL = new Proxy({}, { get: (_, k) => (...a) => LE.forEach((x) => x.eng[k](...a)) })
function layerPreset(i) { return i === S.layer ? S : { ...S, ...S.layers[i].data } }
function flatFor(i) {
  const keep = missingLink, act = i === S.layer
  const f = toFlat(layerPreset(i))
  if (!act) missingLink = keep
  const m = S.layers[i].motion
  if (m !== 1) { f.wind *= m; f.gust *= m; f.turb *= m; f.drift *= m; f.spin *= m; f.furWaber *= m }
  // Scan (HUD) kommt nur von der aktiven Ebene, sonst stünde er mehrfach da
  if (!act) f.touchEffect = f.touchEffect === "both" ? "glitch" : f.touchEffect === "scan" ? "none" : f.touchEffect
  return f
}
// 30.11. (Arne): Dichte je Ebene – jede Ebene hat ihre eigene, feste Partikelzahl (Normal 24.000 · Fein 60.000 · Sehr fein 120.000,
// Tablet/Handy weniger). Andere Ebenen ändern sich nicht mehr mit. Nur über der Obergrenze der ganzen Szene wird gemeinsam gekürzt.
const densName = (d) => ({ normal: tx("ui.normal"), fein: tx("ui.fein"), max: tx("ui.sehr_fein") }[d] || tx("ui.normal"))
const layerDensity = (i) => (S.layers[i] && BUDGETS[S.layers[i].density] ? S.layers[i].density : S.budget)
const DENS_CAP = () => (smallDev() ? 60000 : 240000)
function shares() { // liefert jetzt die Partikelzahl je Ebene
  const raw = S.layers.map((L, i) => (L.empty ? 2000 : (BUDGETS[layerDensity(i)] || BUDGETS.normal)[smallDev() ? 1 : 0]))
  const tot = raw.reduce((a, b) => a + b, 0), k = tot > DENS_CAP() ? DENS_CAP() / tot : 1
  return raw.map((v) => Math.max(2000, Math.round((v * k) / 100) * 100))
}
const densCapped = () => S.layers.reduce((a, L, i) => a + (L.empty ? 0 : (BUDGETS[layerDensity(i)] || BUDGETS.normal)[smallDev() ? 1 : 0]), 0) > DENS_CAP()
let feeding = null, firstEngines = true
function hookFeed(x) {
  const c = x.eng.canvas
  const px = (e) => ({ clientX: e.clientX, clientY: e.clientY, pointerType: e.pointerType, shiftKey: e.shiftKey, altKey: false, type: "feed", pointerId: undefined })
  c.addEventListener("pointerdown", (e) => {
    if (x.eng !== engine || LE.length < 2 || e.altKey || x.eng.tool !== "rotate" || x.eng.seedPicking) return
    // Drehen gilt für die ganze Szene: die anderen Ebenen bekommen dieselbe Geste
    feeding = LE.filter((o) => o !== x).map((o) => o.eng)
    feeding.forEach((o) => o.feed.down(px(e)))
  })
  c.addEventListener("pointermove", (e) => { if (feeding && x.eng === engine) feeding.forEach((o) => o.feed.move(px(e))) })
  const up = (e) => { if (!feeding) return; const f = feeding; feeding = null; f.forEach((o) => o.feed.up(px(e))) }
  c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up)
}
function makeLayerEngine(i, share, state, onFirst) {
  const wrap = document.createElement("div"); wrap.className = "lyr"
  stage.insertBefore(wrap, hudLayer)
  let first = true, eng = null
  // 21c: neue Ebene erst zeigen, wenn sie wirklich gezeichnet hat, dann weich einblenden – die alte (beim Budget-Ausgleich) bleibt bis dahin stehen.
  // Vorher sprang die Bühne kurz (leere Leinwand, solange die Shader am iPad übersetzt werden).
  const fade = !firstEngines && !reduce
  const onBuilt = () => {
    ENGINE_OPTS.onBuilt(); if (!first) return
    first = false
    if (!fade) return onFirst && onFirst()
    if (!eng) return // synchron während createEngine – wird gleich unten nachgeholt
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const c = eng.canvas; c.style.transition = "opacity .2s ease-out"; c.style.opacity = ""
      setTimeout(() => { c.style.transition = ""; onFirst && onFirst() }, 220)
    }))
  }
  const budget = share // 30.11.: „share“ ist jetzt die Partikelzahl dieser Ebene
  eng = createEngine(wrap, flatFor(i), { ...ENGINE_OPTS, onBuilt, share: 1, budget, state, noIntro: !firstEngines, fullMotion: true })
  if (fade && !first) { first = true; eng.canvas.style.opacity = "0"; onBuilt() } // schon synchron gebaut
  else if (fade) eng.canvas.style.opacity = "0"
  hudLayer.appendChild(eng.hud)
  const x = { id: S.layers[i].id, eng, wrap, share, budget }
  hookFeed(x)
  return x
}
// Engines an S.layers angleichen: fehlende bauen, überzählige abbauen, Reihenfolge der Bühne nachziehen
function spawnEngine(i, share, state, go, paused) {
  const x = makeLayerEngine(i, share, state, go)
  x.eng.setCamera(fitCam(innerWidth, innerHeight))
  if (paused) x.eng.setPaused(true)
  x.eng.setShape({ radius: UIST.shapeRadius, hard: UIST.shapeHard, keep: UIST.shapeKeep })
  x.eng.setStampMode(UIST.stamp); x.eng.setGlitchAnchor && x.eng.setGlitchAnchor(UIST.glAnchor); x.eng.setFocus(focusOn)
  if (QL < 1) x.eng.setQuality(QL)
  qQuiet = performance.now() + 3000 // Aufbau ruckelt kurz – nicht als Dauerlast werten
  return x
}
// 20c: Budget-Ausgleich – eine Ebene nach der anderen, die mit der größten Abweichung zuerst
const shareOk = (have, want) => Math.abs(have - want) <= 0.12 * want // Partikelzahlen: kleine Abweichungen bleiben
let rebalT = 0, rebalBusy = false
function scheduleRebalance(d) { if (rebalBusy) return; clearTimeout(rebalT); rebalT = setTimeout(rebalanceStep, d || 0) }
function rebalanceStep() {
  rebalT = 0
  if (!LE.length) return
  // nicht mitten in einer Geste, Video-Aufnahme oder im Hintergrund umbauen
  if (VIDRUN || document.hidden || LE.some((x) => x.eng.dragging)) return scheduleRebalance(400)
  const sh = shares()
  let best = -1, dev = 0
  LE.forEach((x, i) => { const w = sh[i]; if (w == null || !S.layers[i] || S.layers[i].id !== x.id || shareOk(x.share, w)) return; const d = Math.abs(x.share - w) / w; if (d > dev) { dev = d; best = i } }) // 24c: andere Dichte → Ebene neu bauen
  if (best < 0) return
  const i = best, x = LE[i], paused = LE.some((o) => o.eng.paused)
  const ref = LE.find((o) => o.eng === engine) || LE[0], state = ref.eng.getState ? ref.eng.getState() : null
  rebalBusy = true
  let done = false
  const go = () => { if (done) return; done = true; x.eng.destroy(); x.wrap.remove(); rebalBusy = false; scheduleRebalance(150) }
  x.wrap.classList.remove("active"); x.wrap.style.pointerEvents = "none"
  const nx = spawnEngine(i, sh[i], state, go, paused)
  setTimeout(go, 3000) // Sicherheitsnetz, falls die neue Ebene nie meldet
  LE[i] = nx
  LE.forEach((o) => stage.insertBefore(o.wrap, hudLayer))
  activateEngine()
}
function reconcileEngines(force) {
  const paused = LE.some((x) => x.eng.paused)
  const ids = S.layers.map((l) => l.id).join("|"), had = LE.map((x) => x.id).join("|")
  const sameSet = ids.split("|").sort().join("|") === had.split("|").sort().join("|")
  const sh = sameSet && !force ? null : shares()
  const old = new Map(LE.map((x) => [x.id, x])), next = []
  // Szenen-Uhr übernehmen: neue Engines starten im selben Moment (gleiche Zeit, Lage, Schwung) – kein Ruck auf Bild 0
  const ref = (LE.find((x) => x.eng === engine) || LE[0]), state = ref && ref.eng.getState ? ref.eng.getState() : null
  S.layers.forEach((L, i) => {
    let x = old.get(L.id)
    // 20c: bestehende Ebenen werden nicht mehr alle auf einmal neu gebaut – kleine Budget-Abweichungen bleiben,
    // größere gleicht die Warteschlange danach Ebene für Ebene aus (weniger Speicherspitze, kein langer Hänger)
    if (x) old.delete(L.id)
    else x = spawnEngine(i, (sh || shares())[i], state, null, paused)
    next.push(x)
  })
  old.forEach((x) => { x.eng.destroy(); x.wrap.remove() })
  LE = next
  LE.forEach((x) => stage.insertBefore(x.wrap, hudLayer))
  firstEngines = false
  activateEngine()
  if (sh) scheduleRebalance(0)
}
function activateEngine() {
  const want = LE[S.layer] && LE[S.layer].eng
  if (engine && engine !== want && LE.some((x) => x.eng === engine)) { engine.cancelDrag(); engine.setTool("rotate") }
  engine = want
  LE.forEach((x) => x.eng !== engine && x.eng.setTool("rotate"))
  if (engine) engine.setTool(document.body.classList.contains("visitor") || isLocked() ? "rotate" : tool)
  syncHandles()
  syncLayerDom()
}
// Stempel-Griffe (Ring, ✕) nur auf der aktiven Ebene und nie in der Vorschau
function syncHandles() { const vis = document.body.classList.contains("visitor"); LE.forEach((x) => x.eng.setHandles && x.eng.setHandles(x.eng === engine && !vis && UIST.guides !== false)) }
// 16d: Form als Hülle – Ebene i wird von der Form einer anderen Ebene begrenzt (Maske oder Grenze)
// 16d1: Hülle auch ohne ⋯-Menü erreichbar (Handy: Ebenen-Blatt) + Anzeige, dass eine Ebene begrenzt ist
function hullName(L) { const h = L && L.hull, j = h ? S.layers.findIndex((l) => l.id === h.id) : -1; return j >= 0 ? layerLabel(j) : "" }
function openHull(i) { if (i !== S.layer) { stackDir = 1; switchLayer(i) } if (isPhone()) toggleMixer(false); mod = "huelle"; renderPanel(true); tick(6) }
const hullChip = (L, id) => { const nm = hullName(L); return `<button class="bchip sh${nm ? " set" : ""}"${id ? ` id="${id}"` : ""} title="${tx("ed.html.begrenzen_durch_eine_andere")}">${L.hull && L.hull.mode === "wall" ? ICN.hull.wall : ICN.hull.mask}${nm ? escX(nm) : tx("ui.keine2")}</button>` }
const LINK_IC = '<svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M6 8.2a2.4 2.4 0 003.4 0l2-2a2.4 2.4 0 00-3.4-3.4l-.8.8"/><path d="M8 5.8a2.4 2.4 0 00-3.4 0l-2 2a2.4 2.4 0 003.4 3.4l.8-.8"/></svg>'
function linkChip(i) {
  const a = S.layer, L = S.layers[i], m = linkMates(i).length
  if (i === a) return m ? `<button class="bchip lkc sh set" title="${tx("ed.html.aus_der_kette_loesen")}">${tx("ed.html.mit_verknuepft", { LINKIC: LINK_IC, m: m })}</button><button class="bchip lkc sh" data-a="align" title="${tx("ed.html.verknuepfte_ebenen_exakt_auf")}">${tx("ui.ausrichten")}</button>` : `<button class="bchip lkc sh" disabled title="${tx("ed.html.bei_einer_anderen_ebene")}">${tx("ed.html.keine", { LINKIC: LINK_IC })}</button>`
  const on = !!L.link && L.link === S.layers[a].link
  return `<button class="bchip lkc sh${on ? " set" : ""}" title="${on ? tx("ui.kette_loesen") : tx("ed.linkChip.mit_der_aktiven_ebene")}">${LINK_IC}${on ? tx("ui.verknuepft") : tx("ui.verknuepfen")}</button>`
}
const isHullSrc = (id) => S.layers.some((l) => l.hull && l.hull.id === id && l.id !== id)
function hullTick() {
  if (typeof LE !== "undefined") LE.forEach((x, i) => {
    const L = S.layers[i], h = L && L.hull, src = h && h.id !== L.id ? LE.find((o) => o.id === h.id) : null
    x.eng.setHull && x.eng.setHull(src && src.eng.hullState ? src.eng.hullState() : null, src ? h : null)
  })
  requestAnimationFrame(hullTick)
}
requestAnimationFrame(hullTick)
function syncLayerDom() {
  document.body.style.setProperty("--lc", lcolOf(S.layers[S.layer]))
  LE.forEach((x, i) => {
    const L = S.layers[i]; if (!L) return
    x.wrap.style.mixBlendMode = BLENDS[L.blend] || "normal"
    const show = L.visible && !L.empty
    x.wrap.style.opacity = show ? L.opacity : 0
    x.wrap.style.visibility = show ? "" : "hidden"
    // unsichtbare Ebene schläft – die aktive bleibt wach, damit Werkzeuge und Miniatur reagieren
    x.eng.setSleep(!show && i !== S.layer && !isHullSrc(L.id))
    x.wrap.classList.toggle("active", i === S.layer)
  })
}
// aktive Ebene wechseln: ihre Werte nach oben ins Preset, die bisherige wandert in data
function stashActive() { S.layers[S.layer].data = layerData(S) }
function loadLayer(i) { const d = S.layers[i].data; for (const k of LAYER_KEYS) S[k] = d[k]; S.layers[i].data = null; S.layer = i }
function switchLayer(i, quiet) {
  if (i === S.layer || i < 0 || i >= S.layers.length) return
  stashActive(); loadLayer(i)
  selForm = 0
  activateEngine(); sceneSig = ""
  if (growPick) setGrowPick(true) // 26a: Startpunkte setzen gilt jetzt für die neue Ebene
  apply(); layout(); refreshCustomShape(); renderPanel(); renderStack(true); renderMixer()
  if (!quiet) tick(8)
  commitHistory()
}
const layerLabel = (i) => {
  const L = S.layers[i]; if (L.name) return L.name.toUpperCase()
  if (L.empty) return tx("ui.leer")
  const s = layerPreset(i).source
  return srcName(s)
}
// neue Ebene: Standard = leer (kein Objekt springt ins Bild); "dup" = Kopie der aktiven, leicht versetzt
function addLayer(mode) {
  if (S.layers.length >= MAX_LAYERS) return toast(tx("ed.addLayer.maximal_ebenen_das_partikelbudget", { MAXLAYERS: MAX_LAYERS }))
  stashActive()
  const src = S.layers[S.layer], dup = mode === "dup"
  let d
  if (dup) {
    d = clone(src.data || layerData(S)); const t = d.form.t
    t.x = +Math.min(2.5, (t.x || 0) + 0.35).toFixed(3); t.y = +Math.min(2.5, (t.y || 0) + 0.2).toFixed(3)
  } else {
    d = layerData(normalize({})); d.wind.enabled = false; d.fx = { ...(d.fx || {}), wire: false } // 24e: neue Ebene startet ohne Wind · ohne Drahtgitter
    // 30.11. (Arne): erstes Objekt der neuen Ebene landet mittig über der Form der aktiven Ebene
    const c = engine && engine.shapeCenter && engine.shapeCenter()
    if (c) Object.assign(d.form.t, { x: +c.x.toFixed(3), y: +c.y.toFixed(3), z: +c.z.toFixed(3) })
  }
  const at = S.layer + 1
  S.layers.splice(at, 0, { id: "L" + Date.now().toString(36), name: dup && src.name ? src.name.slice(0, 34) + tx("ed.addLayer.kopie") : "", visible: true, locked: false,
    opacity: dup ? src.opacity : 1, motion: dup ? src.motion : 1, blend: dup ? src.blend : "normal", color: freeColor(S.layers), empty: !dup, density: dup ? src.density || "" : "", data: d })
  loadLayer(at)
  selForm = 0
  reconcileEngines(); sceneSig = ""
  apply(); layout(); refreshCustomShape(); renderPanel(); renderStack(true); renderMixer(); commitHistory()
  if (dup) toast(tx("ed.addLayer.kopie_angelegt_budget_je", { v: Math.round(engine.count / 100) * 100 }))
  else { toast(tx("ed.addLayer.leere_ebene_grundform_oder")); if (isPhone()) toggleMixer(false) } // 28p: Handy – Blatt zu, die Startauswahl liegt sofort frei
}
const isEmptyL = (i) => !!(S.layers[i] && S.layers[i].empty)
// leere Ebene bekommt ihr erstes Objekt → normale Ebene, Partikelbudget neu verteilen
function fillActive() {
  const L = S.layers[S.layer]; if (!L || !L.empty) return
  L.empty = false
  reconcileEngines(true); sceneSig = ""
}
function deleteLayer(i) {
  if (S.layers[i].locked) return toast(tx("ed.deleteLayer.ebene_ist_gesperrt_erst"))
  if (S.layers.length < 2) { // 28p: letzte Ebene → wird zur leeren Ebene (Neuanfang), Rückgängig holt sie zurück
    stashActive()
    const d = layerData(normalize({})); d.wind.enabled = false; d.fx = { ...(d.fx || {}), wire: false }
    S.layers = [{ id: "L" + Date.now().toString(36), name: "", visible: true, locked: false, opacity: 1, motion: 1, blend: "normal", color: freeColor([]), empty: true, density: "", data: d }]
    S.layer = -1; loadLayer(0); selForm = 0
    reconcileEngines(); sceneSig = ""
    apply(); layout(); refreshCustomShape(); renderPanel(); renderStack(true); renderMixer(); commitHistory()
    if (isPhone()) toggleMixer(false)
    return toast(tx("ed.deleteLayer.neu_anfangen"), () => undo(-1))
  }
  if (i === S.layer) { S.layers.splice(i, 1); S.layer = -1; loadLayer(Math.max(0, i - 1)) }
  else { S.layers.splice(i, 1); if (i < S.layer) S.layer-- }
  selForm = 0
  reconcileEngines(); sceneSig = ""
  apply(); layout(); refreshCustomShape(); renderPanel(); renderStack(true); renderMixer(); commitHistory()
  toast(tx("ui.ebene_geloescht"), () => undo(-1))
}
function moveLayer(i, d) {
  const j = i + d; if (j < 0 || j >= S.layers.length) return
  if (S.layers[i].locked || S.layers[j].locked) return toast(tx("ed.moveLayer.gesperrte_ebenen_bleiben_an"))
  const L = S.layers; [L[i], L[j]] = [L[j], L[i]]
  if (S.layer === i) S.layer = j; else if (S.layer === j) S.layer = i
  reconcileEngines(); apply(); renderStack(); renderMixer(); commitHistory(); tick(6)
}

// Ausschnitt setzen: px-Versatz → Anteil der Rahmenhöhe, landet im Preset (live, Undo nach dem Loslassen)
function frameHpx() { return innerHeight * frameFit }
function setCrop(v, commit) {
  const fh = frameHpx()
  if (!frameOn && !sessionStorageGet("crop-hint")) { sessionStorageSet("crop-hint", 1); toast(tx("ed.setCrop.ausschnitt_rahmen_mit_f")) }
  edit((p) => {
    if (v.zoom !== undefined) p.camera.zoom = +Math.min(4, Math.max(0.35, v.zoom)).toFixed(3)
    if (v.panX !== undefined) p.camera.x = +(v.panX / fh).toFixed(4)
    if (v.panY !== undefined) p.camera.y = +(v.panY / fh).toFixed(4)
  }, { live: !commit })
}
const cropPx = () => ({ x: S.camera.x * frameHpx(), y: S.camera.y * frameHpx() })
function resetView() { setCrop({ zoom: 1, panX: 0, panY: 0 }, true); if (camFree && pickView) pickView(camView); else ALL.setView(camView); tick(8); syncVReset() }
let lastCamKey = ""
function syncCam(force) {
  const k = JSON.stringify(S.camera) + S.output.aspect
  if (!engine || (!force && k === lastCamKey)) return
  lastCamKey = k; ALL.setCamera(fitCam(innerWidth, innerHeight)); layout()
}

// Overlays: Rahmen, Bodenschatten, Lichtkegel, Wind-Ellipse
function layout() {
  requestAnimationFrame(() => drawMini())
  if (!engine) return
  const m = engine.metrics(); if (!m.W) return
  const a = aspectOf(S.output)
  const fh = m.H * exportZ(a) / m.cam.z, fw = fh * a
  const fx = m.W / 2 - fw / 2, fy = m.H / 2 - fh / 2
  lastFrameH = fh
  const fr = $("#frame"), fb = $("#frameBg")
  for (const el of [fr, fb]) Object.assign(el.style, { left: fx + "px", top: fy + "px", width: fw + "px", height: fh + "px" })
  drawInf(); drawRoom(); drawBgEl()
  const L = 14, svg = fr.querySelector("svg")
  svg.setAttribute("width", fw); svg.setAttribute("height", fh)
  svg.innerHTML = `<rect x=".5" y=".5" width="${fw - 1}" height="${fh - 1}" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity=".55"/>
    <path d="M.5 ${L}V.5H${L} M${fw - L} .5H${fw - .5}V${L} M${fw - .5} ${fh - L}V${fh - .5}H${fw - L} M${L} ${fh - .5}H.5V${fh - L}" fill="none" stroke="currentColor" stroke-width="1.5"/>`
  svg.style.color = "var(--tinte)"
  fr.querySelector(".flabel").textContent = tx("ed.layout.export_kamera", { output: fmtName(S.output), aspect: S.output.aspect })
  const u = m.ppu
  const fy0 = m.cy + 1.5 * u
  shadowFallback = { cx: m.cx, cy: m.cy, w: 2.9 * u, bottom: fy0 - 0.3 * u }
  placeShadow(true)
  // Wind-Ellipse ist ein Bedienelement: folgt der Form, bleibt aber im Rahmen und handlich groß
  wind.rx = Math.min(1.62 * u, fw * 0.3); wind.ry = wind.rx * 0.26
  wind.cx = Math.min(fx + fw - wind.rx - 12, Math.max(fx + wind.rx + 12, m.cx))
  wind.cy = Math.min(fy + fh - wind.ry - 12, Math.max(fy + wind.ry + 12, fy0))
  drawWind()
}



// ---------- 14c: Raum – feste Studio-Kulisse in Zentralperspektive (dreht nicht mit), im Rahmen gezeichnet = genau wie im Export ----------
// Rückwand mittig hinten, Boden/Seitenwände/(Decke) laufen zu den Rahmenkanten. Stil: Raster · Lineal · Koordinaten
function roomColor(r) {
  if (r.color && r.color !== "auto") return r.color === "signal" ? "#E8461E" : r.color
  const b = S.background
  if (b.enabled) return lum(bgTone(b)) < 0.5 ? "#ECE6DB" : "#1A1816"
  return isDark() ? "#ECE6DB" : "#1A1816"
}
// liefert Linien {x1,y1,x2,y2,w (Faktor), a (Deckkraft-Faktor)} und Texte {x,y,t,al}
function roomPrims(W, H, r) {
  const L = [], T = [], d = Math.min(0.85, Math.max(0.15, r.depth ?? 0.5)), vx = W / 2, vy = H * Math.min(0.75, Math.max(0.25, r.horizon ?? 0.5))
  const n = Math.max(2, Math.round(r.cells || 8)), style = r.style || "raster"
  // Rückwand: Rahmen um den Fluchtpunkt mit Faktor d skaliert
  const bx0 = vx - vx * d, bx1 = vx + (W - vx) * d, by0 = vy - vy * d, by1 = vy + (H - vy) * d
  const ln = (x1, y1, x2, y2, w = 1, a = 1) => L.push({ x1, y1, x2, y2, w, a })
  const at = (s) => ({ x0: vx - vx * s, x1: vx + (W - vx) * s, y0: vy - vy * s, y1: vy + (H - vy) * s }) // Querschnitt in der Tiefe, s = 1 vorn … d hinten
  const depthS = (k) => 1 / (1 + (k / n) * (1 / d - 1)) // gleiche Schritte im Raum → perspektivisch dichter nach hinten
  // Kanten des Raums (immer)
  ln(bx0, by0, bx1, by0, 1.2); ln(bx1, by0, bx1, by1, 1.2); ln(bx1, by1, bx0, by1, 1.2); ln(bx0, by1, bx0, by0, 1.2)
  ln(0, H, bx0, by1, 1.2); ln(W, H, bx1, by1, 1.2)
  ln(0, 0, bx0, by0, r.ceiling ? 1.2 : 0.6, r.ceiling ? 1 : 0.5); ln(W, 0, bx1, by0, r.ceiling ? 1.2 : 0.6, r.ceiling ? 1 : 0.5)
  if (style === "raster") {
    for (let i = 1; i < n; i++) {
      const f = i / n
      // Rückwand: Gitter
      ln(bx0 + (bx1 - bx0) * f, by0, bx0 + (bx1 - bx0) * f, by1, 0.7, 0.8); ln(bx0, by0 + (by1 - by0) * f, bx1, by0 + (by1 - by0) * f, 0.7, 0.8)
      // Boden + Decke: Längslinien zum Fluchtpunkt
      ln(W * f, H, bx0 + (bx1 - bx0) * f, by1, 0.7, 0.8)
      if (r.ceiling) ln(W * f, 0, bx0 + (bx1 - bx0) * f, by0, 0.7, 0.8)
      // Seitenwände: Längslinien
      ln(0, H * f, bx0, by0 + (by1 - by0) * f, 0.7, 0.8); ln(W, H * f, bx1, by0 + (by1 - by0) * f, 0.7, 0.8)
    }
    for (let k = 1; k < n; k++) {
      const c = at(depthS(k))
      ln(c.x0, c.y1, c.x1, c.y1, 0.7, 0.8) // Boden quer
      if (r.ceiling) ln(c.x0, c.y0, c.x1, c.y0, 0.7, 0.8)
      ln(c.x0, c.y0, c.x0, c.y1, 0.7, 0.8); ln(c.x1, c.y0, c.x1, c.y1, 0.7, 0.8) // Seitenwände senkrecht
    }
  } else if (style === "lineal") {
    // Maßstriche: Rückwand unten + links, Bodenkante vorn, lange Striche mit Zahlen
    const m = n * 2
    for (let i = 0; i <= m; i++) {
      const f = i / m, big = i % 2 === 0, tl = big ? 9 : 5
      const x = bx0 + (bx1 - bx0) * f; ln(x, by1, x, by1 - tl * d * 1.4, 0.8)
      const y = by0 + (by1 - by0) * f; ln(bx0, y, bx0 + tl * d * 1.4, y, 0.8)
      const xf = W * f; ln(xf, H, xf, H - tl * 1.6, 0.9)
      if (big) { T.push({ x: xf, y: H - tl * 1.6 - 4, t: String(i / 2 - n / 2), al: "middle", s: 1 }); T.push({ x, y: by1 - tl * d * 1.4 - 3, t: String(i / 2 - n / 2), al: "middle", s: d }) }
    }
    for (let k = 1; k < n; k++) { const c = at(depthS(k)); ln(c.x0, c.y1, c.x0 + 6 * depthS(k), c.y1, 0.8); ln(c.x1, c.y1, c.x1 - 6 * depthS(k), c.y1, 0.8) }
  } else {
    // Koordinaten: Kreuze auf dem Bodenraster + Beschriftung der Ecken
    for (let k = 0; k <= n; k += 2) {
      const sc = depthS(k), c = at(sc)
      for (let i = 0; i <= n; i += 2) {
        const x = c.x0 + (c.x1 - c.x0) * (i / n), y = c.y1, q = 4 * sc
        ln(x - q, y, x + q, y, 0.8); ln(x, y - q, x, y + q, 0.8)
        if ((k === 0 || k === n) && i > 0 && i < n) T.push({ x: x + 5 * sc, y: y - 5 * sc, t: `${(i - n / 2) / 2} · ${k / 2}`, al: "start", s: Math.max(0.55, sc) })
      }
    }
    T.push({ x: bx0 + 4, y: by0 + 12, t: `X −${n / 4} / Y ${n / 4} / Z ${n / 2}`, al: "start", s: 0.9 }); T.push({ x: bx1 - 4, y: by0 + 12, t: `X ${n / 4} / Y ${n / 4} / Z ${n / 2}`, al: "end", s: 0.9 })
    T.push({ x: 6, y: H - 8, t: "X −" + n / 4 + " / Y 0 / Z 0", al: "start", s: 1 }); T.push({ x: W - 6, y: H - 8, t: "X " + n / 4 + " / Y 0 / Z 0", al: "end", s: 1 })
  }
  // 14e: Ausblenden nach hinten – Faktor je Punkt aus seiner Raumtiefe (1 vorn … 1 − fade an der Rückwand)
  const fade = Math.min(1, Math.max(0, r.fade || 0))
  const fa = (x, y) => {
    if (!fade) return 1
    const sx = x < vx ? (vx - x) / Math.max(1e-6, vx) : (x - vx) / Math.max(1e-6, W - vx), sy = y < vy ? (vy - y) / Math.max(1e-6, vy) : (y - vy) / Math.max(1e-6, H - vy)
    const s = Math.min(1, Math.max(d, sx, sy)), t = (1 / s - 1) / (1 / d - 1)
    return 1 - fade * Math.pow(Math.min(1, Math.max(0, t)), 0.8)
  }
  return { L, T, fa }
}
const ROOM_FONT = "'IBM Plex Mono', ui-monospace, Menlo, monospace"
function roomPaint(ctx, W, H, r, k = 1) {
  if (!r || !r.on) return
  const { L, T, fa } = roomPrims(W, H, r), col = roomColor(r), base = (r.stroke ?? 1) * k, pc = parseColor(col), rgba = (a) => `rgba(${Math.round(pc.r * 255)},${Math.round(pc.g * 255)},${Math.round(pc.b * 255)},${a.toFixed(3)})`
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = "round"
  for (const l of L) {
    const f1 = fa(l.x1, l.y1), f2 = fa(l.x2, l.y2)
    ctx.globalAlpha = (r.opacity ?? 0.35) * l.a; ctx.lineWidth = base * l.w
    if (Math.abs(f1 - f2) < 0.01) { ctx.strokeStyle = col; ctx.globalAlpha *= f1 }
    else { const g = ctx.createLinearGradient(l.x1, l.y1, l.x2, l.y2); for (let i = 0; i <= 8; i++) { const u = i / 8; g.addColorStop(u, rgba(fa(l.x1 + (l.x2 - l.x1) * u, l.y1 + (l.y2 - l.y1) * u))) } ctx.strokeStyle = g }
    ctx.beginPath(); ctx.moveTo(l.x1, l.y1); ctx.lineTo(l.x2, l.y2); ctx.stroke()
  }
  for (const t of T) { ctx.globalAlpha = Math.min(1, (r.opacity ?? 0.35) * 1.6) * fa(t.x, t.y); ctx.font = `${Math.round(12.5 * k * t.s * 10) / 10}px ${ROOM_FONT}`; ctx.textAlign = t.al === "middle" ? "center" : t.al === "end" ? "right" : "left"; ctx.fillText(t.t, t.x, t.y) }
  ctx.restore()
}
function roomSvg(W, H, r, k = 1) {
  const { L, T, fa } = roomPrims(W, H, r), col = roomColor(r), base = (r.stroke ?? 1) * k, op = r.opacity ?? 0.35, f = (v) => +v.toFixed(1), o3 = (v) => +v.toFixed(3)
  // 14e: ausgeblendete Linien als 8 Stücke mit abgestufter Deckkraft (Verläufe auf Konturen kommen in Illustrator nicht zuverlässig an)
  const lines = L.map((l) => {
    const f1 = fa(l.x1, l.y1), f2 = fa(l.x2, l.y2), sw = f(base * l.w)
    if (Math.abs(f1 - f2) < 0.01) { const a = o3(l.a * f1); return `<line x1="${f(l.x1)}" y1="${f(l.y1)}" x2="${f(l.x2)}" y2="${f(l.y2)}" stroke-width="${sw}"${a < 1 ? ` stroke-opacity="${a}"` : ""}/>` }
    let s = ""
    for (let i = 0; i < 8; i++) {
      const u0 = i / 8, u1 = (i + 1) / 8, um = (u0 + u1) / 2, X = (u) => l.x1 + (l.x2 - l.x1) * u, Y = (u) => l.y1 + (l.y2 - l.y1) * u
      s += `<line x1="${f(X(u0))}" y1="${f(Y(u0))}" x2="${f(X(u1))}" y2="${f(Y(u1))}" stroke-width="${sw}" stroke-opacity="${o3(l.a * fa(X(um), Y(um)))}"${i > 0 && i < 7 ? ' stroke-linecap="butt"' : ""}/>`
    }
    return s
  }).join("")
  const texts = T.map((t) => { const a = o3(fa(t.x, t.y)); return `<text x="${f(t.x)}" y="${f(t.y)}" font-size="${f(12.5 * k * t.s)}" text-anchor="${t.al}"${a < 1 ? ` fill-opacity="${a}"` : ""}>${escX(t.t)}</text>` }).join("")
  return `<g id="Raum" opacity="${op}"><g stroke="${col}" stroke-linecap="round" fill="none">${lines}</g>${texts ? `<g fill="${col}" font-family="IBM Plex Mono, monospace" opacity="${Math.min(1, 1.6)}">${texts}</g>` : ""}</g>`
}
let roomSig = ""
function drawRoom(force) {
  const cv = $("#roomCv"), fb = $("#frameBg"), r = S.room
  cv.style.display = r.on ? "" : "none"
  if (!r.on) return
  const fx = parseFloat(fb.style.left) || 0, fy = parseFloat(fb.style.top) || 0, fw = parseFloat(fb.style.width) || 0, fh = parseFloat(fb.style.height) || 0
  if (!fw || !fh) return
  const dpr = Math.min(2, devicePixelRatio || 1), sig = JSON.stringify([r, fx, fy, fw, fh, dpr, roomColor(r)])
  if (!force && sig === roomSig) return
  roomSig = sig
  Object.assign(cv.style, { left: fx + "px", top: fy + "px", width: fw + "px", height: fh + "px" })
  const Wp = Math.round(fw * dpr), Hp = Math.round(fh * dpr)
  if (cv.width !== Wp || cv.height !== Hp) { cv.width = Wp; cv.height = Hp }
  const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, fw, fh)
  roomPaint(ctx, fw, fh, r, Math.max(0.6, fh / 1080 * 1.6))
}

// ---------- 14d: Hintergrund-Element – eigenes SVG über dem Hintergrund (und dem Raum), mit Mischmodus ----------
// Liegt im Rahmen wie Raum und Hintergrund → Bühne, SVG und PNG zeigen dasselbe. Tint „auto“ = Originalfarben.
const bgElCache = new Map()
function bgElInfo(svg) {
  if (!svg) return null
  const key = hashStr(svg); if (bgElCache.has(key)) return bgElCache.get(key)
  const info = { img: null, vb: [0, 0, 100, 100], inner: "", ok: false }
  try {
    const doc = new DOMParser().parseFromString(svg, "image/svg+xml"), root = doc.documentElement
    if (root.nodeName.toLowerCase() !== "svg") throw new Error("kein SVG")
    let vb = (root.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number)
    if (vb.length !== 4 || vb.some((v) => !isFinite(v)) || !vb[2] || !vb[3]) vb = [0, 0, parseFloat(root.getAttribute("width")) || 100, parseFloat(root.getAttribute("height")) || 100]
    info.vb = vb
    // Skripte/Ereignisse raus – Daten, keine Befehle
    root.querySelectorAll("script,foreignObject").forEach((n) => n.remove())
    root.querySelectorAll("*").forEach((n) => [...n.attributes].forEach((a) => { if (/^on/i.test(a.name)) n.removeAttribute(a.name) }))
    info.inner = [...root.childNodes].map((n) => new XMLSerializer().serializeToString(n)).join("")
    const clean = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${vb.join(" ")}" width="${vb[2]}" height="${vb[3]}">${info.inner}</svg>`
    const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(clean)
    img.decode().then(() => { info.img = img; info.ok = true; drawBgEl(true) }).catch(() => {})
  } catch (e) {}
  bgElCache.set(key, info)
  return info
}
// Lage im Rahmen: Mitte x/y (0…1), Größe = längste Seite relativ zur Rahmenhöhe
function bgElGeo(e, info, W, H) {
  const [, , vw, vh] = info.vb, sc = (H * (e.size ?? 0.6)) / Math.max(vw, vh)
  return { cx: (e.x ?? 0.5) * W, cy: (e.y ?? 0.5) * H, sc, w: vw * sc, h: vh * sc }
}
function bgElPaint(ctx, W, H, e) {
  if (!e || !e.on || !e.svg) return
  const info = bgElInfo(e.svg); if (!info || !info.img) return
  const g = bgElGeo(e, info, W, H), tint = e.tint && e.tint !== "auto" ? (e.tint === "signal" ? "#E8461E" : e.tint) : null
  let src = info.img
  if (tint) {
    const off = document.createElement("canvas"); off.width = Math.max(1, Math.round(g.w * 2)); off.height = Math.max(1, Math.round(g.h * 2))
    const oc = off.getContext("2d"); oc.drawImage(info.img, 0, 0, off.width, off.height); oc.globalCompositeOperation = "source-in"; oc.fillStyle = tint; oc.fillRect(0, 0, off.width, off.height)
    src = off
  }
  ctx.save(); ctx.globalAlpha *= e.opacity ?? 1
  ctx.translate(g.cx, g.cy); ctx.rotate(((e.rot || 0) * Math.PI) / 180); ctx.drawImage(src, -g.w / 2, -g.h / 2, g.w, g.h); ctx.restore()
}
function bgElSvg(W, H, e) {
  const info = bgElInfo(e.svg); if (!info || !info.inner) return ""
  const g = bgElGeo(e, info, W, H), [vx, vy, vw, vh] = info.vb, f = (v) => +v.toFixed(3)
  const tint = e.tint && e.tint !== "auto" ? (e.tint === "signal" ? "#E8461E" : e.tint) : null
  const bm = BLENDS[e.blend] && e.blend !== "normal" ? ` style="mix-blend-mode:${e.blend === "add" ? "screen" : BLENDS[e.blend]}"` : ""
  const flt = tint ? `<defs><filter id="phElTint"><feFlood flood-color="${tint}"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs>` : ""
  return `${flt}<g id="Hintergrund-Element" data-name="${escX(e.name || tx("ui.element2"))}"${bm}${(e.opacity ?? 1) < 0.999 ? ` opacity="${f(e.opacity)}"` : ""}${tint ? " filter=\"url(#phElTint)\"" : ""} transform="translate(${f(g.cx)} ${f(g.cy)}) rotate(${f(e.rot || 0)}) scale(${f(g.sc)}) translate(${f(-vx - vw / 2)} ${f(-vy - vh / 2)})">${info.inner}</g>`
}
let bgElSig = ""
function drawBgEl(force) {
  const cv = $("#bgElCv"), fb = $("#frameBg"), e = S.bgEl
  const on = !!(e.on && e.svg)
  cv.style.display = on ? "" : "none"
  $("#roomCv").style.mixBlendMode = BLENDS[S.room.blend] || "normal"
  if (!on) return
  cv.style.mixBlendMode = BLENDS[e.blend] || "normal"
  const fx = parseFloat(fb.style.left) || 0, fy = parseFloat(fb.style.top) || 0, fw = parseFloat(fb.style.width) || 0, fh = parseFloat(fb.style.height) || 0
  if (!fw || !fh) return
  const info = bgElInfo(e.svg), dpr = Math.min(2, devicePixelRatio || 1), sig = JSON.stringify([e.x, e.y, e.size, e.rot, e.opacity, e.tint, hashStr(e.svg), fx, fy, fw, fh, dpr, !!(info && info.img)])
  if (!force && sig === bgElSig) return
  bgElSig = sig
  Object.assign(cv.style, { left: fx + "px", top: fy + "px", width: fw + "px", height: fh + "px" })
  const Wp = Math.round(fw * dpr), Hp = Math.round(fh * dpr)
  if (cv.width !== Wp || cv.height !== Hp) { cv.width = Wp; cv.height = Hp }
  const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, fw, fh)
  bgElPaint(ctx, fw, fh, e)
}
function loadBgEl(file) {
  if (file.size > 400 * 1024) return toast(tx("ed.loadBgEl.das_svg_ist_groesser"))
  file.text().then((t) => {
    if (!/<svg[\s>]/i.test(t)) return toast(tx("ed.loadBgEl.das_ist_kein_svg"))
    edit((p) => { p.bgEl.svg = t; p.bgEl.name = file.name.replace(/\.svg$/i, ""); p.bgEl.on = true })
    renderPanel(); toast(tx("ed.loadBgEl.liegt_jetzt_im_hintergrund", { name: escX(file.name) }))
  })
}
// Mischmodus-Flyout für Dinge, die keine Ebenen sind (Raum, Element): gleiche Liste, eigener Ziel-Pfad
function openBlendFor(anchor, path, previewEl) {
  const pop = $("#blendPop"), box = $("#blendBox")
  if (pop.classList.contains("open") && popFor === path) return closePops()
  closePops(); popFor = path
  const cur = getP(path)
  box.innerHTML = BLEND_INFO.map(([k, t, d]) => k ? `<button data-b="${k}" class="${k === cur ? "on" : ""}" role="option" aria-selected="${k === cur}">${ICN.lblend[k]}<b>${t}</b><span>${d}</span></button>` : `<hr><div class="bh">${t}</div>`).join("")
  const hover = matchMedia("(hover:hover) and (pointer:fine)").matches, el = () => previewEl && $(previewEl)
  $$("button", box).forEach((b) => {
    if (hover) { b.addEventListener("pointerenter", () => { const x = el(); if (x) x.style.mixBlendMode = BLENDS[b.dataset.b] || "normal" }); b.addEventListener("pointerleave", () => drawBgEl(true)) }
    b.addEventListener("click", () => { tick(8); setP(path, b.dataset.b); closePops(); drawBgEl(true); renderPanel() })
  })
  pop.classList.add("open"); placePop(pop, anchor, true); tick(6)
}
// 19a: HUD-Zeichen
const MKI = (d) => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">${d}</svg>`
const MARKS = [
  ["off", MKI('<circle cx="8" cy="8" r="5" opacity=".35"/><path d="M4.5 11.5l7-7"/>'), tx("ui.keine_zeichen")],
  ["auto", MKI('<rect x="2.5" y="2.5" width="4" height="4" fill="currentColor" stroke="none"/><circle cx="11.5" cy="4.5" r="2" fill="currentColor" stroke="none"/><path d="M3 10l3 3M6 10l-3 3"/><path d="M11.5 9.5l2 2-2 2-2-2z" fill="currentColor" stroke="none"/>'), tx("ui.mix_wie_bisher")],
  ["dot", MKI('<circle cx="8" cy="8" r="3" fill="currentColor" stroke="none"/>'), tx("ui.punkt")],
  ["cross", MKI('<path d="M8 3.5v9M3.5 8h9"/>'), tx("ui.kreuz")],
  ["x", MKI('<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>'), "X"],
  ["tri", MKI('<path d="M8 4l4.5 7.5h-9z" fill="currentColor" stroke="none"/>'), tx("ui.dreieck")],
  ["hatch", MKI('<rect x="3.5" y="3.5" width="9" height="9"/><path d="M3.5 9.5l6-6M6.5 12.5l6-6"/>'), tx("ui.schraffur")],
  ["svg", MKI('<path d="M3 12.5V3.5h6l4 4v5z"/><path d="M5.5 10h5" opacity=".6"/>'), tx("ui.eigenes_svg")],
]
const WIRE_IC = { off: MKI('<circle cx="8" cy="8" r="5" opacity=".35"/><path d="M4.5 11.5l7-7"/>'), box: MKI('<path d="M3 5.5l5-2.5 5 2.5v5.5l-5 2.5-5-2.5z"/><path d="M3 5.5l5 2.5 5-2.5M8 8v5.5"/>'), sphere: MKI('<circle cx="8" cy="8" r="5.5"/><ellipse cx="8" cy="8" rx="2.4" ry="5.5"/><path d="M2.5 8h11"/>') }
const MARK_NAMES = Object.fromEntries(MARKS.map(([k, , t]) => [k, t.replace(/ \((wie bisher|as before)\)/, "")]))
const MARK_WHERE = { corner: MKI('<rect x="3" y="3" width="10" height="10" opacity=".45"/><circle cx="3" cy="3" r="1.8" fill="currentColor" stroke="none"/>'), center: MKI('<rect x="3" y="3" width="10" height="10" opacity=".45"/><circle cx="8" cy="8" r="1.8" fill="currentColor" stroke="none"/>'), both: MKI('<rect x="3" y="3" width="10" height="10" opacity=".45"/><circle cx="3" cy="3" r="1.8" fill="currentColor" stroke="none"/><circle cx="8" cy="8" r="1.8" fill="currentColor" stroke="none"/>') }
const hudMarkNow = () => (S.hud.dingbats === false && (S.hud.mark || "auto") === "auto" ? "off" : S.hud.mark || "auto")
function pickHeroImg(k) {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*,.svg"
  inp.onchange = () => {
    const f = inp.files && inp.files[0]; if (!f) return
    if (f.size > 8 * 1024 * 1024) return toast(tx("ed.pickHeroImg.das_bild_ist_groesser"))
    const url = URL.createObjectURL(f), im = new Image()
    im.onload = () => {
      const k0 = Math.min(1, 480 / Math.max(im.naturalWidth || 480, im.naturalHeight || 480)), w = Math.max(1, Math.round((im.naturalWidth || 480) * k0)), h = Math.max(1, Math.round((im.naturalHeight || 480) * k0))
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h; cv.getContext("2d").drawImage(im, 0, 0, w, h); URL.revokeObjectURL(url)
      const data = cv.toDataURL("image/png")
      let alpha = false; try { const d = cv.getContext("2d").getImageData(0, 0, w, h).data; for (let i = 3; i < d.length; i += 16) if (d[i] < 250) { alpha = true; break } } catch (e) {} // 28q: Transparenz → Logo → einpassen
      edit((p) => { const it = p.hud.hero.items[k]; it.img = data; it.name = f.name.replace(/\.[a-z0-9]+$/i, ""); it.alpha = alpha; it.fit = "auto"; it.zoom = 1; it.x = 0; it.y = 0 }); renderPanel(); toast(tx("ed.pickHeroImg.bild_fuer_hero_gesetzt", { v: k + 1 }))
    }
    im.onerror = () => { URL.revokeObjectURL(url); toast(tx("ed.pickHeroImg.das_bild_liess_sich")) }
    im.src = url
  }
  inp.click()
}
function pickMarkSvg() {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".svg,image/svg+xml"
  inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; if (f.size > 200 * 1024) return toast(tx("ed.pickMarkSvg.das_svg_ist_groesser"))
    f.text().then((t) => { if (!/<svg[\s>]/i.test(t)) return toast(tx("ed.pickMarkSvg.das_ist_kein_svg")); t = t.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/\son\w+="[^"]*"/gi, "")
      edit((p) => { p.hud.markSvg = t; p.hud.markName = f.name.replace(/\.svg$/i, ""); p.hud.mark = "svg"; p.hud.dingbats = true }); renderPanel(); toast(tx("ed.pickMarkSvg.ist_jetzt_das_zeichen", { name: escX(f.name) })) }) }
  inp.click()
}
function blendChipCtl(label, path, previewEl) {
  const el = document.createElement("div"); el.className = "mblend"; el.style.margin = "0 0 16px"
  const draw = () => { const v = getP(path); el.innerHTML = `<div class="label">${label}</div><button class="bchip sh${v !== "normal" ? " set" : ""}">${ICN.lblend[v] || ""}${BLEND_NAMES[v] || tx("ui.normal")}</button>`; $(".bchip", el).addEventListener("click", (ev) => { ev.stopPropagation(); openBlendFor(ev.currentTarget, path, previewEl) }) }
  draw(); el._sync = draw; return el
}
// ---------- 14a: unendlicher Raum ----------
// Verlauf wird in Rahmen-Koordinaten gebaut (wie im Export) und auf die ganze Bühne gemalt – Canvas-Verläufe laufen an den Enden in ihrer Farbe weiter
function bgPaintExt(ctx, b, fx, fy, fw, fh, SW, SH) {
  ctx.save(); ctx.translate(fx, fy)
  if (b.type === "linear") { const g = bgGeo(b, fw, fh), gr = ctx.createLinearGradient(g.x1, g.y1, g.x2, g.y2); bgDrawStops(b).forEach((x) => gr.addColorStop(x.p, x.c)); ctx.fillStyle = gr; ctx.fillRect(-fx, -fy, SW, SH) }
  else if (b.type === "radial") {
    const g = bgGeo(b, fw, fh); ctx.translate(g.cx, g.cy); ctx.scale(1, g.k)
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, g.r); bgDrawStops(b).forEach((x) => gr.addColorStop(x.p, x.c))
    ctx.fillStyle = gr; ctx.fillRect(-fx - g.cx, (-fy - g.cy) / g.k, SW, SH / g.k)
  } else { ctx.fillStyle = b.color; ctx.fillRect(-fx, -fy, SW, SH) }
  ctx.restore()
}
let infSig = ""
function drawInf(force) {
  const cv = $("#infBg"), fb = $("#frameBg"), b = S.background
  const on = !!b.enabled && UIST.infinite !== false
  cv.classList.toggle("on", on); fb.style.display = on ? "none" : ""
  if (!on) return
  const st = stage.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1)
  const fx = parseFloat(fb.style.left) || 0, fy = parseFloat(fb.style.top) || 0, fw = parseFloat(fb.style.width) || st.width, fh = parseFloat(fb.style.height) || st.height
  // Ellipse knapp um den Rahmen (Halbachsen × 1,3 – die äußersten Ecken laufen schon leicht aus), Auslauf ≈ 25–50 % darüber hinaus, mit weicher Kurve (wie eine Objektiv-Vignette)
  const rx = (fw / 2) * 1.3, ry = (fh / 2) * 1.3, k = 1 + Math.min(0.5, Math.max(0.25, Math.min(st.width, st.height) * 0.26 / Math.min(rx, ry)))
  const i0 = 100 / k, st2 = (t) => +(i0 + (100 - i0) * t).toFixed(2), a = (t) => +(1 - t * t * (3 - 2 * t)).toFixed(3)
  const stops = [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1].map((t) => `rgba(0,0,0,${a(t)}) ${st2(t)}%`).join(",")
  cv.style.setProperty("--vg", `radial-gradient(ellipse ${Math.round(rx * k)}px ${Math.round(ry * k)}px at ${Math.round(fx + fw / 2)}px ${Math.round(fy + fh / 2)}px, #000 0%, ${stops})`)
  const sig = JSON.stringify([b, fx, fy, fw, fh, st.width, st.height, dpr])
  if (!force && sig === infSig) return
  infSig = sig
  const W = Math.round(st.width * dpr), H = Math.round(st.height * dpr)
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H }
  const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, st.width, st.height)
  bgPaintExt(ctx, b, fx, fy, fw, fh, st.width, st.height)
}
// 11a: Bodenschatten + Lichtkegel folgen dem Objekt (Größe und Lage), weich nachgeführt
let shadowFallback = null, shadowCur = null, shadowN = 0
function objectBounds() {
  let B = null
  LE.forEach((x, i) => {
    const L = S.layers[i]; if (!L || L.visible === false || !x.eng.objBox) return
    const b = x.eng.objBox(); if (!b) return
    B = B ? { x0: Math.min(B.x0, b.x0), y0: Math.min(B.y0, b.y0), x1: Math.max(B.x1, b.x1), y1: Math.max(B.y1, b.y1) } : b
  })
  return B
}
function shadowTarget(B) { // Ziel in Bühnen-Pixeln (Objekt-Rahmen B oder Ruhelage)
  const F = S.floor || DEFAULT.floor, f = shadowFallback
  if (B) { const w = Math.max(24, B.x1 - B.x0), h = Math.max(24, B.y1 - B.y0); return { cx: (B.x0 + B.x1) / 2, cy: (B.y0 + B.y1) / 2, w: w * 1.15 * F.size, bottom: B.y1 + Math.min(w, h) * (0.06 + 0.4 * F.gap), h } }
  return f ? { ...f, w: f.w * F.size, h: f.w * 0.9 } : null
}
function placeShadow(snap) {
  if (!shadowFallback) return
  const t = shadowTarget(objectBounds()), F = S.floor || DEFAULT.floor
  if (!shadowCur || snap) shadowCur = { ...t }
  else for (const k in t) shadowCur[k] += (t[k] - shadowCur[k]) * 0.18
  const c = shadowCur, sh = Math.max(6, c.w * (0.12 + 0.1 * F.soft))
  { const sc = shadowCol(); $("#shadow").style.background = sc ? `radial-gradient(closest-side,${sc},transparent)` : "" } // 27a3
  Object.assign($("#shadow").style, { left: c.cx - c.w / 2 + "px", top: c.bottom - sh / 2 + "px", width: c.w + "px", height: sh + "px",
    opacity: ((outDark() ? 0.85 : 0.42) * F.shadow / 0.85).toFixed(3), filter: `blur(${(2 + F.soft * Math.min(40, c.w * 0.08)).toFixed(1)}px)` })
  const cr = Math.max(c.w, c.h) * 0.95
  Object.assign($("#cone").style, { left: c.cx - cr + "px", top: c.cy - cr + "px", width: 2 * cr + "px", height: 2 * cr + "px" })
}
// 21c: Bodenschatten im Export – dieselbe Rechnung wie auf der Bühne, umgerechnet in Ausgabe-Pixel.
// t in Bühnen-Pixeln, (ox, oy) = linke obere Ecke des Ausgabe-Rahmens auf der Bühne, k = Ausgabe-Pixel je Bühnen-Pixel
function shadowCol() { const c = (S.floor || DEFAULT.floor).color; return !c || c === "auto" ? null : c === "signal" ? "#E8461E" : c } // 27a3
function shadowGeom(t, ox, oy, k) {
  const F = S.floor || DEFAULT.floor
  if (!t || !(F.shadow > 0.001)) return null
  const dark = outDark(), sh = Math.max(6, t.w * (0.12 + 0.1 * F.soft)), blur = 2 + F.soft * Math.min(40, t.w * 0.08)
  return { cx: (t.cx - ox) * k, cy: (t.bottom - oy) * k, rx: (t.w / 2) * k, ry: (sh / 2) * k, b: blur * k,
    a: (dark ? 0.85 : 0.42) * (dark ? 0.85 : 0.42) * F.shadow / 0.85, rgb: shadowCol() ? hex2rgb(shadowCol()) : dark ? [0, 0, 0] : [40, 30, 20] }
}
// Ellipse mit Verlauf ins Transparente, weichgezeichnet (wie blur() auf der Bühne) – klein gerechnet und hochskaliert, läuft in jedem Browser
const shadowBuf = { key: "", cv: null }
function shadowPaint(ctx, g) {
  if (!g || g.a <= 0.001) return
  const m = 3 * g.b + 2, q = Math.min(1, 220 / (g.rx + m)), W = Math.max(4, Math.ceil(2 * (g.rx + m) * q)), H = Math.max(4, Math.ceil(2 * (g.ry + m) * q))
  const key = [W, H, g.rx, g.ry, g.b, g.a, g.rgb].map((v) => (typeof v === "number" ? v.toFixed(2) : v)).join("|")
  if (shadowBuf.key !== key) {
    const A = new Float32Array(W * H), cx = W / 2, cy = H / 2, rx = g.rx * q, ry = Math.max(0.5, g.ry * q)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, r = Math.hypot(u, v); if (r < 1) A[y * W + x] = 1 - r }
    const sg = g.b * q
    if (sg > 0.3) { // Gauß ≈ dreimal Kastenfilter, getrennt nach Zeilen und Spalten
      const r = Math.max(1, Math.round((Math.sqrt((12 * sg * sg) / 3 + 1) - 1) / 2)), T = new Float32Array(W * H)
      const pass = (src, dst, n, len, stride, step) => {
        for (let i = 0; i < n; i++) {
          const o = i * stride; let acc = 0
          for (let j = -r; j <= r; j++) acc += src[o + Math.min(len - 1, Math.max(0, j)) * step]
          for (let j = 0; j < len; j++) {
            dst[o + j * step] = acc / (2 * r + 1)
            acc += src[o + Math.min(len - 1, j + r + 1) * step] - src[o + Math.max(0, j - r) * step]
          }
        }
      }
      for (let k = 0; k < 3; k++) { pass(A, T, H, W, W, 1); pass(T, A, W, H, 1, W) }
    }
    const cv = shadowBuf.cv || (shadowBuf.cv = document.createElement("canvas")); cv.width = W; cv.height = H
    const c2 = cv.getContext("2d"), im = c2.createImageData(W, H), d = im.data, [R, G, B] = g.rgb
    for (let i = 0; i < W * H; i++) { d[i * 4] = R; d[i * 4 + 1] = G; d[i * 4 + 2] = B; d[i * 4 + 3] = Math.round(Math.min(1, A[i] * g.a) * 255) }
    c2.putImageData(im, 0, 0); shadowBuf.key = key
  }
  const w = W / q, h = H / q
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high"
  ctx.drawImage(shadowBuf.cv, g.cx - w / 2, g.cy - h / 2, w, h); ctx.restore()
}
// SVG: Ellipse mit Verlauf + Gaußfilter (Illustrator: Verlauf bleibt editierbar, Weichheit als SVG-Filter)
function shadowSvg(g) {
  if (!g || g.a <= 0.001) return ""
  const m = 3 * g.b + 2, col = `rgb(${g.rgb.join(",")})`
  return `<g id="Bodenschatten"><defs><radialGradient id="phBsG"><stop offset="0" stop-color="${col}" stop-opacity="${f3(g.a)}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>` +
    (g.b > 0.3 ? `<filter id="phBsF" filterUnits="userSpaceOnUse" x="${f1(g.cx - g.rx - m)}" y="${f1(g.cy - g.ry - m)}" width="${f1(2 * (g.rx + m))}" height="${f1(2 * (g.ry + m))}"><feGaussianBlur stdDeviation="${f2(g.b)}"/></filter>` : "") +
    `</defs><ellipse cx="${f1(g.cx)}" cy="${f1(g.cy)}" rx="${f2(g.rx)}" ry="${f2(g.ry)}" fill="url(#phBsG)"${g.b > 0.3 ? ' filter="url(#phBsF)"' : ""}/></g>`
}
// Lage für Standbild und Video-Vorschau: aus der Bühne, relativ zum Ausgabe-Rahmen
function shadowFromStage(outW, live) {
  const fr = $("#frame"); if (!fr || !shadowFallback) return null
  const t = live && shadowCur ? shadowCur : shadowTarget(objectBounds())
  return shadowGeom(t, fr.offsetLeft, fr.offsetTop, outW / Math.max(1, fr.offsetWidth))
}
;(function shadowLoop() { if (engine && ++shadowN % 3 === 0) placeShadow(false); requestAnimationFrame(shadowLoop) })()

// ---------- Wind-Ellipse auf der Bühne ----------
const wind = { cx: 0, cy: 0, rx: 100, ry: 26 }
let lastFrameH = 500
// Wind-Griff: rundum = Richtung, Abstand zur Mitte = Stärke (innerer Ring 0 %, äußerer 100 %); Halo hält ihn auf jedem Grund lesbar
const WIND_R0 = 0.28
function drawWind() {
  const { cx, cy, rx, ry } = wind, a = (S.wind.direction * Math.PI) / 180, k = WIND_R0 + (1 - WIND_R0) * (S.wind.strength ?? 0.5)
  const hx = cx + Math.cos(a) * rx * k, hy = cy - Math.sin(a) * ry * k
  const halo = (el) => el.replace("<", '<').replace(/stroke="var\(--lc\)"/, 'stroke="var(--grund)"').replace(/stroke-width="([\d.]+)"/, (m, w) => `stroke-width="${+w + 3}" opacity=".85"`)
  const parts = [
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="var(--lc)" stroke-width="1.2"/>`,
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx * WIND_R0}" ry="${ry * WIND_R0}" fill="none" stroke="var(--lc)" stroke-width="1" stroke-dasharray="1.5 3"/>`,
    `<line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="var(--lc)" stroke-width="2"/>`,
  ]
  // Pfeilspitze am Griff
  const ux = Math.cos(a) * rx, uy = -Math.sin(a) * ry, ul = Math.hypot(ux, uy) || 1, dx = ux / ul, dy = uy / ul
  const tip = `<path d="M${hx + dx * 14} ${hy + dy * 14} L${hx + dx * 4 - dy * 6} ${hy + dy * 4 + dx * 6} L${hx + dx * 4 + dy * 6} ${hy + dy * 4 - dx * 6} Z" fill="var(--lc)" stroke="var(--grund)" stroke-width="1.5" paint-order="stroke"/>`
  $("#windSvg").innerHTML = parts.map(halo).join("") + parts.join("") + tip + `<rect x="${cx - 3}" y="${cy - 3}" width="6" height="6" fill="var(--tinte)" stroke="var(--grund)" stroke-width="1.5" paint-order="stroke"/>`
  const h = $("#windHandle"); h.style.left = hx + "px"; h.style.top = hy + "px"
  $("#windDeg").innerHTML = Math.round(S.wind.direction) + "<em>°</em>"
  // 11b: 90°/270° bläst in die Tiefe – das sieht man von vorn kaum, darum sagen wir es
  const dg = ((S.wind.direction % 360) + 360) % 360, depthW = dg > 55 && dg < 125 ? tx("ed.drawWind.nach_hinten") : dg > 235 && dg < 305 ? tx("ed.drawWind.nach_vorn") : ""
  h.querySelector("span").textContent = (S.wind.enabled ? tx("ed.drawWind.wind", { v: Math.round((S.wind.strength ?? 0.5) * 100) }) : tx("ui.wind_aus")) + depthW + (S.wind.tilt ? tx("ed.drawWind.neigung", { v: S.wind.tilt > 0 ? "+" : "", tilt: S.wind.tilt }) : "")
  h.setAttribute("aria-valuenow", Math.round(S.wind.direction))
  drawVortices()
}
;(() => {
  const h = $("#windHandle"); let on = false, last = null, lastS = null
  const setFrom = (e) => {
    const nx = (e.clientX - wind.cx) / wind.rx, ny = -(e.clientY - stageLift - wind.cy) / wind.ry
    let deg = (Math.atan2(ny, nx) * 180) / Math.PI
    deg = (deg + 360) % 360
    const snap = [0, 90, 180, 270, 360].find((s) => Math.abs(deg - s) < 4)
    if (snap !== undefined) { deg = snap % 360; if (last !== deg) tick(10) }
    last = snap !== undefined ? deg : null
    // Abstand zur Mitte → Stärke, rastet bei 0 / 50 / 100 %
    let st = Math.min(1, Math.max(0, (Math.hypot(nx, ny) - WIND_R0) / (1 - WIND_R0)))
    const ss = [0, 0.5, 1].find((v) => Math.abs(st - v) < 0.04); if (ss !== undefined) { if (lastS !== ss) tick(8); st = ss } lastS = ss
    edit((p) => { p.wind.direction = Math.round(deg); p.wind.strength = Math.round(st * 20) / 20 }, { live: true })
  }
  h.addEventListener("pointerdown", (e) => { e.stopPropagation(); on = true; h.setPointerCapture(e.pointerId); h.style.cursor = "grabbing"; tick(6) })
  h.addEventListener("pointermove", (e) => on && setFrom(e))
  h.addEventListener("pointerup", () => { on = false; h.style.cursor = ""; commitHistory() })
  h.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: 5, ArrowUp: 5, ArrowRight: -5, ArrowDown: -5 }[e.key]
    if (d) { e.preventDefault(); edit((p) => (p.wind.direction = (p.wind.direction + d + 360) % 360)) }
  })
})()

// ---------- Arbeitsansicht verschieben: Leertaste, mittlere Maustaste, zwei Finger, Trackpad ----------
let spaceHeld = false
function isVisitor() { return document.body.classList.contains("visitor") }
const touches = new Map()
let pan = null // { id, x, y } (Maus) oder { pinch: true, mx, my, d }
function midDist() { const p = [...touches.values()]; return { mx: (p[0].x + p[1].x) / 2, my: (p[0].y + p[1].y) / 2, d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) } }
function zoomAt(k, sx, sy) {
  sy -= stageLift
  const m = engine.metrics(), c = { x: m.W / 2, y: m.H / 2 }, p = cropPx(), z = S.camera.zoom
  const nz = Math.min(4, Math.max(0.35, z * k)); k = nz / z
  setCrop({ zoom: nz, panX: sx - c.x - k * (sx - c.x - p.x), panY: sy - c.y - k * (sy - c.y - p.y) })
}
// 16b1: zwei Finger – Zoom/Verschieben, Verformer oder Anordnen (vorher direkt im pointerdown)
function startTwo() {
  ALL.cancelDrag(); feeding = null
  const p = [...touches.values()]
  // Formen-Werkzeug: zwei Finger auf der Form = Verformer, sonst Zoom/Verschieben
  if (tool === "shape" && !document.body.classList.contains("visitor") && engine.pinchStart(p[0].x, p[0].y, p[1].x, p[1].y)) pan = { shapePinch: true }
  else if (tool === "arrange" && !document.body.classList.contains("visitor")) { const i = Math.min(selForm, formCount() - 1); pan = { arrPinch: true, d0: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), s0: getT(S, i).s, i } }
  else if (isVisitor()) pan = null // Vorschau = Besucher-Sicht: kein Zoom/Verschieben
  else { pan = { pinch: true, ...midDist() }; stage.classList.add("panning") }
}
// 16b1: Auslöser – der Moment beim Ziehen wird zum Standbild (nur anhalten; weiter geht es über den Knopf / K)
const SNAP_LEAD = 180, SNAP_TAP = 260, SNAP_MOVE = 12
let snapTap = null, snapTimer = 0, snapHinted = false
function snapStill() {
  if (!engine || engine.paused) return
  ALL.setPaused(true)  // friert Tracker, Glitch und Verformung dort ein, wo sie gerade sind
  ALL.cancelDrag()     // erster Finger dreht danach nicht weiter, kein Nachschwung
  tick(14); syncTransport()
  const f = $("#snapFlash"); f.classList.remove("go"); void f.offsetWidth; f.classList.add("go")
  const c = $("#pauseChip"); c.classList.remove("pulse"); void c.offsetWidth; c.classList.add("pulse")
  try { localStorage.setItem("phasik-snap-hint", "1") } catch (_) {}
}
function snapHint() {
  if (snapHinted) return
  snapHinted = true
  try { if (localStorage.getItem("phasik-snap-hint")) return; localStorage.setItem("phasik-snap-hint", "1") } catch (_) {}
  toast(tx("ed.snapHint.moment_gefaellt_zweiten_finger"))
}
let wheelT = 0
// Mausrad oder Trackpad? Der Browser sagt es nicht – Erkennung über die Schrittweite, je Geste einmal entschieden.
// Mausrad: grobe Rasten (wheelDelta in Vielfachen von 120, kein Seitwärts-Anteil). Trackpad: feine Werte, oft schräg.
let wheelKind = null, wheelKindT = 0
function wheelIsMouse(e) {
  if (UIST.wheel === "zoom") return true
  if (UIST.wheel === "pan") return false
  const now = performance.now()
  if (now - wheelKindT > 350) wheelKind = null
  wheelKindT = now
  if (wheelKind === "pad") return false
  const wd = e.wheelDeltaY
  const notch = e.deltaMode !== 0 || (e.deltaX === 0 && (wd !== undefined ? wd !== 0 && Math.abs(wd) % 120 === 0 : Math.abs(e.deltaY) >= 100))
  wheelKind = notch ? "mouse" : "pad"
  return notch
}
stage.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch") {
    const now = performance.now()
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY, t: now })
    if (touches.size === 2) {
      e.stopPropagation()
      // 16b1: Auslöser – liegt der erste Finger schon im Ziehen (Drehen, Tracker, Glitch, Fell), ist ein kurzer Tipp
      // des zweiten Fingers = Standbild. Erst wenn er sich bewegt oder liegen bleibt, wird daraus Zoom/Verschieben.
      const first = [...touches.entries()].find(([id]) => id !== e.pointerId)
      if (tool === "rotate" && !isVisitor() && engine && !engine.paused && first && now - first[1].t > SNAP_LEAD) {
        snapTap = { id: e.pointerId, x: e.clientX, y: e.clientY, t: now }
        clearTimeout(snapTimer); snapTimer = setTimeout(() => { if (snapTap) { snapTap = null; if (touches.size === 2) startTwo() } }, SNAP_TAP)
        return
      }
      startTwo()
    }
    else if (touches.size > 2) e.stopPropagation()
    return
  }
  if (isVisitor() && e.button === 1) { e.stopPropagation(); e.preventDefault(); return }
  if ((spaceHeld || e.button === 1) && !isVisitor()) {
    e.stopPropagation(); e.preventDefault()
    pan = { id: e.pointerId, x: e.clientX, y: e.clientY }
    stage.setPointerCapture(e.pointerId); stage.classList.add("panning")
  }
}, true)
stage.addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch" && touches.has(e.pointerId)) {
    const tp = touches.get(e.pointerId)
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY, t: tp.t })
    if (snapTap && e.pointerId === snapTap.id) {
      e.stopPropagation() // der zweite Finger dreht nicht mit
      if (Math.hypot(e.clientX - snapTap.x, e.clientY - snapTap.y) > SNAP_MOVE) { snapTap = null; clearTimeout(snapTimer); if (touches.size === 2) startTwo() }
      return
    }
    // 16b1: einmaliger Hinweis, wenn jemand länger mit einem Finger zieht
    if (!snapHinted && touches.size === 1 && tool === "rotate" && !isVisitor() && engine && !engine.paused && performance.now() - tp.t > 1200) snapHint()
    if (pan && pan.shapePinch && touches.size >= 2) { e.stopPropagation(); const p = [...touches.values()]; engine.pinchMove(p[0].x, p[0].y, p[1].x, p[1].y); return }
    if (pan && pan.arrPinch && touches.size >= 2) {
      e.stopPropagation(); const p = [...touches.values()], k = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) / Math.max(20, pan.d0)
      formsDragging = true; edit((q) => { getT(q, pan.i).s = Math.round(Math.max(0.2, Math.min(2.5, pan.s0 * k)) * 100) / 100 }, { live: true }); return
    }
    if (pan && pan.pinch && touches.size >= 2) {
      e.stopPropagation()
      const n = midDist()
      const p = cropPx(); setCrop({ panX: p.x + n.mx - pan.mx, panY: p.y + n.my - pan.my })
      if (pan.d > 20) zoomAt(n.d / pan.d, n.mx, n.my)
      pan = { pinch: true, ...n }
    }
    return
  }
  if (pan && pan.id === e.pointerId) {
    e.stopPropagation()
    const p = cropPx(); setCrop({ panX: p.x + e.clientX - pan.x, panY: p.y + e.clientY - pan.y })
    pan.x = e.clientX; pan.y = e.clientY
  }
}, true)
const endPointer = (e) => {
  if (e.pointerType === "touch") {
    touches.delete(e.pointerId)
    if (snapTap && e.pointerId === snapTap.id) {
      e.stopPropagation() // der Tipp beendet nicht das Ziehen des ersten Fingers
      const ok = e.type === "pointerup" && performance.now() - snapTap.t < SNAP_TAP
      snapTap = null; clearTimeout(snapTimer)
      if (ok) snapStill()
      return
    }
    if (touches.size < 2 && pan && pan.shapePinch) { pan = null; engine.pinchEnd() }
    if (touches.size < 2 && pan && pan.arrPinch) { pan = null; formsDragging = false; apply(); commitHistory(); syncUI() }
    if (touches.size < 2 && pan && pan.pinch) { pan = null; stage.classList.remove("panning"); commitHistory() }
    return
  }
  if (pan && pan.id === e.pointerId) { pan = null; stage.classList.remove("panning"); commitHistory() }
}
stage.addEventListener("pointerup", endPointer, true)
stage.addEventListener("pointercancel", endPointer, true)
stage.addEventListener("auxclick", (e) => e.button === 1 && e.preventDefault())
stage.addEventListener("wheel", (e) => {
  e.preventDefault()
  if (isVisitor()) return // Vorschau: Scrollen gehört auf der Website der Seite, nicht der Grafik
  if (tool === "arrange" && e.ctrlKey && !e.metaKey && !document.body.classList.contains("visitor")) {
    e.preventDefault(); const i = Math.min(selForm, formCount() - 1)
    formsDragging = true
    edit((p) => { const t = getT(p, i); t.s = Math.round(Math.max(0.2, Math.min(2.5, t.s * Math.exp(-Math.max(-25, Math.min(25, e.deltaY)) * 0.01))) * 100) / 100 }, { live: true })
    clearTimeout(arrWheelT); arrWheelT = setTimeout(() => { formsDragging = false; apply(); commitHistory(); syncUI() }, 220)
    return
  }
  if (tool === "shape" && e.ctrlKey && !e.metaKey && !document.body.classList.contains("visitor")) { engine.pinchWheel(e.clientX, e.clientY, Math.max(-25, Math.min(25, e.deltaY))); return } // Trackpad-Pinch formt
  if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-Math.max(-25, Math.min(25, e.deltaY)) * 0.01), e.clientX, e.clientY) // Pinch / ⌘ + Scroll
  else if (wheelIsMouse(e)) zoomAt(Math.exp(-Math.sign(e.deltaY) * 0.1 * Math.min(3, Math.max(1, Math.abs(e.wheelDeltaY || 120) / 120))), e.clientX, e.clientY) // Mausrad: je Raste ~10 %, zum Zeiger
  else { const p = cropPx(); setCrop({ panX: p.x - e.deltaX, panY: p.y - e.deltaY }) } // Trackpad, zwei Finger: verschieben
  clearTimeout(wheelT); wheelT = setTimeout(commitHistory, 400)
}, { passive: false })
stage.addEventListener("dblclick", () => { if (!isVisitor()) resetView() })
stage.addEventListener("contextmenu", (e) => e.preventDefault())
// iOS: langes Drücken soll nie Text/Canvas markieren oder die Lupe zeigen – Auswahl nur in Eingabefeldern
const editable = (el) => el && el.closest && el.closest("input,textarea,[contenteditable],.codebox,details pre")
document.addEventListener("selectstart", (e) => { if (!editable(e.target)) e.preventDefault() })
document.addEventListener("selectionchange", () => { const sel = getSelection(), n = sel && sel.anchorNode, el = n && (n.nodeType === 1 ? n : n.parentElement); if (sel && sel.rangeCount && !sel.isCollapsed && !editable(el)) sel.removeAllRanges() })

// =====================================================================
// ZUSTAND · bearbeiten, Undo, speichern
// =====================================================================
const hist = { stack: [], i: -1, t: 0 }
function commitHistory() {
  // Regler/Zahleneingabe an Formen enden hier: schnelle Vorschau aus, fein neu bauen, Formliste wieder frei
  if (formsDragging) { formsDragging = false; apply(); renderFormRows() }
  const snap = JSON.stringify(S)
  if (hist.stack[hist.i] === snap) return
  hist.stack = hist.stack.slice(0, hist.i + 1); hist.stack.push(snap)
  if (hist.stack.length > 80) hist.stack.shift()
  hist.i = hist.stack.length - 1
  save()
}
let fillNext = false // gesetzt, wenn auf einer leeren Ebene bewusst eine Quelle gewählt wird (auch dieselbe Grundform)
// 18c: Verknüpfen (Kette) – Verschieben, Drehen, Skalieren der Form 1 wirken als Differenz auf alle Formen der verknüpften Ebenen
const linkMates = (i) => { const k = S.layers[i] && S.layers[i].link; return k ? S.layers.map((l, j) => j).filter((j) => j !== i && S.layers[j].link === k) : [] }
function linkPropagate(before, after, quick) {
  const mates = linkMates(S.layer); if (!mates.length) return
  const d = {}; let any = false
  ;["x", "y", "z", "rx", "ry", "rz"].forEach((k) => { d[k] = (after[k] || 0) - (before[k] || 0); if (Math.abs(d[k]) > 1e-9) any = true })
  ;["s", "sx", "sy", "sz"].forEach((k) => { const b = before[k] ?? 1, a = after[k] ?? 1; d[k] = b ? a / b : 1; if (Math.abs(d[k] - 1) > 1e-9) any = true })
  if (!any) return
  mates.forEach((j) => {
    const L = S.layers[j]; if (!L.data || L.locked) return
    const ts = [L.data.form && L.data.form.t].concat((L.data.forms || []).map((f) => f.t)).filter(Boolean)
    ts.forEach((t) => {
      ;["x", "y", "z", "rx", "ry", "rz"].forEach((k) => (t[k] = +((t[k] || 0) + d[k]).toFixed(5)))
      ;["s", "sx", "sy", "sz"].forEach((k) => (t[k] = +((t[k] ?? 1) * d[k]).toFixed(5)))
    })
    const x = LE[j]; if (x) x.eng.update(flatFor(j))
  })
}
function linkAlign() {
  const mates = linkMates(S.layer), T0 = S.form.t; if (!mates.length) return
  edit((p) => mates.forEach((j) => {
    const L = p.layers[j]; if (!L.data || L.locked) return
    const t = L.data.form.t, dx = T0.x - t.x, dy = T0.y - t.y, dz = T0.z - t.z
    ;(L.data.forms || []).forEach((f) => { f.t.x += dx; f.t.y += dy; f.t.z += dz })
    Object.assign(t, clone(T0))
  }))
  mates.forEach((j) => { const x = LE[j]; if (x) x.eng.update(flatFor(j)) })
  tick(10); toast(tx("ed.linkAlign.verknuepfte_ebene_exakt_ausgerichtet", { length: mates.length, v: mates.length > 1 ? tx("ui.plural_ebene") : "" }))
}
function linkToggle(i) {
  const a = S.layer; tick(8)
  edit((p) => {
    const PA = p.layers[a], PL = p.layers[i]
    if (i === a) { PA.link = ""; return } // aktive Ebene löst sich aus der Kette
    if (PL.link && PL.link === PA.link) { PL.link = ""; return }
    if (!PA.link) PA.link = "k" + Date.now().toString(36)
    PL.link = PA.link
  })
  // einzelne Reste ohne Partner lösen
  edit((p) => { const c = {}; p.layers.forEach((l) => l.link && (c[l.link] = (c[l.link] || 0) + 1)); p.layers.forEach((l) => { if (l.link && c[l.link] < 2) l.link = "" }) })
  renderStack(); renderMixer()
}
function edit(fn, opt = {}) {
  const prev = S.source.type + "|" + JSON.stringify(S.output)
  const srcSig = JSON.stringify([S.source, S.forms.length])
  const lkL = S.layer, lkId = S.layers[lkL] && S.layers[lkL].link, lkT = lkId ? clone(S.form.t) : null
  fn(S)
  if (lkT && S.layer === lkL && S.layers[lkL] && S.layers[lkL].link === lkId) linkPropagate(lkT, S.form.t, !!opt.live)
  if (isEmptyL(S.layer) && (fillNext || srcSig !== JSON.stringify([S.source, S.forms.length]))) fillActive()
  fillNext = false
  apply()
  if (prev !== S.source.type + "|" + JSON.stringify(S.output)) layout()
  if (!opt.live) { clearTimeout(hist.t); hist.t = setTimeout(commitHistory, 350) }
}
// aktive Ebene wird immer nachgeführt, die anderen nur, wenn sich etwas Gemeinsames ändert (Farbe des Grunds, HUD, Besucher, Bewegung)
let sceneSig = ""
function apply() {
  if (engine) {
    const sig = JSON.stringify([S.background, S.hud, S.interaction, S.layers.map((l) => l.id + l.motion), isDark()])
    LE.forEach((x, i) => { if (i !== S.layer && sig !== sceneSig) x.eng.update(flatFor(i)) })
    engine.update(flatFor(S.layer))
    sceneSig = sig
    syncCam()
  }
  syncLayerDom()
  syncUI()
}
// 26d: Alle Effekte der aktiven Ebene auf Standard – Quelle, Form, Anordnung, Farben bleiben; mit Rückgängig
function resetLayerFx() {
  if (isLocked()) return toast(tx("ui.ebene_ist_gesperrt"))
  edit((p) => {
    for (const k of ["glow", "wind", "fur", "deform", "grow"]) p[k] = clone(DEFAULT[k])
    p.paint = clone(DEFAULT.paint); p.fx = {}
    if (p.form && p.form.face) p.form.face = { ...clone(DEFAULT.form.face) }
  })
  try { syncDockOn() } catch (e) {}
  if (mod) renderPanel(); renderStack()
  toast(tx("ed.resetLayerFx.alle_effekte_der_ebene"), () => undo(-1))
}
function undo(dir) {
  const j = hist.i + dir; if (j < 0 || j >= hist.stack.length) return
  hist.i = j; S = JSON.parse(hist.stack[j]); reconcileEngines(); sceneSig = ""; apply(); layout(); refreshCustomShape().then(() => renderPanel()); renderStack(); renderMixer(); save()
  toast(dir < 0 ? tx("ui.rueckgaengig") : tx("ui.wiederholt"))
}
const LS = "phasik-prototyp-01"
function save() {
  try {
    localStorage.setItem(LS, JSON.stringify(S))
    const l = S.source.type === "svg" && S.source.link && svgCache[S.source.link.name]
    if (l) localStorage.setItem(LS + "-svg", JSON.stringify({ name: S.source.link.name, text: l }))
  } catch (e) {}
}

// Werte lesen/schreiben: "still.*" sind Export-Optionen (nicht im Preset), alles andere ist das Preset
const STILL = { mode: "edit", light: true, symbols: true, density: 1, trails: true, glitch: true, hud: true, bg: true, shadow: true, fur: true, glow: true, face: true, scale: 2 }
// "ui.*" = Editor-Ansicht (Rahmen an/aus, Deckkraft) – bleibt im Browser, gehört nicht zur Szene
const UIST = { brush: { r: 60, str: 0.6, hard: 0.5, mode: "paint", chan: "dens" }, infinite: true, frameMode: "dim", dice: { form: true, farbe: true, glow: true, fell: true, wuchs: true, staub: true, move: true, bg: true, raum: false }, frame: false, frameOpacity: 1, shapeRadius: 0.7, shapeHard: 0.4, shapeKeep: 0, stamp: "glitch", wheel: "auto", guides: true }
try { Object.assign(UIST, JSON.parse(localStorage.getItem("phasik-prototyp-01-ui") || "{}")) } catch (e) {}
const getP = (p) => (p.startsWith("still.") ? get(STILL, p.slice(6)) : p.startsWith("ui.") ? get(UIST, p.slice(3)) : get(S, p))
function setP(p, v, live) {
  if (p.startsWith("still.")) { set(STILL, p.slice(6), v); stillChanged(p.slice(6)); return }
  if (p.startsWith("ui.")) { set(UIST, p.slice(3), v); uiChanged(); return }
  // Formen verschieben/drehen per Regler: beim Ziehen schnelle Vorschau, beim Loslassen fein
  const fm = /^(forms\.|form\.t\.|form\.smooth)/.test(p)
  if (fm) formsDragging = !!live
  edit((s) => set(s, p, v), { live })
  if (fm) renderFormRows()
}

// =====================================================================
// UI · Bausteine aus dem Interaktions-Labor
// =====================================================================
function crystal(el) { if (reduce) return; el.classList.add("crystal"); clearTimeout(el._ct); el._ct = setTimeout(() => el.classList.remove("crystal"), 260) }
let corner = 0
function bubble(el) {
  if (reduce || !el.animate) return
  const r = el.getBoundingClientRect(), cs = [[0, 0, -1], [1, 1, 1]]
  const [cx, cy, dir] = cs[corner++ % 2]
  const x = r.left + cx * r.width + (cx ? -4 : 4), y = r.top + cy * r.height + (cy ? -4 : 4)
  const b = document.createElement("div"); b.className = "bubble"; const sz = 6 + Math.random() * 3
  b.style.width = b.style.height = sz + "px"; b.style.left = x - sz / 2 + "px"; b.style.top = y - sz / 2 + "px"
  document.body.appendChild(b)
  const dx = dir * (8 + Math.random() * 8), dy = -(22 + Math.random() * 10)
  b.animate([{ transform: "translate(0,0) scale(.4)", opacity: 0 }, { transform: `translate(${dx * 0.3}px,${dy * 0.35}px) scale(1)`, opacity: 1, offset: 0.25 }, { transform: `translate(${dx}px,${dy}px) scale(1.35)`, opacity: 0 }],
    { duration: 320 + Math.random() * 60, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => b.remove()
}
function press(el, onRelease) {
  let held = false
  let sx = 0, sy = 0
  const down = (e) => { held = true; if (e && e.clientX != null) { sx = e.clientX; sy = e.clientY } el.classList.remove("crystal"); el.classList.add("is-pressed"); tick(6) }
  const up = (fire) => { if (!held) return; held = false; el.classList.remove("is-pressed"); crystal(el); tick(10); if (fire) { if (el.hasAttribute("data-bubble")) bubble(el); onRelease && onRelease() } }
  el.addEventListener("pointerdown", down)
  el.addEventListener("pointermove", (e) => { if (held && e.pointerType !== "mouse" && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) up(false) }) // 28p: wer wischt, tippt nicht
  el.addEventListener("pointerup", () => up(true))
  el.addEventListener("pointercancel", () => up(false)); el.addEventListener("pointerleave", () => up(false))
  el.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); down() } })
  el.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") up(true) })
  el.addEventListener("contextmenu", (e) => e.preventDefault())
}
function glitchBtn(btn, done) {
  const wrap = btn.parentElement, h = btn.offsetHeight
  const frame = (n) => {
    wrap.querySelectorAll(".slice").forEach((x) => x.remove())
    for (let i = 0; i < n; i++) {
      const top = Math.random() * h * 0.8, hh = 3 + Math.random() * h * 0.28, dx = (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 14)
      const sl = document.createElement("div"); sl.className = "slice"
      sl.style.background = Math.random() < 0.7 ? css("--signal") : css("--tinte")
      sl.style.clipPath = `inset(${top}px 0 ${Math.max(0, h - top - hh)}px 0)`; sl.style.transform = `translateX(${dx}px)`; wrap.appendChild(sl)
    }
    btn.style.transform = `translateX(${(Math.random() - 0.5) * 6}px)`
  }
  if (reduce) return done()
  frame(5); setTimeout(() => frame(3), 70); setTimeout(() => frame(4), 140)
  setTimeout(() => { wrap.querySelectorAll(".slice").forEach((x) => x.remove()); btn.style.transform = ""; crystal(btn); done() }, 220)
}

// Segment mit verschachteltem Anzeiger
function seg(el, value, onPick) {
  const ind = el.querySelector(".ind"), btns = $$("button[data-v]", el)
  let cur = btns.findIndex((b) => b.dataset.v === String(value)) // 24e: -1 = nichts gewählt (z. B. leere Ebene) – sonst schluckt die erste Option den Klick
  const side = (i) => (btns.length === 1 ? "only" : i === 0 ? "at-left" : i === btns.length - 1 ? "at-right" : "at-mid")
  const place = (i) => { const b = btns[i]; if (!b || !b.offsetWidth) { if (b) ind.style.opacity = "0"; return } ind.style.width = b.offsetWidth + "px"; ind.style.transform = `translateX(${b.offsetLeft - 4 + 4}px)`; ind.style.left = "0" }
  const show = (i, anim) => {
    btns.forEach((x, j) => { x.classList.toggle("on", j === i); x.setAttribute("aria-pressed", j === i) })
    ind.style.opacity = i < 0 ? "0" : ""; if (i < 0) return
    if (!anim || reduce) { ind.className = "ind sh " + side(i); place(i); return }
    ind.className = "ind sh moving"; place(i); tick(6)
    clearTimeout(ind._t); ind._t = setTimeout(() => { ind.className = "ind sh " + side(i); crystal(ind); tick(10) }, 230)
  }
  btns.forEach((b, i) => b.addEventListener("click", () => { if (i === cur) return; cur = i; show(i, true); onPick && onPick(b.dataset.v) }))
  requestAnimationFrame(() => show(cur, false))
  document.fonts && document.fonts.ready.then(() => place(cur))
  el._set = (v) => { const i = btns.findIndex((b) => b.dataset.v === String(v)); if (i !== cur) { cur = i; show(i, false) } }
  el._place = () => place(cur)
  return el
}
addEventListener("resize", () => $$(".segx").forEach((s) => s._place && s._place()))

// Regler mit Rasten bei 0 / 50 / 100 %
// Anzeige-Zahl → Wert: eigene Umrechnung (parse) oder die Rasterstufe, deren Anzeige am nächsten liegt
function numOf(t) { const m = String(t).replace(",", ".").match(/-?\d+(\.\d+)?/); return m ? +m[0] : NaN }
function slider({ label, path, min, max, step = 0.01, unit = "", fmt, live = true, parse, typed = true }) {
  const el = document.createElement("div"); el.className = "slider"
  el.innerHTML = `<div class="top"><span>${label}</span><span class="val"></span></div>
    <div class="track" tabindex="0" role="slider" aria-label="${label}"><div class="base"></div><div class="fill"></div>
    <div class="tick" style="left:0"></div><div class="tick" style="left:50%"></div><div class="tick" style="left:calc(100% - 1px)"></div><div class="thumb"></div></div>`
  const tr = $(".track", el), th = $(".thumb", el), fi = $(".fill", el), va = $(".val", el)
  const f = fmt || ((v) => (unit === "%" ? Math.round(((v - min) / (max - min)) * 100) : Number.isInteger(step) ? v : v.toFixed(step < 0.1 ? 2 : 1).replace(".", DEC)))
  const u = unit === "%" ? "%" : unit
  let snapped = null, dragging = false
  const render = () => {
    const v = getP(path) ?? (min < 0 && max > 0 ? 0 : min), q = ((v - min) / (max - min)) * 100 // 17a: Pfad kann kurz fehlen (Verformer entfernt)
    th.style.left = fi.style.width = q + "%"; th.style.left = q + "%"
    if (min < 0 && max > 0) { const z = (-min / (max - min)) * 100; fi.style.left = Math.min(q, z) + "%"; fi.style.width = Math.abs(q - z) + "%" } // 26f: Füllung ab der Null
    va.innerHTML = f(v) + (u ? `<i>${u}</i>` : ""); tr.setAttribute("aria-valuenow", v)
  }
  const ghost = (q) => {
    if (reduce) return; const g = document.createElement("div"); g.className = "ghost"; g.style.left = q + "%"; tr.insertBefore(g, th)
    g.animate([{ opacity: 0.5 }, { opacity: 0 }], { duration: 380 }).onfinish = () => g.remove()
  }
  const setFrom = (e) => {
    const r = tr.getBoundingClientRect(); let q = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))
    const s = [0, 50, 100].find((s) => Math.abs(q - s) <= 3)
    if (s !== undefined) { q = s; if (snapped !== s) { snapped = s; tick(10); th.classList.add("snap"); setTimeout(() => th.classList.remove("snap"), 90) } } else snapped = null
    let v = min + (q / 100) * (max - min); v = Math.round(v / step) * step; v = +v.toFixed(4)
    if (v !== getP(path)) { ghost(q); setP(path, v, true) }
  }
  tr.addEventListener("pointerdown", (e) => { e.stopPropagation(); dragging = true; tr.setPointerCapture(e.pointerId); setFrom(e) })
  tr.addEventListener("pointermove", (e) => dragging && setFrom(e))
  const end = () => { if (dragging) { dragging = false; commitHistory() } }
  tr.addEventListener("pointerup", end); tr.addEventListener("pointercancel", end)
  tr.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]
    if (d) { e.preventDefault(); const big = (max - min) / 20; const v = Math.min(max, Math.max(min, +(getP(path) + d * Math.max(step, big)).toFixed(4))); setP(path, v) }
  })
  // Klick auf den Wert → Eingabefeld (↑/↓ = ±1, ⇧ = ±10, Enter übernimmt, Esc bricht ab)
  const toVal = (n) => {
    if (parse) return parse(n)
    let best = min, bd = 1e9
    const k = Math.round((max - min) / step)
    for (let j = 0; j <= k; j++) { const v = +(min + j * step).toFixed(4), d = Math.abs(numOf(f(v)) - n); if (d < bd) { bd = d; best = v } }
    return best
  }
  if (typed) {
    va.classList.add("editable"); va.title = tx("ui.klicken_fuer_zahleneingabe")
    va.addEventListener("click", (e) => {
      e.stopPropagation(); if (va.querySelector("input")) return
      const cur = numOf(f(getP(path))), inp = document.createElement("input")
      inp.className = "numin"; inp.inputMode = "decimal"; inp.value = String(cur).replace(".", DEC); inp.setAttribute("aria-label", tx("ui.eingeben", { label }))
      va.textContent = ""; va.appendChild(inp); inp.focus(); inp.select()
      let done = false
      const apply = (n) => { if (isNaN(n)) return; const v = Math.min(max, Math.max(min, toVal(n))); if (v !== getP(path)) setP(path, v, true) }
      const finish = (ok) => { if (done) return; done = true; if (ok) { apply(numOf(inp.value)); commitHistory() } render() }
      inp.addEventListener("keydown", (ev) => {
        ev.stopPropagation()
        if (ev.key === "Enter") { ev.preventDefault(); finish(true); inp.blur() }
        else if (ev.key === "Escape") { ev.preventDefault(); finish(false) }
        else if (ev.key === "ArrowUp" || ev.key === "ArrowDown") {
          ev.preventDefault()
          const n = (isNaN(numOf(inp.value)) ? cur : numOf(inp.value)) + (ev.key === "ArrowUp" ? 1 : -1) * (ev.shiftKey ? 10 : 1)
          apply(n); inp.value = String(numOf(f(getP(path)))).replace(".", DEC); inp.select()
        }
      })
      inp.addEventListener("blur", () => finish(true))
    })
  }
  el._sync = () => { if (!va.querySelector("input")) render() }; render()
  return el
}
// 25c: Schalter mit eigenem Lesen/Schreiben (z. B. Glitch/Scan, die in interaction.touch zusammen stecken)
function toggleFn(label, get, set) {
  const el = document.createElement("div"); el.className = "row"
  el.innerHTML = `<span>${label}</span><button class="sw sh fr" role="switch" aria-label="${label}"></button>`
  const b = $("button", el)
  b.addEventListener("click", () => { tick(8); set(!get()); syncDockOn(); renderPanel() })
  el._sync = () => { const on = !!get(); b.classList.toggle("on", on); b.setAttribute("aria-checked", on) }
  el._sync(); return el
}
function toggle(label, path, onChange) {
  const el = document.createElement("div"); el.className = "row"
  el.innerHTML = `<span>${label}</span><button class="sw sh fr" role="switch" aria-label="${label}"></button>`
  const b = $("button", el)
  b.addEventListener("click", () => { tick(8); setP(path, !getP(path)); onChange && onChange() })
  el._sync = () => { const on = !!getP(path); b.classList.toggle("on", on); b.setAttribute("aria-checked", on) }
  el._sync(); return el
}
function segCtl(label, path, opts, tiny, custom) {
  const el = document.createElement("div")
  const iconic = opts.some((o) => /<svg/.test(o[1]) && o[2])
  el.innerHTML = (label ? `<div class="label">${label}${iconic ? ' <span class="lval"></span>' : ""}</div>` : "") + `<div class="segx sh fr full ${tiny ? "tiny" : ""}" style="background:var(--soft);margin-bottom:14px"><span class="ind sh"></span>${opts.map(([v, t, tip]) => `<button data-v="${v}"${tip ? ` title="${tip}" aria-label="${tip}"` : ""}>${t}</button>`).join("")}</div>`
  const read = custom ? custom.get : () => getP(path)
  const s = seg($(".segx", el), read(), custom ? custom.pick : (v) => setP(path, isNaN(+v) || v === "" ? v : +v))
  const lv = $(".lval", el)
  el._sync = () => { const v = read(); s._set(v); if (lv) { const o = opts.find((q) => String(q[0]) === String(v)); lv.textContent = o ? o[2] : "" } }
  if (lv) el._sync()
  return el
}


// 26f: Richtungsfeld fürs Schmieren – vom Mittelpunkt weg ziehen: Richtung + Länge
function smearPad() {
  const el = document.createElement("div"); el.className = "spad"
  el.innerHTML = `<div class="label">${tx("ui.richtung_laenge")} <span class="lval"></span></div><div class="spadA" tabindex="0" role="slider" aria-label="${tx("ui.schmierrichtung")}"><svg viewBox="-50 -50 100 100"><circle r="46" class="r1"/><circle r="23" class="r2"/><path d="M-46 0H46M0 -46V46" class="ax"/><line class="ln" x1="0" y1="0" x2="0" y2="0"/><circle class="c0" r="2.5"/><circle class="hd" r="5.5"/></svg></div>`
  const A = $(".spadA", el), lv = $(".lval", el), ln = $(".ln", el), hd = $(".hd", el)
  const get = () => (S.form.face && S.form.face.smear) || {}
  const draw = () => { const s = get(), a = ((s.angle || 0) * Math.PI) / 180, r = 46 * Math.min(1, s.len ?? 0.5), x = Math.cos(a) * r, y = -Math.sin(a) * r
    ln.setAttribute("x2", x.toFixed(2)); ln.setAttribute("y2", y.toFixed(2)); hd.setAttribute("cx", x.toFixed(2)); hd.setAttribute("cy", y.toFixed(2))
    lv.textContent = `${Math.round(s.angle || 0)}° · ${Math.round((s.len ?? 0.5) * 100)} %`; A.setAttribute("aria-valuenow", Math.round(s.angle || 0)) }
  const put = (ang, len, live) => { edit((p) => { const sm = p.form.face.smear || (p.form.face.smear = { on: true, angle: 0, len: 0.5, fade: 0.5, streak: 0.6, glow: 0.5 }); sm.angle = ang; sm.len = len }, { live }); draw() }
  let drag = false, snapA = null
  const setFrom = (e) => { const r = A.getBoundingClientRect(), dx = (e.clientX - (r.left + r.width / 2)) / ((r.width / 2) * 0.92), dy = -(e.clientY - (r.top + r.height / 2)) / ((r.height / 2) * 0.92)
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI; if (ang < 0) ang += 360
    const sn = [0, 45, 90, 135, 180, 225, 270, 315, 360].find((s) => Math.abs(ang - s) <= 3)
    if (sn !== undefined) { ang = sn % 360; if (snapA !== ang) { snapA = ang; tick(8) } } else snapA = null
    put(Math.round(ang), Math.round(Math.min(1, Math.hypot(dx, dy)) * 100) / 100, true) }
  A.addEventListener("pointerdown", (e) => { e.stopPropagation(); e.preventDefault(); drag = true; A.setPointerCapture(e.pointerId); setFrom(e) })
  A.addEventListener("pointermove", (e) => drag && setFrom(e))
  const end = () => { if (drag) { drag = false; commitHistory() } }
  A.addEventListener("pointerup", end); A.addEventListener("pointercancel", end)
  A.addEventListener("dblclick", () => { put(0, 0.5, false); tick(10) })
  A.addEventListener("keydown", (e) => { const s = get(); let a = s.angle || 0, l = s.len ?? 0.5
    if (e.key === "ArrowLeft") a = (a + 15) % 360; else if (e.key === "ArrowRight") a = (a + 345) % 360; else if (e.key === "ArrowUp") l = Math.min(1, l + 0.05); else if (e.key === "ArrowDown") l = Math.max(0, l - 0.05); else return
    e.preventDefault(); put(a, +l.toFixed(2), false) })
  el._sync = draw; draw(); return el
}
// ---------- 15b: Fläche – satte Fläche aus dem SVG vorn, Partikel als Atmosphäre ----------
function faceFold() {
  const F = S.form.face || (S.form.face = { on: false, mode: "original", color: "auto", stops: [], angle: 0, opacity: 1, blur: 0, place: "front", wave: 0 })
  if (!F.smear) F.smear = { on: false, angle: 0, len: 0.5, fade: 0.5, streak: 0.6, glow: 0.5 } // 26f
  const svgForm = ["svg", "text", "flat"].includes(S.source.type) || (S.forms || []).some((f) => f.source && ["svg", "text", "flat"].includes(f.source.type))
  const MODE = { original: tx("ui.originalfarben"), color: tx("ui.farbe"), grad: tx("ui.verlauf") }
  const items = !svgForm ? [note(tx("ed.faceFold.die_flaeche_entsteht_aus"))] : [
    toggle(tx("ui.flaeche_zeigen"), "form.face.on", () => renderPanel()),
    ...(!F.on ? [note(tx("ed.faceFold.das_svg_als_satte"))] : [
      segCtl(tx("ui.farbe"), "form.face.mode", [["original", ICN.face.original, tx("ed.faceFold.originalfarben_aus_dem_svg")], ["color", ICN.face.color, tx("ui.eine_farbe")], ["grad", ICN.face.grad, tx("ui.verlauf")]], true),
      ...(F.mode === "color" ? [colorCtl(tx("ui.flaechenfarbe"), "form.face.color", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#F2C230"] })] : []),
      ...(F.mode === "grad" ? [
        gradCtl(tx("ui.verlauf"), { get: () => (F.stops && F.stops.length >= 2 ? F.stops : toFlat(S).face.stops), set: (st, live) => edit((p) => (p.form.face.stops = st.map((x) => ({ p: x.p, c: x.c }))), { live }), colors: ["#1A1816", "#ECE6DB", "#E8461E", "#F2C230", "#2F7BD8", "#5FD4FF", "#8FA6FF", "#3A1A0E"] }),
        slider({ label: tx("ui.richtung"), path: "form.face.angle", min: 0, max: 360, step: 5, unit: "°" })] : []),
      slider({ label: tx("ui.deckkraft"), path: "form.face.opacity", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: tx("ui.weichzeichnen"), path: "form.face.blur", min: 0, max: 1, step: 0.05, unit: "%" }),
      segCtl(tx("ui.lage"), "form.face.place", [["front", ICN.face.front, tx("ed.faceFold.vorn_auf_der_vorderseite")], ["back", ICN.face.back, tx("ed.faceFold.hinten_auf_der_rueckseite")], ["both", ICN.face.both, tx("ed.faceFold.beide_vorder_und_rueckseite")]], true),
      slider({ label: tx("ui.abstand"), path: "form.face.offset", min: -1, max: 1, step: 0.05, unit: "%", fmt: (v) => (v > 0.001 ? "+" : "") + Math.round(v * 100) }), // 26d: − nach innen, + nach außen · 26f: 0 in der Mitte
      slider({ label: tx("ui.dicke"), path: "form.face.depth", min: 0, max: 1, step: 0.05, unit: "%" }), // 26f: Schichten nach innen
      segCtl(tx("ui.mischmodus"), "form.face.blend", [["normal", ICN.lblend.normal, tx("ui.normal")], ["multiply", ICN.lblend.multiply, tx("ed.faceFold.multiplizieren_dunkelt_ab_weiss")], ["screen", ICN.lblend.screen, tx("ed.faceFold.negativ_multiplizieren_hellt_auf")], ["add", ICN.lblend.add, tx("ui.addieren_leuchtet")], ["subtract", ICN.lblend.difference, tx("ed.faceFold.abziehen_stanzt_aus_dem")]], true, { get: () => S.form.face.blend || "normal", pick: (v) => setP("form.face.blend", v) }),
      slider({ label: tx("ui.mitwehen"), path: "form.face.wave", min: 0, max: 1, step: 0.05, unit: "%" }),
      toggle(tx("ui.schmieren"), "form.face.smear.on", () => renderPanel()), // 26f
      ...(F.smear && F.smear.on ? [smearPad(),
        slider({ label: tx("ui.abklingen"), path: "form.face.smear.fade", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.streifen"), path: "form.face.smear.streak", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.leuchten"), path: "form.face.smear.glow", min: 0, max: 1, step: 0.05, unit: "%" }),
        note(tx("ed.faceFold.im_feld_in_die"))] : []),
      note(tx("ed.faceFold.die_seite_die_gerade")),
    ])]
  return fold("flaeche", tx("ui.flaeche"), ["form.face"], () => (!svgForm ? tx("ui.nur_bei_svg_text") : F.on ? `${MODE[F.mode] || ""} · ${pc(F.opacity ?? 1)}${F.place === "back" ? " · hinten" : ""}` : tx("ui.aus")), items)
}
// ---------- 13b: Partikel-Verlauf in der Darstellung ----------
function toggleGrad(on) {
  tick(8)
  edit((p) => {
    p.form.grad.on = on === undefined ? !p.form.grad.on : on
    if (p.form.grad.on && !(p.form.grad.stops && p.form.grad.stops.length >= 2)) p.form.grad.stops = partStops(p.form, resolved(p).particle)
  })
  renderPanel()
}
function gradPartCtls() {
  const G = S.form.grad, axis = G.mode !== "core" && G.mode !== "flank"
  const MODES = [["object", '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="3" width="10" height="10" transform="rotate(-18 8 8)"/><path d="M5 12L11 4" stroke-dasharray="1.5 1.5"/></svg>', tx("ed.gradPartCtls.achse_objektfest_dreht_mit")],
    ["space", '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="3" width="10" height="10" transform="rotate(-18 8 8)"/><path d="M8 1.5v13" stroke-dasharray="1.5 1.5"/></svg>', tx("ed.gradPartCtls.achse_raumfest_form_dreht")],
    ["core", '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2.2" fill="currentColor" stroke="none"/></svg>', tx("ed.gradPartCtls.kern_rand_innen_die")]]
  MODES.push(["flank", '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M3 5l5-2.5L13 5v6l-5 2.5L3 11z" opacity=".55"/><path d="M3 5l5 2.5V13.5L3 11z" fill="currentColor" stroke="none"/></svg>', tx("ed.gradPartCtls.front_flanke_vorderseite_die")])
  const out = [
    gradCtl(tx("ui.verlauf"), { get: () => partStops(S.form, resolved(S).particle), set: (st, live) => edit((p) => (p.form.grad.stops = st.map((x) => ({ p: x.p, c: x.c }))), { live }), colors: ["#1A1816", "#ECE6DB", "#E8461E", "#2F7BD8", "#F2C230", "#5FD4FF", "#8FA6FF", "#3E9B5C"] }),
    segCtl(tx("ui.verlauf_liegt"), "form.grad.mode", MODES, true, { get: () => S.form.grad.mode, pick: (v) => { edit((p) => (p.form.grad.mode = v)); renderPanel() } }),
  ]
  if (axis) out.push(fold("gdir", tx("ui.richtung3"), ["form.grad.angle"], () => `${Math.round(S.form.grad.angle)}° · ${S.form.grad.mode === "object" ? tx("ui.dreht_mit") : tx("ed.grad.bleibt_stehen")}`, [
    xyCtl(tx("ui.richtung"), { mode: "angle", get: () => S.form.grad.angle ?? 0, set: (a, live) => edit((p) => (p.form.grad.angle = a), { live }), reset: () => edit((p) => (p.form.grad.angle = 0)) }),
    note(tx("ed.gdir.0_von_unten_erste")),
  ]))
  else if (G.mode === "flank") out.push(note(tx("ed.gradPartCtls.front_und_rueckseite_die")))
  else out.push(note(S.form.fill === "volume" || S.source.type === "svg" || S.source.type === "text" ? tx("ed.gradPartCtls.innen_die_erste_farbe") : tx("ed.gradPartCtls.kern_rand_wirkt_am")))
  return out
}

// ---------- 13c: Meine Palette + ASE (Adobe Swatch Exchange) ----------
// ASE = Binärformat von Illustrator/InDesign/Photoshop: "ASEF", Version 1.0, Blöcke (Gruppe auf/zu, Farbe). Big Endian.
const PAL_ICON = '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1"/><rect x="8" y="1.5" width="4.5" height="4.5" rx="1" opacity=".6"/><rect x="1.5" y="8" width="4.5" height="4.5" rx="1" opacity=".6"/><rect x="8" y="8" width="4.5" height="4.5" rx="1" opacity=".35"/></svg>'
function aseEncode(groupName, entries) {
  const enc = (str) => { const a = []; for (const ch of str) { const c = ch.charCodeAt(0); a.push(c >> 8, c & 255) } a.push(0, 0); return a }
  const blocks = []
  const u16 = (v) => [v >> 8 & 255, v & 255], u32 = (v) => [v >>> 24 & 255, v >> 16 & 255, v >> 8 & 255, v & 255]
  const f32 = (v) => { const b = new DataView(new ArrayBuffer(4)); b.setFloat32(0, v); return [b.getUint8(0), b.getUint8(1), b.getUint8(2), b.getUint8(3)] }
  const gName = enc(groupName)
  blocks.push([...u16(0xC001), ...u32(2 + gName.length), ...u16(gName.length / 2), ...gName])
  entries.forEach(({ name, hex }) => {
    const [r, g, b] = hx2(hex), nm = enc(name)
    const body = [...u16(nm.length / 2), ...nm, 82, 71, 66, 32, ...f32(r / 255), ...f32(g / 255), ...f32(b / 255), ...u16(2)]
    blocks.push([...u16(0x0001), ...u32(body.length), ...body])
  })
  blocks.push([...u16(0xC002), ...u32(0)])
  const head = [65, 83, 69, 70, ...u16(1), ...u16(0), ...u32(blocks.length)]
  return new Uint8Array(head.concat(...blocks))
}
function aseDecode(buf) {
  const v = new DataView(buf), out = []
  if (buf.byteLength < 12 || String.fromCharCode(v.getUint8(0), v.getUint8(1), v.getUint8(2), v.getUint8(3)) !== "ASEF") throw new Error("keine ASE-Datei")
  const n = v.getUint32(8); let o = 12
  const cl = (x) => Math.round(Math.min(1, Math.max(0, x)) * 255)
  for (let i = 0; i < n && o + 6 <= buf.byteLength; i++) {
    const type = v.getUint16(o), len = v.getUint32(o + 2), start = o + 6
    if (type === 0x0001) {
      let q = start; const nl = v.getUint16(q); q += 2; let name = ""
      for (let k = 0; k < nl - 1; k++) name += String.fromCharCode(v.getUint16(q + k * 2))
      q += nl * 2
      const model = String.fromCharCode(v.getUint8(q), v.getUint8(q + 1), v.getUint8(q + 2), v.getUint8(q + 3)); q += 4
      const f = (k) => v.getFloat32(q + k * 4)
      let rgb = null
      if (model === "RGB ") rgb = [f(0), f(1), f(2)]
      else if (model === "CMYK") { const c = f(0), m = f(1), y = f(2), k = f(3); rgb = [(1 - c) * (1 - k), (1 - m) * (1 - k), (1 - y) * (1 - k)] }
      else if (model === "Gray") rgb = [f(0), f(0), f(0)]
      else if (model === "LAB ") {
        // Lab (D50) → sRGB, Näherung reicht für Farbfelder
        const L = f(0) * 100, A = f(1), B = f(2), fy = (L + 16) / 116, fx = fy + A / 500, fz = fy - B / 200
        const g3 = (t) => (t ** 3 > 0.008856 ? t ** 3 : (t - 16 / 116) / 7.787)
        const X = 0.9642 * g3(fx), Y = g3(fy), Z = 0.8249 * g3(fz)
        const lin = [3.1339 * X - 1.6169 * Y - 0.4906 * Z, -0.9788 * X + 1.9161 * Y + 0.0335 * Z, 0.0719 * X - 0.2290 * Y + 1.4052 * Z]
        rgb = lin.map((c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(0, c), 1 / 2.4) - 0.055))
      }
      if (rgb) out.push({ name, hex: toHex(rgb.map(cl)) })
    }
    o = start + len
  }
  return out
}
// Szenenfarben einsammeln: alle Ebenen, Hintergrund, HUD – nur echte Farben, doppelte fallen weg
function sceneColors() {
  const list = [], seen = new Set()
  const add = (name, c) => { if (!/^#[0-9a-f]{6}$/i.test(c || "")) return; c = c.toUpperCase(); if (seen.has(c)) return; seen.add(c); list.push({ name, hex: c }) }
  const bgOn = S.background.enabled
  if (bgOn) { if (S.background.type === "color") add(tx("ui.hintergrund"), S.background.color); else bgStops(S.background).forEach((x, k) => add(tx("ed.sceneColors.hintergrund", { v: k + 1 }), x.c)) }
  S.layers.forEach((L, i) => {
    const p = layerPreset(i), c = resolved(p), tag = S.layers.length > 1 ? tx("ed.sceneColors.ebene", { v: i + 1 }) : ""
    if (p.form.grad && p.form.grad.on) partStops(p.form, c.particle).forEach((x, k) => add(tx("ed.sceneColors.partikel", { v: k + 1, tag: tag }), x.c)); else add(tx("ed.sceneColors.partikel2", { tag: tag }), c.particle)
    if (p.glow.enabled && !p.glow.like) add(tx("ed.sceneColors.glow", { tag: tag }), c.glow)
    if ((p.wind.spark || 0) > 0) add(tx("ed.sceneColors.funken", { tag: tag }), c.spark || p.wind.sparkColor)
  })
  const c = resolved(S)
  add(tx("ui.glitch_1"), S.interaction.glitch.colorA); add(tx("ui.glitch_3"), S.interaction.glitch.colorB)
  add(tx("ui.hud_rahmen"), c.hudFrame); add(tx("ui.hud_linien"), c.hudLine); add(tx("ui.hud_schrift"), c.hudText); add(tx("ui.hud_zeichen"), c.hudMark)
  return list
}
function exportAse() {
  const cols = sceneColors()
  if (!cols.length) return toast(tx("ed.exportAse.keine_farben_in_der"))
  const nm = (S.meta.name || "Phasik").replace(/[^\w\- äöüÄÖÜß]/g, "").trim() || "Phasik"
  download(tx("ed.exportAse.farben_ase", { nm: nm }), new Blob([aseEncode(tx("ed.exportAse.phasik", { nm: nm }), cols)], { type: "application/octet-stream" }))
  toast(tx("ed.exportAse.farben_als_ase_gesichert", { length: cols.length }))
}
function importAse(file) {
  file.arrayBuffer().then((buf) => {
    const cols = aseDecode(buf)
    if (!cols.length) return toast(tx("ed.importAse.in_der_datei_sind"))
    const pal = UIST.palette || [], seen = new Set(pal.map((x) => x.hex))
    let n = 0; cols.forEach((c) => { if (!seen.has(c.hex) && pal.length < 48) { pal.push(c); seen.add(c.hex); n++ } })
    UIST.palette = pal; saveUI(); renderPal()
    toast(tx("ed.importAse.farben_aus_in_deiner", { n: n, name: escX(file.name), v: n < cols.length ? tx("ed.importAse.schon_da_oder_voll", { v: cols.length - n }) : "" }))
  }).catch((e) => toast(tx("ed.importAse.ase_konnte_nicht_gelesen") + escX(/keine ASE/.test(e.message || "") ? tx("ed.importAse.keine_ase") : e.message || String(e))))
}
let palPick = null
function renderPal() {
  const box = $("#palBox"); if (!box) return
  const pal = UIST.palette || []
  box.innerHTML = `<div class="palHead"><b>${tx("ui.meine_palette")}</b><span>${pal.length ? pal.length + tx("ed.renderPal.farben_bleibt_in_diesem") : tx("ui.noch_leer")}</span></div>
    <div class="palGrid">${pal.map((c, i) => `<button class="swatch sh" data-i="${i}" style="--c:${c.hex}" title="${escX(c.name || c.hex)} · ${c.hex}${palPick ? "" : ""}"></button>`).join("")}</div>
    ${pal.length ? "" : tx("ed.renderPal.ase_aus_illustrator_indesign")}
    <div class="palBtns"><button data-a="load">${tx("ui.ase_laden")}</button><button data-a="scene">${tx("ui.szenenfarben_hinzufuegen")}</button><button data-a="save">${tx("ed.html.szenenfarben_als_ase_sichern")}</button>${pal.length ? `<button data-a="savepal">${tx("ed.html.palette_als_ase_sichern")}</button><button data-a="clear" class="danger">${tx("ui.palette_leeren")}</button>` : ""}</div>`
  $$(".palGrid .swatch", box).forEach((b) => b.addEventListener("click", () => { const c = pal[+b.dataset.i]; tick(8); if (palPick) palPick(c.hex); pushRecent(c.hex); closePal() }))
  $$(".palBtns button", box).forEach((b) => b.addEventListener("click", () => {
    const a = b.dataset.a; tick(6)
    if (a === "load") $("#aseIn").click()
    else if (a === "save") exportAse()
    else if (a === "savepal") download(tx("ui.meine_palette_ase"), new Blob([aseEncode(tx("ed.renderPal.phasik_meine_palette"), pal)], { type: "application/octet-stream" }))
    else if (a === "scene") { const seen = new Set(pal.map((x) => x.hex)); let n = 0; sceneColors().forEach((c) => { if (!seen.has(c.hex) && pal.length < 48) { pal.push(c); n++ } }); UIST.palette = pal; saveUI(); renderPal(); toast(tx("ed.renderPal.farben_aus_der_szene", { n: n })) }
    else if (a === "clear") { const old = pal.slice(); UIST.palette = []; saveUI(); renderPal(); toast(tx("ui.palette_geleert"), () => { UIST.palette = old; saveUI(); renderPal() }) }
  }))
}
function openPal(anchor, pick) {
  const pop = $("#palPop")
  if (pop.classList.contains("open") && palPick === pick) return closePal()
  palPick = pick; renderPal(); pop.classList.add("open")
  const r = anchor.getBoundingClientRect(), w = pop.firstElementChild.offsetWidth || 280, h = pop.firstElementChild.offsetHeight || 260
  const host = anchor.closest("#panelW,#mixer"), hr = host ? host.getBoundingClientRect() : r // links neben das Panel, nicht darüber
  let x = hr.left - w - 12; if (x < 12) x = Math.min(innerWidth - w - 12, r.left)
  let y = Math.max(12, Math.min(innerHeight - h - 12, r.top - 40)); if (innerWidth < 900) { x = 16; y = Math.max(12, innerHeight - h - 120) }
  pop.style.left = x + "px"; pop.style.top = y + "px"; tick(6)
}
function closePal() { $("#palPop").classList.remove("open"); palPick = null }
document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#palPop,.swatch.pal")) closePal() })
const palBtn = (pick) => { const b = document.createElement("button"); b.className = "swatch sh pal"; b.title = tx("ed.palBtn.meine_palette_ase_laden"); b.innerHTML = PAL_ICON; b.addEventListener("click", (e) => { e.stopPropagation(); openPal(b, pick) }); return b }
// ---------- 13a: zuletzt benutzte eigene Farben (über alle Farbfelder) ----------
function pushRecent(c) {
  if (!/^#[0-9a-f]{6}$/i.test(c || "")) return
  c = c.toUpperCase(); UIST.recent = [c, ...(UIST.recent || []).filter((x) => x !== c)].slice(0, 6); saveUI()
}
const canPipette = typeof window.EyeDropper === "function" // Chrome/Edge ja, Safari/Firefox nein → Knopf fehlt dort
const PIP_ICON = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M9.2 1.8l3 3-1.4 1.4-3-3z"/><path d="M8.6 4.3L3 9.9l-.6 2.2 2.2-.6 5.6-5.6"/></svg>'
function pipette(onColor) { try { new window.EyeDropper().open().then((r) => r && r.sRGBHex && onColor(r.sRGBHex.toUpperCase())).catch(() => {}) } catch (e) {} }
// Farbreihe: feste Kacheln · eigene (Farbwähler) · Pipette · zuletzt benutzt
function swatchRow(colors, cur, pick, opt = {}) {
  const box = document.createElement("div"); box.className = "swatches"
  const list = colors.slice(0, 8), recent = (UIST.recent || []).filter((c) => !list.some((x) => String(x).toUpperCase() === c)).slice(0, opt.recent ?? 4)
  const mk = (v, cls, title) => { const b = document.createElement("button"); b.className = "swatch sh" + (cls ? " " + cls : ""); b.style.setProperty("--c", v === "signal" ? "var(--signal)" : v); b.title = title || v; b.dataset.v = v; b.addEventListener("click", () => { tick(8); pick(v, true) }); box.appendChild(b); return b }
  list.forEach((v) => mk(v, v === "auto" ? "auto" : "", v === "auto" ? tx("ui.auto") : v === "signal" ? tx("ui.signal") : v))
  const pk = document.createElement("label"); pk.className = "swatch sh pick"; pk.title = tx("ui.eigene_farbe")
  const inp = document.createElement("input"); inp.type = "color"; pk.appendChild(inp); box.appendChild(pk)
  inp.addEventListener("input", () => pick(inp.value.toUpperCase(), false))
  inp.addEventListener("change", () => { pushRecent(inp.value); pick(inp.value.toUpperCase(), true) })
  if (canPipette) { const pp = document.createElement("button"); pp.className = "swatch sh pip"; pp.title = tx("ed.swatchRow.pipette_farbe_vom_bildschirm"); pp.innerHTML = PIP_ICON; pp.addEventListener("click", () => pipette((c) => { pushRecent(c); pick(c, true) })); box.appendChild(pp) }
  box.appendChild(palBtn((c) => pick(c, true)))
  if (recent.length) { const sp = document.createElement("span"); sp.className = "swsep"; sp.title = tx("ui.zuletzt_benutzt"); box.appendChild(sp); recent.forEach((c) => mk(c, "rec", tx("ed.swatchRow.zuletzt_benutzt") + c)) }
  box._sync = (v) => {
    let found = false
    $$(".swatch[data-v]", box).forEach((b) => { const on = b.dataset.v.toUpperCase() === String(v).toUpperCase() && !found; b.classList.toggle("on", on); found ||= on })
    pk.classList.toggle("on", !found && /^#/.test(v)); if (!found && /^#/.test(v)) { pk.style.background = v; inp.value = v.slice(0, 7) } else pk.style.background = ""
  }
  box._sync(cur)
  return box
}
// ---------- 13a: Verlaufs-Editor wie in Figma ----------
// Streifen antippen = Farbstopp setzen · Stopp ziehen = verschieben · Stopp nach oben/unten wegziehen (oder Entf) = löschen · Stopp antippen = Farbe darunter wählen
function gradCtl(label, o) {
  const el = document.createElement("div"); el.className = "gctl"
  el.innerHTML = `${label ? `<div class="label">${label}<span class="lval"></span></div>` : ""}<div class="gbar"><div class="gstrip sh"></div><div class="gstops"></div></div><div class="gsel"></div><div class="ghint">${tx("ed.html.streifen_antippen_stopp_setzen")}</div>`
  const strip = $(".gstrip", el), stopsBox = $(".gstops", el), selBox = $(".gsel", el), lv = $(".lval", el)
  let sel = 0, cur = o.get()
  const commit = (st, live) => { cur = st.slice().sort((a, b) => a.p - b.p); o.set(cur, live); if (!live) commitHistory() }
  const posOf = (cx) => { const r = strip.getBoundingClientRect(); return Math.min(1, Math.max(0, (cx - r.left) / Math.max(1, r.width))) }
  function drawStops() {
    strip.style.setProperty("--gcss", `linear-gradient(90deg, ${stopsCss(cur)})`)
    stopsBox.innerHTML = ""
    sel = Math.min(sel, cur.length - 1)
    cur.forEach((s, i) => {
      const b = document.createElement("button"); b.className = "gstop" + (i === sel ? " on" : ""); b.style.left = s.p * 100 + "%"; b.style.setProperty("--c", s.c)
      b.title = tx("ed.drawStops.stopp_ziehen_verschieben_wegziehen", { v: i + 1, v2: Math.round(s.p * 100) }); b.setAttribute("aria-label", tx("ed.drawStops.farbstopp", { v: i + 1 })); b.innerHTML = "<i></i>"
      b.addEventListener("pointerdown", (e) => {
        e.preventDefault(); e.stopPropagation(); b.setPointerCapture(e.pointerId); sel = i; tick(6)
        const y0 = e.clientY, me = cur[i]; let rm = false, moved = false
        $$(".gstop", stopsBox).forEach((x, k) => x.classList.toggle("on", k === i)); drawSel()
        const mv = (ev) => {
          moved = true
          rm = cur.length > 2 && Math.abs(ev.clientY - y0) > 30; b.classList.toggle("rm", rm)
          me.p = +posOf(ev.clientX).toFixed(3); b.style.left = me.p * 100 + "%"
          strip.style.setProperty("--gcss", `linear-gradient(90deg, ${stopsCss(cur.slice().sort((a, b) => a.p - b.p))})`)
          if (!rm) o.set(cur.slice().sort((a, b) => a.p - b.p), true)
        }
        const up = () => {
          b.removeEventListener("pointermove", mv); b.removeEventListener("pointerup", up); b.removeEventListener("pointercancel", up)
          if (rm) { cur = cur.filter((x) => x !== me); sel = Math.max(0, i - 1); tick(10) }
          if (moved || rm) { commit(cur, false); sel = Math.max(0, cur.indexOf(rm ? cur[sel] : me)) }
          drawStops(); drawSel()
        }
        b.addEventListener("pointermove", mv); b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up)
      })
      b.addEventListener("keydown", (e) => {
        if ((e.key === "Delete" || e.key === "Backspace") && cur.length > 2) { e.preventDefault(); e.stopPropagation(); cur = cur.filter((_, k) => k !== i); sel = Math.max(0, i - 1); commit(cur, false); drawStops(); drawSel() }
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); s.p = +Math.min(1, Math.max(0, s.p + (e.key === "ArrowLeft" ? -0.01 : 0.01) * (e.shiftKey ? 10 : 1))).toFixed(3); commit(cur, false); drawStops(); $$(".gstop", stopsBox)[cur.indexOf(s)]?.focus() }
      })
      stopsBox.appendChild(b)
    })
    if (lv) lv.textContent = cur.length + tx("ed.drawStops.farben")
  }
  function drawSel() {
    const s = cur[sel]; if (!s) return
    selBox.innerHTML = `<div class="gsh2"><span>${tx("ed.html.stopp", { v: sel + 1 })}</span><b>${Math.round(s.p * 100)} %</b>${cur.length > 2 ? tx("ui.loeschen") : ""}</div>`
    const row = swatchRow(o.colors || [], s.c, (v, done) => { s.c = v; strip.style.setProperty("--gcss", `linear-gradient(90deg, ${stopsCss(cur)})`); $$(".gstop", stopsBox)[sel]?.style.setProperty("--c", v); commit(cur, !done); if (done) row._sync(v) })
    selBox.appendChild(row)
    const d = $(".gdel", selBox); if (d) d.addEventListener("click", () => { cur = cur.filter((x) => x !== s); sel = Math.max(0, sel - 1); tick(8); commit(cur, false); drawStops(); drawSel() })
  }
  strip.addEventListener("pointerdown", (e) => {
    if (cur.length >= 8) return toast(tx("ui.hoechstens_8_farbstopps"))
    const p = +posOf(e.clientX).toFixed(3), ns = { p, c: stopsAt(cur, p) }
    cur = cur.concat(ns).sort((a, b) => a.p - b.p); sel = cur.indexOf(ns); tick(8)
    commit(cur, false); drawStops(); drawSel()
  })
  el._sync = () => { const nx = o.get(); if (JSON.stringify(nx) !== JSON.stringify(cur.map((x) => ({ p: x.p, c: x.c })))) { cur = nx; drawStops(); drawSel() } }
  drawStops(); drawSel()
  return el
}
// ---------- 13a: XY-Feld (Steuerkreuz) – Punkt ziehen statt zwei Regler ----------
// mode "point": x/y 0…1 (z. B. Mitte eines radialen Verlaufs) · mode "angle": Richtung als Winkel (0° = nach oben, wie CSS)
function xyCtl(label, o) {
  const el = document.createElement("div"); el.className = "xyctl"
  el.innerHTML = `<div class="label">${label}<span class="lval"></span></div><div class="xy sh" title="${tx("ed.html.doppelklick_zurueck", { v: o.mode === "angle" ? tx("ed.xyCtl.ziehen_richtung_15_schritte") : tx("ui.ziehen_lage") })}"><svg class="xyl"></svg><i></i></div>`
  const pad = $(".xy", el), dot = $("i", pad), svg = $(".xyl", el), lv = $(".lval", el)
  const ar = () => { const a = aspectOf(S.output) || 16 / 9; return Math.min(2.2, Math.max(0.6, a)) }
  const draw = () => {
    pad.style.aspectRatio = ar()
    const W = pad.clientWidth || 200, H = pad.clientHeight || 110
    let x, y
    if (o.mode === "angle") { const a = (o.get() * Math.PI) / 180, R = Math.min(W, H) * 0.38; x = W / 2 + Math.sin(a) * R; y = H / 2 - Math.cos(a) * R
      svg.innerHTML = `<circle cx="${W / 2}" cy="${H / 2}" r="${R}" fill="none" stroke="currentColor" stroke-dasharray="2 3" opacity=".45"/><line x1="${W / 2}" y1="${H / 2}" x2="${x}" y2="${y}" stroke="var(--signal)" stroke-width="1.5"/><circle cx="${W / 2}" cy="${H / 2}" r="2" fill="currentColor"/>`
      lv.textContent = Math.round(o.get()) + "°" }
    else { const [px, py] = o.get(); x = px * W; y = py * H
      svg.innerHTML = `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="currentColor" opacity=".25"/><line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="currentColor" opacity=".25"/>`
      lv.textContent = `${Math.round(px * 100)} / ${Math.round(py * 100)}` }
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); dot.style.left = x + "px"; dot.style.top = y + "px"
  }
  const from = (e, live) => {
    const r = pad.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height
    if (o.mode === "angle") { let a = (Math.atan2((fx - 0.5) * r.width, -(fy - 0.5) * r.height) * 180) / Math.PI; a = (a + 360) % 360; a = Math.round(a / (e.shiftKey ? 15 : 1)) * (e.shiftKey ? 15 : 1); o.set(a % 360, live) }
    else { let x = Math.min(1, Math.max(0, fx)), y = Math.min(1, Math.max(0, fy)); if (Math.abs(x - 0.5) < 0.03) x = 0.5; if (Math.abs(y - 0.5) < 0.03) y = 0.5; o.set(+x.toFixed(3), +y.toFixed(3), live) }
    draw()
  }
  pad.addEventListener("pointerdown", (e) => {
    e.preventDefault(); pad.setPointerCapture(e.pointerId); pad.classList.add("on"); tick(6); from(e, true)
    const mv = (ev) => from(ev, true)
    const up = (ev) => { pad.removeEventListener("pointermove", mv); pad.removeEventListener("pointerup", up); pad.removeEventListener("pointercancel", up); pad.classList.remove("on"); from(ev, false); commitHistory() }
    pad.addEventListener("pointermove", mv); pad.addEventListener("pointerup", up); pad.addEventListener("pointercancel", up)
  })
  pad.addEventListener("dblclick", () => { if (o.reset) { o.reset(); commitHistory(); draw(); tick(8) } })
  el._sync = draw
  requestAnimationFrame(draw)
  return el
}
// 24a: Lichtkugel – Punkt ziehen = woher das Licht kommt (Mitte = frontal, Rand = Streiflicht). Zeigt sofort Härte und Schatten.
function lightBall() {
  const el = document.createElement("div"); el.className = "lball"
  el.innerHTML = tx("ui.richtung2")
  const cv = $("canvas", el), dot = $("i", el), lv = $(".lval", el), wrap = $(".lbw", el)
  const draw = () => {
    const L = S.light, d = lightVec(L), ctx = cv.getContext("2d"), n = 240, R = n / 2 - 6, img = ctx.createImageData(n, n)
    const w = 0.48 - 0.45 * L.hard, dep = L.depth
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = (i - n / 2) / R, y = -(j - n / 2) / R, r2 = x * x + y * y, o = (j * n + i) * 4
      if (r2 > 1) { img.data[o + 3] = 0; continue }
      const z = Math.sqrt(1 - r2), t = (x * d[0] + y * d[1] + z * d[2]) * 0.5 + 0.5
      const s = Math.min(1, Math.max(0, (t - (0.5 - w)) / (2 * w))), sh = s * s * (3 - 2 * s), sd = (1 - sh) * dep
      const edge = Math.min(1, (1 - Math.sqrt(r2)) * R)
      const v = 32 + 206 * (1 - sd) // neutrale Kugel: lesbar auf hellem und dunklem Panel
      img.data[o] = v; img.data[o + 1] = v * 0.985; img.data[o + 2] = v * 0.955; img.data[o + 3] = 255 * edge
    }
    ctx.putImageData(img, 0, 0)
    const m = Math.min(1, Math.hypot(L.x, L.y)), px = 50 + (L.x / Math.max(1, Math.hypot(L.x, L.y))) * 50 * (R / (n / 2)), py = 50 - (L.y / Math.max(1, Math.hypot(L.x, L.y))) * 50 * (R / (n / 2))
    dot.style.left = px + "%"; dot.style.top = py + "%"; dot.classList.toggle("back", !!L.back)
    lv.textContent = (L.back ? tx("ed.draw.gegenlicht") : "") + (m < 0.25 ? tx("ui.frontal") : m > 0.85 ? tx("ui.streiflicht") : tx("ui.schraeg"))
  }
  let on = false
  const pick = (e, live) => {
    const r = wrap.getBoundingClientRect(), R = r.width / 2 - r.width * 6 / 240
    let x = (e.clientX - r.left - r.width / 2) / R, y = -(e.clientY - r.top - r.height / 2) / R
    const m = Math.hypot(x, y); if (m > 0.995) { x *= 0.995 / m; y *= 0.995 / m }
    edit((p) => { p.light.x = +x.toFixed(3); p.light.y = +y.toFixed(3); if (!p.light.enabled) p.light.enabled = true }, { live })
  }
  wrap.addEventListener("pointerdown", (e) => { on = true; wrap.setPointerCapture(e.pointerId); tick(6); pick(e, true) })
  wrap.addEventListener("pointermove", (e) => { if (on) pick(e, true) })
  wrap.addEventListener("pointerup", (e) => { if (!on) return; on = false; pick(e, false); commitHistory && commitHistory() })
  wrap.addEventListener("dblclick", () => { tick(10); edit((p) => (p.light.back = !p.light.back)); toast(S.light.back ? tx("ed.lightBall.gegenlicht_licht_von_hinten") : tx("ui.licht_von_vorn")) })
  el._sync = draw; draw(); return el
}
function colorCtl(label, path, opts) {
  const el = document.createElement("div")
  el.innerHTML = (label ? `<div class="label">${label}</div>` : "") + `<div class="swatches"></div>`
  const box = $(".swatches", el)
  const list = (opts.auto ? [["auto", tx("ui.auto")]] : []).concat(opts.colors.map((c) => [c, c === "signal" ? tx("ui.signal") : c]))
  list.forEach(([v, t]) => {
    const b = document.createElement("button"); b.className = "swatch sh" + (v === "auto" ? " auto" : ""); b.style.setProperty("--c", v === "signal" ? "var(--signal)" : v); b.title = t; b.dataset.v = v
    b.addEventListener("click", () => { tick(8); edit((p) => set(p, path, v)) }); box.appendChild(b)
  })
  const pk = document.createElement("label"); pk.className = "swatch sh pick"; pk.title = tx("ui.eigene_farbe")
  const inp = document.createElement("input"); inp.type = "color"; pk.appendChild(inp); box.appendChild(pk)
  let gr = null
  if (opts.gradient) {
    gr = document.createElement("button"); gr.className = "swatch sh grad"; gr.title = tx("ed.colorCtl.verlauf_farbstopps_achse_oder")
    gr.addEventListener("click", () => opts.gradient.toggle()); box.appendChild(gr)
    // feste Farbe antippen = Verlauf aus
    box.addEventListener("click", (e) => { const b = e.target.closest(".swatch[data-v],.swatch.pip"); if (b && opts.gradient.on()) opts.gradient.off(), setTimeout(renderPanel, 0) })
  }
  inp.addEventListener("input", () => edit((p) => set(p, path, inp.value.toUpperCase()), { live: true }))
  inp.addEventListener("change", () => { pushRecent(inp.value); commitHistory() })
  // 13a: Pipette (wo der Browser sie kann) und zuletzt benutzte eigene Farben
  if (canPipette) { const pp = document.createElement("button"); pp.className = "swatch sh pip"; pp.title = tx("ed.colorCtl.pipette_farbe_vom_bildschirm"); pp.innerHTML = PIP_ICON; pp.addEventListener("click", () => pipette((c) => { pushRecent(c); edit((p) => set(p, path, c)) })); box.insertBefore(pp, pk.nextSibling) }
  // 13c: Meine Palette – Farbe aus der Palette schaltet einen Partikel-Verlauf ab (wie jede feste Farbe)
  { const pb = palBtn((c) => { edit((p) => set(p, path, c)); if (opts.gradient && opts.gradient.on()) opts.gradient.off(); if (opts.gradient) renderPanel() }); const after = $(".swatch.pip", box) || pk; box.insertBefore(pb, after.nextSibling) }
  const rec = (UIST.recent || []).filter((c) => !list.some(([v]) => String(v).toUpperCase() === c)).slice(0, 4)
  if (rec.length) { const sp = document.createElement("span"); sp.className = "swsep"; sp.title = tx("ui.zuletzt_benutzt"); box.appendChild(sp)
    rec.forEach((c) => { const b = document.createElement("button"); b.className = "swatch sh rec"; b.style.setProperty("--c", c); b.title = tx("ed.colorCtl.zuletzt_benutzt") + c; b.dataset.v = c; b.addEventListener("click", () => { tick(8); edit((p) => set(p, path, c)) }); box.appendChild(b) }) }
  // 30.11. (Arne): Farbfelder in benannte Gruppen – Palette · Eigene (Pipette, Wähler, Meine Palette, Verlauf) · Zuletzt benutzt
  { const kids = [...box.children], grp = (lab, els) => { if (!els.length) return; const g = document.createElement("div"); g.className = "swg"; g.innerHTML = `<div class="swl">${lab}</div><div class="sws"></div>`; els.forEach((x) => $(".sws", g).appendChild(x)); box.appendChild(g) }
    const pre = kids.filter((x) => x.matches(".swatch[data-v]:not(.rec)")), rec = kids.filter((x) => x.matches(".swatch.rec")), tools = kids.filter((x) => !pre.includes(x) && !rec.includes(x) && !x.matches(".swsep"))
    box.textContent = ""; box.classList.add("grouped")
    grp(tx("ui.farben_palette"), pre); grp(tx("ui.farben_eigene"), tools); grp(tx("ui.zuletzt_benutzt"), rec) }
  el._sync = () => {
    const v = get(S, path), gOn = !!(opts.gradient && opts.gradient.on()); let found = gOn
    $$(".swatch[data-v]", box).forEach((b) => { const on = !gOn && b.dataset.v.toUpperCase() === String(v).toUpperCase(); b.classList.toggle("on", on); found ||= on })
    if (gr) gr.classList.toggle("on", gOn)
    pk.classList.toggle("on", !found); if (!found && /^#/.test(v)) { pk.style.background = v; inp.value = v } else pk.style.background = ""
  }
  el._sync(); return el
}
function button(label, fn, cls = "ghost", bub) {
  const el = document.createElement("div"); el.style.margin = "0 0 14px"
  el.innerHTML = `<button class="btn ${cls} sh fr k10 melt" ${bub ? "data-bubble" : ""}><span class="lbl">${label}</span></button>`
  press($("button", el), fn); return el
}
// ---------- Wirbelpunkte: raumfest, max. 6, wirken auf Partikel, die der Wind ablöst ----------
let selVort = -1
function vortexCtls() {
  const V = S.wind.vortices, out = [sectionHead(tx("ui.wirbelpunkte"))]
  if (selVort >= V.length) selVort = V.length - 1
  requestAnimationFrame(drawVortices) // Auswahl hat sich evtl. geändert → Achsen-/Tiefen-Griff am gewählten Punkt zeigen
  const row = document.createElement("div"); row.className = "vbtns vb3"
  row.appendChild(button(tx("ui.wirbel"), () => addVortex("swirl")))
  row.appendChild(button(tx("ui.kraft"), () => addVortex("push")))
  row.appendChild(button(tx("ui.stroemung"), () => addVortex("flow")))
  if (V.length >= 6) row.querySelectorAll("button").forEach((b) => (b.disabled = true))
  out.push(row)
  if (V.length > 1) {
    const all = button(tx("ed.vortexCtls.alle_entfernen", { length: V.length }), () => {
      const n = S.wind.vortices.length; edit((p) => (p.wind.vortices = [])); selVort = -1; renderPanel(); tick(10)
      toast(tx("ed.vortexCtls.punkte_entfernt", { n: n }), () => undo(-1))
    })
    all.style.marginTop = "-6px"; out.push(all)
  }
  if (selVort >= 0) {
    const i = selVort, v = V[i], sw = v.type !== "push" && v.type !== "flow", fl = v.type === "flow"
    vfix(v)
    out.push(
      segCtl(`<span class="vdot" style="--vc:${vcol(i)}"></span>${tx("ed.html.punkt", { v: i + 1 })}`, null, [["swirl", ICN.vort.swirl, tx("ui.wirbel2")], ["push", ICN.vort.push, tx("ui.kraftpunkt")], ["flow", ICN.vort.flow, tx("ui.stroemung2")]], false, { get: () => S.wind.vortices[i].type, pick: (t) => { edit((p) => (p.wind.vortices[i].type = t)); renderPanel() } }),
      slider({ label: sw ? tx("ui.drehung") : fl ? tx("ui.stroemung2") : tx("ui.kraft2"), path: `wind.vortices.${i}.s`, min: -1, max: 1, step: 0.05,
        fmt: (x) => (Math.abs(x) < 0.001 ? "0" : (sw ? (x > 0 ? tx("ed.vortexCtls.links") : tx("ed.vortexCtls.rechts")) : fl ? (x > 0 ? tx("ed.vortexCtls.vor") : tx("ed.vortexCtls.zurueck")) : x > 0 ? tx("ed.vortexCtls.drueckt") : tx("ed.vortexCtls.zieht")) + Math.round(Math.abs(x) * 100)) }),
      slider({ label: tx("ui.groesse"), path: `wind.vortices.${i}.r`, min: 0.2, max: 2.5, step: 0.05 }),
      slider({ label: tx("ui.laenge"), path: `wind.vortices.${i}.len`, min: 0.3, max: 4, step: 0.1, fmt: (x) => (x >= 4 ? "∞" : x.toFixed(1).replace(".", DEC)) }),
      slider({ label: tx("ui.tiefe"), path: `wind.vortices.${i}.z`, min: -2, max: 2, step: 0.05, fmt: (x) => (Math.abs(x) < 0.001 ? tx("ui.mitte") : (x > 0 ? tx("ed.vortexCtls.vorn") : tx("ed.vortexCtls.hinten")) + Math.abs(x).toFixed(2).replace(".", DEC)) }),
      ...(vAxisName(v) === tx("ui.zum_betrachter") ? [] : [button(tx("ed.vortexCtls.achse_zurueck_zum_betrachter"), () => { edit((p) => (p.wind.vortices[i].a = [0, 0, 1])); renderPanel() })]),
      button(tx("ui.punkt_entfernen"), () => { edit((p) => p.wind.vortices.splice(i, 1)); selVort = -1; renderPanel(); toast(tx("ui.punkt_entfernt"), () => undo(-1)) }),
    )
  }
  out.push(note(V.length ? tx("ed.vortexCtls.raute_verschieben_ring_groesse") : tx("ed.vortexCtls.wirbel_drehen_abgeloeste_partikel")))
  return out
}
function addVortex(type) {
  const n = S.wind.vortices.length; if (n >= 6) return
  edit((p) => p.wind.vortices.push({ type, x: +(1.5 + 0.25 * n).toFixed(2), y: +(0.6 - 0.45 * n).toFixed(2), z: 0, r: 0.7, s: 0.6, a: type === "flow" ? [0, 1, 0] : [0, 0, 1], len: 1.5 }))
  if (!S.wind.enabled) toast(tx("ed.addVortex.wirbelpunkte_wirken_nur_bei"))
  selVort = n; renderPanel(); tick(8)
}
const vpool = []
// Kraftfelder im Raum: fehlende Felder alter Presets nachziehen (z = Mitte, Achse zum Betrachter, Länge unbegrenzt = wie bisher)
function vfix(v) { if (v.z === undefined) v.z = 0; if (!Array.isArray(v.a) || v.a.length !== 3) v.a = [0, 0, 1]; if (!(v.len > 0)) v.len = 4; return v }
function vAxisName(v) { const a = v.a || [0, 0, 1], m = Math.hypot(a[0], a[1]); return m < 0.03 ? (a[2] >= 0 ? tx("ui.zum_betrachter") : tx("ui.vom_betrachter_weg")) : tx("ed.vortex.gekippt") }
// Bildschirm-Ort eines Kraftfelds (perspektivisch: vorn größer, hinten kleiner)
function vproj(v, m) { const k = m.cam.z / Math.max(0.3, m.cam.z - (v.z || 0)); return { x: m.cx + v.x * m.ppu * k, y: m.cy - v.y * m.ppu * k, k } }
const V_PARK = 22, V_ARM = 58 // Achsen-Griff: Mindestabstand zur Raute, Hebellänge bis „liegt in der Bildebene“
function vtip(v, q) {
  const a = v.a || [0, 0, 1], m = Math.min(1, Math.hypot(a[0], a[1]))
  const dx = m < 0.03 ? 0.7071 : a[0] / m, dy = m < 0.03 ? -0.7071 : -a[1] / m, d = V_PARK + m * V_ARM
  return { x: q.x + dx * d, y: q.y + dy * d, dx, dy, m, back: a[2] < -0.001 }
}
// Griff-Farben je Punkt – bewusst weg von den Glitch-Farben (Rot/Blau), je Thema lesbar
const VCOL_L = ["#E8461E", "#B88A00", "#2E9B55", "#14899B", "#7A4FD0", "#1A1816"], VCOL_D = ["#FF6A3D", "#F2C230", "#5BC97A", "#3FC6D1", "#A77BEA", "#ECE6DB"]
const vcol = (i) => (document.body.classList.contains("dark") ? VCOL_D : VCOL_L)[i % 6]
function drawVortices() {
  if (!engine) return
  const m = engine.metrics(); if (!m.W) return
  const V = S.wind.vortices, svg = $("#vortSvg"), lay = $("#vortLayer")
  let html = ""
  V.forEach((v, i) => {
    const q = vproj(v, m), sx = q.x, sy = q.y, r = Math.max(6, v.r * m.ppu * q.k), sel = i === selVort, vc = vcol(i), tp = vtip(v, q)
    html += `<circle cx="${sx}" cy="${sy}" r="${r}" fill="none" stroke="${vc}" stroke-width="1" stroke-dasharray="2 4" opacity="${sel ? 0.9 : 0.5}"/>`
    if (sel) {
      // Achse: Pfeil von der Raute zum Griff (gestrichelt = zeigt vom Betrachter weg); Schlauch-Länge als feine Linie
      const hx = tp.x - tp.dx * 9, hy = tp.y - tp.dy * 9
      html += `<path d="M${sx + tp.dx * 9} ${sy + tp.dy * 9}L${hx} ${hy}" fill="none" stroke="${vc}" stroke-width="1.3"${tp.back ? ' stroke-dasharray="3 3"' : ""}/>`
      html += `<path d="M${hx - tp.dx * 5 - tp.dy * 3.5} ${hy - tp.dy * 5 + tp.dx * 3.5}L${hx} ${hy}L${hx - tp.dx * 5 + tp.dy * 3.5} ${hy - tp.dy * 5 - tp.dx * 3.5}" fill="none" stroke="${vc}" stroke-width="1.3"/>`
      if (v.len > 0 && v.len < 4 && tp.m > 0.05) { const L = v.len * m.ppu * q.k * tp.m; html += `<path d="M${sx - tp.dx * L} ${sy - tp.dy * L}L${sx + tp.dx * L} ${sy + tp.dy * L}" fill="none" stroke="${vc}" stroke-width="1" stroke-dasharray="1 5" opacity=".7"/>` }
    }
    if (v.type === "flow") {
      // Strömung: drei Pfeile in Schubrichtung (Achse × Vorzeichen der Stärke)
      const sg = v.s >= 0 ? 1 : -1, ux = tp.dx * sg, uy = tp.dy * sg, nx = -uy, ny = ux, L = r * 0.5
      if (tp.m > 0.05) for (let k = -1; k <= 1; k++) {
        const ox = sx + nx * k * r * 0.45, oy = sy + ny * k * r * 0.45, x1 = ox + ux * L * (k ? 0.7 : 1), y1 = oy + uy * L * (k ? 0.7 : 1), x0 = ox - ux * L * (k ? 0.7 : 1), y0 = oy - uy * L * (k ? 0.7 : 1)
        if (!k) continue // die Mitte gehört der Achse
        html += `<path d="M${x0} ${y0}L${x1} ${y1}M${x1 - ux * 5 - uy * 3.5} ${y1 - uy * 5 + ux * 3.5}L${x1} ${y1}L${x1 - ux * 5 + uy * 3.5} ${y1 - uy * 5 - ux * 3.5}" fill="none" stroke="${vc}" stroke-width="1.3" opacity="${Math.abs(v.s) < 0.01 ? 0.3 : 0.9}"/>`
      } else html += `<circle cx="${sx}" cy="${sy}" r="${r * 0.3}" fill="none" stroke="${vc}" stroke-width="1.3" opacity=".9"/>` + (sg * (tp.back ? -1 : 1) > 0 ? `<circle cx="${sx}" cy="${sy}" r="2" fill="${vc}"/>` : `<path d="M${sx - r * 0.2} ${sy - r * 0.2}L${sx + r * 0.2} ${sy + r * 0.2}M${sx + r * 0.2} ${sy - r * 0.2}L${sx - r * 0.2} ${sy + r * 0.2}" stroke="${vc}" stroke-width="1.3"/>`)
    } else if (v.type !== "push") {
      // Pfeilbogen in Drehrichtung (positiv = gegen den Uhrzeigersinn)
      const rr = r * 0.55, dir = v.s >= 0 ? -1 : 1, a0 = -0.6, a1 = a0 + dir * 1.9
      const p0 = [sx + Math.cos(a0) * rr, sy + Math.sin(a0) * rr], p1 = [sx + Math.cos(a1) * rr, sy + Math.sin(a1) * rr]
      const tg = [-Math.sin(a1) * dir, Math.cos(a1) * dir]
      html += `<path d="M${p0[0]} ${p0[1]}A${rr} ${rr} 0 0 ${dir > 0 ? 1 : 0} ${p1[0]} ${p1[1]}" fill="none" stroke="${vc}" stroke-width="1.3" opacity="${Math.abs(v.s) < 0.01 ? 0.3 : 0.9}"/>`
      html += `<path d="M${p1[0] - tg[0] * 6 - tg[1] * 4} ${p1[1] - tg[1] * 6 + tg[0] * 4}L${p1[0]} ${p1[1]}L${p1[0] - tg[0] * 6 + tg[1] * 4} ${p1[1] - tg[1] * 6 - tg[0] * 4}" fill="none" stroke="${vc}" stroke-width="1.3"/>`
    } else {
      // Kraftpunkt: vier kurze Pfeile nach außen (drückt) oder innen (zieht)
      for (let k = 0; k < 4; k++) {
        const a = k * Math.PI / 2 + Math.PI / 4, out = v.s >= 0, i0 = r * (out ? 0.3 : 0.65), i1 = r * (out ? 0.65 : 0.3)
        const x0 = sx + Math.cos(a) * i0, y0 = sy + Math.sin(a) * i0, x1 = sx + Math.cos(a) * i1, y1 = sy + Math.sin(a) * i1
        const ux = Math.cos(a) * (out ? 1 : -1), uy = Math.sin(a) * (out ? 1 : -1)
        html += `<path d="M${x0} ${y0}L${x1} ${y1}M${x1 - ux * 5 - uy * 3.5} ${y1 - uy * 5 + ux * 3.5}L${x1} ${y1}L${x1 - ux * 5 + uy * 3.5} ${y1 - uy * 5 - ux * 3.5}" fill="none" stroke="${vc}" stroke-width="1.3" opacity="${Math.abs(v.s) < 0.01 ? 0.3 : 0.9}"/>`
      }
    }
    // Griffe: stabile Elemente (sonst ginge beim Ziehen der Pointer-Capture verloren)
    if (!vpool[i]) vpool[i] = makeVortexHandles(i, lay)
    const h = vpool[i]
    h.c.style.display = h.r.style.display = ""
    h.c.style.left = sx + "px"; h.c.style.top = sy + "px"; h.c.classList.toggle("sel", sel)
    h.r.style.left = sx + r + "px"; h.r.style.top = sy + "px"
    // Achse und Tiefe nur am gewählten Punkt – sonst wird es auf der Bühne zu voll
    h.a.style.display = h.z.style.display = sel ? "block" : "none"
    h.a.style.left = tp.x + "px"; h.a.style.top = tp.y + "px"; h.a.classList.toggle("back", tp.back)
    h.z.style.left = sx - V_PARK + "px"; h.z.style.top = sy + V_PARK + "px"
    const zz = v.z || 0
    h.c.querySelector("span").textContent = `${i + 1} · ${v.type === "push" ? tx("ui.kraft2") : v.type === "flow" ? tx("ui.stroemung2") : tx("ui.wirbel2")}` + (Math.abs(zz) > 0.001 ? ` · z ${zz > 0 ? "+" : "−"}${Math.abs(zz).toFixed(2).replace(".", DEC)}` : "")
    ;[h.c, h.r, h.a, h.z].forEach((el) => el.style.setProperty("--vc", vcol(i)))
  })
  for (let i = V.length; i < vpool.length; i++) if (vpool[i]) [vpool[i].c, vpool[i].r, vpool[i].a, vpool[i].z].forEach((el) => (el.style.display = "none"))
  svg.innerHTML = html
}
function makeVortexHandles(i, lay) {
  const c = document.createElement("div"); c.className = "vh c"; c.innerHTML = "<i></i><span></span>"; c.setAttribute("aria-label", tx("ed.makeVortexHandles.wirbelpunkt_verschieben", { v: i + 1 }))
  const r = document.createElement("div"); r.className = "vh r"; r.innerHTML = "<i></i>"; r.setAttribute("aria-label", tx("ed.makeVortexHandles.wirbelpunkt_groesse", { v: i + 1 }))
  const a = document.createElement("div"); a.className = "vh a"; a.innerHTML = "<i></i>"; a.title = tx("ed.makeVortexHandles.achse_kippen_doppelklick_kehrt"); a.setAttribute("aria-label", tx("ed.makeVortexHandles.wirbelpunkt_achse", { v: i + 1 }))
  const z = document.createElement("div"); z.className = "vh z"; z.innerHTML = "<i></i>"; z.title = tx("ed.makeVortexHandles.tiefe_hoch_nach_vorn"); z.setAttribute("aria-label", tx("ed.makeVortexHandles.wirbelpunkt_tiefe", { v: i + 1 }))
  lay.appendChild(c); lay.appendChild(r); lay.appendChild(a); lay.appendChild(z)
  const drag = (el, fn, down) => {
    let on = false, moved = false
    el.addEventListener("pointerdown", (e) => { e.stopPropagation(); on = true; moved = false; el.setPointerCapture(e.pointerId); tick(6); if (down) down(e); if (selVort !== i) { selVort = i; mod = "wind"; renderPanel() } })
    el.addEventListener("pointermove", (e) => { if (!on) return; moved = true; const m = engine.metrics(); fn(e, m) })
    el.addEventListener("pointerup", () => { if (on) { on = false; if (moved) commitHistory() } })
  }
  drag(c, (e, m) => edit((p) => { const v = p.wind.vortices[i]; if (!v) return; const k = vproj(v, m).k; v.x = +((e.clientX - m.cx) / (m.ppu * k)).toFixed(3); v.y = +(-(e.clientY - stageLift - m.cy) / (m.ppu * k)).toFixed(3) }, { live: true }))
  drag(r, (e, m) => edit((p) => { const v = p.wind.vortices[i]; if (!v) return; const q = vproj(v, m); v.r = +Math.min(2.5, Math.max(0.2, Math.hypot(e.clientX - q.x, e.clientY - stageLift - q.y) / (m.ppu * q.k))).toFixed(3) }, { live: true }))
  // Achse: Abstand des Griffs zur Raute = Kippung (an der Raute: zeigt zum Betrachter, ganz außen: liegt in der Bildebene)
  drag(a, (e, m) => edit((p) => {
    const v = p.wind.vortices[i]; if (!v) return; vfix(v)
    const q = vproj(v, m), dx = e.clientX - q.x, dy = e.clientY - stageLift - q.y, d = Math.hypot(dx, dy) || 1
    let mg = Math.min(1, Math.max(0, (d - V_PARK) / V_ARM)); if (mg > 0.94) mg = 1; if (mg < 0.07) mg = 0
    const sg = v.a[2] < -0.001 ? -1 : 1
    v.a = [+((dx / d) * mg).toFixed(3), +((-dy / d) * mg).toFixed(3), +(sg * Math.sqrt(Math.max(0, 1 - mg * mg))).toFixed(3)]
  }, { live: true }))
  a.addEventListener("dblclick", (e) => { e.stopPropagation(); edit((p) => { const v = p.wind.vortices[i]; if (!v) return; vfix(v); v.a = v.a.map((x) => -x || 0) }); tick(10); toast(tx("ui.achse_umgekehrt")) })
  // Tiefe: senkrecht ziehen (hoch = nach vorn)
  let z0 = 0, y0 = 0
  drag(z, (e, m) => edit((p) => { const v = p.wind.vortices[i]; if (!v) return; let nz = z0 - (e.clientY - y0) / m.ppu; if (Math.abs(nz) < 0.06) nz = 0; v.z = +Math.min(2, Math.max(-2, nz)).toFixed(2) }, { live: true }), (e) => { const v = S.wind.vortices[i]; z0 = (v && v.z) || 0; y0 = e.clientY })
  z.addEventListener("dblclick", (e) => { e.stopPropagation(); edit((p) => { const v = p.wind.vortices[i]; if (v) v.z = 0 }); tick(8) })
  return { c, r, a, z }
}
// Partikelform-Auswahl: Kacheln mit den echten Vektor-Formen
function shapePicker() {
  const el = document.createElement("div"); el.className = "shapes"
  SHAPE_ORDER.forEach((k) => {
    const b = document.createElement("button"); b.className = "shp sh"; b.dataset.v = k; b.title = tx("shape." + k); b.setAttribute("aria-label", tx("shape." + k))
    const inner = k === "kugel" ? '<circle r=".34"/><circle cx="-.12" cy="-.12" r=".08" fill="var(--grund,#fff)" opacity=".85"/>' : k === "plate" ? '<ellipse rx=".36" ry=".15" transform="rotate(-24)"/><ellipse rx=".09" ry=".04" cx="-.12" cy="-.03" transform="rotate(-24)" fill="var(--grund,#fff)" opacity=".85"/>' : k === "korn" ? '<circle cx="-.2" cy="-.15" r=".06"/><circle cx=".12" cy="-.24" r=".05"/><circle cx=".22" cy=".08" r=".06"/><circle cx="-.06" cy=".1" r=".05"/><circle cx="-.24" cy=".24" r=".05"/><circle cx=".08" cy=".3" r=".04"/>' : k === "dot" ? '<circle r=".3" opacity=".55"/><circle r=".18"/>' : k === "circle" ? '<circle r=".36"/>' : k === "custom" ? '<path d="M-.3 -.05h.6M0 -.35v.6" stroke="currentColor" stroke-width=".07" fill="none"/>' : `<path d="${polyD(SHAPES[k].polys, 0, 0, SHAPES[k].size > 1.5 ? 0.92 : 0.82, 0, f3)}"/>`
    b.innerHTML = `<svg viewBox="-0.5 -0.5 1 1" fill="currentColor">${inner}</svg>`
    b.addEventListener("click", () => {
      tick(8)
      if (k === "custom" && !S.form.particle.svg) { $("#shapeIn").click(); return }
      edit((p) => (p.form.particle.shape = k)); renderPanel()
    })
    el.appendChild(b)
  })
  el._sync = () => $$(".shp", el).forEach((b) => b.classList.toggle("on", b.dataset.v === S.form.particle.shape))
  el._sync(); return el
}

// ---------- 12b: aufklappbare Abschnitte in Panels ----------
// Oben stehen die Grundregler, darunter Abschnitte mit Zusammenfassung + Punkt „verändert“.
// Handy: immer nur einer offen (Akkordeon). Desktop: mehrere. Zustand je Panel gemerkt. Lang drücken auf den Kopf = Abschnitt zurücksetzen.
const pc = (v) => Math.round((+v || 0) * 100)
let foldPhoneOpen = false
const FOLDS = (() => { try { return JSON.parse(localStorage.getItem("phasik-folds") || "{}") } catch (e) { return {} } })()
const saveFolds = () => { try { localStorage.setItem("phasik-folds", JSON.stringify(FOLDS)) } catch (e) {} }
// 17a: Verformer-Stapel – Liste mit Hinzufügen, je Verformer ein Abschnitt (an/aus, nach oben/unten, entfernen)
const DEF_T = {
  twist: [tx("ui.verdrehen"), tx("ed.x.twist_dreht_die_form")],
  bend: [tx("ui.biegen"), tx("ed.x.bend_biegt_die_form")],
  taper: [tx("ui.verjuengen"), tx("ed.x.taper_ein_ende_wird")],
  wave: [tx("ui.welle"), tx("ed.x.wave_wellen_laufen_entlang")],
  noise: [tx("ui.rauschen"), tx("ed.x.noise_weiche_unregelmaessige_beulen")],
}
const DEF_MAX = 6
function deformCtl() {
  const list = S.deform || [], out = []
  const add = document.createElement("div"); add.className = "dfadd"
  add.innerHTML = `<div class="label">${tx("ed.html.verformer_hinzufuegen", { v: list.length ? ` <i>${list.length}/${DEF_MAX}</i>` : "" })}</div><div class="dfbtns">${Object.entries(DEF_T).map(([k, [n, t]]) => `<button class="sh fr" data-t="${k}" title="${t}"${list.length >= DEF_MAX || isLocked() ? " disabled" : ""}>${ICN.def[k]}<span>${n}</span></button>`).join("")}</div>`
  $$("button", add).forEach((b) => b.addEventListener("click", () => {
    const t = b.dataset.t, id = "d" + Date.now().toString(36)
    const d = { id, type: t, on: true, amt: t === "twist" ? 0.4 : t === "bend" ? 0.5 : t === "taper" ? 0.6 : t === "wave" ? 0.35 : 0.4, axis: "y", freq: t === "noise" ? 1.6 : 2, speed: t === "wave" || t === "noise" ? 0.8 : 0 }
    FOLDS[(mod || "x") + ".df" + id] = true; tick(8)
    edit((p) => { p.deform = (p.deform || []).concat([d]) }); renderPanel()
  }))
  out.push(add)
  list.forEach((d, k) => {
    const n = DEF_T[d.type] ? DEF_T[d.type][0] : d.type, P0 = `deform.${k}.`
    const items = [
      slider({ label: tx("ui.staerke"), path: P0 + "amt", min: d.type === "wave" || d.type === "noise" ? 0 : -1, max: 1, step: 0.01, unit: "%" }),
      d.type !== "noise" ? segCtl(tx("ui.achse"), P0 + "axis", [["x", "X", tx("ed.axis.entlang", { a: "X" })], ["y", "Y", tx("ed.axis.entlang", { a: "Y" })], ["z", "Z", tx("ui.entlang_z_tiefe")]], true) : null,
      d.type === "wave" || d.type === "noise" ? slider({ label: d.type === "wave" ? tx("ui.wellen") : tx("ui.koernung"), path: P0 + "freq", min: 0.5, max: 6, step: 0.1 }) : null,
      slider({ label: d.type === "wave" || d.type === "noise" ? tx("ui.tempo") : tx("ui.pendeln"), path: P0 + "speed", min: 0, max: 3, step: 0.05, fmt: (v) => (v < 0.01 ? tx("ui.steht") : v.toFixed(2).replace(".", DEC)) }),
    ]
    const sum = () => { const x = S.deform[k]; return x ? `${x.on === false ? tx("ed.sum.aus") : ""}${Math.round(Math.abs(x.amt) * 100)} %${x.type !== "noise" ? " · " + x.axis.toUpperCase() : ""}${x.speed > 0.01 ? " · bewegt" : ""}` : "" }
    const f = fold("df" + d.id, n.toUpperCase(), [], sum, items, { changed: () => false, reset: () => edit((p) => { const x = p.deform[k]; if (x) { x.amt = 0.4; x.speed = 0; x.freq = 2 } }) })
    if (d.on === false) f.classList.add("dfoff")
    // Kopf-Knöpfe: an/aus · hoch · runter · entfernen
    const tools = document.createElement("span"); tools.className = "dftools"
    tools.innerHTML = `<button class="sh" data-a="on" title="${d.on === false ? tx("ui.einschalten") : tx("ui.ausschalten")}">${d.on === false ? EYE_OFF : EYE_ON}</button><button class="sh" data-a="up" title="${tx("ui.frueher_anwenden")}"${k === 0 ? " disabled" : ""}>↑</button><button class="sh" data-a="dn" title="${tx("ui.spaeter_anwenden")}"${k === list.length - 1 ? " disabled" : ""}>↓</button><button class="sh" data-a="del" title="${tx("ui.entfernen")}">×</button>`
    $$("button", tools).forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation(); if (isLocked()) return; tick(6); const a = b.dataset.a
      edit((p) => {
        const L = p.deform
        if (a === "on") L[k].on = L[k].on === false
        else if (a === "del") L.splice(k, 1)
        else { const j = a === "up" ? k - 1 : k + 1; if (j >= 0 && j < L.length) [L[k], L[j]] = [L[j], L[k]] }
      })
      renderPanel()
    }))
    tools.addEventListener("pointerdown", (e) => e.stopPropagation())
    $(".fhead", f).appendChild(tools)
    out.push(f)
  })
  if (list.length) out.push(note(tx("ed.deformCtl.die_verformer_wirken_der")))
  return out
}
function fold(id, title, paths, sum, items, opt = {}) {
  const key = (mod || "x") + "." + id
  const el = document.createElement("div"); el.className = "fold"
  el.innerHTML = `<button class="fhead" aria-expanded="false" title="${tx("ed.html.antippen_auf_zu_lang")}"><span class="ft">${title}</span><span class="fsum"></span><i class="fdot"></i><span class="chev"></span></button><div class="fbody"></div>`
  const head = $(".fhead", el), body = $(".fbody", el), list = items.filter(Boolean)
  list.forEach((c) => body.appendChild(c))
  const isChg = opt.changed || (() => paths.length > 0 && changed(paths))
  const setOpen = (o, user) => {
    el.classList.toggle("open", o); head.setAttribute("aria-expanded", o)
    if (user) {
      FOLDS[key] = o
      if (o && isPhone()) $$("#panel .fold.open").forEach((f) => { if (f !== el) { f.classList.remove("open"); $(".fhead", f).setAttribute("aria-expanded", false); if (f._key) FOLDS[f._key] = false } })
      saveFolds()
    }
    if (o) requestAnimationFrame(() => $$(".segx", body).forEach((x) => x._place && x._place()))
  }
  el._key = key
  // Handy: beim Aufbau höchstens einen gemerkten Abschnitt öffnen
  const want = !!FOLDS[key] && (!isPhone() || !foldPhoneOpen)
  if (want && isPhone()) foldPhoneOpen = true
  setOpen(want)
  let lp = 0, longDone = false
  head.addEventListener("pointerdown", () => { longDone = false; clearTimeout(lp); lp = setTimeout(() => {
    if (!isChg()) return
    longDone = true; tick(14)
    if (opt.reset) opt.reset(); else edit((p) => paths.forEach((q) => set(p, q, clone(get(DEFAULT, q)))))
    renderPanel(); toast(tx("ed.fold.zurueckgesetzt", { v: title.charAt(0) + title.slice(1).toLowerCase() }), () => undo(-1))
  }, 650) })
  ;["pointerup", "pointerleave", "pointercancel"].forEach((t) => head.addEventListener(t, () => clearTimeout(lp)))
  head.addEventListener("click", () => { if (longDone) { longDone = false; return } tick(6); setOpen(!el.classList.contains("open"), true) })
  el._sync = () => { list.forEach((c) => c._sync && c._sync()); $(".fsum", el).textContent = sum ? sum() : ""; el.classList.toggle("chg", isChg()) }
  el._sync()
  return el
}
function sectionHead(t) { const el = document.createElement("div"); el.className = "shead px"; el.textContent = t; return el }
// 30.11. Regel (Arne): Regler, die gerade nichts bewirken, sind gesperrt – mit Hinweis, was fehlt, und Knopf zum Einschalten
function needs(ok, hint, onLabel, enable, items) {
  if (ok) return items
  const h = document.createElement("div"); h.className = "needhint"
  h.appendChild(note(hint)); h.appendChild(button(onLabel, () => { tick(8); enable(); syncDockOn(); renderPanel(); syncUI() }, "ghost"))
  const w = document.createElement("div"); w.className = "needoff"; w.setAttribute("aria-disabled", "true"); w.inert = true
  items.forEach((x) => x && w.appendChild(x))
  return [h, w]
}
function note(t) { const el = document.createElement("div"); el.className = "note"; el.innerHTML = t; return el }
function textCtl(label, path, toVal, fromVal) {
  const el = document.createElement("div")
  el.innerHTML = `<div class="label">${label}</div><textarea class="text sh fr" rows="2" spellcheck="false"></textarea>`
  const t = $("textarea", el)
  t.addEventListener("input", () => edit((p) => set(p, path, toVal(t.value)), { live: true }))
  t.addEventListener("change", commitHistory)
  t.addEventListener("keydown", (e) => e.stopPropagation())
  el._sync = () => { if (document.activeElement !== t) t.value = fromVal(get(S, path)) }
  el._sync(); return el
}

// =====================================================================
// MODULE · Dock + Panel
// =====================================================================
const IC = {
  quelle: '<rect x="2.75" y="3.75" width="14.5" height="12.5"/><path d="M3 14l4.5-4.5 3.5 3.5 2.5-2.5 3.5 3.5"/><circle cx="13" cy="7.5" r="1.2"/>',
  darst: '<g fill="currentColor" stroke="none"><circle cx="5" cy="5" r="1.4"/><circle cx="10" cy="5" r="1.4"/><circle cx="15" cy="5" r="1.4"/><circle cx="5" cy="10" r="1.4"/><circle cx="10" cy="10" r="1.4"/><circle cx="15" cy="10" r="1.4"/><circle cx="5" cy="15" r="1.4"/><circle cx="10" cy="15" r="1.4"/><circle cx="15" cy="15" r="1.4"/></g>',
  ersch: '<circle cx="10" cy="10" r="1.6"/><path d="M10 2.5v4M10 13.5v4M2.5 10h4M13.5 10h4"/>',
  pendel: '<path d="M10 2.5l3.2 10"/><circle cx="13.8" cy="14.6" r="2.4"/><path d="M4 15.5c1.5 1.4 3.4 2 5.2 1.8" stroke-dasharray="1.5 2.2"/>',
  wind: '<path d="M3 7h9a2.5 2.5 0 1 0-2.5-2.5M3 11h13M3 15h7a2.5 2.5 0 1 1-2.5 2.5"/>',
  wuchs: '<path d="M10 17.5V10.5"/><path d="M10 10.5C10 7.5 7.5 6 5 4"/><path d="M10 12.5c1.6-2.6 4-3.2 5.6-5.6"/><path d="M10 8.2c.9-1.8.7-3.6 0-5.7"/><circle cx="5" cy="4" r="1" fill="currentColor" stroke="none"/><circle cx="15.6" cy="6.9" r="1" fill="currentColor" stroke="none"/>',
  licht: '<circle cx="10" cy="10" r="6.75"/><path d="M10 3.25a6.75 6.75 0 0 0 0 13.5a3.6 6.75 0 0 1 0-13.5z" fill="currentColor" stroke="none"/><circle cx="7.2" cy="7" r="1" fill="currentColor" stroke="none" opacity=".0"/>',
  glow: '<circle cx="10" cy="10" r="3"/><path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M4.7 15.3l1.4-1.4M13.9 6.1l1.4-1.4" opacity=".7"/>',
  fell: '<path d="M4 17c1-4 0-8 1.2-12M8.5 17c.8-3.5 1-7 3-11M13 17c0-4 1.8-7.5 4-10.5M16.5 17c.2-2 1-3.6 2-4.6"/>',
  glitch: '<path d="M3 5.5h9M6.5 10h10.5M3 14.5h8"/>',
  scan: '<path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4"/><circle cx="10" cy="10" r="1.6"/>',
  touch: '<path d="M8.25 17.25v-7.5a1.5 1.5 0 0 1 3 0v3.25l3.1.55a1.7 1.7 0 0 1 1.4 1.95l-.35 1.75"/><path d="M5.3 9.4a4.5 4.5 0 1 1 8.9 0" opacity=".7"/>', // 27b
  buehne: '<path d="M3.5 13V4h13v9"/><path d="M2 13h16"/><ellipse cx="10" cy="15.6" rx="4.2" ry="1.1"/><path d="M7 4c0 2.2 1.3 3.6 3 3.6S13 6.2 13 4"/>',
  plus: '<rect x="3.5" y="11" width="13" height="5.5"/><path d="M5 8h10M6.5 5h7"/>',
  wuerfel: '<rect x="3.25" y="3.25" width="13.5" height="13.5" rx="2"/><g fill="currentColor" stroke="none"><circle cx="7" cy="7" r="1.2"/><circle cx="13" cy="13" r="1.2"/><circle cx="10" cy="10" r="1.2"/></g>',
}
const svgIcon = (k) => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`
// Rahmenformen fürs Scan-Panel: eigene SVG-Icons statt Unicode (gleich groß auf allen Geräten)
const FRAME_IC = {
  square: '<rect x="2.6" y="2.6" width="10.8" height="10.8"/>',
  circle: '<circle cx="8" cy="8" r="5.6"/>',
  hexagon: '<path d="M8 1.9l5.3 3.05v6.1L8 14.1l-5.3-3.05v-6.1z"/>',
  diamond: '<path d="M8 1.6L14.4 8 8 14.4 1.6 8z"/>',
}
const frameIcon = (k) => `<svg class="fic" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-label="${{ square: tx("ui.quadrat"), circle: tx("ui.kreis"), hexagon: tx("ui.sechseck"), diamond: tx("ui.raute") }[k]}">${FRAME_IC[k]}</svg>`
const NAMES = { sphere: tx("ui.kugel2"), cube: tx("ui.wuerfel"), torus: tx("ui.torus") }
// 25a: Wachstum – Startpunkte setzen (Tippen auf die Form), zufällig verteilen
// 26b: Neuronen-Gewitter + Licht – gemeinsamer Abschnitt für Geflecht und Netz
function growImpFold() {
  const G = S.grow, I = G.imp || {}
  return fold("gimp", tx("ui.impulse"), ["grow.imp", "grow.light"], () => (I.on ? tx("ed.gimp.gewitter", { v: pc(I.freq ?? 0.5) }) : tx("ui.aus")) + (G.light === false ? tx("ed.gimp.ohne_licht") : ""), [
    toggle(tx("ui.neuronen_gewitter"), "grow.imp.on", () => renderPanel()),
    ...(I.on ? [
      slider({ label: tx("ui.haeufigkeit"), path: "grow.imp.freq", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: tx("ui.tempo"), path: "grow.imp.speed", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: tx("ui.helligkeit"), path: "grow.imp.bright", min: 0.1, max: 1.5, step: 0.05, unit: "%" }),
      slider({ label: tx("ui.aufglimmen"), path: "grow.imp.flick", min: 0, max: 1, step: 0.05, unit: "%" }),
      colorCtl(tx("ui.farbe"), "grow.imp.color", { auto: true, colors: ["#ECE6DB", "signal", "#5FD4FF", "#3E9B5C", "#F2C230"] }),
    ] : []),
    toggle(tx("ed.gimp.licht_auf_den_straengen"), "grow.light"),
    note(tx("ed.gimp.lichtwellen_laufen_von_den")),
  ])
}
const GROW_ICN = () => ({
  reveal: ic('<path d="M3 14c0-4 2-7 5-8.5"/><path d="M8 5.5c1.8-.9 3.6-1 5-.5" opacity=".55"/><circle cx="13" cy="5" r="1.1" fill="currentColor" stroke="none"/>'),
  loop: ic('<path d="M13 8a5 5 0 1 1-1.5-3.6"/><path d="M11.8 1.8v2.8H9"/>'),
  static: ic('<path d="M3 14c0-4 2-7 5-8.5s3.6-1 5-.5"/><path d="M6 9.5c-1.3-.4-2.4-1.4-3-2.6M9.5 6.2c.2-1.3-.1-2.5-.9-3.6"/>'),
  tentacle: ic('<path d="M3 14c1.5-1 1-3 2.5-4.5S9 9 9.5 7s.5-3.5 2.5-4"/><path d="M7.5 10.5c1.5.2 3 1.4 3.5 3"/>'),
  bolt: ic('<path d="M9.5 1.8 5 8.5h3.6L6.2 14.2l5.6-7.3H8.2l1.3-5.1Z"/>'),
  vein: ic('<path d="M8 14.5V9.5L4.5 6 3 2.5M8 9.5l3.5-3.5L13 3M4.5 6 6 2M11.5 6 10 2.5M8 12l-2.5-1.5M8 11.5l2.8-1"/>'),
  net: ic('<path d="M3 4.5 8 2.5l5 2.5-1 5.5-4 3.5-4.5-3Z"/><path d="M8 2.5 7.5 8.2 13 5M7.5 8.2 3 4.5M7.5 8.2l4.5 2.3M7.5 8.2 8 14M7.5 8.2 3.5 10.5"/><circle cx="7.5" cy="8.2" r="1.3" fill="currentColor" stroke="none"/>'), // 26e
  storm: ic('<path d="M8.5 2 5.5 7h2.6L6.5 12"/><path d="M12.5 4.5l-1.8 3h1.6l-1 3" opacity=".6"/>'),
})
let growPick = false
function setGrowPick(on) {
  growPick = !!on
  ALL.setSeedPick(null)
  if (growPick && engine) engine.setSeedPick((sd) => {
    if (S.grow.seeds.length >= 12) return toast(tx("ui.hoechstens_12_startpunkte"))
    edit((p) => { p.grow.seeds = p.grow.seeds.concat([sd]); p.grow.on = true }); syncDockOn(); renderPanel()
  })
  document.body.classList.toggle("seedpick", growPick)
  if (mod === "wuchs") renderPanel()
}
// 26a3: Wachstum an, aber keine Startpunkte (z. B. nach „Löschen“ und Panel zu) → nicht still nichts tun, sondern drei zufällige setzen
function growEnsureSeeds() { if (engine && S.grow && S.grow.on && !(S.grow.seeds || []).length && !growPick) growRandom(3) }
function growRandom(k) {
  if (!engine) return
  const sd = engine.randomSeeds(Math.min(12, k))
  edit((p) => { p.grow.seeds = sd; p.grow.on = true }); syncDockOn(); if (mod === "wuchs") renderPanel()
}
const MODULES = {
  quelle: { title: tx("ui.quelle"), sub: tx("ed.x.woraus_die_wolke_entsteht"), keys: ["source", "form.fill", "form.extrusion", "form.relief", "form.edge", "form.back"],
    build: () => {
      const isText = S.source.type === "text", isFlat = S.source.type === "flat", isSvg = S.source.type === "svg" || isText || isFlat
      const out = [segCtl("", null, [["sphere", SHAPE_ICONS.sphere, tx("ui.kugel")], ["cube", SHAPE_ICONS.cube, tx("ui.wuerfel2")], ["torus", SHAPE_ICONS.torus, tx("ui.torus2")], ["flat", SHAPE_ICONS.flat, tx("ui.flache_form")], ["text", SHAPE_ICONS.text, tx("ui.text")], ["svg", SHAPE_ICONS.svg, "SVG"]], true, { get: srcVal, pick: pickSource })]
      if (isFlat) out.push(...flatSourceCtls(), note(tx("ed.x.flache_form_weich_und")))
      else if (isText) out.push(...textSourceCtls())
      else if (!isFlat) out.push(button(isSvg ? tx("ed.svg.tauschen") : tx("ed.svg.laden"), () => $("#fileIn").click(), "primary", true))
      out.push(segCtl(tx("ui.fuellung"), "form.fill", [["shell", ICN.fill.shell, tx("ui.huelle")], ["volume", ICN.fill.volume, tx("ui.volumen")]]))
      const deep = []
      if (isSvg && !isText && !isFlat) deep.push(segCtl(tx("ui.form_ist"), "source.mode", [["all", ICN.formIs.all, tx("ui.alles")], ["nowhite", ICN.formIs.nowhite, tx("ui.ohne_weiss")], ["invert", ICN.formIs.invert, tx("ui.umkehren")]], true))
      if (isSvg) deep.push(slider({ label: tx("ui.extrusion"), path: "form.extrusion", min: 0, max: 1.5, step: 0.05 }), slider({ label: tx("ui.hell_tiefe"), path: "form.relief", min: 0, max: 1.5, step: 0.05 }))
      else deep.push(note(tx("ed.x.extrusion_und_hell_tiefe")))
      out.push(fold("tiefe", tx("ui.tiefe2"), ["form.extrusion", "form.relief"], () => (isSvg ? tx("ed.tiefe.extrusion_helltiefe", { extrusion: pc(S.form.extrusion), relief: pc(S.form.relief) }) : tx("ui.nur_bei_svg_text")), deep))
      // 15a: Lesbarkeit eigener SVGs/Texte – Kontur schärfen, weniger von hinten durchscheinen lassen
      const svgForm = isSvg || (S.forms || []).some((f) => f.source && ["svg", "text", "flat"].includes(f.source.type))
      out.push(fold("lesbar", tx("ui.lesbarkeit"), ["form.edge", "form.back"], () => (svgForm ? tx("ed.lesbar.kontur_rueckseite", { v: pc(S.form.edge ?? 0), v2: pc(S.form.back ?? 0.2) }) : tx("ui.nur_bei_svg_text")), svgForm ? [
        slider({ label: tx("ui.kontur_betonen"), path: "form.edge", min: 0, max: 1, step: 0.05, unit: "%" }),
        ...(S.form.fill === "volume" ? [] : [slider({ label: tx("ui.rueckseite"), path: "form.back", min: 0, max: 0.4, step: 0.02, unit: "%" })]),
        note(S.form.fill === "volume" ? tx("ed.lesbar.kontur_betonen_zieht_partikel") : tx("ed.lesbar.kontur_betonen_legt_mehr")),
      ] : [note(tx("ed.lesbar.wirkt_bei_svg_und"))]))
      return out
    } },
  darst: { title: tx("ui.darstellung"), sub: tx("ed.x.wie_die_punkte_aussehen"), keys: ["form.color", "form.pointSize", "form.depth", "form.core", "form.fog", "form.particle", "form.face", "form.dust", "form.dustR"],
    build: () => [
      colorCtl(tx("ui.partikelfarbe"), "form.color", { auto: true, gradient: { on: () => S.form.grad.on, toggle: toggleGrad, off: () => edit((p) => (p.form.grad.on = false)) }, colors: ["#1A1816", "#ECE6DB", "#E8461E", "#2F7BD8"] }),
      ...(S.form.grad.on ? gradPartCtls() : []),
      slider({ label: tx("ui.partikelgroesse"), path: "form.pointSize", min: 0.4, max: 2.5, step: 0.05 }),
      // 30.11. (Arne): Dichte gilt je Ebene – andere Ebenen bleiben, wie sie sind
      fold("dichteRef", tx("ui.dichte2"), [], () => tx("ed.dichte.partikel", { v: densName(layerDensity(S.layer)), v2: (shares()[S.layer] || 0).toLocaleString(LOC) }), [
        segCtl("", null, [["normal", tx("ui.normal")], ["fein", tx("ui.fein")], ["max", tx("ui.sehr_fein")]], true, { get: () => layerDensity(S.layer), pick: (v) => { if (v === layerDensity(S.layer)) return; edit((p) => (p.layers[p.layer].density = v)); scheduleRebalance(60); toast(tx("ed.dichteL.gesetzt", { v: densName(v), n: (shares()[S.layer] || 0).toLocaleString(LOC) })); renderPanel() } }),
        note(tx("ed.dichteL.text") + (densCapped() ? tx("ed.dichteL.gedeckelt", { v: DENS_CAP().toLocaleString(LOC) }) : "") + (layerDensity(S.layer) !== "normal" ? tx("ed.dichte.am_schoensten_mit_form", { v: (smallDev() ? 12000 : 24000).toLocaleString(LOC) }) : "")),
      ]),
      shapePicker(),
      ...(["kugel", "plate"].includes(S.form.particle.shape) ? [note(S.form.particle.shape === "kugel" ? tx("ed.x.kugel_wirkt_ab_mittlerer") : tx("ed.x.plaettchen_liegen_flach_auf"))] : []),
      ...(S.form.particle.shape === "plate" ? needs(!!(S.light && S.light.enabled), tx("ed.needs.glitzer_licht"), tx("ui.licht_einschalten"), () => setP("light.enabled", true), [slider({ label: tx("ui.glitzer"), path: "form.particle.glitter", min: 0, max: 1, step: 0.05, unit: "%" })]) : []),
      slider({ label: tx("ui.staubhof"), path: "form.dust", min: 0, max: 1, step: 0.05, unit: "%" }),
      ...((S.form.dust || 0) > 0 ? [slider({ label: tx("ui.weite"), path: "form.dustR", min: 0, max: 1, step: 0.05, unit: "%" })] : []),
      ...(S.form.particle.shape === "custom" ? [button(S.form.particle.svg ? tx("ui.andere_form_laden") : tx("ed.x.eigene_form_laden_svg"), () => $("#shapeIn").click(), "ghost"), note(S.form.particle.svg ? tx("ed.x.form", { v: escX(S.form.particle.name || tx("ui.eigene")) }) + (customPrep && customPrep.nodes > 400 ? tx("ed.x.sehr_detailreich_das_svg") : "") : tx("ed.x.ein_einfaches_svg_icon"))] : []),
      fold("pform", tx("ui.partikelform"), ["form.particle.spin", "form.particle.follow", "form.particle.align"], () => tx("ed.pform.streuung", { v: { random: tx("ui.zufall"), wind: tx("ui.wind2"), x: tx("ui.achse_x"), y: tx("ui.achse_y"), z: tx("ui.achse_z") }[pAlign(S.form.particle)], spin: pc(S.form.particle.spin) }), [
        segCtl(tx("ui.ausrichtung"), null, [["random", ICN.align.random, tx("ed.pform.zufall_jede_form_anders")], ["wind", ICN.align.wind, tx("ed.pform.wind_folgt_der_bewegung")], ["x", ICN.align.x, tx("ed.pform.achse_x_liegt_quer")], ["y", ICN.align.y, tx("ed.pform.achse_y_steht_hoch")], ["z", ICN.align.z, tx("ed.pform.achse_z_zeigt_in")]], true,
          { get: () => pAlign(S.form.particle), pick: (v) => { edit((p) => { p.form.particle.align = v; p.form.particle.follow = v === "wind" }); renderPanel() } }),
        slider({ label: pAlign(S.form.particle) === "random" ? tx("ed.pform.drehung_gleich_zufaellig") : tx("ui.streuung"), path: "form.particle.spin", min: 0, max: 1, step: 0.05, unit: "%" }),
        ...(pAlign(S.form.particle) === "z" ? [note(tx("ed.pform.z_zeigt_in_die"))] : []),
      ]),
      faceFold(),
      wireFold(), // 27b
      fold("vol", tx("ui.volumen2"), ["form.depth", "form.core", "form.fog"], () => tx("ed.vol.tiefe_nebel", { depth: pc(S.form.depth), v: Math.abs(S.form.core) < 0.001 ? tx("ui.kern_rand_0") : (S.form.core > 0 ? tx("ed.vol.kern") : tx("ed.vol.rand")) + pc(Math.abs(S.form.core)), fog: pc(S.form.fog) }), [
        slider({ label: tx("ui.tiefe"), path: "form.depth", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.kern_rand"), path: "form.core", min: -1, max: 1, step: 0.05, parse: (n) => Math.round(n / 5) * 0.05, fmt: (v) => (Math.abs(v) < 0.001 ? "0" : (v > 0 ? tx("ed.vol.kern") : tx("ed.vol.rand")) + Math.round(Math.abs(v) * 100)) }),
        slider({ label: tx("ui.tiefennebel"), path: "form.fog", min: 0, max: 1, step: 0.05, unit: "%" }),
        note(tx("ed.vol.tiefe_hinten_kleiner_und")),
      ]),
      note(tx("ed.x.auto_farbe_folgt_hell")),
    ] },
  wuchs: { title: tx("ui.wachstum"), sub: tx("ed.x.tentakel_geflecht_blitze_aus"), keys: ["grow"],
    build: () => {
      const G = S.grow, n = G.seeds.length, out = []
      if (!G.on) out.push(note(tx("ed.x.wachstum_ist_aus_schalter")))
      const row = document.createElement("div"); row.className = "growBtns"
      row.append(button(growPick ? tx("ui.fertig") : tx("ui.punkte"), () => setGrowPick(!growPick), growPick ? "primary" : "ghost"), button(tx("ui.zufaellig"), () => growRandom(Math.max(3, n || 5)), "ghost"), button(tx("ui.loeschen2"), () => { edit((p) => (p.grow.seeds = [])); setGrowPick(true); renderPanel(); toast(tx("ed.x.startpunkte_geloescht_tippe_auf")) }, "ghost"))
      out.push(row)
      out.push(note(growPick ? tx("ed.x.tippe_auf_die_form") : `${n ? n + tx("ed.x.startpunkt") + (n > 1 ? "e" : "") : tx("ui.noch_keine_startpunkte")} · ${G.kind === "bolt" ? tx("ed.x.von_hier_schlagen_die") : G.kind === "vein" ? tx("ed.x.von_hier_waechst_das") : tx("ed.x.die_aeste_wachsen_von")}`))
      const bolt = G.kind === "bolt"
      out.splice(0, 0, segCtl(tx("ui.art"), null, [...(G.kind === "tentacle" ? [["tentacle", GROW_ICN().tentacle, tx("ed.x.tentakel_alt_wird_nach")]] : []), ["vein", GROW_ICN().vein, tx("ed.x.geflecht_fuellt_die_form")], ["net", GROW_ICN().net, tx("ed.x.netz_geschlossene_maschen_knoten")], ["bolt", GROW_ICN().bolt, tx("ed.x.blitz_zackig_flackert")]], true, /* 26a3: Tentakel bis nach der Beta ausgeblendet */ { get: () => G.kind || "tentacle", pick: (v) => edit((p) => { p.grow.kind = v; if (v === "bolt" && p.grow.mode === "reveal") p.grow.mode = "loop"; if (v === "vein" && p.grow.mode === "loop") p.grow.mode = "reveal" }) }))
      if (G.kind === "net") { // 26e
        out.push(segCtl(tx("ui.ablauf"), "grow.mode", [["reveal", GROW_ICN().reveal, tx("ui.waechst_einmal")], ["loop", GROW_ICN().loop, tx("ed.x.waechst_und_zieht_sich")], ["static", GROW_ICN().static, tx("ui.steht_ausgewachsen")]], true))
        out.push(slider({ label: tx("ui.dichte"), path: "grow.nDens", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.maschen"), path: "grow.nMesh", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.knoten"), path: "grow.nWeb", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.dicke"), path: "grow.thick", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(toggle(tx("ed.x.nur_netz_partikel_aus"), "grow.hidePts"))
        out.push(growImpFold()) // 26b
        out.push(fold("gform", tx("ui.farbe_bewegung"), ["grow.sway", "grow.speed", "grow.color", "grow.opacity"], () => tx("ed.gform.tempo_wabern", { speed: pc(G.speed), sway: pc(G.sway) }), [
          slider({ label: tx("ui.tempo"), path: "grow.speed", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.wabern"), path: "grow.sway", min: 0, max: 1, step: 0.05, unit: "%" }),
          colorCtl(tx("ui.farbe"), "grow.color", { auto: true, colors: ["signal", "#ECE6DB", "#1A1816", "#2F7BD8", "#F2C230"] }),
          slider({ label: tx("ui.deckkraft"), path: "grow.opacity", min: 0.1, max: 1, step: 0.05, unit: "%" }),
        ]))
        out.push(note(tx("ed.x.knoten_verteilen_sich_gleichmaessig")))
        out.push(button(tx("ui.wachsen_abspielen"), () => ALL.growReplay(), "ghost"))
        return out
      }
      if (G.kind === "vein") {
        out.push(segCtl(tx("ui.ablauf"), "grow.mode", [["reveal", GROW_ICN().reveal, tx("ui.waechst_einmal")], ["loop", GROW_ICN().loop, tx("ed.x.waechst_und_zieht_sich")], ["static", GROW_ICN().static, tx("ui.steht_ausgewachsen")]], true))
        out.push(slider({ label: tx("ui.dichte"), path: "grow.vDens", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.feinheit"), path: "grow.vFine", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.reichweite"), path: "grow.vReach", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.ueberstand"), path: "grow.vSpill", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.dicke"), path: "grow.thick", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(toggle(tx("ed.x.nur_geflecht_partikel_aus"), "grow.hidePts"))
        out.push(growImpFold()) // 26b
        { const st = engine && engine.growStat; if (st && st.capped) out.push(note(tx("ed.x.rechengrenze_erreicht_mehr_dichte"))) } // 26a2
        out.push(fold("gform", tx("ui.farbe_bewegung"), ["grow.sway", "grow.speed", "grow.color", "grow.opacity"], () => tx("ed.gform.tempo_wabern", { speed: pc(G.speed), sway: pc(G.sway) }), [
          slider({ label: tx("ui.tempo"), path: "grow.speed", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.wabern"), path: "grow.sway", min: 0, max: 1, step: 0.05, unit: "%" }),
          colorCtl(tx("ui.farbe"), "grow.color", { auto: true, colors: ["signal", "#ECE6DB", "#1A1816", "#2F7BD8", "#F2C230"] }),
          slider({ label: tx("ui.deckkraft"), path: "grow.opacity", min: 0.1, max: 1, step: 0.05, unit: "%" }),
        ]))
        out.push(note(tx("ed.x.startpunkte_sind_die_wurzeln")))
        out.push(button(tx("ui.wachsen_abspielen"), () => ALL.growReplay(), "ghost"))
        return out
      }
      if (bolt) {
        out.push(segCtl(tx("ui.ablauf"), null, [["loop", GROW_ICN().storm, tx("ed.x.gewitter_schlaegt_immer_wieder")], ["static", GROW_ICN().static, tx("ed.x.steht_ein_blitz_eingefroren")]], true, { get: () => (G.mode === "static" ? "static" : "loop"), pick: (v) => edit((p) => (p.grow.mode = v)) }))
        out.push(segCtl(tx("ui.ziel"), "grow.target", [["out", ic('<circle cx="8" cy="8" r="2.2"/><path d="M8 5.8V1.5M10 6.5l3-3M10.2 8h4.3M6 6.5l-3-3"/>'), tx("ed.x.nach_aussen_vom_punkt")], ["inside", ic('<circle cx="8" cy="8" r="6"/><path d="M4.5 6.5l2 1.2-1 1.8 2.4.6 1-2 2.6 1.4"/>'), tx("ed.x.in_die_form_kriecht")], ["link", ic('<circle cx="3.5" cy="11.5" r="1.6"/><circle cx="12.5" cy="4.5" r="1.6"/><path d="M5 10.2l2-2.4 1.6 1.2 2.6-3.6"/>'), tx("ed.x.punkt_zu_punkt_von")]] /* 26d: Icons statt Wörter (passten nicht) */, true))
        out.push(slider({ label: tx("ui.laenge"), path: "grow.length", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.zacken"), path: "grow.jag", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.verzweigung"), path: "grow.branch", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: tx("ui.blitze_je_punkt"), path: "grow.strands", min: 1, max: 8, step: 1, fmt: (v) => String(Math.round(v)) }))
        out.push(slider({ label: tx("ui.dicke"), path: "grow.thick", min: 0, max: 1, step: 0.05, unit: "%" }))
        if (G.mode === "static") out.push(button(tx("ui.neuer_blitz"), () => edit((p) => (p.grow.boltSeed = (p.grow.boltSeed || 0) + 1)), "ghost"))
        else out.push(slider({ label: tx("ui.haeufigkeit"), path: "grow.freq", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(colorCtl(tx("ui.farbe"), "grow.color", { auto: true, colors: ["signal", "#ECE6DB", "#BFE3FF", "#2F7BD8", "#F2C230"] }))
        out.push(note(tx("ed.x.am_staerksten_mit_glow")))
        return out
      }
      out.push(segCtl(tx("ui.ablauf"), "grow.mode", [["reveal", GROW_ICN().reveal, tx("ui.waechst_einmal")], ["loop", GROW_ICN().loop, tx("ed.x.waechst_und_zieht_sich")], ["static", GROW_ICN().static, tx("ui.steht_ausgewachsen")]], true))
      out.push(slider({ label: tx("ui.laenge"), path: "grow.length", min: 0, max: 1, step: 0.05, unit: "%" }))
      out.push(slider({ label: tx("ui.verzweigung"), path: "grow.branch", min: 0, max: 1, step: 0.05, unit: "%" }))
      out.push(slider({ label: tx("ui.straenge_je_punkt"), path: "grow.strands", min: 1, max: 8, step: 1, fmt: (v) => String(Math.round(v)) }))
      out.push(slider({ label: tx("ui.dicke"), path: "grow.thick", min: 0, max: 1, step: 0.05, unit: "%" }))
      out.push(fold("gform", tx("ui.form_bewegung"), ["grow.curl", "grow.sway", "grow.speed", "grow.color", "grow.opacity"], () => tx("ed.gform.kruemmung_wabern", { curl: pc(G.curl), sway: pc(G.sway) }), [
        slider({ label: tx("ui.kruemmung"), path: "grow.curl", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.wabern"), path: "grow.sway", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.tempo"), path: "grow.speed", min: 0, max: 1, step: 0.05, unit: "%" }),
        colorCtl(tx("ui.farbe"), "grow.color", { auto: true, colors: ["signal", "#ECE6DB", "#1A1816", "#2F7BD8", "#F2C230"] }),
        slider({ label: tx("ui.deckkraft"), path: "grow.opacity", min: 0.1, max: 1, step: 0.05, unit: "%" }),
        note(tx("ed.gform.auto_farbe_der_partikel")),
      ]))
      out.push(button(tx("ui.wachsen_abspielen"), () => ALL.growReplay(), "ghost"))
      return out
    } },
  licht: { title: tx("ui.licht"), sub: tx("ed.x.raumfest_gilt_fuer_alle"), keys: ["light"],
    build: () => {
      const out = []
      
      out.push(lightBall())
      out.push(slider({ label: tx("ui.schatten"), path: "light.depth", min: 0, max: 1, step: 0.05, unit: "%" }))
      out.push(slider({ label: tx("ui.haerte"), path: "light.hard", min: 0, max: 1, step: 0.05, unit: "%" }))
      const lfx = [
        colorCtl(tx("ui.lichtfarbe"), "light.color", { auto: true, colors: ["#FFE2B0", "#9FD2FF", "#E8461E", "signal"] }),
        toggle(tx("ui.gegenlicht"), "light.back"),
        note(tx("ed.x.auto_keine_toenung_nur")),
      ]
      if (mod === "licht") out.push(fold("lfarbe", tx("ui.farbe_richtung"), ["light.color", "light.back"], () => (S.light.color === "auto" ? tx("ui.neutral") : tx("ui.getoent")) + (S.light.back ? tx("ed.lfarbe.gegenlicht") : ""), lfx)); else out.push(...lfx) // 27a: in der Bühne keine Klappe in der Klappe
      out.push(note(toFlat(S).glowMode === "light" ? tx("ed.x.dunkler_grund_die_schattenseite") : tx("ed.x.heller_grund_wie_mit")))
      out.push(note(tx("ed.x.das_licht_steht_im")))
      return out
    } },
  glow: { title: tx("ui.glow"), sub: tx("ed.x.leuchten_auf_dunkel_hof"), keys: ["glow"],
    build: () => {
      const out = []
      if (!S.glow.enabled) out.push(note(tx("ed.x.glow_ist_aus_schalter")))
      // 14e: Leuchten auf hellem Grund – vier Varianten (gilt auch für den Funkenhof)
      const lightCtl = () => {
        const dark = toFlat(S).glowMode === "light"
        const el = segCtl(tx("ui.auf_hellem_grund"), "glow.light", [["auto", ICN.gblend.auto, tx("ed.lightCtl.auto_weicher_hof_in")], ["glut", ICN.glight.glut, tx("ed.lightCtl.glut_kern_dunkler_satter")], ["russ", ICN.glight.russ, tx("ed.lightCtl.russ_dunkle_funken_und")], ["rauch", ICN.glight.rauch, tx("ed.lightCtl.rauch_der_grund_dunkelt")]], true)
        if (dark) el.style.opacity = ".45"
        return [el, ...(dark ? [note(tx("ed.lightCtl.gilt_nur_auf_hellem"))] : S.glow.light && S.glow.light !== "auto" ? [note(tx("ed.lightCtl.liegt_unter_der_form"))] : [])]
      }
      if (!S.glow.enabled && S.wind.enabled && (S.wind.spark || 0) > 0) out.push(...lightCtl())
      if (S.glow.enabled) out.push(
        slider({ label: tx("ui.aussen"), path: "glow.outer", min: 0, max: 1, step: 0.05, unit: "%" }),
        toggle(tx("ui.farbe_wie_partikel"), "glow.like", () => renderPanel()),
        ...(S.glow.like ? [note(tx("ed.x.der_glow_nimmt_die"))] : [colorCtl(tx("ui.farbe"), "glow.color", { auto: true, colors: ["signal", "#ECE6DB", "#1A1816", "#2F7BD8", "#F2C230"] })]),
        slider({ label: tx("ui.radius"), path: "glow.radius", min: 0, max: 1, step: 0.05, unit: "%" }),
        ...lightCtl(),
        fold("beam", tx("ui.strahlen"), ["glow.beam"], () => (S.glow.beam && S.glow.beam.on ? `${beamKind() === "glint" ? tx("ui.funkeln") : S.glow.beam.both ? tx("ui.streifen") : tx("ui.strahl")} · ${beamKind() === "glint" ? tx("ui.groesse") : tx("ui.laenge")} ${pc(S.glow.beam.length)}` : tx("ui.aus")), [
          toggle(tx("ui.lichtstrahlen"), "glow.beam.on", () => renderPanel()),
          ...(S.glow.beam && S.glow.beam.on ? [
            segCtl(tx("ui.art"), null, [["one", tx("ui.strahl"), tx("ed.beam.strahl_zieht_in_eine")], ["both", tx("ui.streifen"), tx("ed.beam.streifen_nach_beiden_seiten")], ["glint", tx("ui.funkeln"), tx("ed.beam.funkeln_kurze_harte_sterne")]], true, { get: beamKind, pick: (v) => edit((p) => { p.glow.beam.kind = v; p.glow.beam.both = v === "both" }), })
            , ...(beamKind() === "glint" ? [
              slider({ label: tx("ui.groesse"), path: "glow.beam.length", min: 0, max: 1, step: 0.05, unit: "%" }),
              slider({ label: tx("ui.staerke"), path: "glow.beam.amount", min: 0, max: 1, step: 0.05, unit: "%" }),
              slider({ label: tx("ui.menge"), path: "glow.beam.glints", min: 0, max: 1, step: 0.05, unit: "%" }),
              segCtl(tx("ui.zacken"), "glow.beam.arms", [[4, "4"], [6, "6"], [8, "8"]], true),
              // 26c: Farbe der Sterne – Glow · Partikel · eigene; der Kern bleibt hell
              segCtl(tx("ui.farbe"), null, [["glow", tx("ui.glow2")], ["particle", tx("ui.partikel")], ["own", tx("ui.eigene2")]], true, { get: () => { const m = (S.glow.beam && S.glow.beam.gcol) || "glow"; return ["glow", "particle"].includes(m) ? m : "own" }, pick: (v) => { setP("glow.beam.gcol", v === "own" ? "#5FD4FF" : v); renderPanel() } }),
              ...(!["glow", "particle", undefined].includes(S.glow.beam && S.glow.beam.gcol) ? [colorCtl("", "glow.beam.gcol", { colors: ["signal", "#5FD4FF", "#F2C230", "#3E9B5C", "#8E5BD6", "#ECE6DB"] })] : []),
              slider({ label: tx("ui.drehung"), path: "glow.beam.rot", min: 0, max: 90, step: 5, unit: "°" }),
              note(["plate", "kugel"].includes(S.form.particle.shape) ? (S.light.enabled ? tx("ed.beam.es_funkeln_genau_die") : tx("ed.beam.mit_licht_an_funkeln")) : tx("ed.beam.am_schoensten_mit_plaettchen")),
            ] : [
            slider({ label: tx("ui.laenge"), path: "glow.beam.length", min: 0, max: 1, step: 0.05, unit: "%" }),
            slider({ label: tx("ui.staerke"), path: "glow.beam.amount", min: 0, max: 1, step: 0.05, unit: "%" }),
            toggle(tx("ui.folgt_dem_licht"), "glow.beam.follow", () => renderPanel()),
            ...(S.glow.beam.follow !== false && S.light.enabled ? [note(tx("ed.beam.die_strahlen_laufen_von"))] : []),
            ...(S.glow.beam.follow === false || !S.light.enabled ? [slider({ label: tx("ui.richtung"), path: "glow.beam.angle", min: 0, max: 360, step: 5, unit: "°" })] : [])]),
          ] : [note(tx("ed.beam.der_schein_wird_in"))]),
        ]),
        fold("fein", tx("ui.feinheiten"), ["glow.inner", "glow.curve", "glow.blend"], () => tx("ed.fein.innen", { inner: pc(S.glow.inner), v: { classic: tx("ui.klassisch").toLowerCase(), capped: tx("ui.gedeckelt").toLowerCase(), haze: tx("ui.hof") }[S.glow.curve] || "", v2: { auto: tx("ui.auto"), add: tx("ui.additiv"), screen: tx("ui.screen"), normal: tx("ui.normal") }[S.glow.blend] || "" }), [
          slider({ label: tx("ui.innen_dichte_leuchtet"), path: "glow.inner", min: 0, max: 1, step: 0.05, unit: "%" }),
          segCtl(tx("ui.kurve"), "glow.curve", [["classic", ICN.curve.classic, tx("ui.klassisch")], ["capped", ICN.curve.capped, tx("ui.gedeckelt")], ["haze", ICN.curve.haze, tx("ui.hof")]], true),
          segCtl(tx("ui.ueberblendung"), "glow.blend", [["auto", ICN.gblend.auto, tx("ui.auto")], ["add", ICN.gblend.add, tx("ui.additiv")], ["screen", ICN.gblend.screen, tx("ui.screen")], ["normal", ICN.gblend.normal, tx("ui.normal")]], true),
        ]),
      )
      if (S.glow.enabled && S.fur.enabled) out.push(note(tx("ed.x.lichtpuls_und_lichtfarbe_des")))
      if (S.glow.enabled) out.push(note((toFlat(S).glowMode === "light" ? tx("ed.x.dunkler_grund_der_glow") : tx("ed.x.heller_grund_der_glow")) + (S.fur.enabled ? "" : tx("ed.x.fell_licht_puls_lichtfarbe"))))
      return out
    } },
  fell: { title: tx("ui.fell"), sub: tx("ed.x.haare_wachsen_aus_den"), keys: ["fur"],
    build: () => {
      const on = S.fur.enabled, out = []
      if (!on) { out.push(note(tx("ed.x.fell_gras_oder_haar"))); return out }
      if (S.paint && S.paint.furOnly) out.push(note(tx("ed.x.das_fell_waechst_nur")))
      const gl = (v) => (Math.abs(v) < 0.001 ? tx("ed.gl.beidseitig") : v > 0.999 ? tx("ui.nach_aussen") : v < -0.999 ? tx("ui.nach_innen") : (v > 0 ? tx("ed.gl.aussen") : tx("ed.gl.innen")) + Math.round(((Math.abs(v) + 1) / 2) * 100) + " %")
      out.push(
        segCtl(tx("ui.wuchs"), "fur.mode", [["fur", ICN.grow.fur, tx("ui.fell2")], ["grass", ICN.grow.grass, tx("ui.gras")], ["hair", ICN.grow.hair, tx("ui.haar")]], false, { get: () => S.fur.mode, pick: (v) => { setP("fur.mode", v); renderPanel() } }),
        slider({ label: tx("ui.laenge"), path: "fur.length", min: 0.05, max: 2, step: 0.05 }),
        slider({ label: tx("ui.anteil_mit_haar"), path: "fur.share", min: 0, max: 1, step: 0.05, unit: "%" }),
        fold("wuchs", tx("ui.wuchs2"), ["fur.grow", "fur.stiffness", "fur.points"], () => (S.fur.mode === "fur" ? gl(S.fur.grow) + " · " : "") + `steif ${pc(S.fur.stiffness)}${S.fur.points ? "" : tx("ed.wuchs.ohne_punkte")}`, [
          ...(S.fur.mode === "fur" ? [slider({ label: tx("ui.wuchsrichtung"), path: "fur.grow", min: -1, max: 1, step: 0.05, typed: false, fmt: gl })] : []),
          slider({ label: tx("ui.steifigkeit"), path: "fur.stiffness", min: 0, max: 1, step: 0.05, unit: "%" }),
          toggle(tx("ui.punkte_zeigen"), "fur.points"),
        ]),
        fold("laengen", tx("ui.laengen"), ["fur.variance", "fur.outliers", "fur.tufts"], () => tx("ed.laengen.varianz_bueschel", { variance: pc(S.fur.variance), tufts: pc(S.fur.tufts) }), [
          slider({ label: tx("ui.varianz"), path: "fur.variance", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.ausreisser"), path: "fur.outliers", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.bueschel"), path: "fur.tufts", min: 0, max: 1, step: 0.05, unit: "%" }),
        ]),
        fold("strich", tx("ui.strich_bewegung"), ["fur.wave", "fur.waber", "fur.thickness", "fur.taper"], () => tx("ed.strich.dicke_wabern", { v: (+S.fur.thickness).toFixed(1).replace(".", DEC), waber: pc(S.fur.waber) }), [
          slider({ label: tx("ui.welligkeit"), path: "fur.wave", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.wabern"), path: "fur.waber", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.dicke"), path: "fur.thickness", min: 0.2, max: 6, step: 0.1 }),
          slider({ label: tx("ed.strich.verjuengung_gleich_spitz"), path: "fur.taper", min: 0, max: 1, step: 0.05, unit: "%" }),
          ...needs(S.wind.enabled, tx("ed.needs.windfang_wind"), tx("ui.wind_einschalten"), () => setP("wind.enabled", true), [slider({ label: tx("ui.windfang"), path: "fur.catch", min: 0, max: 1, step: 0.05, unit: "%" })]),
        ]),
        // 17c: Fell-Licht wohnt jetzt hier (Puls + eigene Lichtfarbe); Glow selbst bleibt global
        fold("furlight", tx("ui.fell_licht"), ["fur.light", "glow.furGrad", "glow.pulse", "glow.reach", "glow.pulseSpeed", "glow.pulseLength", "glow.pulseCount", "glow.pulseRandom"], () => (S.glow.pulse > 0 ? tx("ed.furlight.puls", { pulse: pc(S.glow.pulse) }) : tx("ui.kein_puls")) + (S.fur.light && S.fur.light !== "auto" ? tx("ed.furlight.eigene_farbe") : ""), [
          colorCtl(tx("ui.lichtfarbe"), "fur.light", { auto: true, colors: ["signal", "#ECE6DB", "#2F7BD8", "#F2C230", "#3E9B5C", "#8E5BD6", "#E85FA0"] }),
          slider({ label: tx("ui.lichtpuls"), path: "glow.pulse", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.puls_reichweite"), path: "glow.reach", min: 0.1, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.tempo"), path: "glow.pulseSpeed", min: 0.05, max: 2, step: 0.05 }),
          slider({ label: tx("ui.laenge"), path: "glow.pulseLength", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.wellen_je_haar"), path: "glow.pulseCount", min: 1, max: 5, step: 1 }),
          slider({ label: tx("ui.zufall"), path: "glow.pulseRandom", min: 0, max: 1, step: 0.05, unit: "%" }),
          ...(S.glow.enabled ? [slider({ label: tx("ed.furlight.schein_spitze_wurzel"), path: "glow.furGrad", min: -1, max: 1, step: 0.05, parse: (n) => Math.round(n / 5) * 0.05, fmt: (v) => (Math.abs(v) < 0.001 ? tx("ui.gleich") : (v > 0 ? tx("ed.furlight.wurzel") : tx("ed.furlight.spitze")) + Math.round(Math.abs(v) * 100)) })] : []),
          note(tx("ed.furlight.lichtfarbe_auto_farbe_des")),
        ]),
        note(tx("ed.x.drehen_laesst_die_spitzen")),
      )
      return out
    } },
  // 12b: „Bewegung“ heißt jetzt „Animation“ – oben das Tempo der Ebene und was man ständig anfasst, Auftritt und Verhalten zum Aufklappen
  pendel: { title: tx("ui.animation"), sub: tx("ui.tempo_eigendrehung_auftritt"), keys: ["motion"],
    build: () => {
      const I = { cloud: tx("ui.wolke"), grow: tx("ui.wachsen"), swirl: tx("ui.einwirbeln"), scan: tx("ui.scanlinie") }
      const tempo = slider({ label: tx("ui.tempo_dieser_ebene"), path: `layers.${S.layer}.motion`, min: 0.05, max: 2, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) })
      tempo.title = tx("ed.x.wirkt_auf_wind_boeen")
      return [
        tempo,
        slider({ label: tx("ui.wabern"), path: "motion.drift", min: 0, max: 1, step: 0.05, unit: "%" }),
        fold("eigen", tx("ui.eigendrehung"), ["motion.spin", "motion.settle", "motion.returnHome", "motion.homeDelay", "motion.direction"], () => tx("ed.eigen.auslaufen_s", { v: S.motion.spin > 0 ? tx("ed.eigen.dauer") + pc(S.motion.spin) + " %" : tx("ui.keine_dauerdrehung"), v2: String(S.motion.settle).replace(".", DEC), v3: S.motion.returnHome ? tx("ed.eigen.heimkehr") + String(S.motion.homeDelay).replace(".", DEC) + " s" : tx("ui.keine_heimkehr"), v4: (+S.motion.direction < 0 ? tx("ui.links") : tx("ui.rechts")).toLowerCase() }), [
          slider({ label: tx("ui.dauerdrehung"), path: "motion.spin", min: 0, max: 1, step: 0.05, unit: "%" }),
          segCtl(tx("ui.drehrichtung"), "motion.direction", [["-1", ICN.dir.left, tx("ui.links")], ["1", ICN.dir.right, tx("ui.rechts")]]),
          slider({ label: tx("ui.auslaufen"), path: "motion.settle", min: 1, max: 10, step: 0.5, unit: "s" }),
          toggle(tx("ui.heimkehren"), "motion.returnHome"),
          slider({ label: tx("ui.heimkehr_nach"), path: "motion.homeDelay", min: 1, max: 15, step: 0.5, unit: "s" }),
          note(tx("ed.eigen.die_form_dreht_sich")),
        ]),
        fold("auftritt", tx("ui.auftritt"), ["motion.introStyle", "motion.intro"], () => `${I[S.motion.introStyle || "cloud"]} · ${S.motion.intro ? tx("ui.beim_laden") : tx("ui.nur_per_knopf")}`, [
          segCtl("", "motion.introStyle", [["cloud", INTRO_ICN.cloud, tx("ed.auftritt.wolke_fliegt_zusammen")], ["grow", INTRO_ICN.grow, tx("ed.auftritt.wachsen_aus_dem_boden")], ["swirl", INTRO_ICN.swirl, tx("ui.einwirbeln_spirale")], ["scan", INTRO_ICN.scan, tx("ed.auftritt.scanlinie_zeile_fuer_zeile")]], true,
            { get: () => S.motion.introStyle || "cloud", pick: (v) => { edit((p) => (p.motion.introStyle = v)); setTimeout(() => ALL.intro(), 40) } }),
          toggle(tx("ui.beim_laden_abspielen"), "motion.intro"),
          button(tx("ui.auftritt_abspielen"), () => ALL.intro(), "ghost"),
          note(tx("ed.auftritt.wer_am_system_bewegung")),
        ]),
      ]
    } },
  wind: { title: tx("ui.wind"), sub: tx("ed.x.richtung_auf_der_buehne"), keys: ["wind"],
    build: () => [
      slider({ label: tx("ui.staerke"), path: "wind.strength", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: tx("ui.boeen"), path: "wind.gust", min: 0, max: 1, step: 0.05, unit: "%" }),
      toggle(tx("ui.wind_sichtbar"), "wind.show", () => { renderPanel(); toast(S.wind.show ? tx("ed.x.wind_sichtbar_partikel_loesen") : tx("ed.x.wind_unsichtbar_wirkt_nur")) }),
      ...(S.wind.show !== false ? [slider({ label: tx("ui.trails"), path: "wind.trails", min: 0, max: 1, step: 0.05, unit: "%" })] : [note(tx("ed.x.unsichtbar_nichts_loest_sich"))]),
      guideRow(),
      fold("stroem", tx("ui.stroemung3"), ["wind.turbulence", "wind.swirl", "wind.flow", "wind.tilt"], () => tx("ed.stroem.turbulenz_umstroemen", { turbulence: pc(S.wind.turbulence), flow: pc(S.wind.flow), v: S.wind.tilt ? ` · ${S.wind.tilt > 0 ? "+" : ""}${S.wind.tilt}°` : "" }), [
        slider({ label: tx("ui.turbulenz"), path: "wind.turbulence", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.wirbelgroesse"), path: "wind.swirl", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.umstroemen"), path: "wind.flow", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.neigung"), path: "wind.tilt", min: -80, max: 80, step: 5, unit: "°", fmt: (v) => (v === 0 ? "0" : (v > 0 ? "+" : "") + v) }),
        note(tx("ed.stroem.turbulenz_wirbel_im_raum")),
      ]),
      fold("wirbel", tx("ui.wirbelpunkte"), ["wind.vortices"], () => { const n = (S.wind.vortices || []).length; return n ? tx("ed.wirbel.gesetzt", { n: n }) : tx("ui.keine") }, vortexCtls().slice(1)),
      fold("funken", tx("ui.funkenflug"), ["wind.sparkColor", "wind.spark", "wind.sparkLife", "wind.sparkCool", "wind.sparkGrad"], () => (S.wind.spark > 0 ? tx("ed.funken.gluehen_dauer", { spark: pc(S.wind.spark), sparkLife: pc(S.wind.sparkLife), v: S.wind.sparkGrad.on ? tx("ed.funken.verlauf") : "" }) : tx("ui.aus")), [
        colorCtl(tx("ui.funkenfarbe"), "wind.sparkColor", { auto: true, colors: ["signal", "#F2C230", "#ECE6DB", "#5FD4FF"], gradient: { on: () => !!S.wind.sparkGrad.on, toggle: () => { tick(8); edit((p) => (p.wind.sparkGrad.on = !p.wind.sparkGrad.on)); renderPanel() }, off: () => edit((p) => (p.wind.sparkGrad.on = false)) } }),
        ...(S.wind.sparkGrad.on ? [gradCtl(tx("ui.glut_verlauf"), { get: () => sparkStops(S.wind), set: (st, live) => edit((p) => (p.wind.sparkGrad.stops = st.map((x) => ({ p: x.p, c: x.c }))), { live }), colors: ["#FFF4D6", "#F2C230", "#E8461E", "#3A1A0E", "#5FD4FF", "#8FA6FF", "#ECE6DB", "#1A1816"] }),
          note(tx("ed.funken.links_gerade_abgeloest_rechts"))] : []),
        slider({ label: tx("ui.gluehen"), path: "wind.spark", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.gluehdauer"), path: "wind.sparkLife", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.abkuehlen"), path: "wind.sparkCool", min: 0, max: 1, step: 0.05, unit: "%" }),
        note(tx("ed.funken.abgeloeste_partikel_gluehen_auf")),
      ]),
      note(tx("ed.x.auf_der_buehne_griff")),
    ] },
  // 27b: Berührung als eigene Kachel – Auslöser an einer Stelle (gleicher Zustand wie Glitch-/Scan-Kachel und Vorschau-Chips)
  touch: { title: tx("ui.beruehrung"), sub: tx("ed.x.was_beim_antippen_und"), keys: ["interaction.touch", "interaction.bolt", "interaction.ember", "interaction.storm"],
    build: () => {
      const look = document.createElement("div"); look.className = "vbtns"
      look.append(button(tx("ui.glitch_aussehen"), () => { mod = "glitch"; renderPanel(true) }), button(tx("ui.scan_aussehen"), () => { mod = "scan"; renderPanel(true) }))
      return [
      note(tx("ed.x.was_beim_antippen_und2")),
      toggle(tx("ui.gluehen"), "interaction.ember.on", () => renderPanel()),
      ...(S.interaction.ember.on ? [
        slider({ label: tx("ui.groesse"), path: "interaction.ember.radius", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.nachgluehen"), path: "interaction.ember.hold", min: 0, max: 1, step: 0.05, unit: "%" }),
        // 26a3: Farbe des Glühens
        segCtl(tx("ui.farbe"), null, [["auto", tx("ui.glut")], ["grow", tx("ui.wachstum2")], ["glow", tx("ui.glow2")], ["own", tx("ui.eigene2")]], true, { get: () => { const m = S.interaction.ember.color || "auto"; return ["auto", "grow", "glow"].includes(m) ? m : "own" }, pick: (v) => { setP("interaction.ember.color", v === "own" ? "#5FD4FF" : v); renderPanel() } }),
        ...(!["auto", "grow", "glow", undefined].includes(S.interaction.ember.color) ? [colorCtl("", "interaction.ember.color", { colors: ["signal", "#5FD4FF", "#3E9B5C", "#8E5BD6", "#F2C230", "#ECE6DB"] })] : []),
        note(tx("ed.x.beruehren_heizt_die_stelle")),
      ] : []),
      toggle(tx("ui.blitz_schlaegt_ein"), "interaction.bolt.on", () => renderPanel()),
      ...(S.interaction.bolt.on ? [
        segCtl(tx("ui.richtung"), "interaction.bolt.dir", [["out", tx("ui.aussen2")], ["in", tx("ui.in_form")]], true, { get: () => S.interaction.bolt.dir || "out", pick: (v) => setP("interaction.bolt.dir", v) }), // 26d
        slider({ label: tx("ui.laenge"), path: "interaction.bolt.length", min: 0, max: 1, step: 0.05, unit: "%" }),
        colorCtl(tx("ui.farbe"), "interaction.bolt.color", { colors: ["#BFE3FF", "signal", "#ECE6DB", "#2F7BD8", "#F2C230"] }),
      ] : []),
      toggle(tx("ui.gewitter"), "interaction.storm.on", () => renderPanel()), // 26c
      ...(S.interaction.storm && S.interaction.storm.on ? [note(S.grow.on && ["vein", "net"].includes(S.grow.kind) ? tx("ed.x.beruehren_schickt_eine_lichtwelle") : tx("ed.x.wirkt_auf_geflecht_und"))] : []),
      toggleFn(tx("ui.glitch2"), () => touchHas("glitch"), (v) => setTouch("glitch", v)),
      toggleFn(tx("ui.scan_hud"), () => touchHas("scan"), (v) => setTouch("scan", v)),
        look,
        note(tx("ed.x.hier_schaltest_du_was")),
      ]
    } },
  glitch: { title: tx("ui.glitch"), sub: tx("ed.x.aussehen_an_aus_unter"), keys: ["interaction.glitch"],
    build: () => [
      segCtl(tx("ui.variante"), "interaction.glitch.look", [["riss", ICN.glitch.riss, tx("ui.riss")], ["kanal", ICN.glitch.kanal, tx("ui.kanal")], ["block", ICN.glitch.block, tx("ui.block")]], true),
      slider({ label: tx("ui.staerke"), path: "interaction.glitch.strength", min: 0.2, max: 1.6, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
      slider({ label: tx("ui.reichweite"), path: "interaction.glitch.radius", min: 0.4, max: 2.5, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
      // 19d: Zusätze, kombinierbar mit jeder Variante
      fold("zus", tx("ui.zusaetze"), ["interaction.glitch.scan", "interaction.glitch.noise", "interaction.glitch.shape"], () => [S.interaction.glitch.scan > 0 ? tx("ui.scanlines") : "", S.interaction.glitch.noise > 0 ? tx("ui.rauschen") : "", S.interaction.glitch.shape !== "rect" ? ({ circle: tx("ui.kreis"), tri: tx("ui.dreieck") }[S.interaction.glitch.shape]) : ""].filter(Boolean).join(" · ") || tx("ui.keine"), [
        slider({ label: tx("ui.scanlines"), path: "interaction.glitch.scan", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.rauschen"), path: "interaction.glitch.noise", min: 0, max: 1, step: 0.05, unit: "%" }),
        segCtl(tx("ui.block_form"), "interaction.glitch.shape", [["rect", GL_SHP.rect, tx("ui.rechteck")], ["circle", GL_SHP.circle, tx("ui.kreis")], ["tri", GL_SHP.tri, tx("ui.dreieck")]], true),
        note(tx("ed.zus.scanlines_und_rauschen_liegen")),
      ]),
      fold("rf", tx("ui.richtung_farben"), ["interaction.glitch.dir", "interaction.glitch.colorA", "interaction.glitch.colorB"], () => tx("ed.rf.farbebenen", { v: { h: tx("ui.waagerecht").toLowerCase(), v: tx("ui.senkrecht").toLowerCase(), both: tx("ui.beide").toLowerCase(), wind: tx("ui.mit_dem_wind") }[S.interaction.glitch.dir] || "" }), [
        segCtl(tx("ui.richtung"), "interaction.glitch.dir", [["h", GL_DIR.h, tx("ui.waagerecht")], ["v", GL_DIR.v, tx("ui.senkrecht")], ["both", GL_DIR.both, tx("ui.beide")], ["wind", GL_DIR.wind, tx("ui.folgt_dem_wind")]], true),
        colorCtl(tx("ui.ebene_1"), "interaction.glitch.colorA", { colors: ["#FF4A5C", "#E8461E", "#1A1816"] }),
        colorCtl(tx("ui.ebene_3"), "interaction.glitch.colorB", { colors: ["#5FD4FF", "#ECE6DB", "#1A1816"] }),
        note(tx("ed.rf.die_mittlere_ebene_ist")),
      ]),
      note(tx("ed.x.riss_zeilen_reissen_aus")),
      // 9b: Canvas-Glitch – unabhängig vom Anfassen, läuft über die ganze Ausgabe
      fold("cgl", tx("ui.ueber_alles"), ["cglitch"], () => (S.cglitch.on ? tx("ed.cgl.bursts_alle_s", { min: fmtS(S.cglitch.min), v: fmtS(Math.max(S.cglitch.max, S.cglitch.min + 0.5)) }) : tx("ui.aus")), [
        toggle(tx("ui.bursts"), "cglitch.on", () => cglWatch()),
        slider({ label: tx("ui.fruehestens_nach"), path: "cglitch.min", min: 1.5, max: 20, step: 0.5, unit: " s", fmt: (v) => fmtS(v) }),
        slider({ label: tx("ui.spaetestens_nach"), path: "cglitch.max", min: 2, max: 30, step: 0.5, unit: " s", fmt: (v) => fmtS(v) }),
        segCtl(tx("ui.richtung"), "cglitch.dir", [["h", GL_DIR.h, tx("ui.waagerecht")], ["v", GL_DIR.v, tx("ui.senkrecht")], ["both", GL_DIR.both, tx("ui.beide")], ["wind", GL_DIR.wind, tx("ui.folgt_dem_wind")]], true),
        slider({ label: tx("ui.staerke"), path: "cglitch.strength", min: 0.1, max: 1.5, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
        slider({ label: tx("ui.menge"), path: "cglitch.amount", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.balkenbreite"), path: "cglitch.barW", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.feinheit"), path: "cglitch.fine", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.naehe_zur_form"), path: "cglitch.near", min: 0, max: 1, step: 0.05, unit: "%" }),
        colorCtl(tx("ui.farbe_1"), "cglitch.colorA", { colors: ["#FF4A5C", "#E8461E", "#ECE6DB"] }),
        colorCtl(tx("ui.farbe_2"), "cglitch.colorB", { colors: ["#3D8BFF", "#5FD4FF", "#1A1816"] }),
        button(tx("ui.jetzt_ausloesen"), () => cglFire()),
        note(tx("ed.cgl.erfasst_form_schlieren_und")),
      ]),
    ] },
  scan: { title: tx("ui.scan"), sub: tx("ed.x.hud_aussehen_an_aus"), keys: ["hud.style", "hud.frame", "hud.count", "hud.colors", "hud.hero"],
    build: () => [
      segCtl(tx("ui.stil"), "hud.style", [["tech", ICN.scan.tech, tx("ui.tech")], ["brackets", ICN.scan.brackets, tx("ui.klammern")], ["minimal", ICN.scan.minimal, tx("ui.minimal")]], true),
      segCtl(tx("ui.rahmen"), "hud.frame", [["square", frameIcon("square")], ["circle", frameIcon("circle")], ["hexagon", frameIcon("hexagon")], ["diamond", frameIcon("diamond")], ["mix", tx("ui.mix")]], true),
      slider({ label: tx("ui.ziele"), path: "hud.count", min: 3, max: 24, step: 1 }),
      fold("farben", tx("ui.farben"), ["hud.colors"], () => (changed(["hud.colors"]) ? tx("ui.eigene_farben") : tx("ui.standard")), [
        segCtl("", null, [["frame", HUD_ICONS.frame, tx("ui.rahmen")], ["line", HUD_ICONS.line, tx("ui.linien")], ["text", HUD_ICONS.text, tx("ui.schrift")], ["mark", HUD_ICONS.mark, tx("ui.zeichen_fadenkreuz_dingbats")]], true, { get: () => hudEl, pick: (v) => { hudEl = v; renderPanel() } }),
        colorCtl("", "hud.colors." + hudEl, { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#3E9B5C"] }),
      ]),
      fold("strich", tx("ui.strich_flaeche"), ["hud.stroke", "hud.lineWidth", "hud.fill", "hud.fillGrad", "hud.fillColor2", "hud.fillBlend"], () => tx("ed.strich.rahmen_fuellung", { v: String(S.hud.stroke).replace(".", DEC), fill: pc(S.hud.fill), v2: S.hud.fillGrad ? tx("ed.strich.verlauf") : "", v3: S.hud.fillBlend && S.hud.fillBlend !== "normal" ? " · " + BLEND_NAMES[S.hud.fillBlend] : "" }), [
        slider({ label: tx("ui.rahmen"), path: "hud.stroke", min: 0.25, max: 4, step: 0.25 }),
        slider({ label: tx("ui.linien"), path: "hud.lineWidth", min: 0.25, max: 4, step: 0.25 }),
        slider({ label: tx("ui.fuellung"), path: "hud.fill", min: 0, max: 1, step: 0.05, unit: "%" }),
        ...(S.hud.fill > 0 ? [
          toggle(tx("ui.fuellung_als_verlauf"), "hud.fillGrad", () => renderPanel()),
          ...(S.hud.fillGrad ? [colorCtl(tx("ui.verlauf_nach"), "hud.fillColor2", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#F2C230", "#8E5BD6"] })] : []),
          blendChipCtl(tx("ui.mischmodus"), "hud.fillBlend"),
        ] : []),
        note(tx("ed.strich.fuellung_faerbt_die_rahmen")),
      ]),
      // 19b: Hero-Tracker – große Ziele mit eigenem Bild und Label (z. B. für den Website-Hero)
      fold("hero", tx("ui.hero_tracker"), ["hud.hero"], () => (S.hud.hero.on ? `${S.hud.hero.count} × ${S.hud.hero.items.slice(0, S.hud.hero.count).map((x) => x.label || "–").join(" · ")}` : tx("ui.aus")), [
        toggle(tx("ui.hero_tracker2"), "hud.hero.on", () => renderPanel()),
        ...(S.hud.hero.on ? [
          slider({ label: tx("ui.anzahl"), path: "hud.hero.count", min: 1, max: 3, step: 1 }),
          slider({ label: tx("ui.groesse"), path: "hud.hero.size", min: 50, max: 260, step: 5, unit: " px", fmt: (v) => Math.round(v) }),
          ...S.hud.hero.items.slice(0, S.hud.hero.count).map((x) => (x.img && (x.zoom ??= 1, x.x ??= 0, x.y ??= 0), x)).flatMap((x, k) => [
            textCtl(tx("ed.hero.label", { v: k + 1 }), `hud.hero.items.${k}.label`, (v) => v.replace(/[\n<>]/g, "").slice(0, 32).toUpperCase(), (v) => v || ""),
            button(x.img ? tx("ed.hero.bild_tauschen", { v: k + 1, v2: escX(x.name || tx("ui.bild")) }) : tx("ed.hero.bild_laden", { v: k + 1 }), () => pickHeroImg(k)),
            ...(x.img ? [
              segCtl(tx("ed.hero.einpassung"), null, [["fill", tx("ed.hero.fuellen"), tx("ed.hero.fuellen_tip")], ["fit", tx("ed.hero.einpassen"), tx("ed.hero.einpassen_tip")]], false,
                { get: () => (x.fit === "fit" || x.fit === "fill" ? x.fit : x.alpha ? "fit" : "fill"), pick: (v) => { edit((p) => (p.hud.hero.items[k].fit = v)); renderPanel() } }),
              slider({ label: tx("ed.hero.zoom"), path: `hud.hero.items.${k}.zoom`, min: 0.5, max: 3, step: 0.05, fmt: (v) => Math.round((v ?? 1) * 100), parse: (n) => n / 100, unit: " %" }),
              slider({ label: tx("ed.hero.x"), path: `hud.hero.items.${k}.x`, min: -1, max: 1, step: 0.02, fmt: (v) => Math.round((v || 0) * 100), parse: (n) => n / 100, unit: " %" }),
              slider({ label: tx("ed.hero.y"), path: `hud.hero.items.${k}.y`, min: -1, max: 1, step: 0.02, fmt: (v) => Math.round((v || 0) * 100), parse: (n) => n / 100, unit: " %" }),
              button(tx("ed.hero.bild_entfernen", { v: k + 1 }), () => { edit((p) => { p.hud.hero.items[k].img = ""; p.hud.hero.items[k].name = "" }); renderPanel() })] : []),
          ]),
          note(tx("ed.hero.die_ersten_ziele_eines")),
        ] : []),
      ]),
      // 19a: Zeichen statt nur Dingbats
      fold("zeichen", tx("ui.zeichen"), ["hud.mark", "hud.markWhere", "hud.markShare", "hud.markSize", "hud.markSvg", "hud.dingbats"], () => (hudMarkNow() === "off" ? tx("ui.aus") : `${MARK_NAMES[hudMarkNow()]} · ${{ corner: tx("ui.ecke"), center: tx("ui.mitte"), both: tx("ui.ecke_mitte") }[S.hud.markWhere || "corner"]}`), [
        segCtl(tx("ui.zeichen2"), null, MARKS.map(([k, ic, t]) => [k, ic, t]), true, { get: hudMarkNow, pick: (v) => { if (v === "svg" && !S.hud.markSvg) return pickMarkSvg(); edit((p) => { p.hud.mark = v; p.hud.dingbats = v !== "off" }); renderPanel() } }),
        ...(hudMarkNow() !== "off" ? [
          segCtl("Wo", "hud.markWhere", [["corner", MARK_WHERE.corner, tx("ui.ecke_oben_links")], ["center", MARK_WHERE.center, tx("ui.mitte")], ["both", MARK_WHERE.both, tx("ui.ecke_mitte")]], true),
          slider({ label: tx("ui.anteil_der_ziele"), path: "hud.markShare", min: 0.05, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.groesse"), path: "hud.markSize", min: 0.5, max: 4, step: 0.1 }),
        ] : []),
        ...(hudMarkNow() === "svg" ? [button(S.hud.markName ? tx("ed.svg.tauschen_name", { v: escX(S.hud.markName) }) : tx("ed.svg.laden"), pickMarkSvg)] : []),
        note(tx("ed.zeichen.farbe_der_zeichen_farben")),
      ]),
      fold("schrift", tx("ui.schrift2"), ["hud.font", "hud.fontName", "hud.size", "hud.words"], () => `${{ mono: tx("ui.mono"), pixel: tx("ui.pixel"), grotesk: tx("ui.grotesk"), custom: S.hud.fontName || tx("ui.eigene2") }[S.hud.font] || ""} · ${S.hud.size} px`, [
        segCtl("", "hud.font", [["mono", tx("ui.mono")], ["pixel", `<span style="font-family:Silkscreen">${tx("ui.pixel")}</span>`], ["grotesk", `<span style="font-family:'Helvetica Neue',Arial,sans-serif">${tx("ui.grotesk")}</span>`], ["custom", tx("ui.eigene2")]], true, { get: () => S.hud.font, pick: (v) => { setP("hud.font", v); renderPanel() } }),
        ...(S.hud.font === "custom" ? [textCtl(tx("ui.schriftname"), "hud.fontName", (v) => v.replace(/[\n;"{}<>]/g, "").slice(0, 60), (v) => v || ""), note(tx("ed.schrift.name_wie_im_schriftmenue"))] : []),
        slider({ label: tx("ui.groesse"), path: "hud.size", min: 6, max: 28, step: 1, unit: "px" }),
        textCtl(tx("ui.woerter"), "hud.words", (v) => v.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean).slice(0, 40), (a) => a.join(", ")),
      ]),
      note(tx("ed.x.zum_testen_maus_auf")),
    ] },
  hgrund: { title: tx("ui.buehne"), sub: tx("ed.x.gilt_fuer_alle_ebenen"), keys: ["background", "floor", "room", "light", "budget"],
    build: () => {
      const b = S.background, grad = b.type === "linear" || b.type === "radial"
      // Farbe wählen schaltet den Hintergrund ein – wer eine Farbe antippt, will sie sehen
      const on = (c) => { c.addEventListener("click", (e) => { if (e.target.closest(".swatch,button[data-v]") && !S.background.enabled) setP("background.enabled", true) }, true); return c }
      const COLS = ["#0B0C0F", "#1A1816", "#3A2E26", "#ECE6DB", "#FFFFFF", "#E8461E", "#2F7BD8", "#14899B"]
      const out = [
        fmtFold(), // 27a: Format (Abkürzung bleibt in der Leiste)
        sectionHead(tx("ui.hintergrund2")),
        toggle(tx("ui.hintergrund_exportieren"), "background.enabled", () => renderPanel()),
        on(segCtl(tx("ui.art"), null, [["color", BG_ICN.color, tx("ui.farbe")], ["linear", BG_ICN.linear, tx("ui.verlauf_linear")], ["radial", BG_ICN.radial, tx("ui.verlauf_radial")]], true, { get: () => S.background.type || "color", pick: (v) => { edit((p) => { p.background.type = v; p.background.enabled = true }); renderPanel() } })),
        ...(grad ? [] : [on(colorCtl(tx("ui.farbe"), "background.color", { colors: COLS }))]),
      ]
      if (grad) {
        // 13a: Verlauf mit bis zu 8 Farbstopps; Farbe 1/2 bleiben als erste/letzte Farbe mitgeführt (ältere Exporte, Looks)
        const setSt = (st, live) => edit((p) => { p.background.stops = st.map((x) => ({ p: x.p, c: x.c })); p.background.color = st[0].c; p.background.color2 = st[st.length - 1].c; p.background.enabled = true }, { live })
        out.push(gradCtl(tx("ui.verlauf"), { get: () => bgStops(S.background), set: setSt, colors: COLS }))
        out.push(slider({ label: tx("ui.weichheit"), path: "background.soft", min: 0, max: 1, step: 0.05, unit: "%" }), note(tx("ed.bg.weichheit"))) // 30.11.
        out.push(button(tx("ui.umkehren"), () => { setSt(bgStops(S.background).map((x) => ({ p: +(1 - x.p).toFixed(3), c: x.c })).sort((a, c) => a.p - c.p), false); commitHistory(); renderPanel() }))
        if (b.type === "linear") out.push(fold("verlauf", tx("ui.richtung3"), ["background.angle"], () => `linear · ${Math.round(S.background.angle)}°`, [
          xyCtl(tx("ui.richtung"), { mode: "angle", get: () => S.background.angle ?? 180, set: (a, live) => edit((p) => (p.background.angle = a), { live }), reset: () => edit((p) => (p.background.angle = 180)) }),
          slider({ label: tx("ui.winkel"), path: "background.angle", min: 0, max: 360, step: 5, unit: "°", fmt: (v) => Math.round(v) })]))
        else out.push(fold("verlauf", tx("ui.mitte_groesse"), ["background.cx", "background.cy", "background.spread"], () => tx("ed.verlauf.mitte", { cx: pc(S.background.cx), cy: pc(S.background.cy), spread: pc(S.background.spread) }), [
          xyCtl(tx("ui.mitte"), { mode: "point", get: () => [S.background.cx ?? 0.5, S.background.cy ?? 0.5], set: (x, y, live) => edit((p) => { p.background.cx = x; p.background.cy = y }, { live }), reset: () => edit((p) => { p.background.cx = 0.5; p.background.cy = 0.5 }) }),
          slider({ label: tx("ui.groesse"), path: "background.spread", min: 0.3, max: 2, step: 0.05, fmt: (v) => Math.round(v * 100), unit: "%" })]))
      }
      // Bodenschatten: unabhängig vom Hintergrund-Schalter, darum nie gedimmt
      const sh = fold("schatten", tx("ui.bodenschatten"), ["floor"], () => (S.floor.shadow > 0 ? `${pc(S.floor.shadow)} % · ${tx("ed.schatten.weich")} ${pc(S.floor.soft)}` : tx("ui.aus")), [
        toggleFn(tx("ui.bodenschatten"), () => S.floor.shadow > 0.001, (v) => edit((p) => { if (!v) p.floor.was = p.floor.shadow; p.floor.shadow = v ? p.floor.was || DEFAULT.floor.shadow : 0 })), // 28p: eigener Schalter
        colorCtl(tx("ui.farbe"), "floor.color", { auto: true, colors: ["signal", "#1A1816", "#3A2E26", "#2F7BD8", "#5FD4FF", "#ECE6DB"] }), // 27a3
        slider({ label: tx("ui.deckkraft"), path: "floor.shadow", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.groesse"), path: "floor.size", min: 0.4, max: 2, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
        slider({ label: tx("ui.weichheit"), path: "floor.soft", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.abstand_zum_objekt"), path: "floor.gap", min: 0, max: 1.5, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
        note(tx("ed.schatten.der_schatten_folgt_groesse")),
      ])
      sh.classList.add("keepOn")
      const RS = { raster: tx("ui.raster"), lineal: tx("ui.lineal"), koord: tx("ui.koordinaten") }
      const rm = fold("raum", tx("ui.raum"), ["room"], () => (S.room.on ? tx("ed.raum.tiefe", { v: RS[S.room.style], depth: pc(S.room.depth) }) : tx("ui.aus")), [
        toggle(tx("ui.raum_zeigen"), "room.on", () => renderPanel()),
        ...(S.room.on ? [
          segCtl(tx("ui.stil"), "room.style", [["raster", ROOM_ICN.raster, tx("ed.raum.raster_gitter_auf_boden")], ["lineal", ROOM_ICN.lineal, tx("ed.raum.lineal_massstriche_mit_zahlen")], ["koord", ROOM_ICN.koord, tx("ed.raum.koordinaten_kreuze_und_beschriftung")]], true),
          slider({ label: tx("ui.tiefe_rueckwand"), path: "room.depth", min: 0.15, max: 0.85, step: 0.05, unit: "%", fmt: (v) => Math.round((1 - v) * 100), parse: (n) => 1 - n / 100 }),
          slider({ label: tx("ui.horizont"), path: "room.horizon", min: 0.25, max: 0.75, step: 0.01, unit: "%", fmt: (v) => Math.round((1 - v) * 100), parse: (n) => 1 - n / 100 }),
          slider({ label: tx("ui.teilung"), path: "room.cells", min: 4, max: 16, step: 2 }),
          toggle(tx("ui.decke"), "room.ceiling"),
          colorCtl(tx("ui.farbe"), "room.color", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#5FD4FF"] }),
          slider({ label: tx("ui.deckkraft"), path: "room.opacity", min: 0.05, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.nach_hinten_ausblenden"), path: "room.fade", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: tx("ui.strich"), path: "room.stroke", min: 0.5, max: 3, step: 0.25 }),
          blendChipCtl(tx("ui.mischmodus"), "room.blend", "#roomCv"),
          note(tx("ed.raum.feste_kulisse_dreht_nicht")),
        ] : []),
      ])
      rm.classList.add("keepOn")
      const E = S.bgEl, has = !!E.svg
      const elf = fold("element", tx("ui.element"), ["bgEl"], () => (has ? `${E.name || "SVG"}${E.on ? "" : tx("ed.element.aus")}${E.blend !== "normal" ? " · " + BLEND_NAMES[E.blend] : ""}` : tx("ui.eigenes_svg")), has ? [
        toggle(tx("ui.element_zeigen"), "bgEl.on"),
        note(`<b>${escX(E.name || "SVG")}</b>`),
        xyCtl(tx("ui.lage"), { mode: "point", get: () => [S.bgEl.x ?? 0.5, S.bgEl.y ?? 0.5], set: (x, y, live) => edit((p) => { p.bgEl.x = x; p.bgEl.y = y }, { live }), reset: () => edit((p) => { p.bgEl.x = 0.5; p.bgEl.y = 0.5 }) }),
        slider({ label: tx("ui.groesse"), path: "bgEl.size", min: 0.05, max: 2.5, step: 0.01, unit: "%", fmt: (v) => Math.round(v * 100), parse: (n) => n / 100 }),
        slider({ label: tx("ui.drehung"), path: "bgEl.rot", min: -180, max: 180, step: 1, unit: "°", fmt: (v) => Math.round(v) }),
        slider({ label: tx("ui.deckkraft"), path: "bgEl.opacity", min: 0, max: 1, step: 0.05, unit: "%" }),
        blendChipCtl(tx("ui.mischmodus"), "bgEl.blend", "#bgElCv"),
        colorCtl(tx("ui.einfaerben"), "bgEl.tint", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#5FD4FF"] }),
        note(tx("ed.element.auto_originalfarben_des_svg")),
        button(tx("ed.svg.tauschen"), () => $("#bgElIn").click()),
        button(tx("ui.element_entfernen"), () => { edit((p) => { p.bgEl.svg = ""; p.bgEl.name = ""; p.bgEl.on = false }); renderPanel() }),
      ] : [note(tx("ed.element.eigenes_svg_in_den")), button(tx("ed.svg.laden"), () => $("#bgElIn").click(), "primary", true)])
      elf.classList.add("keepOn")
      // 27a: Licht und Dichte gelten für alle Ebenen → auf die Bühne
      const lf = fold("licht", tx("ui.licht"), ["light"], () => (S.light.enabled ? tx("ed.licht.an_schatten", { depth: pc(S.light.depth), v: S.light.back ? tx("ed.licht.gegenlicht") : "" }) : tx("ui.aus")), [toggle(tx("ui.licht2"), "light.enabled", () => renderPanel()), ...(S.light.enabled ? MODULES.licht.build() : [note(tx("ed.licht.licht_aus_alle_partikel"))])])
      lf.classList.add("keepOn")
      const BN = { normal: tx("ui.normal"), fein: tx("ui.fein"), max: tx("ui.sehr_fein") }
      const tot = () => shares().reduce((x, y) => x + y, 0), mixed = () => S.layers.some((L, i) => layerDensity(i) !== S.budget)
      const df = fold("dichte", tx("ui.dichte_alle"), ["budget"], () => tx("ed.dichte.partikel", { v: mixed() ? tx("ui.gemischt") : BN[S.budget] || tx("ui.normal"), v2: tot().toLocaleString(LOC) }), [
        segCtl("", null, [["normal", tx("ui.normal")], ["fein", tx("ui.fein")], ["max", tx("ui.sehr_fein")]], true, { get: () => (mixed() ? "" : S.budget), pick: (v) => { edit((p) => { p.budget = v; p.layers.forEach((L) => (L.density = "")) }); scheduleRebalance(60); toast(tx("ed.dichte.dichte_partikel_gesamt_ebenen", { v: BN[v], v2: tot().toLocaleString(LOC) })); renderPanel() } }),
        note((mixed() ? tx("ed.dichte.gemischt", { v: S.layers.map((L, i) => L.empty ? "" : `${escX(layerLabel(i))} ${densName(layerDensity(i))}`).filter(Boolean).join(" · ") }) : "") + tx("ed.dichte.alle_text", { v: tot().toLocaleString(LOC) }) + (densCapped() ? tx("ed.dichteL.gedeckelt", { v: DENS_CAP().toLocaleString(LOC) }) : "")), // 30.11.: gemischt sichtbar machen
      ])
      df.classList.add("keepOn")
      out.push(elf, rm, lf, sh, df, note(tx("ed.x.buehne_alles_was_fuer")))
      return out
    } },
  anord: { title: tx("ui.form"), sub: tx("ui.anordnen_kombinieren"), keys: [],
    build: () => {
      const i = Math.min(selForm, formCount() - 1), tp = i === 0 ? "form.t" : `forms.${i - 1}.t`, out = [sectionHead(`${i + 1} · ${formLabel(i)}`)]
      if (i > 0) {
        out.push(segCtl(tx("ui.operation"), `forms.${i - 1}.op`, [["union", OP_ICONS.union, tx("ui.vereinen")], ["subtract", OP_ICONS.subtract, tx("ui.abziehen")], ["intersect", OP_ICONS.intersect, tx("ui.schneiden")], ["diff", OP_ICONS.diff, tx("ui.differenz_ohne_ueberlappung")]], true))
        if (S.forms[i - 1].source.type === "text") out.push(sectionHead(tx("ui.text2")), ...textSourceCtls(`forms.${i - 1}.source`, null), sectionHead(tx("ui.lage2")))
        if (S.forms[i - 1].source.type === "flat") out.push(sectionHead(tx("ui.flache_form2")), ...flatSourceCtls(`forms.${i - 1}.source`), sectionHead(tx("ui.lage2")))
        if (S.forms[i - 1].source.type === "primitive") out.push(segCtl(tx("ui.form2"), `forms.${i - 1}.source.shape`, [["sphere", SHAPE_ICONS.sphere, tx("ui.kugel")], ["cube", SHAPE_ICONS.cube, tx("ui.wuerfel2")], ["torus", SHAPE_ICONS.torus, tx("ui.torus2")]], true))
      } else out.push(note(tx("ed.x.die_erste_form_ist")))
      out.push(
        slider({ label: tx("ui.links_rechts"), path: tp + ".x", min: -2.5, max: 2.5, step: 0.02 }),
        slider({ label: tx("ui.unten_oben"), path: tp + ".y", min: -2.5, max: 2.5, step: 0.02 }),
        slider({ label: tx("ui.hinten_vorn"), path: tp + ".z", min: -2.5, max: 2.5, step: 0.02 }),
        slider({ label: tx("ui.groesse"), path: tp + ".s", min: 0.2, max: 2.5, step: 0.02 }),
      )
      // Lage-Werte vergleichen sich mit der Standard-Lage (auch bei weiteren Formen), Zurücksetzen ebenso
      const T = () => (i < formCount() ? getT(S, i) : DEFAULT.form.t), tChg = (ks) => () => ks.some((k) => (T()[k] ?? DEFAULT.form.t[k]) !== DEFAULT.form.t[k]), tReset = (ks) => () => edit((p) => { const t = getT(p, i); ks.forEach((k) => (t[k] = DEFAULT.form.t[k])) })
      out.push(
        fold("strecken", tx("ui.strecken"), [], () => `${pc(T().sx ?? 1)} · ${pc(T().sy ?? 1)} · ${pc(T().sz ?? 1)}`, [
          slider({ label: tx("ui.breite_x"), path: tp + ".sx", min: 0.1, max: 4, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) }),
          slider({ label: tx("ui.hoehe_y"), path: tp + ".sy", min: 0.1, max: 4, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) }),
          slider({ label: tx("ui.tiefe_z"), path: tp + ".sz", min: 0.1, max: 4, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) }),
        ], { changed: tChg(["sx", "sy", "sz"]), reset: tReset(["sx", "sy", "sz"]) }),
        fold("drehen", tx("ui.lage2"), [], () => `${Math.round(T().rx || 0)}° · ${Math.round(T().ry || 0)}° · ${Math.round(T().rz || 0)}°`, [
          slider({ label: tx("ui.drehung_x"), path: tp + ".rx", min: -180, max: 180, step: 1, unit: "°", fmt: (v) => Math.round(v) }),
          slider({ label: tx("ui.drehung_y"), path: tp + ".ry", min: -180, max: 180, step: 1, unit: "°", fmt: (v) => Math.round(v) }),
          slider({ label: tx("ui.drehung_z"), path: tp + ".rz", min: -180, max: 180, step: 1, unit: "°", fmt: (v) => Math.round(v) }),
          note(tx("ed.drehen.die_feste_lage_der")),
        ], { changed: tChg(["rx", "ry", "rz"]), reset: tReset(["rx", "ry", "rz"]) }),
      )
      const row = document.createElement("div"); row.className = "vbtns"
      row.appendChild(button(tx("ui.lage_zuruecksetzen"), () => { edit((p) => Object.assign(getT(p, i), clone(DEFAULT.form.t))); renderPanel(); renderFormRows() }))
      row.appendChild(button(tx("ui.proportional"), () => { edit((p) => { const t = getT(p, i); t.sx = 1; t.sy = 1; t.sz = 1 }); renderPanel() }))
      if (i > 0) row.appendChild(button(tx("ui.form_entfernen"), () => { edit((p) => p.forms.splice(i - 1, 1)); selForm = 0; renderPanel(); renderFormRows() }))
      out.push(row)
      if (formCount() > 1) out.push(fold("komb", tx("ui.kombinieren"), ["form.smooth"], () => tx("ed.komb.weichheit", { smooth: pc(S.form.smooth) }), [slider({ label: tx("ui.weichheit"), path: "form.smooth", min: 0, max: 1, step: 0.05, unit: "%" }), note(tx("ed.komb.0_harte_kanten_hoeher"))]))
      out.push(note(tx("ed.x.auf_der_buehne_form")))
      return out
    } },
  xfer: { title: tx("ui.effekte_uebernehmen"), sub: tx("ed.x.von_einer_anderen_ebene"), keys: [],
    build: () => {
      const i = S.layer, others = S.layers.map((l, j) => ({ l, j })).filter((o) => o.j !== i && !o.l.empty)
      if (!others.length) return [note(tx("ed.x.dafuer_braucht_es_eine"))]
      UIST.xfer = UIST.xfer || {}
      if (!others.some((o) => o.l.id === UIST.xferFrom)) UIST.xferFrom = others[0].l.id
      const box = document.createElement("div"); box.innerHTML = tx("ui.von_ebene")
      const list = document.createElement("div"); list.className = "hlist"; box.appendChild(list)
      others.forEach(({ l, j }) => {
        const b = document.createElement("button"); b.className = "sh fr" + (UIST.xferFrom === l.id ? " on" : "")
        b.innerHTML = `<i style="background:${lcolOf(l)}"></i><span>${escX(layerLabel(j))}</span>`
        b.addEventListener("click", () => { UIST.xferFrom = l.id; saveUI(); tick(6); renderPanel() }); list.appendChild(b)
      })
      const out = [box, ...XFER.map(([k, name]) => { if (UIST.xfer[k] === undefined) UIST.xfer[k] = true; return toggle(name, "ui.xfer." + k) })]
      out.push(button(tx("ed.x.auf_uebernehmen", { v: escX(layerLabel(i)) }), doXfer, "primary"))
      out.push(note(tx("ed.x.ueberschreibt_die_angehakten_einstellungen")))
      return out
    } },
  huelle: { title: tx("ui.begrenzen"), sub: tx("ed.x.form_einer_anderen_ebene"), keys: [],
    build: () => {
      const i = S.layer, L = S.layers[i], h = L.hull || null, out = []
      const others = S.layers.map((l, j) => ({ l, j })).filter((o) => o.j !== i && !o.l.empty)
      if (!others.length) return [note(tx("ed.x.dafuer_braucht_es_eine2"))]
      const box = document.createElement("div"); box.innerHTML = tx("ui.huelle2")
      const list = document.createElement("div"); list.className = "hlist"; box.appendChild(list)
      const mk = (id, label, color) => {
        const b = document.createElement("button"); b.className = "sh fr" + ((h ? h.id : "") === id ? " on" : "")
        b.innerHTML = (color ? `<i style="background:${color}"></i>` : '<i class="none"></i>') + `<span>${escX(label)}</span>`
        b.addEventListener("click", () => {
          tick(6); edit((p) => { const c = p.layers[p.layer]; c.hull = id ? { mode: "mask", soft: 0.12, gap: 0.02, ...(c.hull || {}), id } : null })
          syncLayerDom(); renderPanel(); renderStack(); renderMixer(); if (id) toast(tx("ed.mk.begrenzt_durch", { label: escX(label) }))
        })
        return b
      }
      list.appendChild(mk("", tx("ui.keine2"), null))
      others.forEach(({ l, j }) => list.appendChild(mk(l.id, layerLabel(j), lcolOf(l))))
      out.push(box)
      if (h) {
        const j = S.layers.findIndex((l) => l.id === h.id)
        if (j < 0) { out.push(note(tx("ed.x.die_huellen_ebene_gibt"))); return out }
        out.push(segCtl(tx("ui.wirkung"), `layers.${i}.hull.mode`, [["mask", ICN.hull.mask, tx("ed.x.maske_ausserhalb_unsichtbar")], ["wall", ICN.hull.wall, tx("ed.x.grenze_partikel_bleiben_drin")]], true,
          { get: () => h.mode, pick: (v) => { setP(`layers.${i}.hull.mode`, v); renderPanel(); renderStack() } }))
        out.push(h.mode === "wall" ? slider({ label: tx("ui.abstand_zur_wand"), path: `layers.${i}.hull.gap`, min: 0, max: 0.2, step: 0.01 }) : slider({ label: tx("ui.weicher_rand"), path: `layers.${i}.hull.soft`, min: 0, max: 0.5, step: 0.01 }))
        out.push(toggle(tx("ui.huelle_selbst_sichtbar"), `layers.${j}.visible`, () => { syncLayerDom(); renderStack(); renderMixer() }))
        out.push(note(h.mode === "wall"
          ? tx("ed.x.was_nach_draussen_will")
          : tx("ed.x.ausserhalb_der_huelle_verschwinden")))
      }
      return out
    } },
  malen: { title: tx("ui.malen"), sub: tx("ed.x.auf_die_form_malen"), keys: ["paint"],
    build: () => {
      const B = UIST.brush, ch = B.chan || "dens", isFur = ch.startsWith("fur") || ch === "comb"
      const painted = !!(S.paint && (S.paint.v1 || S.paint.d))
      const NAMES = { dens: tx("ui.dichte"), size: tx("ui.groesse"), color: tx("ui.farbe"), relief: tx("ui.relief"), furLen: tx("ui.fell_laenge"), furThick: tx("ui.fell_dicke"), furCol: tx("ui.fellfarbe"), comb: tx("ui.kaemmen") }
      const pickChan = (v) => { B.chan = v; if (v.startsWith("fur") || v === "comb") B.furLast = v; B.mode = PCH_MODES[v][0][0]; syncBrush(); saveUI(); renderPanel() }
      const furOff = isFur && !S.fur.enabled
      const pw = painted ? paintWhat(S.layer) : "" // 26a2
      const head = pw ? [note(tx("ed.x.auf_dieser_ebene_gemalt", { pw: pw, v: S.fx && S.fx.paint === false ? tx("ed.x.gerade_ausgeblendet") : "" })), button(tx("ui.alles_gemalte_loeschen"), () => { savePaint(""); setP("paint.inv.dens", false); renderPanel(); renderStack(); toast(tx("ui.alles_gemalte_geloescht"), () => undo(-1)) })] : []
      return [...head,
        segCtl(tx("ui.kanal"), null, [["dens", ICN.paint.dens, tx("ed.x.dichte_ausduennen_und_zurueckholen")], ["size", ICN.paint.size, tx("ed.x.groesse_partikel_groesser_oder")], ["color", ICN.paint.color, tx("ed.x.farbe_auf_die_form")], ["relief", ICN.paint.relief, tx("ed.x.relief_form_aufblasen_eindruecken")], ["fur", ICN.paint.fur, tx("ed.x.fell_laenge_dicke_und")]], true,
          { get: () => (isFur ? "fur" : ch), pick: (v) => pickChan(v === "fur" ? B.furLast || "furLen" : v) }),
        // 16c: Fell – Eigenschaft wählen, dann Pinsel
        ...(isFur ? [segCtl(tx("ui.fell2"), null, [["furLen", ICN.paint.longer, tx("ui.laenge")], ["furThick", ICN.paint.thick, tx("ui.dicke")], ["furCol", ICN.paint.color, tx("ui.farbe")], ["comb", ICN.paint.comb, tx("ui.kaemmen")]], true, { get: () => ch, pick: pickChan })] : []),
        ...needs(!furOff, tx("ed.x.das_fell_ist_aus"), tx("ui.fell_einschalten"), () => setP("fur.enabled", true), [
        ...(ch === "furLen" ? [toggle(tx("ed.x.fell_nur_wo_gemalt"), "paint.furOnly", () => { if (S.paint.furOnly) { B.mode = "here"; if (!S.fur.enabled) setP("fur.enabled", true) } else if (B.mode === "here") B.mode = "paint"; syncBrush(); saveUI(); renderPanel() })] : []),
        segCtl(tx("ui.pinsel"), null, PCH_MODES[ch].map(([v, ic, t]) => [v, ICN.paint[ic], t + " (X wechselt)"]), true, { get: () => B.mode, pick: (v) => { B.mode = v; syncBrush(); saveUI(); renderPanel() } }),
        ...(ch === "color" ? [colorCtl(tx("ui.pinselfarbe"), "paint.color", { colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#F2C230", "#3E9B5C", "#8E5BD6"] })] : []),
        ...(ch === "furCol" ? [colorCtl(tx("ui.fellfarbe"), "paint.furColor", { colors: ["#1A1816", "signal", "#ECE6DB", "#2F7BD8", "#F2C230", "#3E9B5C", "#8E5BD6"] })] : []),
        slider({ label: tx("ui.groesse"), path: "ui.brush.r", min: 8, max: 240, step: 1, unit: " px", fmt: (v) => Math.round(v) }),
        slider({ label: tx("ui.staerke"), path: "ui.brush.str", min: 0.05, max: 1, step: 0.05, unit: "%" }),
        slider({ label: tx("ui.haerte"), path: "ui.brush.hard", min: 0, max: 0.95, step: 0.05, unit: "%" }),
        ...(ch === "dens" ? [toggle(tx("ui.maske_umkehren"), "paint.inv.dens")] : []),
        ...(painted ? [button(tx("ed.x.zuruecksetzen", { v: NAMES[ch] }), () => { if (!engine) return; savePaint(engine.paintClear(PCH[ch])); if (ch === "dens") setP("paint.inv.dens", false); renderPanel(); toast(tx("ed.x.zurueckgesetzt", { v: NAMES[ch] }), () => undo(-1)) })] : []),
        note(ch === "dens" ? tx("ed.x.der_pinsel_trifft_die")
          : ch === "size" ? tx("ed.x.groesser_bis_zum_dreifachen")
          : ch === "relief" ? tx("ed.x.aufblasen_hebt_die_oberflaeche")
          : ch === "furLen" ? (S.paint.furOnly ? tx("ed.x.das_fell_waechst_nur2") : tx("ed.x.laenger_bis_zum_dreifachen"))
          : ch === "comb" ? tx("ed.x.in_die_richtung_streichen")
          : ch === "furThick" ? tx("ed.x.dicker_bis_zum_dreifachen")
          : ch === "furCol" ? tx("ed.x.die_fellfarbe_gilt_nur")
          : tx("ed.x.die_gemalte_farbe_ersetzt")),
        ]),
      ]
    } },
  formen: { title: tx("ui.verformen"), sub: tx("ed.x.verformer_stapel_ziehen_auf"), keys: ["deform"],
    build: () => [
      ...deformCtl(),
      button(tx("ed.x.mit_dem_pinsel_modellieren"), () => { UIST.brush.chan = "relief"; UIST.brush.mode = "paint"; saveUI(); setTool("paint"); syncBrush(); mod = "malen"; renderPanel(true) }),
      fold("griff", tx("ed.griff.ziehen_auf_der_form"), [], () => tx("ed.griff.radius", { v: (+UIST.shapeRadius || 0.7).toFixed(2).replace(".", DEC) }), [
      slider({ label: tx("ui.radius"), path: "ui.shapeRadius", min: 0.3, max: 1.6, step: 0.05 }),
      slider({ label: tx("ui.haerte"), path: "ui.shapeHard", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: tx("ui.rueckfedern"), path: "ui.shapeKeep", min: 0, max: 1, step: 0.05, fmt: (v) => (v < 0.01 ? tx("ui.elastisch") : v > 0.99 ? tx("ui.bleibt") : Math.round(v * 100)), parse: (n) => n / 100 }),
      note(tx("ed.griff.rueckfedern_links_federt_die")),
      note(tx("ed.griff.form_greifen_und_ziehen")),
      ], { changed: () => false }),
    ] },
  plus: { action: () => toggleMixer() },
  buehne: { action: () => { if (isPhone()) toggleMixer(false); openBg() } }, // 28p: Handy – Bühne direkt im Dock
  // 12b: Looks + Zufall als eigenes Panel (statt Platzhaltern auf der Ebenen-Karte)
  wuerfel: { title: tx("ui.looks"), sub: tx("ed.x.startpunkte_zufall_nur_die"), keys: [],
    build: () => {
      const d = document.createElement("div")
      d.innerHTML = `<div class="dice"></div>`
      const dice = $(".dice", d)
      diceCfg()
      DICE_CATS.forEach(([k, t]) => {
        const c = document.createElement("button"); c.className = "dchip sh" + (UIST.dice[k] ? " on" : ""); c.textContent = t; c.title = tx("ed.x.mitwuerfeln", { t: t })
        c.addEventListener("click", () => { UIST.dice[k] = !UIST.dice[k]; saveUI(); c.classList.toggle("on", UIST.dice[k]); tick(6) })
        dice.appendChild(c)
      })
      const g = document.createElement("div"); g.className = "lgrid"
      LOOKS.forEach((L) => {
        const b = document.createElement("button"); b.className = "sh" + (curLook === L.id ? " cur" : ""); b.dataset.id = L.id
        b.innerHTML = `<svg viewBox="0 0 22 22">${L.icon}</svg><b>${L.name}</b>`; b.title = L.tip
        b.addEventListener("click", () => { tick(8); applyLook(L) })
        b.addEventListener("pointerenter", () => (tip.innerHTML = `<b>${L.name}</b> · ${L.tip}`))
        b.addEventListener("pointerleave", () => showCur())
        g.appendChild(b)
      })
      const tip = document.createElement("div"); tip.className = "ltip"
      const showCur = () => { const L = LOOKS.find((x) => x.id === curLook); tip.innerHTML = L ? `<b>${L.name}</b> · ${L.tip}` : tx("ed.showCur.antippen_setzt_den_look") }
      showCur()
      g._sync = () => { $$("button", g).forEach((b) => b.classList.toggle("cur", b.dataset.id === curLook)); showCur() }
      return [button(tx("ui.zufall_wuerfeln"), () => randomize(), "primary", true), ...diceHistCtl(), sectionHead(tx("ui.was_mitgewuerfelt_wird")), d, sectionHead(tx("ui.looks")), g, tip,
        note(tx("ed.x.ein_look_setzt_die")),
        note(tx("ed.x.wuerfeln_und_looks_lassen"))]
    } },
}
let hudEl = "frame" // welches HUD-Element gerade umgefärbt wird (nur Ansicht)
// An/Aus je Effekt-Modul – immer an derselben Stelle im Panel-Kopf; Quelle, Darstellung, Bewegung haben keinen
const touchHas = (k) => S.interaction.touch === "both" || S.interaction.touch === k
const setTouch = (k, on) => edit((p) => { const t = p.interaction.touch, g = t === "both" || t === "glitch", sc = t === "both" || t === "scan"; const G = k === "glitch" ? on : g, C = k === "scan" ? on : sc; p.interaction.touch = G && C ? "both" : G ? "glitch" : C ? "scan" : "none" })
const MOD_ON = {
  fell: { get: () => S.fur.enabled, set: (v) => setP("fur.enabled", v) },
  glow: { get: () => S.glow.enabled, set: (v) => setP("glow.enabled", v) },
  wuchs: { get: () => !!(S.grow && S.grow.on), set: (v) => { setP("grow.on", v); if (v && !S.grow.seeds.length) growRandom(5) } },
  wind: { get: () => S.wind.enabled, set: (v) => setP("wind.enabled", v) },
  glitch: { get: () => touchHas("glitch"), set: (v) => setTouch("glitch", v) },
  scan: { get: () => touchHas("scan"), set: (v) => setTouch("scan", v) },
}
// Berührung: Punkt nur, wenn wirklich etwas beim Antippen passiert (Arne 29.11.: Punkt war „abweichend vom Standard“, auch wenn alles aus war)
const DOT_ON = { touch: () => { const I = S.interaction; return (I.touch && I.touch !== "none") || !!(I.ember && I.ember.on) || !!(I.bolt && I.bolt.on) || !!(I.storm && I.storm.on) } }
// 11a: Effekt aus → ganzer Panel-Inhalt gedimmt (Schalter, Segmente, Regler), damit nichts „an“ aussieht
function syncModOff() { const P = $("#panel"), d = mod && MOD_ON[mod]; if (P) P.classList.toggle("modoff", !!d && !d.get()) }
function syncDockOn() { $$(".tile", dock).forEach((t) => { const d = MOD_ON[t.dataset.m]; t.classList.toggle("off", !!d && !d.get()); t.classList.toggle("act", !!d && d.get()) }); syncModOff(); document.body.classList.toggle("windoff", !S.wind.enabled) }
// Boolesche Operationen als Icons (zwei Kreise, gefüllt ist das Ergebnis)
const CA = "M10.5 8a4.5 4.5 0 1 1-9 0a4.5 4.5 0 1 1 9 0Z", CB = "M14.5 8a4.5 4.5 0 1 1-9 0a4.5 4.5 0 1 1 9 0Z", LENS = "M8 3.97A4.5 4.5 0 0 1 8 12.03A4.5 4.5 0 0 1 8 3.97Z"
const opIcon = (fill) => `<svg class="fic" viewBox="0 0 16 16"><path d="${CA}${CB}" fill="none" stroke="currentColor" stroke-width="1" opacity=".55"/>${fill}</svg>`
const GL_SHP = {
  rect: '<svg class="fic" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="2" width="5" height="5"/><rect x="9" y="9" width="5" height="5"/></svg>',
  circle: '<svg class="fic" viewBox="0 0 16 16" fill="currentColor"><circle cx="4.5" cy="4.5" r="2.6"/><circle cx="11.5" cy="11.5" r="2.6"/></svg>',
  tri: '<svg class="fic" viewBox="0 0 16 16" fill="currentColor"><path d="M4.5 1.8l3 5.2h-6zM11.5 8.8l3 5.2h-6z"/></svg>',
}
const GL_DIR = {
  wind: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2 6h8a2 2 0 10-2-2M2 10h10a2 2 0 11-2 2"/></svg>',
  h: '<svg class="fic" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="3" width="9" height="2"/><rect x="5" y="7" width="9" height="2"/><rect x="1" y="11" width="10" height="2"/></svg>',
  v: '<svg class="fic" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2" width="2" height="9"/><rect x="7" y="5" width="2" height="9"/><rect x="11" y="1" width="2" height="10"/></svg>',
  both: '<svg class="fic" viewBox="0 0 16 16" fill="currentColor"><rect x="2" y="3" width="8" height="2"/><rect x="6" y="11" width="8" height="2"/><rect x="11" y="2" width="2" height="7"/><rect x="3" y="7" width="2" height="7"/></svg>',
}
// Icons für Schalter (Vorschlag 1, 13.11.): 16-px-Raster, Linie 1,3, Name als Tooltip + neben der Überschrift
const ic = (b) => `<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`
const FI = "fill=\"currentColor\" stroke=\"none\""
const ICN = {
  curve: {
    classic: ic('<path d="M1.5 13.5h13"/><path d="M2 13.3C5 13 6 3 8 3s3 10 6 10.3"/>'),
    capped: ic('<path d="M1.5 13.5h13"/><path d="M2 13.3c2-.3 2.6-7.3 4-7.3h4c1.4 0 2 7 4 7.3"/>'),
    haze: ic(`<circle cx="8" cy="8" r="1.8" ${FI}/><circle cx="8" cy="8" r="4.6" opacity=".55"/><circle cx="8" cy="8" r="6.6" opacity=".25"/>`),
  },
  glight: {
    glut: ic(`<circle cx="8" cy="8" r="2.6" ${FI}/><circle cx="8" cy="8" r="5.4" opacity=".6"/>`),
    russ: ic(`<circle cx="5" cy="10.5" r="1.7" ${FI}/><circle cx="9.6" cy="6.2" r="1.25" ${FI}/><circle cx="12.3" cy="10.8" r=".95" ${FI}/><path d="M2.5 13.5c2.2-.8 3.6-3 6.4-4.6S13 5.7 14 3.5" opacity=".45"/>`),
    rauch: ic('<path d="M4.5 14c-1.6-2 1.6-3 0-5s1.6-3 0-5"/><path d="M8.5 14c-1.6-2 1.6-3 0-5s1.6-3 0-5" opacity=".6"/><path d="M12.5 14c-1.6-2 1.6-3 0-5s1.6-3 0-5" opacity=".32"/>'),
  },
  def: {
    twist: ic('<path d="M4 2.5h8M4 13.5h8"/><path d="M5 2.5c0 4 6 7 6 11M11 2.5c0 4-6 7-6 11"/>'),
    bend: ic('<path d="M4 14c0-6 2.5-10 8-11.5"/><path d="M7.5 14c0-4.5 1.8-7.7 5.5-8.8" opacity=".55"/>'),
    taper: ic('<path d="M6.5 2.5h3l2.5 11h-8z"/>'),
    wave: ic('<path d="M2 8c1.5-3 3-3 4 0s2.5 3 4 0 2.5-3 4 0"/><path d="M2 12c1.5-3 3-3 4 0s2.5 3 4 0 2.5-3 4 0" opacity=".45"/>'),
    noise: ic('<path d="M8 2.5c2.2.4 2.4 1.9 4 2.4 1.7.6 1.6 3 .8 4.1-.9 1.3.2 3-1.6 3.9-1.6.8-2.4-.5-4-.1-1.9.5-3.5-.6-3.6-2.3-.1-1.6-1.4-2.4-.6-4 .8-1.7 2.9-1.3 3.5-2.8.4-.9.8-1.3 1.5-1.2z"/>'),
  },
  hull: {
    mask: ic('<path d="M8 2.5l5.5 9.5h-11z" stroke-dasharray="1.6 1.4"/><circle cx="8" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="6.2" cy="10.6" r=".8" fill="currentColor" stroke="none"/><circle cx="9.8" cy="10.4" r=".8" fill="currentColor" stroke="none"/>'),
    wall: ic('<path d="M8 2.5l5.5 9.5h-11z"/><circle cx="12.2" cy="11" r=".8" fill="currentColor" stroke="none"/><circle cx="10.4" cy="8" r=".8" fill="currentColor" stroke="none"/><circle cx="8" cy="9.5" r=".8" fill="currentColor" stroke="none"/><path d="M13.5 5.5h1.5M13.8 8h1.2" opacity=".5"/>'),
  },
  paint: {
    comb: ic('<path d="M2.5 5.5h11"/><path d="M4 5.5v4M6.3 5.5v5M8.6 5.5v5.5M10.9 5.5v5M13.2 5.5v4"/><path d="M3 13.5c3-1.5 7-1.5 10 0" opacity=".5"/>'),
    relief: ic('<path d="M2 12.5c2 0 2.5-5 6-5s4 5 6 5"/><path d="M8 2.5v3M6.4 4L8 5.6 9.6 4"/>'),
    inflate: ic('<path d="M2 12.5c2 0 2.5-6.5 6-6.5s4 6.5 6 6.5"/><path d="M8 2v2.6M6.6 3.4L8 2l1.4 1.4" opacity=".7"/>'),
    dent: ic('<path d="M2 7c2 0 2.5 5 6 5s4-5 6-5"/><path d="M8 2v3.6M6.6 4.2L8 5.6l1.4-1.4" opacity=".7"/>'),
    smooth: ic('<path d="M2 10c1.2 0 1.6-2.5 3-2.5S7 10 8 10s1.8-1.2 3-1.2 1.8.9 3 .9" opacity=".45"/><path d="M2 12.8h12"/>'),
    fur: ic('<path d="M3 13.5a5 5 0 0 1 10 0"/><path d="M4.2 10.6L2.6 8.4M6.4 9.1L5.8 5.6M9.6 9.1l.6-3.5M11.8 10.6l1.6-2.2M8 8.7V3.2"/>'),
    longer: ic('<path d="M4 14V9M8 14V3.5M12 14V7"/><path d="M6.2 5.4L8 3.5l1.8 1.9"/>'),
    shorter: ic('<path d="M4 14v-3M8 14V9.5M12 14v-3.5"/><path d="M6.2 6.6L8 8.5l1.8-1.9" opacity=".7"/><path d="M8 2.5v3" opacity=".35" stroke-dasharray="1 1.2"/>'),
    here: ic('<path d="M3 14c1.5-2.8 3.5-4.3 6-5.2"/><path d="M5 14V11M7.6 14V9.4M10.2 14v-3.2M12.8 14v-1.8"/><circle cx="12" cy="4.5" r="2" fill="currentColor" stroke="none"/>'),
    thick: ic('<path d="M4.5 14V4" stroke-width="1"/><path d="M10.5 14V4" stroke-width="3"/>'),
    size: ic(`<circle cx="5" cy="10" r="1.4" ${FI}/><circle cx="10.5" cy="7" r="3.4" ${FI}/>`),
    color: ic(`<path d="M8 2.2c2.4 3 4.2 5.2 4.2 7.6a4.2 4.2 0 0 1-8.4 0C3.8 7.4 5.6 5.2 8 2.2z" ${FI}/>`),
    grow: ic(`<circle cx="8" cy="8" r="2" ${FI}/><path d="M8 1.8v2.4M8 11.8v2.4M1.8 8h2.4M11.8 8h2.4" />`),
    shrink: ic(`<circle cx="8" cy="8" r="1.2" ${FI}/><path d="M8 2v3M8 11v3M2 8h3M11 8h3M6.4 3.6L8 5l1.6-1.4M6.4 12.4L8 11l1.6 1.4" />`),
    reset: ic('<path d="M3.5 8a4.5 4.5 0 1 0 1.4-3.3"/><path d="M3.5 2.8v2.6h2.6"/>'),
    rub: ic('<path d="M3 11.5l5.5-5.5 3 3L6 14.5H3.8z"/><path d="M8 14.5h5"/>'),
    dens: ic(`<circle cx="4" cy="5" r="1.2" ${FI}/><circle cx="8" cy="4" r="1.2" ${FI}/><circle cx="12" cy="5.5" r="1.2" ${FI}/><circle cx="5.5" cy="9" r="1.2" ${FI}/><circle cx="10" cy="9.5" r="1.2" ${FI}/><circle cx="8" cy="13" r="1.2" ${FI}/>`),
    thin: ic(`<circle cx="8" cy="8" r="5.5" stroke-dasharray="1.5 1.8"/><circle cx="5.5" cy="6" r="1" ${FI}/><circle cx="10.5" cy="10" r="1" ${FI}/>`),
    back: ic(`<circle cx="8" cy="8" r="5.5"/><circle cx="6" cy="6" r="1" ${FI}/><circle cx="10" cy="6" r="1" ${FI}/><circle cx="6" cy="10" r="1" ${FI}/><circle cx="10" cy="10" r="1" ${FI}/><circle cx="8" cy="8" r="1" ${FI}/>`),
  },
  face: {
    original: ic(`<rect x="2.5" y="2.5" width="5" height="5" ${FI}/><rect x="8.5" y="2.5" width="5" height="5" opacity=".55" ${FI}/><rect x="2.5" y="8.5" width="5" height="5" opacity=".3" ${FI}/><rect x="8.5" y="8.5" width="5" height="5"/>`),
    color: ic(`<rect x="2.5" y="2.5" width="11" height="11" ${FI}/>`),
    grad: ic('<rect x="2.5" y="2.5" width="11" height="11"/><path d="M5 2.5v11M8 2.5v11" opacity=".55"/><path d="M11 2.5v11" opacity=".25"/>'),
    front: ic(`<rect x="2" y="2" width="8" height="8" opacity=".45"/><rect x="6" y="6" width="8" height="8" ${FI}/>`),
    both: ic(`<rect x="2" y="2" width="8" height="8" ${FI}/><rect x="6" y="6" width="8" height="8" ${FI} opacity=".55"/>`),
    back: ic(`<rect x="6" y="6" width="8" height="8" ${FI} opacity=".35"/><rect x="2" y="2" width="8" height="8"/><circle cx="5" cy="5" r=".8" ${FI}/><circle cx="8" cy="4" r=".8" ${FI}/><circle cx="4" cy="8" r=".8" ${FI}/>`),
  },
  align: {
    random: ic('<path d="M3 5.5l3-2.5M9.5 4l3 1.5M4 11l2.5 2M10 12.5l2.5-3M7 8.6l2-1.2"/>'),
    wind: ic('<path d="M2 5.5h9.5a2 2 0 1 0-2-2M2 9h12M2 12.5h7.5a2 2 0 1 1-2 2"/>'),
    x: ic('<path d="M2.5 5h4M9.5 5h4M2.5 8h4M9.5 8h4M2.5 11h4M9.5 11h4" />'),
    y: ic('<path d="M5 2.5v4M5 9.5v4M8 2.5v4M8 9.5v4M11 2.5v4M11 9.5v4" />'),
    z: ic('<path d="M3 13l3.5-3.5M9.5 6.5L13 3M6 13l2-2M10 9l2-2" /><circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none"/>'),
  },
  gblend: {
    auto: ic(`<circle cx="8" cy="8" r="5.6"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" ${FI}/>`),
    add: ic(`<circle cx="6" cy="8" r="4"/><circle cx="10" cy="8" r="4"/><path d="M8 4.55a4 4 0 0 1 0 6.9 4 4 0 0 1 0-6.9z" ${FI}/>`),
    screen: ic('<circle cx="6" cy="8" r="4" opacity=".55"/><circle cx="10" cy="8" r="4" opacity=".55"/><path d="M8 4.55a4 4 0 0 1 0 6.9 4 4 0 0 1 0-6.9z" stroke-width="1.6"/>'),
    normal: ic(`<circle cx="6" cy="8" r="4" opacity=".55"/><circle cx="10" cy="8" r="4" ${FI}/>`),
  },
  lblend: {
    normal: ic(`<rect x="2" y="2" width="8" height="8" opacity=".55"/><rect x="6" y="6" width="8" height="8" ${FI}/>`),
    add: ic('<rect x="2" y="2" width="8" height="8"/><rect x="6" y="6" width="8" height="8"/><path d="M8.5 4.5v6M5.5 7.5h6" stroke-width="1.5"/>'),
    multiply: ic(`<rect x="2" y="2" width="8" height="8"/><rect x="6" y="6" width="8" height="8"/><rect x="6" y="6" width="4" height="4" ${FI}/>`),
    difference: ic(`<path d="M2 2h8v8H2zM6 6v4h4V6z" ${FI} fill-rule="evenodd"/><rect x="6" y="6" width="8" height="8"/>`),
    screen: ic('<rect x="2" y="2" width="8" height="8" opacity=".55"/><rect x="6" y="6" width="8" height="8" opacity=".55"/><path d="M8 6.2v3.6M6.2 8h3.6" stroke-width="1.2"/>'),
    overlay: ic(`<rect x="2" y="2" width="8" height="8"/><rect x="6" y="6" width="8" height="8"/><path d="M6 10V6h4z" ${FI}/>`),
    soft: ic(`<rect x="2" y="2" width="8" height="8"/><rect x="6" y="6" width="8" height="8"/><path d="M6 10V6h4z" ${FI} opacity=".45"/>`),
    exclusion: ic(`<path d="M2 2h8v8H2zM6 6v4h4V6z" ${FI} fill-rule="evenodd" opacity=".55"/><rect x="6" y="6" width="8" height="8"/>`),
  },
  glitch: {
    riss: ic('<path d="M2 4h6M5 8h9M1.5 12h7"/><path d="M8 4l-3 4 3.5 4" opacity=".55"/>'),
    kanal: ic('<rect x="2" y="3" width="8" height="8" opacity=".45"/><rect x="4" y="4" width="8" height="8" opacity=".7"/><rect x="6" y="5" width="8" height="8"/>'),
    block: ic(`<rect x="2" y="2" width="5" height="5" ${FI}/><rect x="9" y="4" width="5" height="5"/><rect x="4" y="9" width="5" height="5" opacity=".6"/>`),
  },
  scan: {
    tech: ic('<path d="M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3"/><path d="M8 6v4M6 8h4" opacity=".7"/><path d="M2 8h1M13 8h1" opacity=".5"/>'),
    brackets: ic('<path d="M5 2.5H3v11h2M11 2.5h2v11h-2"/>'),
    minimal: ic(`<circle cx="8" cy="8" r="1.4" ${FI}/><path d="M8 2v2.5M8 11.5V14" opacity=".6"/>`),
  },
  formIs: {
    all: ic(`<rect x="2.5" y="2.5" width="11" height="11" ${FI}/>`),
    nowhite: ic(`<rect x="2.5" y="2.5" width="11" height="11"/><rect x="5.5" y="5.5" width="5" height="5" ${FI}/>`),
    invert: ic(`<path d="M2.5 2.5h11v11h-11zM5.5 5.5v5h5v-5z" ${FI} fill-rule="evenodd"/>`),
  },
  fill: {
    shell: ic('<circle cx="8" cy="8" r="5.8" stroke-dasharray=".1 2.2" stroke-width="1.6"/>'),
    volume: ic(`<g ${FI}><circle cx="8" cy="8" r=".8"/><circle cx="5.5" cy="6" r=".8"/><circle cx="10.5" cy="6" r=".8"/><circle cx="5.5" cy="10" r=".8"/><circle cx="10.5" cy="10" r=".8"/><circle cx="8" cy="4" r=".8"/><circle cx="8" cy="12" r=".8"/><circle cx="3.3" cy="8" r=".8"/><circle cx="12.7" cy="8" r=".8"/></g>`),
  },
  grow: {
    fur: ic('<path d="M3 12.5a5 5 0 0 1 10 0" opacity=".6"/><path d="M3.2 11l-1.6-.6M3.9 8.8L2.6 7.6M5.5 7.2L4.9 5.6M8 6.5V4.8M10.5 7.2l.7-1.7M12.1 8.8l1.4-1.1M12.8 11l1.7-.5M4.6 9.9l-1.1-1.5M6.7 6.8l-.3-1.3M9.3 6.8l.5-1.4M11.4 9.8l1.2-1.3"/>'),
    grass: ic('<path d="M1.5 14h13"/><path d="M4 14c0-4-1-7-1.5-9M7 14c0-5 .5-8 1.5-11M10.5 14c0-3 1-6 3-8"/>'),
    hair: ic('<path d="M3 5.5c1.2-3.3 8.8-3.3 10 0" opacity=".6"/><path d="M4.2 4.6c-1 2.4 1 4-.2 6.3-.6 1.2-.3 2.4.4 3.1M8 3.6c-.8 2.8 1 4.6 0 7.1-.4 1.1 0 2.3.6 2.8M11.8 4.6c.9 2.4-.9 4.2.3 6.4.6 1.1.3 2.2-.4 2.9"/>'),
  },
  dir: {
    left: ic('<path d="M3.5 9a4.5 4.5 0 1 0 1.3-4.2"/><path d="M4.4 1.8v3.3h3.3"/>'),
    right: ic('<path d="M12.5 9a4.5 4.5 0 1 1-1.3-4.2"/><path d="M11.6 1.8v3.3H8.3"/>'),
  },
  vort: {
    flow: ic('<path d="M2 8h10.5M9.5 4.8L12.7 8l-3.2 3.2"/><path d="M2.5 4.3h4M2.5 11.7h4" opacity=".5"/>'),
    swirl: ic('<path d="M8 8.2c.8 0 1.2-.6 1-1.2-.3-.9-1.6-1-2.3-.4-1 .8-.8 2.5.4 3.1 1.6.8 3.6-.2 3.9-2 .4-2.2-1.4-4-3.6-4C5 3.7 3 5.8 3.3 8.5c.3 2.8 2.7 4.6 5.4 4.3"/>'),
    push: ic(`<circle cx="8" cy="8" r="1.6" ${FI}/><path d="M8 4.8V1.8M8 11.2v3M4.8 8h-3M11.2 8h3"/><path d="M6.6 3.2L8 1.8l1.4 1.4M6.6 12.8L8 14.2l1.4-1.4M3.2 6.6L1.8 8l1.4 1.4M12.8 6.6L14.2 8l-1.4 1.4"/>`),
  },
  stamp: {
    glitch: ic('<path d="M2 4h7M6 8h8M2 12h6"/><path d="M11 4h3M10 12h2" opacity=".5"/>'),
    scan: ic(`<path d="M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3"/><circle cx="8" cy="8" r="1.6" ${FI}/>`),
    light: ic(`<circle cx="8" cy="8" r="2.6" ${FI}/><path d="M8 1.5v1.8M8 12.7v1.8M1.5 8h1.8M12.7 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M12.6 3.4l-1.3 1.3M4.7 11.3l-1.3 1.3"/>`),
  },
  still: {
    edit: ic('<path d="M8 2l6 3-6 3-6-3z"/><path d="M2 8l6 3 6-3" opacity=".7"/><path d="M2 11l6 3 6-3" opacity=".45"/>'),
    flat: ic(`<path d="M8 4.5l6 3-6 3-6-3z" ${FI}/><path d="M2 11l6 3 6-3" opacity=".35"/>`),
    png: ic(`<g ${FI}><rect x="2" y="2" width="3.4" height="3.4"/><rect x="6.3" y="2" width="3.4" height="3.4" opacity=".5"/><rect x="10.6" y="2" width="3.4" height="3.4"/><rect x="2" y="6.3" width="3.4" height="3.4" opacity=".5"/><rect x="6.3" y="6.3" width="3.4" height="3.4"/><rect x="10.6" y="6.3" width="3.4" height="3.4" opacity=".5"/><rect x="2" y="10.6" width="3.4" height="3.4"/><rect x="6.3" y="10.6" width="3.4" height="3.4" opacity=".5"/><rect x="10.6" y="10.6" width="3.4" height="3.4"/></g>`),
  },
}
const OP_ICONS = {
  union: opIcon(`<path d="${CA}" fill="currentColor"/><path d="${CB}" fill="currentColor"/>`),
  subtract: opIcon(`<path d="${CA}${LENS}" fill="currentColor" fill-rule="evenodd"/>`),
  intersect: opIcon(`<path d="${LENS}" fill="currentColor"/>`),
  diff: opIcon(`<path d="${CA}${CB}" fill="currentColor" fill-rule="evenodd"/>`),
}
// Grundformen als Icons
const SHAPE_ICONS = {
  text: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M3 4V2.8h10V4M8 2.8v10.4M6 13.2h4"/></svg>',
  sphere: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="8" r="6"/><ellipse cx="8" cy="8" rx="6" ry="2.2" opacity=".55"/></svg>',
  cube: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M8 1.8l5.6 3.1v6.2L8 14.2l-5.6-3.1V4.9z"/><path d="M2.4 4.9L8 8l5.6-3.1M8 8v6.2" opacity=".55"/></svg>',
  torus: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><ellipse cx="8" cy="8" rx="6.5" ry="4"/><ellipse cx="8" cy="7.4" rx="2.6" ry="1.3" opacity=".7"/></svg>',
  svg: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M3 13c1.5-6 4-9 10-10-1 5-4 8.5-10 10z"/><circle cx="3" cy="13" r="1.2" fill="currentColor"/></svg>',
  flat: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M8 2.2l5.6 3.2v5.2L8 13.8l-5.6-3.2V5.4z" fill="currentColor" fill-opacity=".3"/></svg>',
}
const FLAT_ICN = {
  circle: '<svg class="fic" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.6" fill="currentColor"/></svg>',
  rect: '<svg class="fic" viewBox="0 0 16 16"><rect x="2.6" y="3.6" width="10.8" height="8.8" fill="currentColor"/></svg>',
  poly: '<svg class="fic" viewBox="0 0 16 16"><path d="M8 2.2l5.2 3v6L8 14l-5.2-3v-6z" fill="currentColor"/></svg>',
  diamond: '<svg class="fic" viewBox="0 0 16 16"><path d="M8 1.8L14.2 8 8 14.2 1.8 8z" fill="currentColor"/></svg>',
}
// sp = Pfad der flachen Quelle (source bzw. forms.n.source)
function flatSourceCtls(sp = "source") {
  const cur = () => get(S, sp) || {}
  { const c = get(S, sp); if (c) for (const k in FLAT_DEF) if (c[k] === undefined) c[k] = FLAT_DEF[k] }
  const keep = () => { if (sp === "source") lastFlat = clone(cur()) }
  const sh = cur().shape || "circle"
  const out = [segCtl(tx("ui.form2"), null, [["circle", FLAT_ICN.circle, tx("ui.kreis")], ["rect", FLAT_ICN.rect, tx("ui.rechteck")], ["poly", FLAT_ICN.poly, tx("ui.n_eck")], ["diamond", FLAT_ICN.diamond, tx("ui.raute")]], true,
    { get: () => cur().shape || "circle", pick: (v) => { edit((p) => (get(p, sp).shape = v)); keep(); renderPanel(); renderFormRows() } })]
  if (sh === "poly") out.push(slider({ label: tx("ui.ecken"), path: sp + ".sides", min: 3, max: 12, step: 1, live: false }))
  if (sh !== "circle") out.push(slider({ label: tx("ui.rundung"), path: sp + ".round", min: 0, max: 1, step: 0.05, unit: "%", live: false }))
  out.push(slider({ label: tx("ui.breite_hoehe"), path: sp + ".ratio", min: 0.25, max: 4, step: 0.05, live: false, fmt: (v) => (v >= 1 ? (+v).toFixed(2).replace(".", DEC) + " : 1" : "1 : " + (1 / v).toFixed(2).replace(".", DEC)) }))
  return out
}
// Icons statt Wörter für die HUD-Farbziele (Tooltip nennt das Element)
const HUD_ICONS = {
  frame: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="3" width="10" height="10"/></svg>',
  line: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M2 12l4-6 4 4 4-7"/><circle cx="6" cy="6" r="1.2" fill="currentColor"/><circle cx="10" cy="10" r="1.2" fill="currentColor"/></svg>',
  text: '<svg class="fic" viewBox="0 0 16 16" fill="currentColor"><path d="M3 3h10v2.4h-1.3V4.4H8.7v7.3h1.6V13H5.7v-1.3h1.6V4.4H4.3v1H3z"/></svg>',
  mark: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="3.5"/><path d="M8 1v3.5M8 11.5V15M1 8h3.5M11.5 8H15"/></svg>',
}
// 27a: Dock = diese Ebene, in Gruppen Objekt · Effekte · Bewegung (Licht/Hintergrund → Bühne, Looks → Ebenen-Menü). „plus“ (Ebenen) nur am Handy
const ORDER = ["buehne", "|buehne", "quelle", "darst", "|Effekte", "glow", "fell", "wuchs", "wind", "glitch", "scan", "|Bewegung", "pendel", "touch", "|plus", "plus"]
const TITLES = { quelle: tx("ui.quelle2"), darst: tx("ui.darstellung2"), licht: tx("ui.licht2"), fell: tx("ui.fell2"), wuchs: tx("ui.wachstum2"), glow: tx("ui.glow2"), pendel: tx("ui.animation2"), touch: tx("ui.beruehrung2"), wind: tx("ui.wind2"), glitch: tx("ui.glitch2"), scan: tx("ui.scan2"), plus: tx("ui.ebenen_faechern"), wuerfel: tx("ui.looks_zufall"), buehne: tx("html.bgCard.title.buehne_format_hintergrund") }
let mod = innerWidth < 900 ? null : "quelle", ctrls = [] // 28p2: Start ohne Wind – Panel „Quelle“ statt „Wind“
const dock = $("#dock")
$$("#toolSeg svg").forEach((s) => s.setAttribute("stroke-width", "1.35")) // 27a4: 18er-Raster auf 20 px → 1,5 px wie die Effekt-Icons
{ const v = $("#vrot svg"); if (v) v.setAttribute("stroke-width", "1.35"); const r = $("#vreset svg"); if (r) r.setAttribute("stroke-width", "1.5") }
{ const ts = $("#toolSeg"), s = document.createElement("span"); s.className = "dsep"; s.title = tx("ui.werkzeuge"); dock.append(ts, s) } // 27a2: eine Leiste – Werkzeuge vorn
ORDER.forEach((k) => {
  if (k[0] === "|") { const s = document.createElement("span"); s.className = "dsep" + (k === "|plus" ? " dplus" : k === "|buehne" ? " dbuehne" : ""); s.setAttribute("role", "separator"); s.title = k === "|plus" || k === "|buehne" ? "" : tx(k === "|Effekte" ? "ui.effekte" : "ui.bewegung"); dock.appendChild(s); return }
  const b = document.createElement("button"); b.className = "tile sh melt"; b.dataset.m = k; b.title = TITLES[k]; b.setAttribute("aria-label", TITLES[k])
  b.innerHTML = svgIcon(k) + '<span class="dot"></span>'
  let lpT = 0, lpDone = false
  let lx = 0, ly = 0
  b.addEventListener("pointermove", (e) => { if (Math.hypot(e.clientX - lx, e.clientY - ly) > 8) clearTimeout(lpT) }) // 28p: Wischen über das Dock schaltet nichts
  b.addEventListener("pointerdown", (e) => { lx = e.clientX; ly = e.clientY; lpDone = false; clearTimeout(lpT); if (!MOD_ON[k] || focusOn) return; lpT = setTimeout(() => { lpDone = true; const d = MOD_ON[k], v = !d.get(); d.set(v); tick(14); syncDockOn(); if (mod === k) renderPanel(); toast(`<b>${TITLES[k]}</b> ${v ? tx("ui.an") : tx("ui.aus")}`) }, 520) })
  ;["pointerup", "pointerleave", "pointercancel"].forEach((t) => b.addEventListener(t, () => clearTimeout(lpT)))
  b.title = TITLES[k] + (MOD_ON[k] ? tx("ed.x.lang_druecken_an_aus") : "")
  press(b, () => { if (lpDone) { lpDone = false; return } const M = MODULES[k]; if (M.action) return M.action(); if (mod === k && innerWidth < 900 && sheetPeek) { setPeek(false); return } if (mod === k && innerWidth < 900) { mod = null } else mod = k; renderPanel(true) })
  dock.appendChild(b)
})
{ const t = $('.tile[data-m="buehne"]', dock), sp = $('.dsep.dbuehne', dock); dock.prepend(t, sp) } // 28p: Bühne ganz vorn (nur Handy sichtbar)
// Drahtgitter: EIN Schalter je Ebene (Arne 29.11.: Karte und Panel liefen auseinander). Aussehen (Form, Teilung, Farbe …) gilt für alle Ebenen
const wireOnL = (i) => S.hud.wire.shape !== "off" && fxGet(i, "fx.wire")
function setWireL(i, v) {
  if (S.layers[i] && S.layers[i].locked) return toast(tx("ui.ebene_ist_gesperrt"))
  const others = S.layers.map((_, j) => j).filter((j) => j !== i)
  edit((p) => {
    const w = p.hud.wire, wasOff = w.shape === "off"
    const fxOf = (j) => { if (j === p.layer) { p.fx = p.fx || {}; return p.fx } const L = p.layers[j]; L.data = L.data || {}; L.data.fx = L.data.fx || {}; return L.data.fx }
    fxOf(i).wire = v
    if (v && wasOff) { w.shape = w.last || "sphere"; others.forEach((j) => (fxOf(j).wire = false)) } // Einschalten wirkt nur auf diese Ebene
  })
  others.forEach((j) => { const x = LE[j]; if (x) x.eng.update(flatFor(j)) })
  syncDockOn(); renderStack(); renderMixer(); if (mod) renderPanel(); syncUI()
}
function wireFold() { // 27b: Drahtgitter gehört zur Darstellung – eigener Schalter, „nur beim Scan“ als Option
  const on = wireOnL(S.layer)
  return fold("wire", tx("ui.drahtgitter"), ["hud.wire"], () => (!on ? tx("ui.aus") : `${S.hud.wire.shape === "box" ? tx("ui.wuerfel2") : tx("ui.kugel")} · ${S.hud.wire.show === "scan" ? tx("ui.nur_beim_scan") + (touchHas("scan") ? "" : tx("ed.wire.scan_aus")) : tx("ui.immer")}`), [
    toggleFn(tx("ui.drahtgitter2"), () => wireOnL(S.layer), (v) => setWireL(S.layer, v)),
    ...(on ? [
      segCtl(tx("ui.form2"), null, [["sphere", WIRE_IC.sphere, tx("ui.kugelgitter")], ["box", WIRE_IC.box, tx("ui.wuerfelrahmen")]], true, { get: () => S.hud.wire.shape, pick: (v) => { setP("hud.wire.shape", v); renderPanel() } }),
      toggleFn(tx("ui.nur_beim_scan2"), () => S.hud.wire.show === "scan", (v) => setP("hud.wire.show", v ? "scan" : "always")),
      ...(S.hud.wire.show === "scan" && !touchHas("scan") ? [note(tx("ed.wire.scan_ist_unter_beruehrung"))] : []),
      slider({ label: tx("ui.teilung"), path: "hud.wire.div", min: 1, max: 8, step: 1 }),
      slider({ label: tx("ui.abstand"), path: "hud.wire.gap", min: 0, max: 0.6, step: 0.01, unit: "%" }), // 30.11. (Arne): Abstand zur Form
      colorCtl(tx("ui.farbe"), "hud.wire.color", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#3E9B5C"] }),
      slider({ label: tx("ui.deckkraft"), path: "hud.wire.opacity", min: 0.05, max: 1, step: 0.05, unit: "%" }),
      slider({ label: tx("ui.strich"), path: "hud.wire.stroke", min: 0.25, max: 4, step: 0.25 }),
      note(tx("ed.wire.liegt_um_die_ganze")),
    ] : []),
  ])
}
function srcVal() { return isEmptyL(S.layer) ? "" : S.source.type === "svg" ? "svg" : S.source.type === "text" ? "text" : S.source.type === "flat" ? "flat" : S.source.shape }
// Text-Quelle: Eingabe (mit kurzer Pause, damit nicht jeder Buchstabe neu aufbaut), Schrift, Laufweite, Zeilenabstand
let lastText = null, lastFlat = null
// 14c: Icons für die Raum-Stile
const ROOM_ICN = {
  raster: ic('<path d="M1.5 1.5h13v13h-13z" opacity=".5"/><path d="M5 5h6v6H5z"/><path d="M1.5 14.5L5 11M14.5 14.5L11 11M1.5 1.5L5 5M14.5 1.5L11 5M8 11v3.5M5 8H1.5M11 8h3.5"/>'),
  lineal: ic('<path d="M1.5 12.5h13"/><path d="M2.5 12.5v-3M5 12.5v-1.6M7.5 12.5v-3M10 12.5v-1.6M12.5 12.5v-3"/><path d="M4 3h8v5H4z" opacity=".5"/>'),
  koord: ic('<path d="M4 10.5h3M5.5 9v3M10 10.5h3M11.5 9v3M7 5h3M8.5 3.5v3"/><path d="M1.5 14.5h13" opacity=".5"/>'),
}
const BG_ICN = {
  color: '<svg class="fic" viewBox="0 0 16 16"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="currentColor"/></svg>',
  linear: '<svg class="fic" viewBox="0 0 16 16"><defs><linearGradient id="bgiL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".1"/></linearGradient></defs><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="url(#bgiL)" stroke="currentColor" stroke-width="1"/></svg>',
  radial: '<svg class="fic" viewBox="0 0 16 16"><defs><radialGradient id="bgiR"><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".1"/></radialGradient></defs><rect x="2.5" y="2.5" width="11" height="11" rx="1.5" fill="url(#bgiR)" stroke="currentColor" stroke-width="1"/></svg>',
}
const INTRO_ICN = {
  cloud: '<svg class="fic" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="2.2"/><circle cx="2.5" cy="4" r=".9"/><circle cx="13.5" cy="3.5" r=".9"/><circle cx="2.8" cy="12.5" r=".9"/><circle cx="13" cy="12.8" r=".9"/><circle cx="8" cy="1.8" r=".7"/><circle cx="8" cy="14.3" r=".7"/></svg>',
  grow: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2 14h12"/><path d="M8 14V5M8 5l-2.5 2.5M8 5l2.5 2.5" /><path d="M4.5 14v-3M11.5 14v-2" opacity=".55"/></svg>',
  swirl: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M8 8.3c.7 0 1-.6.8-1.1-.3-.8-1.5-.9-2.1-.3-.9.8-.6 2.3.5 2.8 1.5.7 3.3-.3 3.5-1.9.3-2-1.3-3.6-3.3-3.6-2.5 0-4.3 2-4.1 4.5.3 2.6 2.6 4.3 5.1 4"/></svg>',
  scan: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2 7.5h12" /><path d="M4 3.5h8M3 5.5h10" opacity=".55"/><path d="M4 10.5h8M5 12.5h6" opacity=".2"/></svg>',
}
const AL_ICN = {
  left: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2.5 3.5h11M2.5 6.5h7M2.5 9.5h11M2.5 12.5h7"/></svg>',
  center: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2.5 3.5h11M4.5 6.5h7M2.5 9.5h11M4.5 12.5h7"/></svg>',
  right: '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2.5 3.5h11M6.5 6.5h7M2.5 9.5h11M6.5 12.5h7"/></svg>',
}
// sp = Pfad der Text-Quelle (source bzw. forms.n.source), tp = Pfad der Lage (für „Größe“; null = Größe steht schon im Panel)
// ---------- 22a: Schriftwahl – Liste nach Gruppen, jede Zeile in ihrer eigenen Schrift ----------
const SYS_FONTS = [["grotesk", tx("ui.grotesk"), "700 16px 'Helvetica Neue',Arial,sans-serif"], ["heavy", tx("ui.fett"), "900 16px 'Arial Black',Arial,sans-serif"], ["serif", tx("ui.serif"), "700 16px Georgia,serif"], ["mono", tx("ui.mono"), "700 15px Menlo,monospace"]]
let fpOpen = false, fpScroll = 0
const phFace = {}
function phPreview(id) { // Schrift für die Vorschau im Panel als CSS-Font anmelden (Regular reicht)
  if (phFace[id]) return phFace[id]
  return (phFace[id] = phBuf(PH_BY_ID[id].s.r).then((buf) => new FontFace("phx-" + id, buf).load()).then((ff) => { document.fonts.add(ff); return true }).catch(() => false))
}
const fpCss = (k) => (PH_BY_ID[k] ? `400 18px 'phx-${k}', var(--mono)` : (SYS_FONTS.find((s) => s[0] === k) || SYS_FONTS[0])[2])
const fpName = (k) => (PH_BY_ID[k] ? PH_BY_ID[k].n : (SYS_FONTS.find((s) => s[0] === k) || SYS_FONTS[0])[1])
function fontPicker(read, pick) {
  const el = document.createElement("div"); el.className = "fpick"
  const id = read() || "grotesk"
  const groups = [["sys", tx("ui.system"), SYS_FONTS.map((s) => s[0])], ...PH_FONTS.groups.map(([g, n]) => [g, n, PH_FONTS.fonts.filter((f) => f.g === g).map((f) => f.id)])]
  const order = groups.flatMap((g) => g[2])
  el.innerHTML = `<div class="label">${tx("ui.schrift")} <span class="fpn">${order.length}</span></div>` +
    `<button class="fpCur" aria-expanded="${fpOpen}" title="${tx("ui.schriften_zeigen")}"><span style="font:${fpCss(id)}">${fpName(id)}</span><i>${fpOpen ? "▴" : "▾"}</i></button>` +
    `<div class="fpList" tabindex="0"${fpOpen ? "" : " hidden"}>` + groups.map(([g, n, ids]) => `<div class="fpG">${n.toUpperCase()}</div>` +
      ids.map((k) => `<button class="fpRow${k === id ? " on" : ""}" data-f="${k}" tabindex="-1" title="${fpName(k)}"><span style="font:${fpCss(k)}">${fpName(k)}</span></button>`).join("")).join("") + `</div>`
  const cur = $(".fpCur", el), list = $(".fpList", el)
  const warm = () => { PH_FONTS.fonts.forEach((f) => phPreview(f.id)) }
  if (PH_BY_ID[id]) phPreview(id)
  if (fpOpen) { warm(); requestAnimationFrame(() => (list.scrollTop = fpScroll)) }
  cur.addEventListener("click", () => { fpOpen = !fpOpen; list.hidden = !fpOpen; cur.setAttribute("aria-expanded", fpOpen); $("i", cur).textContent = fpOpen ? "▴" : "▾"; if (fpOpen) { warm(); const on = $(".fpRow.on", list); if (on) on.scrollIntoView({ block: "nearest" }); list.focus({ preventScroll: true }) } })
  list.addEventListener("scroll", () => (fpScroll = list.scrollTop))
  list.addEventListener("click", (e) => { const b = e.target.closest(".fpRow"); if (b) { fpScroll = list.scrollTop; fpRefocus = true; pick(b.dataset.f) } })
  // Pfeiltasten: nächste/vorige Schrift – zum schnellen Durchprobieren
  el.addEventListener("keydown", (e) => {
    e.stopPropagation()
    if (!fpOpen || (e.key !== "ArrowDown" && e.key !== "ArrowUp")) return
    e.preventDefault(); const i = order.indexOf(read() || "grotesk"), j = Math.max(0, Math.min(order.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)))
    if (j !== i) { const r = $(`.fpRow[data-f="${order[j]}"]`, list); if (r) { const lt = list.scrollTop, top = r.offsetTop - list.offsetTop; fpScroll = top < lt ? top - 30 : top + r.offsetHeight > lt + list.clientHeight ? top + r.offsetHeight - list.clientHeight + 4 : lt } fpRefocus = true; pick(order[j]) }
  })
  if (fpRefocus && fpOpen) { fpRefocus = false; requestAnimationFrame(() => list.focus({ preventScroll: true })) }
  return el
}
let fpRefocus = false

function textSourceCtls(sp = "source", tp = "form.t") {
  const cur = () => get(S, sp) || {}
  { const c = get(S, sp); if (c) for (const k in TEXT_DEF) if (c[k] === undefined) c[k] = TEXT_DEF[k] } // Texte aus 10m: fehlende Felder = Standard (sieht gleich aus)
  const keep = () => (lastText = clone(cur()))
  const el = document.createElement("div")
  el.innerHTML = `<div class="label">${tx("ed.html.text_bis_4_zeilen")}</div><textarea class="text sh fr" rows="2" spellcheck="false" maxlength="100"></textarea>`
  const t = $("textarea", el); let tm = 0
  const commit = () => { clearTimeout(tm); const v = t.value.slice(0, 100); if (v === cur().text) return; edit((p) => (get(p, sp).text = v)); keep() }
  t.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(commit, 450) })
  t.addEventListener("change", commit)
  t.addEventListener("keydown", (e) => e.stopPropagation())
  el._sync = () => { if (document.activeElement !== t) t.value = cur().text || "" }
  el._sync()
  const pick = (k) => (v) => { edit((p) => (get(p, sp)[k] = v)); keep(); renderPanel() }
  const fonts = fontPicker(() => cur().font || "grotesk", pick("font"))
  const cut = segCtl(tx("ui.schnitt"), null, [["regular", `<span style="font-weight:400">Regular</span>`], ["bold", `<span style="font-weight:700">Bold</span>`], ["italic", `<i style="font-weight:700">${tx("ui.kursiv")}</i>`]], true,
    { get: () => (cur().italic ? "italic" : cur().weight === "regular" ? "regular" : "bold"), pick: (v) => { edit((p) => { const q = get(p, sp); if (v === "italic") q.italic = !q.italic; else { q.weight = v; q.italic = false } }); keep(); renderPanel() } })
  const out = [el, fonts, cut]
  { const ph = PH_BY_ID[cur().font]
    if (ph) { const s = ph.s, n = [s.b ? "" : tx("ui.kein_bold"), s.i ? "" : tx("ed.textSourceCtls.kursiv_wird_schraeg_gestellt")].filter(Boolean).join(" · "); if (n) out.push(note(n))
      const m = phMissing[cur().font]; if (m) out.push(note(`<span style="color:var(--signal)">${tx("ed.html.fehlt_in_dieser_schrift", { v: m.replace(/[<>&]/g, "") })}</span> ${tx("ui.wird_ausgelassen")}`)) } }
  if (tp) out.push(slider({ label: tx("ui.schriftgroesse"), path: tp + ".s", min: 0.2, max: 2.5, step: 0.02, fmt: (v) => Math.round(v * 100), unit: "%" }))
  out.push(
    slider({ label: tx("ui.laufweite"), path: sp + ".tracking", min: -0.1, max: 0.5, step: 0.01, live: false, fmt: (v) => (Math.abs(v) < 0.001 ? "0" : (v > 0 ? "+" : "−") + Math.round(Math.abs(v) * 100)) }),
    slider({ label: tx("ui.zeilenabstand"), path: sp + ".leading", min: 0.7, max: 1.6, step: 0.05, live: false }),
    slider({ label: tx("ui.breite"), path: sp + ".width", min: 0.6, max: 1.6, step: 0.02, live: false, fmt: (v) => Math.round((v || 1) * 100), unit: "%" }),
  )
  if (!cur().fit) out.push(segCtl(tx("ui.ausrichtung"), null, [["left", AL_ICN.left, tx("ui.links")], ["center", AL_ICN.center, tx("ui.mittig")], ["right", AL_ICN.right, tx("ui.rechts")]], false, { get: () => cur().align || "center", pick: pick("align") }))
  out.push(
    toggle(tx("ui.gleiche_breite_plakat"), sp + ".fit", () => renderPanel()),
    toggle(tx("ui.versalien"), sp + ".caps"),
    toggle(tx("ui.kerning"), sp + ".kern"),
    note(tx("ed.textSourceCtls.gleiche_breite_jede_zeile")))
  return out
}
function pickSource(v) {
  if (isEmptyL(S.layer)) fillNext = true
  if (v === "text") {
    if (S.source.type === "text") return
    edit((p) => (p.source = lastText ? clone(lastText) : clone(TEXT_DEF)))
    if (S.form.extrusion < 0.2) setP("form.extrusion", 0.45) // Text braucht etwas Tiefe, sonst wirkt er wie ein Aufkleber
  } else if (v === "flat") {
    if (S.source.type === "flat") return
    edit((p) => (p.source = clone(lastFlat || FLAT_DEF)))
    if (S.form.extrusion > 0.2) setP("form.extrusion", 0.08) // flach heißt flach – Extrusion bleibt einstellbar (z. B. Sechseck als Prisma)
  } else if (v === "svg") {
    if (S.source.type === "svg") return
    const last = lastSvg
    edit((p) => (p.source = last ? clone(last) : { type: "svg", builtin: "as-logo", name: tx("ui.as_logo"), mode: "all" }))
  } else edit((p) => (p.source = { type: "primitive", shape: v }))
  renderPanel()
}
let lastSvg = null
// ---------- Fokus (global): das offene Werkzeug wird festgehalten ----------
// Bühne macht nur noch die Geste des Werkzeugs (keine Touch-Effekte, keine Stempel), Panel klappt nicht ein,
// Dock/Werkzeug-Schalter/Stempel-Wahl sind gedimmt – Antippen erklärt und bietet „Lösen“ an.
let focusOn = false
function setFocus(b, quiet) {
  if (b && !mod) return
  focusOn = !!b; document.body.classList.toggle("focus", focusOn)
  if (typeof ALL !== "undefined") ALL.setFocus(focusOn)
  $$(".ppin").forEach((x) => { x.classList.toggle("on", focusOn); x.setAttribute("aria-pressed", focusOn) })
  if (focusOn) setPeek(false)
  tick(focusOn ? 12 : 8)
  if (!quiet) toast(focusOn ? tx("ed.setFocus.fokus_nur_pin_loesen", { v: MODULES[mod].title.toLowerCase() }) : tx("ui.fokus_geloest"))
}
const focusBlock = (e) => {
  if (!focusOn) return
  e.stopPropagation(); e.preventDefault(); tick(6)
  toast(tx("ui.fokus_ist_an"), () => setFocus(false), tx("ui.loesen"))
}
;["#dockW", "#toolW", "#stampSeg", "#glAnchorSeg", "#lstack", "#mixer"].forEach((q) => { const el = $(q); if (el) { el.addEventListener("pointerdown", focusBlock, true); el.addEventListener("click", focusBlock, true) } })
// ---------- Handy: Panel als Sheet ----------
// Tippen/Ziehen auf der Bühne klappt das Panel zur Titelzeile ein (Griffe des Moduls bleiben auf der Bühne),
// Antippen der Zeile klappt es auf, nach unten wischen klappt ein, ✕ schließt ganz. Offen rückt das Objekt nach oben.
let sheetPeek = false, stageLift = 0
const isPhone = () => innerWidth < 900
function setPeek(b) { if (!isPhone() || !mod) b = false; if (b === sheetPeek && $("#panelW").classList.contains("peek") === b) { syncSheet(); return } sheetPeek = b; $("#panelW").classList.toggle("peek", b); syncSheet() }
function syncSheet() {
  const vis = document.body.classList.contains("visitor")
  document.body.classList.toggle("sheet-open", isPhone() && !!mod && !sheetPeek && !vis)
  placeTool(); requestAnimationFrame(liftStage)
}
function liftStage() {
  let lift = 0
  if (isPhone() && mod && !sheetPeek && $("#panelW").style.display !== "none" && !document.body.classList.contains("visitor")) {
    const top = $("#outW").getBoundingClientRect().bottom + 8, bot = $("#panelW").getBoundingClientRect().top - 8
    lift = Math.min(0, Math.round((top + bot) / 2 - innerHeight / 2))
  }
  if (lift !== stageLift) { stageLift = lift; stage.style.transform = lift ? `translateY(${lift}px)` : "" }
}
function closePanel() { mod = null; renderPanel(); tick(8) }
// Panel, das sich „von selbst“ meldet (Werkzeugwechsel, Form auf der Bühne angetippt):
// Desktop zeigt es wie gehabt. Am Handy öffnet es nie von allein – ist gerade eines offen, wechselt nur der Inhalt.
function autoPanel(k, anim) {
  const wasOpen = !!mod && !sheetPeek
  mod = k
  if (isPhone() && !wasOpen) { sheetPeek = true; $("#panelW").classList.add("peek"); renderPanel(false) }
  else renderPanel(anim)
}
$("#panel").addEventListener("click", (e) => {
  if (e.target.closest(".ppin")) { e.stopPropagation(); setFocus(!focusOn); return }
  if (e.target.closest(".ptog")) { e.stopPropagation(); const d = MOD_ON[mod]; if (d) { tick(8); d.set(!d.get()); renderPanel(); syncUI() } return }
  if (e.target.closest(".pclose")) { e.stopPropagation(); if (focusOn) setFocus(false, true); closePanel(); return }
  if (e.target.closest(".grip")) { setPeek(!sheetPeek); tick(6); return }
  if (sheetPeek) { setPeek(false); tick(6) }
})
// nach unten wischen am Griff oder Titel = einklappen
;(() => {
  let y0 = null
  $("#panel").addEventListener("pointerdown", (e) => { if (isPhone() && !sheetPeek && e.target.closest(".grip,h2")) y0 = e.clientY })
  addEventListener("pointermove", (e) => { if (y0 !== null && e.clientY - y0 > 36) { y0 = null; setPeek(true); tick(6) } })
  addEventListener("pointerup", () => (y0 = null))
})()
// Bühne berühren schließt das Panel (Handy) – die Geste selbst (drehen, stempeln, Wind) läuft ganz normal weiter.
// Die Kachel bleibt markiert, die Griffe des Moduls bleiben auf der Bühne; ein Tipp auf die Kachel öffnet wieder. Fokus-Pin hält offen.
stage.addEventListener("pointerdown", () => { if (isPhone() && mod && !sheetPeek && !focusOn) setPeek(true) }, true)
function renderPanel(...a) { if (growPick && mod !== "wuchs") { growPick = false; ALL.setSeedPick(null); document.body.classList.remove("seedpick") } return renderPanelInner(...a) }
function renderPanelInner(anim) {
  const P = $("#panel"), pw = $("#panelW")
  $$(".tile", dock).forEach((t) => t.classList.toggle("on", t.dataset.m === mod || (t.dataset.m === "buehne" && mod === "hgrund"))); document.body.classList.toggle("windpanel", mod === "wind")
  document.body.classList.toggle("wind-on", mod === "wind" && !document.body.classList.contains("visitor"))
  if (!mod && focusOn) setFocus(false, true)
  if (!mod) { pw.style.display = "none"; sheetPeek = false; pw.classList.remove("peek"); syncSheet(); return }
  pw.style.display = ""
  const M = MODULES[mod]
  const keepY = !anim && P.dataset.m === mod ? P.scrollTop : 0; P.dataset.m = mod // 26a: gleiches Panel neu aufgebaut → Scrollposition bleibt
  P.innerHTML = `<div class="lockNote">${tx("ed.html.ebene_gesperrt_schloss_auf")}</div><button class="grip" aria-label="${tx("ui.panel_ein_ausklappen")}"></button>${MOD_ON[mod] ? `<button class="sw sh fr ptog${MOD_ON[mod].get() ? " on" : ""}" role="switch" aria-checked="${MOD_ON[mod].get()}" aria-label="${tx("ed.html.an_aus", { title: M.title })}" title="${tx("ed.html.an_aus", { title: M.title })}"></button>` : ""}<button class="ppin sh${focusOn ? " on" : ""}" aria-label="${tx("ui.fokus")}" aria-pressed="${focusOn}" title="${tx("ed.html.fokus_nur_dieses_werkzeug")}"><svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M5 1.5h4l-.6 4 2.6 2.4H3l2.6-2.4z"/><path d="M7 8v4.5"/></svg></button><button class="pclose sh" aria-label="${tx("ui.panel_schliessen")}" title="${tx("ui.schliessen_esc")}"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg></button><h2>${M.title}</h2><div class="sub">${M.sub}</div><div class="focusTag">${tx("ed.html.fokus", { title: M.title })}</div>`; P.appendChild(P.querySelector(".focusTag")); P.appendChild(P.querySelector(".lockNote"))
  { const h = $("h2", P); if (h) requestAnimationFrame(() => { let fs = 22; h.style.fontSize = ""; while (h.scrollWidth > h.clientWidth + 1 && fs > 13) h.style.fontSize = --fs + "px" }) }
  foldPhoneOpen = false
  ctrls = M.build()
  if (MOD_ON[mod] && !MOD_ON[mod].get()) { const k = mod, b = button(tx("ed.mod.einschalten", { v: TITLES[k] || M.title }), () => { MOD_ON[k].set(true); syncDockOn(); renderPanel(); syncUI() }, "primary", true); b.classList.add("onBtn", "keepOn"); ctrls.unshift(b) } // 27a2
  ctrls.forEach((c) => { c.classList.add("pc"); P.appendChild(c) })
  if (keepY) { P.scrollTop = keepY; requestAnimationFrame(() => (P.scrollTop = keepY)) }
  syncModOff()
  requestAnimationFrame(() => $$(".segx", P).forEach((s) => s._place && s._place()))
  if (anim && !reduce) { P.classList.remove("swap"); void P.offsetWidth; P.classList.add("swap") }
  if (anim) setPeek(false); else syncSheet()
  applyLock()
}
function changed(keys) { return keys.some((k) => JSON.stringify(get(S, k)) !== JSON.stringify(get(DEFAULT, k))) }

let lastStSig = ""
let lastMotZero = null
function syncUI() {
  { const z = S.layers[S.layer].motion < 0.05; if (lastMotZero !== null && z !== lastMotZero && mod === "wind") { lastMotZero = z; renderPanel() } lastMotZero = z }
  ctrls.forEach((c) => c._sync && c._sync())
  if (document.body.classList.contains("paused")) try { syncStampOff() } catch (e) {} // 26a
  { const o = $("#cFx"); if (o) { const n = fxRow(S.layer); n.id = "cFx"; o.replaceWith(n) } } // 18a: Effekt-Schalter auf der Karte aktuell halten
  $$(".tile", dock).forEach((t) => { const M = MODULES[t.dataset.m]; t.classList.toggle("changed", !MOD_ON[t.dataset.m] && (DOT_ON[t.dataset.m] ? DOT_ON[t.dataset.m]() : !!(M.keys && changed(M.keys)))) }) // 27a2: bei Effekten zeigt der Punkt „an“
  // Ebene / Dock-Label
  const s = S.source
  const name = srcName(s)
  const emp = isEmptyL(S.layer)
  $("#layerCard").classList.toggle("empty", emp)
  document.body.classList.toggle("lempty", emp)
  $("#emptyHintT").textContent = S.layers.length > 1 ? tx("ed.syncUI.ebene_ist_leer", { v: S.layer + 1 }) : tx("ui.leere_ebene")
  if ($("#layerName").contentEditable !== "true") $("#layerName").textContent = S.layers[S.layer].name ? S.layers[S.layer].name.toUpperCase() : emp ? tx("ui.leer") : name
  let meta = s.type === "text" ? tx("ui.text") : tx("ui.grundform")
  if (s.type === "svg") meta = s.builtin ? tx("ed.src.svg_eingebaut") : s.inline ? tx("ed.syncUI.svg_eingebettet", { v: fmtKB(s.inline.length) }) : tx("ed.syncUI.svg_verknuepft", { v: fmtKB(s.link ? s.link.size : 0) })
  if (missingLink) meta = tx("ui.verknuepfung_fehlt")
  if (emp) meta = tx("ui.noch_kein_objekt")
  $("#layerMeta").textContent = meta
  $("#layerCard").classList.toggle("missing", !!missingLink)
  if (!formsDragging) renderFormRows()
  mixCtls.forEach((c) => c._sync && c._sync())
  const stSig = S.layer + "|" + S.layers.map((l, i) => l.id + l.blend + l.color + l.visible + l.locked + !!l.empty + l.name + (i === S.layer ? "" : layerLabel(i))).join(",")
  if (stSig !== lastStSig) { lastStSig = stSig; renderStack() }
  // Ausgabe-Leiste
  const narrow = innerWidth < 900 // 11a: am Handy kurze Beschriftung, damit die Leiste ohne Scrollen passt
  $("#aspectBtn").textContent = narrow ? (FMT_BY_ID[S.output.format] ? FMT_BY_ID[S.output.format][1] : `${S.output.w}×${S.output.h}`) : tx("ed.syncUI.ausgabe") + fmtName(S.output) // 11d: am Handy nur der Name
  $("#bgMeta").textContent = stageMeta()
  const bp = $("#bgPrev"); bp.style.background = bgCss(S.background); bp.classList.toggle("off", !S.background.enabled)
  $("#bgEye").innerHTML = S.background.enabled ? EYE_ON : EYE_OFF; $("#bgCard").classList.toggle("on", mod === "hgrund")
  const cz = Math.round(S.camera.zoom * 100), moved = S.camera.x || S.camera.y
  $("#cropBtn").textContent = narrow ? `${cz} %${moved ? " ·⇄" : ""}` : tx("ed.syncUI.ausschnitt", { cz: cz, v: moved ? tx("ed.syncUI.versetzt") : "" })
  $("#cropBtn").classList.toggle("dimmed", cz === 100 && !moved)
  $("#bgSw").classList.toggle("on", S.background.enabled)
  $$("#bgSwatches .swatch[data-v]").forEach((b) => b.classList.toggle("on", S.background.enabled && b.dataset.v === S.background.color))
  const fb = $("#frameBg"); fb.style.background = bgCss(S.background); fb.style.opacity = S.background.enabled ? 1 : 0
  drawInf(); drawRoom(); drawBgEl()
  updateFrame()
  // Besucher
  syncVisFx() // 26a2
  try { growEnsureSeeds() } catch (e) {} // 26a3
  syncDockOn()
  { const pn = $("#projName"); pn.dataset.ph = tx("ui.unbenannt"); if (document.activeElement !== pn) pn.textContent = UNTITLED.has(S.meta.name) ? "" : S.meta.name } // 28i: „Unbenannt“ ist Platzhalter, kein Text
  drawWind()
  syncVReset()
}

// ---------- Rahmen F: jederzeit an/aus, Deckkraft frei – unabhängig von Hintergrund und Ausschnitt ----------
let frameOn = !!UIST.frame
function updateFrame() {
  const on = frameOn
  $("#frame").classList.toggle("on", on); $("#frameBtn").classList.toggle("on", on); $("#frame").classList.toggle("lines", UIST.frameMode === "lines")
  $("#frame").style.setProperty("--fop", UIST.frameOpacity)
  { const fl = $("#frameLbl"); if (fl) fl.textContent = on ? (UIST.frameMode === "lines" ? tx("ui.rahmen_linien") : tx("ui.rahmen_umfeld")) : tx("ui.rahmen_aus") } // 27a3
  const ob = $("#frameOpBtn"); ob.title = tx("ed.updateFrame.rahmen_optionen") + (on ? (UIST.frameMode === "lines" ? tx("ui.rahmen_linien") : tx("ui.rahmen_umfeld")) : tx("ui.rahmen_aus")) + (UIST.guides === false ? tx("ed.updateFrame.ohne_griffe") : ""); ob.classList.toggle("dimmed", !on && UIST.guides !== false)
  const vf = $("#visFrame"); if (vf) vf.textContent = on ? tx("ui.rahmen_aus") : tx("ui.rahmen_an")
}
// 28p: Griffe-Symbol = Rahmen mit Eckpunkten (das Auge heißt in Phasik schon „sichtbar“)
const HANDLE_IC = (on) => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4.5 3h7M4.5 13h7M3 4.5v7M13 4.5v7" stroke-dasharray="${on ? "none" : "1.6 1.6"}"/><rect x="1.6" y="1.6" width="2.8" height="2.8"/><rect x="11.6" y="1.6" width="2.8" height="2.8"/><rect x="1.6" y="11.6" width="2.8" height="2.8"/><rect x="11.6" y="11.6" width="2.8" height="2.8"/>${on ? "" : '<path d="M2 14L14 2" stroke-linecap="round"/>'}</svg>`
// 23a: Griffe & Hilfslinien – sichtbarer Schalter (statt nur Taste G im Ansicht-Menü)
function syncGuideBtn() {
  const b = $("#guideBtn"); if (!b) return
  const on = UIST.guides !== false
  b.classList.toggle("off", !on); b.setAttribute("aria-pressed", String(!on))
  b.innerHTML = HANDLE_IC(on) + `<span class="gl">${on ? tx("ui.griffe") : tx("ui.griffe_aus")}</span><kbd>G</kbd>`
}
function toggleGuides() { UIST.guides = UIST.guides === false; uiChanged(); tick(8); toast(UIST.guides ? tx("ed.toggleGuides.griffe_hilfslinien_an_g") : tx("ed.toggleGuides.griffe_hilfslinien_aus_nur")) }
function guideRow() {
  const el = document.createElement("div"); el.className = "row"
  el.innerHTML = `<span class="grow">${tx("ui.griffe_zeigen")} <span class="gtag">G</span></span><button class="sw sh fr" role="switch" aria-label="${tx("ed.html.griffe_auf_der_buehne")}"></button>`
  const b = $("button", el)
  b.addEventListener("click", () => toggleGuides())
  el._sync = () => { const on = UIST.guides !== false; b.classList.toggle("on", on); b.setAttribute("aria-checked", on) }
  el._sync(); return el
}
function setFrame(on) { frameOn = UIST.frame = !!on; saveUI(); updateFrame(); frameCtls.forEach((c) => c._sync && c._sync()) }
function saveUI() { try { localStorage.setItem("phasik-prototyp-01-ui", JSON.stringify(UIST)) } catch (e) {} }
function uiChanged() {
  document.body.classList.toggle("noguides", UIST.guides === false); syncHandles(); drawInf(true); drawRoom(true); drawBgEl(true); syncGuideBtn()
  frameOn = !!UIST.frame; saveUI(); updateFrame(); frameCtls.forEach((c) => c._sync && c._sync())
  if (engine) ALL.setShape({ radius: UIST.shapeRadius, hard: UIST.shapeHard, keep: UIST.shapeKeep })
  syncBrush()
  ctrls.forEach((c) => c._sync && c._sync()) // 17c1
  vidCtls.forEach((c) => c._sync && c._sync()); if (typeof vidInfo === "function" && $("#exp").classList.contains("open")) vidInfo() // 20a: sonst blieben Daumen und Wert stehen, obwohl sich der Wert änderte
}
// 11d: am Handy öffnet der Rahmen-Knopf das Ansicht-Menü (Rahmen an/aus, Deckkraft, Griffe) – die Textzeile dafür passt dort nicht in die Leiste
function cycleFrame() {
  if (!frameOn) { UIST.frameMode = "dim"; setFrame(true); toast(tx("ed.cycleFrame.rahmen_umfeld_zurueckgenommen_f")) }
  else if (UIST.frameMode !== "lines") { UIST.frameMode = "lines"; saveUI(); updateFrame(); frameCtls.forEach((c) => c._sync && c._sync()); toast(tx("ed.cycleFrame.rahmen_nur_linien_f")) }
  else { setFrame(false) }
}
press($("#guideBtn"), () => toggleGuides())
let frLp = false, frLpT = 0 // 27a3: lang drücken / Rechtsklick = Rahmen-Optionen
const openFramePop = () => { $("#bgPop").classList.remove("open"); $("#framePop").classList.add("open") }
$("#frameBtn").addEventListener("pointerdown", () => { frLp = false; clearTimeout(frLpT); frLpT = setTimeout(() => { frLp = true; tick(14); openFramePop() }, 520) })
;["pointerup", "pointerleave", "pointercancel"].forEach((ev) => $("#frameBtn").addEventListener(ev, () => clearTimeout(frLpT)))
$("#frameBtn").addEventListener("contextmenu", (e) => { e.preventDefault(); frLp = true; openFramePop() })
press($("#frameBtn"), () => { if (frLp) { frLp = false; return } if (isPhone()) { $("#bgPop").classList.remove("open"); $("#framePop").classList.toggle("open") } else cycleFrame() })
let frameCtls = []
;(() => {
  const box = $("#framePopBox")
  frameCtls = [
    sectionHead(tx("ui.ansicht")),
    toggle(tx("ui.rahmen_zeigen"), "ui.frame"),
    segCtl(tx("ui.rahmen"), "ui.frameMode", [["dim", tx("ui.umfeld_zurueck"), tx("ed.x.ausserhalb_des_rahmens_abgedunkelt")], ["lines", tx("ui.nur_linien"), tx("ed.x.nur_linien_und_ecken")]], true),
    slider({ label: tx("ui.deckkraft"), path: "ui.frameOpacity", min: 0.2, max: 1, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) }),
    toggle(tx("ed.x.hintergrund_ueber_den_rahmen"), "ui.infinite"),
    toggle(tx("ui.griffe_hilfslinien"), "ui.guides"),
    note(tx("ed.x.nur_was_du_beim")),
  ]
  frameCtls.forEach((c) => box.appendChild(c))
})()
document.body.classList.toggle("noguides", UIST.guides === false)
$("#visFrame").addEventListener("click", (e) => { e.stopPropagation(); setFrame(!frameOn); tick(8) })
$("#frameOpBtn").addEventListener("click", (e) => { e.stopPropagation(); $("#bgPop").classList.remove("open"); $("#framePop").classList.toggle("open") })

// ---------- Ausgabe & Hintergrund ----------
$("#cropBtn").addEventListener("click", () => { if (S.camera.zoom !== 1 || S.camera.x || S.camera.y) { resetView(); toast(tx("ui.ausschnitt_zurueckgesetzt")) } })
function setFormat(id, w, h) {
  tick(8)
  edit((p) => { Object.assign(p.output, { format: id, w, h, aspect: ratioLabel(w, h) }) })
  ALL.setCamera(fitCam(innerWidth, innerHeight)); layout(); setFrame(true); renderFmt()
}
function fmtFold() { // 27a: Format als Abschnitt der Bühne – gleiche Chips wie im Format-Popup
  const w = document.createElement("div"); w.className = "fmtIn"
  const draw = () => { const box = $("#fmtBox"), keep = box.innerHTML; renderFmt(); w.innerHTML = ""; while (box.firstChild) w.appendChild(box.firstChild); box.innerHTML = keep }
  draw(); w.addEventListener("click", (e) => { if (e.target.closest(".fchip")) setTimeout(() => { if (mod === "hgrund") renderPanel() }, 0) })
  const f = fold("format", tx("ui.format"), ["output"], () => fmtName(S.output), [w]); f.classList.add("keepOn"); return f
}
function renderFmt() {
  const box = $("#fmtBox"), o = S.output
  const ico = (w, h) => { const k = 14 / Math.max(w, h); return `<i style="width:${Math.max(4, Math.round(w * k))}px;height:${Math.max(4, Math.round(h * k))}px"></i>` }
  box.innerHTML = FORMATS.map(([g, list]) => `<div class="fgrp"><div class="label">${g.toUpperCase()}</div><div class="fchips">${list.map(([id, n, w, h]) =>
    `<button class="fchip sh${o.format === id ? " on" : ""}" data-id="${id}" title="${n} · ${w} × ${h} px">${ico(w, h)}<span>${n}<small>${w}×${h}</small></span></button>`).join("")}</div></div>`).join("") +
    `<div class="fgrp"><div class="label">${tx("ui.benutzerdefiniert")}</div><div class="fcustom"><input id="fmtW" inputmode="numeric" aria-label="${tx("ui.breite_in_pixel")}" value="${o.w}"><span>×</span><input id="fmtH" inputmode="numeric" aria-label="${tx("ui.hoehe_in_pixel")}" value="${o.h}"><span class="sub">px</span></div>` +
    `<div class="note" style="margin:0 0 8px">${tx("ed.html.enter_uebernimmt_print_formate")}</div></div>`
  $$(".fchip", box).forEach((b) => b.addEventListener("click", () => { const f = FMT_BY_ID[b.dataset.id]; setFormat(f[0], f[2], f[3]) }))
  $$(".fcustom input", box).forEach((inp) => inp.addEventListener("keydown", (e) => {
    e.stopPropagation()
    if (e.key !== "Enter") return
    const fc = inp.closest(".fcustom"), w = Math.round(+$("input", fc).value), h = Math.round(+$$("input", fc)[1].value)
    if (w >= 16 && h >= 16 && w <= 8000 && h <= 8000) setFormat("custom", w, h); else toast(tx("ed.renderFmt.breite_und_hoehe_zwischen"))
  }))
}
$("#aspectBtn").addEventListener("click", (e) => { e.stopPropagation(); $("#bgPop").classList.remove("open"); $("#framePop").classList.remove("open"); renderFmt(); $("#fmtPop").classList.toggle("open") })
;["#1A1816", "#0B0C0F", "#ECE6DB", "#FFFFFF", "#E8461E", "#2F7BD8"].forEach((c) => {
  const b = document.createElement("button"); b.className = "swatch sh"; b.style.setProperty("--c", c); b.dataset.v = c; b.title = c
  b.addEventListener("click", () => { tick(8); edit((p) => { p.background.enabled = true; p.background.color = c }) })
  $("#bgSwatches").appendChild(b)
})
function stageMeta() { return [FMT_BY_ID[S.output.format] ? FMT_BY_ID[S.output.format][1] : `${S.output.w}×${S.output.h}`, S.background.enabled ? bgName(S.background) : "transparent", S.room.on && tx("ui.raum2"), S.light.enabled && tx("ui.licht2")].filter(Boolean).join(" · ") } // 27a
function openBg() { tick(8); $("#framePop").classList.remove("open"); $("#fmtPop").classList.remove("open"); if (mod === "hgrund" && !sheetPeek) closePanel(); else { mod = "hgrund"; renderPanel(true) } syncUI() }
$("#stage").addEventListener("pointerdown", () => { if (isPhone() && $("#mixer").classList.contains("open")) toggleMixer(false) }, true) // 28p: Antippen der Bühne schließt das Ebenen-Blatt
$("#bgCard").addEventListener("click", (e) => { if (e.target.closest("#bgEye")) { e.stopPropagation(); tick(8); edit((p) => (p.background.enabled = !p.background.enabled)); toast(S.background.enabled ? tx("ed.x.hintergrund_an_wird_exportiert") : tx("ed.x.hintergrund_aus_export_transparent")); if (mod === "hgrund") renderPanel(); return } openBg() })
$("#bgSw").addEventListener("click", () => { tick(8); edit((p) => (p.background.enabled = !p.background.enabled)) })
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest("#bgPop,#bgBtn")) $("#bgPop").classList.remove("open")
  if (!e.target.closest("#framePop,#frameOpBtn,#frameBtn")) $("#framePop").classList.remove("open")
  if (!e.target.closest("#fmtPop,#aspectBtn")) $("#fmtPop").classList.remove("open")
})

// ---------- Kopf ----------
seg($("#modeSeg"), "edit", (v) => setVisitor(v === "visit"))
let visitAnim = 0, visitSave = null
function restoreVisit() {
  const v = visitSave; visitSave = null
  if (!v) return
  clearTimeout(hist.t)
  if (JSON.stringify(S) !== v.S) {
    S = JSON.parse(v.S); hist.stack = hist.stack.slice(0, v.hi + 1); hist.i = Math.min(v.hi, hist.stack.length - 1)
    reconcileEngines(); sceneSig = ""; apply(); layout(); refreshCustomShape().then(() => renderPanel()); renderStack(); renderMixer(); save()
  }
  LE.forEach((x) => { const s = v.views.find((o) => o.id === x.id); if (s) x.eng.restoreView(s.v) })
  camView = v.camView; camFree = false
  if (v.camFree) setCamFree()
  else { $("#vname").textContent = VNAMES[camView]; $("#vname").classList.remove("free"); $$("#vcube .vf").forEach((f) => f.classList.toggle("on", f.dataset.v === camView)) }
  if (frameOn !== v.frameOn) setFrame(v.frameOn)
  syncVReset()
}
function setVisitor(on) {
  const was = document.body.classList.contains("visitor")
  if (on && !was) {
    // Sandkasten: alles, was in der Vorschau passiert (drehen, Effekte, Standbild), ist beim Zurück vergessen
    clearTimeout(hist.t); commitHistory()
    visitSave = { S: JSON.stringify(S), hi: hist.i, views: LE.map((x) => ({ id: x.id, v: x.eng.saveView() })), camView, camFree, frameOn }
  }
  document.body.classList.toggle("visitor", on); $("#modeSeg")._set(on ? "visit" : "edit")
  if (on && !frameOn) setFrame(true) // Vorschau zeigt den Ausgabe-Rahmen – mit F jederzeit ausblendbar
  if (engine) engine.setTool(on ? "rotate" : tool) // Besucher drehen nur
  syncHandles()
  updateFrame(); renderPanel(); syncTransport(); if (on) { ALL.intro(); $$(".pop").forEach((p) => p.classList.remove("open")) }
  // Rahmen-Passung weich umblenden
  cancelAnimationFrame(visitAnim)
  const from = visitK, to = on ? 1 : 0, t0 = performance.now(), dur = reduce ? 0 : 420
  const stepV = (now) => {
    const q = dur ? Math.min(1, (now - t0) / dur) : 1
    visitK = from + (to - from) * q
    ALL.setCamera(fitCam(innerWidth, innerHeight)); layout()
    if (q < 1) visitAnim = requestAnimationFrame(stepV)
  }
  visitAnim = requestAnimationFrame(stepV)
  if (!on && was) { restoreVisit(); syncTransport() }
}
let theme = "light"
try { theme = localStorage.getItem(LS + "-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") } catch (e) {}
function setTheme(t) { theme = t; document.body.classList.toggle("dark", t === "dark"); try { localStorage.setItem(LS + "-theme", t) } catch (e) {} apply(); drawMini() }
seg($("#themeSeg"), theme, (v) => setTheme(v))
$("#projName").addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); e.target.blur() } })
$("#projName").addEventListener("blur", (e) => { const n = e.target.textContent.trim() || tx("ui.unbenannt"); edit((p) => (p.meta.name = n.slice(0, 40))) })
// 28i: Klicks aufs Namensfeld gehören nur dem Feld – nie der Bühne; beim Antippen ist der ganze Name markiert
$("#logo").addEventListener("pointerdown", (e) => e.stopPropagation())
$("#projName").addEventListener("focus", (e) => { const r = document.createRange(); r.selectNodeContents(e.target); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r) })

// ---------- Formen der Ebene: Auswahl, Anordnen, Kombinieren ----------
let selForm = 0, arrT0 = null, arrWheelT = 0
const OPS = { union: ["∪", tx("ui.vereinen")], subtract: ["−", tx("ui.abziehen")], intersect: ["∩", tx("ui.schneiden")], diff: ["⊕", tx("ui.differenz")] }
const formCount = () => 1 + S.forms.length
const getT = (p, i) => (i === 0 ? p.form.t : p.forms[i - 1].t)
const r3 = (n) => Math.round(n * 1000) / 1000
function formLabel(i) { return srcName(i === 0 ? S.source : S.forms[i - 1].source) }
function renderFormRows() {
  const box = $("#formRows"); if (!box) return
  if (selForm >= formCount()) selForm = 0
  const one = formCount() === 1
  let h = ""
  for (let i = 0; i < formCount(); i++) {
    const op = i === 0 ? "" : OPS[S.forms[i - 1].op][0], on = tool === "arrange" && i === selForm
    const hid = formHidden(i)
    h += `<div class="frow sh${on ? " on" : ""}${hid ? " hid" : ""}" data-i="${i}" role="button" tabindex="0" title="${i === 0 ? tx("ui.basis") : OPS[S.forms[i - 1].op][1]}"><span class="op">${op || "●"}</span><span class="fn">${escX(formLabel(i))}</span><span class="ft">${i === 0 ? tx("ui.basis") : OPS[S.forms[i - 1].op][1]}</span>` +
      `<span class="fx">${formCount() < 6 ? `<button class="fdup" aria-label="${tx("ui.form_duplizieren")}" title="${tx("ui.form_duplizieren")} (⌘D)">${DUP_IC}</button>` : ""}` + (one ? "</span>" : `<button class="feye" aria-label="${hid ? tx("ui.einblenden") : tx("ui.ausblenden")}" title="${hid ? tx("ui.einblenden") : tx("ui.ausblenden")}">${(hid ? EYE_OFF : EYE_ON).replace(/width="16" height="16"/, 'width="13" height="13"')}</button><button class="fdel" aria-label="${tx("ui.form_entfernen")}" title="${tx("ui.form_entfernen")}"><svg width="9" height="9" viewBox="0 0 10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 2l6 6M8 2L2 8"/></svg></button></span>`) + `</div>`
  }
  if (formCount() < 6) h += `<button class="frow add" id="addForm"><span class="op">+</span><span class="fn">${tx("ui.form_hinzufuegen")}</span></button><div class="fmenu" id="formMenu">${[["sphere", tx("ui.kugel")], ["cube", tx("ui.wuerfel2")], ["torus", tx("ui.torus2")], ["flat", tx("ui.flache_form")], ["text", tx("ui.text")], ["svg", tx("ed.addForm.svg_laden")]].map(([k, n]) => `<button class="sh" data-k="${k}" title="${n}" aria-label="${n}">${SHAPE_ICONS[k]}</button>`).join("")}</div>`
  box.innerHTML = h // Liste immer sichtbar, auch bei nur einer Form (Arne 29.11.)
  $$(".frow[data-i]", box).forEach((b) => {
    const i = +b.dataset.i
    b.addEventListener("click", (e) => {
      if (e.target.closest(".feye")) { e.stopPropagation(); return toggleFormVis(i) }
      if (e.target.closest(".fdel")) { e.stopPropagation(); return removeForm(i) }
      if (e.target.closest(".fdup")) { e.stopPropagation(); return dupForm(i) }
      tick(6); selForm = i; if (tool !== "arrange") setTool("arrange"); else { autoPanel("anord", true); renderFormRows() }
    })
  })
  const add = $("#addForm", box); if (add) add.addEventListener("click", () => { tick(6); $("#formMenu").classList.toggle("open") })
  $$("#formMenu button", box).forEach((b) => b.addEventListener("click", () => addForm(b.dataset.k)))
}
const formHidden = (i) => (i === 0 ? !!S.form.hidden : !!S.forms[i - 1].hidden)
function toggleFormVis(i) {
  const visible = formCount() - [...Array(formCount()).keys()].filter(formHidden).length
  if (!formHidden(i) && visible <= 1) return toast(tx("ed.toggleFormVis.eine_form_bleibt_sichtbar"))
  tick(8); edit((p) => { if (i === 0) p.form.hidden = !p.form.hidden; else p.forms[i - 1].hidden = !p.forms[i - 1].hidden })
  renderFormRows(); renderPanel(); renderMixer()
}
function removeForm(i) {
  if (formCount() < 2) return toast(tx("ed.removeForm.die_einzige_form_loeschst"))
  tick(10)
  const name = formLabel(i)
  edit((p) => {
    if (i === 0) { const f = p.forms.shift(); p.source = f.source; p.form.t = f.t; p.form.hidden = !!f.hidden } // nächste Form wird Basis
    else p.forms.splice(i - 1, 1)
    if (p.form.hidden && p.forms.every((f) => f.hidden)) p.form.hidden = false // eine Form bleibt immer sichtbar
  })
  selForm = 0; refreshCustomShape(); renderFormRows(); renderPanel(); renderMixer(); syncUI()
  toast(tx("ed.removeForm.entfernt", { name: escX(name) }) + (i === 0 ? tx("ed.removeForm.naechste_form_ist_jetzt") : ""), () => undo(-1))
}
// Form duplizieren (Arne 29.11.): Kopie liegt genau auf dem Original und ist gleich ausgewählt – ziehen oder per Zahl verschieben
const DUP_IC = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="1.5" y="3.5" width="7" height="7"/><path d="M3.5 3.5V1.5h7v7h-2"/></svg>'
function dupForm(i) {
  if (formCount() >= 6) return toast(tx("ed.dupForm.maximal"))
  if (S.layers[S.layer] && S.layers[S.layer].locked) return toast(tx("ui.ebene_ist_gesperrt"))
  const name = formLabel(i)
  edit((p) => { const f = i === 0 ? { source: clone(p.source), op: "union", t: clone(p.form.t) } : clone(p.forms[i - 1]); f.hidden = false; p.forms.splice(i, 0, f) })
  selForm = i + 1; refreshCustomShape(); if (tool !== "arrange") setTool("arrange"); else { renderPanel(); renderFormRows() }
  renderMixer(); syncUI(); toast(tx("ed.dupForm.dupliziert", { name: escX(name) }), () => undo(-1))
}
// Neue Formen landen mittig auf der Grundform (Arne 29.11.: vorher schräg versetzt, musste immer nachgerückt werden)
const baseXYZ = (p) => ({ x: p.form.t.x ?? 0, y: p.form.t.y ?? 0, z: p.form.t.z ?? 0 })
function addForm(k) {
  if (k === "svg") { pendingFormSvg = Date.now(); $("#fileIn").click(); return }
  const n = S.forms.length, txt = k === "text", flat = k === "flat"
  edit((p) => p.forms.push({ source: txt ? clone(lastText || TEXT_DEF) : flat ? clone(lastFlat || FLAT_DEF) : { type: "primitive", shape: k }, op: "union", t: { ...clone(DEFAULT.form.t), ...baseXYZ(p), s: 0.6 } }))
  selForm = n + 1; setTool("arrange"); toast(tx("ed.addForm.hinzugefuegt_ziehen_zum_verschieben", { v: txt ? tx("ui.text") : flat ? tx("ui.flache_form") : NAMES[k] }))
}
let pendingFormSvg = false
function arrangeEvent(kind, fi, v) {
  if (kind === "pick") {
    if (fi < 0) return
    fi = FORM_MAP[fi] ?? fi
    selForm = fi; arrT0 = clone(getT(S, fi))
    autoPanel("anord", true); renderFormRows(); return
  }
  if (!arrT0) return
  if (kind !== "pick" && fi >= 0) fi = FORM_MAP[fi] ?? fi
  if (kind === "move") { formsDragging = true; edit((p) => { const t = getT(p, fi); t.x = r3(arrT0.x + v.x); t.y = r3(arrT0.y + v.y); t.z = r3(arrT0.z + v.z) }, { live: true }); syncUI(); return }
  if (kind === "rotate") { formsDragging = true; edit((p) => { getT(p, fi).rz = Math.round(((arrT0.rz + v + 540) % 360) - 180) }, { live: true }); syncUI(); return }
  if (kind === "end") { if (formsDragging) { formsDragging = false; apply(); commitHistory(); syncUI() } arrT0 = null }
}
// Griffe am Auswahl-Rahmen: Ecken skalieren (gleichmäßig, von der Mitte aus), Knopf oben dreht um die Blickachse
;(() => {
  const fb = $("#formBox")
  const center = () => { const r = fb.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 } }
  const start = (el, kind) => el.addEventListener("pointerdown", (e) => {
    if (isLocked()) return toast(tx("ui.ebene_ist_gesperrt"))
    e.stopPropagation(); e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add("on"); tick(6)
    const i = Math.min(selForm, formCount() - 1), t0 = clone(getT(S, i)), c = center()
    const d0 = Math.max(8, Math.hypot(e.clientX - c.x, e.clientY - c.y)), a0 = Math.atan2(e.clientY - c.y, e.clientX - c.x)
    formsDragging = true
    const info = $(".ginfo", fb), deg = (v) => Math.round(((v + 540) % 360) - 180)
    fb.classList.add("drag")
    const mv = (ev) => {
      if (kind === "sx" || kind === "sy") {
        // Kante: Abstand zur Mitte entlang der Bildschirm-Achse → Streckung in X bzw. Y der Form
        // vorzeichenrichtig: über die Mitte hinaus ziehen staucht bis aufs Minimum, statt wieder zu wachsen
        const d0 = kind === "sx" ? e.clientX - c.x : e.clientY - c.y, d1 = kind === "sx" ? ev.clientX - c.x : ev.clientY - c.y
        const a = Math.max(0.02, (d1 * Math.sign(d0 || 1)) / Math.max(8, Math.abs(d0)))
        const v = Math.round(Math.max(0.1, Math.min(4, (t0[kind] ?? 1) * a)) * 100) / 100
        edit((p) => { getT(p, i)[kind] = v }, { live: true }); info.textContent = (kind === "sx" ? tx("ed.mv.breite") : tx("ed.mv.hoehe")) + Math.round(v * 100) + " %"; syncUI(); return
      }
      if (kind === "tilt") {
        // Kipp-Knopf wie ein Kugelkopf: waagerecht ziehen dreht um Y, senkrecht um X (0,5° je Pixel)
        let dy = (ev.clientX - e.clientX) * 0.5, dx = (ev.clientY - e.clientY) * 0.5
        if (ev.shiftKey) { dx = Math.round(dx / 15) * 15; dy = Math.round(dy / 15) * 15 }
        const rx = deg((t0.rx || 0) + dx), ry = deg((t0.ry || 0) + dy)
        edit((p) => { const t = getT(p, i); t.rx = rx; t.ry = ry }, { live: true }); info.textContent = `X ${rx}° · Y ${ry}°`; syncUI(); return
      }
      if (kind === "scale") { const k = Math.hypot(ev.clientX - c.x, ev.clientY - c.y) / d0; edit((p) => { getT(p, i).s = Math.round(Math.max(0.2, Math.min(2.5, t0.s * k)) * 100) / 100 }, { live: true }) }
      else { let da = ((Math.atan2(ev.clientY - c.y, ev.clientX - c.x) - a0) * 180) / Math.PI; if (ev.shiftKey) da = Math.round(da / 15) * 15
        edit((p) => { getT(p, i).rz = Math.round((((t0.rz || 0) - da + 540) % 360) - 180) }, { live: true }); info.textContent = `Z ${getT(S, i).rz}°` }
      if (kind === "scale") info.textContent = tx("ed.mv.groesse") + Math.round(getT(S, i).s * 100) + " %"
      syncUI()
    }
    const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.classList.remove("on"); fb.classList.remove("drag"); formsDragging = false; apply(); commitHistory(); syncUI(); tick(8) }
    el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up)
  })
  $$("i", fb).forEach((el) => start(el, "scale")); start($(".rot", fb), "rotate"); start($(".tilt", fb), "tilt")
  $$("u", fb).forEach((el) => start(el, el.dataset.e === "l" || el.dataset.e === "r" ? "sx" : "sy"))
})()
// Auswahl-Rahmen der gewählten Form (nur im Anordnen-Werkzeug)
;(function boxLoop() {
  const fb = $("#formBox")
  if (engine && tool === "arrange" && !document.body.classList.contains("visitor")) {
    const ei = engIdx(Math.min(selForm, formCount() - 1)), b = ei < 0 ? null : engine.formBox(ei)
    if (b) { fb.classList.toggle("inner", !!b.inner); fb.style.left = b.x0 - 8 + "px"; fb.style.top = b.y0 - 8 + "px"; fb.style.width = b.x1 - b.x0 + 16 + "px"; fb.style.height = b.y1 - b.y0 + 16 + "px"; fb.querySelector("span").textContent = `${Math.min(selForm, formCount() - 1) + 1} · ${formLabel(Math.min(selForm, formCount() - 1))}${b.inner ? tx("ed.formBox.innen") : ""}`; fb.classList.add("on") }
    else fb.classList.remove("on")
  } else fb.classList.remove("on")
  requestAnimationFrame(boxLoop)
})()

// ---------- Werkzeug: Drehen / Formen ----------
let tool = "rotate"
// 16b: Malstand speichern (alle Kanäle in paint.d; altes Feld v1 wird dabei geleert)
// 16c: Fellfarbe des Pinsels (Standard Tinte; „signal“ = Signalfarbe)
function furColHex(p) { const c = p && p.paint && p.paint.furColor; return !c || c === "auto" ? "#1A1816" : c === "signal" ? "#E8461E" : c }
function savePaint(url) { const box = engine && engine.paintBoxGet(); edit((p) => { p.paint = { ...clone(DEFAULT.paint), ...(p.paint || {}) }; p.paint.d = url; p.paint.v1 = ""; p.paint.box = url && box ? box.map((v) => +v.toFixed(4)) : [0, 0, 0] }) }
const PCH = { dens: 0, size: 1, color: 2, furLen: 3, furThick: 4, furCol: 5, relief: 6, comb: 7 }
const PCH_MODES = {
  // 16c: Fell – „Hinmalen“ nur, wenn das Fell nur dort wachsen soll, wo gemalt ist
  get furLen() { return S.paint && S.paint.furOnly ? [["here", "here", tx("ui.fell_hinmalen")], ["paint", "longer", tx("ui.laenger")], ["shrink", "shorter", tx("ui.kuerzer")], ["erase", "rub", tx("ui.wegnehmen")]] : [["paint", "longer", tx("ui.laenger")], ["shrink", "shorter", tx("ui.kuerzer_bis_kahl")], ["erase", "reset", tx("ui.zuruecksetzen")]] },
  relief: [["paint", "inflate", tx("ui.aufblasen")], ["shrink", "dent", tx("ui.eindruecken")], ["smooth", "smooth", tx("ui.glaetten")], ["erase", "reset", tx("ui.zuruecksetzen")]],
  furThick: [["paint", "grow", tx("ui.dicker")], ["shrink", "shrink", tx("ui.duenner")], ["erase", "reset", tx("ui.zuruecksetzen")]],
  furCol: [["paint", "color", tx("ui.fellfarbe_auftragen")], ["erase", "rub", tx("ui.fellfarbe_wegnehmen")]],
  comb: [["paint", "comb", tx("ed.x.kaemmen_haare_folgen_dem")], ["erase", "reset", tx("ed.x.zuruecksetzen_haare_wachsen_wieder")]],
  dens: [["paint", "thin", tx("ui.ausduennen")], ["erase", "back", tx("ui.zurueckholen")]],
  size: [["paint", "grow", tx("ui.groesser")], ["shrink", "shrink", tx("ui.kleiner")], ["erase", "reset", tx("ui.zuruecksetzen")]],
  color: [["paint", "color", tx("ui.farbe_auftragen")], ["erase", "rub", tx("ui.farbe_wegnehmen")]],
}
// 16a: Pinsel – Größe am Handy nie zu klein, Ring folgt dem Zeiger
let lastBrushR
function syncBrush() {
  const b = UIST.brush; if (isPhone() && b.r < 28) b.r = 28
  if (!PCH_MODES[b.chan || "dens"].some((m) => m[0] === b.mode)) b.mode = PCH_MODES[b.chan || "dens"][0][0]
  const pc = S.paint && S.paint.color && S.paint.color !== "signal" ? S.paint.color : "#E8461E"
  const fc = furColHex(S)
  if (typeof ALL !== "undefined" && ALL.setBrush) ALL.setBrush({ ...b, ch: PCH[b.chan || "dens"], color: pc, furColor: fc })
  if (lastBrushR !== undefined && lastBrushR !== b.r && window.brushPreview) brushPreview() // 18a: Größe geändert → Ring kurz zeigen
  lastBrushR = b.r
  const ring = $("#brushRing"); if (ring) { ring.style.width = ring.style.height = b.r * 2 + "px"; ring.classList.toggle("erase", b.mode === "erase"); ring.style.borderColor = b.mode === "erase" ? "" : b.chan === "color" ? pc : b.chan === "furCol" ? fc : "" }
}
const HINTS = { paint: tx("ed.x.malen_auf_der_form"), rotate: tx("ed.x.ziehen_dreht_die_ansicht"), shape: tx("ed.x.ziehen_verformt_pinch_staucht"), arrange: tx("ed.x.form_antippen_ziehen_verschiebt") }
// Hinweis bricht zwischen den Teilen um (nie mitten im Teil); Platz = bis kurz vor den Werkzeug-Schalter
function setHint(t) { $("#hint").innerHTML = t.split(" · ").map((x) => `<span>${x}</span>`).join(" · "); placeTool() }
// Übersicht Navigation & Tastenkürzel (später Teil der How-to-Seite) + Notausgang fürs Scrollrad
function toggleKeys(on) { const k = $("#keys"); if (on === undefined) on = !k.classList.contains("open"); k.classList.toggle("open", on); if (on) requestAnimationFrame(() => $("#wheelSeg")._place && $("#wheelSeg")._place()) }
$("#keysBtn").addEventListener("click", () => { tick(8); toggleKeys(true) })
// 28f: Feedback – Tally-Formular; Version, Sprache und Gerät gehen als versteckte Felder mit
const FEEDBACK_URL = lang === "de" ? "https://tally.so/r/larL1o" : "https://tally.so/r/4arLDA" // 28g: Tally-Formulare DE/EN
$("#fbBtn").addEventListener("click", () => {
  tick(8)
  if (!FEEDBACK_URL) return toast(tx("ed.fb.kommt_bald"))
  const ua = navigator.userAgent, dev = /iPad|Macintosh.*Mobile|Tablet/.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua)) ? "tablet" : /Mobi|Android|iPhone/.test(ua) ? "phone" : "desktop"
  const br = /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "other"
  const q = new URLSearchParams({ version: RELEASE, lang, device: dev, browser: br, screen: innerWidth + "x" + innerHeight })
  window.open(FEEDBACK_URL + (FEEDBACK_URL.includes("?") ? "&" : "?") + q, "_blank", "noopener")
})
$("#keys").addEventListener("click", (e) => { if (e.target.id === "keys" || e.target.closest("#keysClose")) toggleKeys(false) })
seg($("#wheelSeg"), UIST.wheel, (v) => { UIST.wheel = v; wheelKind = null; saveUI(); tick(8) })
seg($("#langSeg"), lang, (v) => { if (v !== lang) { tick(8); save(); setLang(v) } }) // Sprache: speichert die Szene, lädt neu
let toolPrevMod = null // 12a: Panel, das vor Anordnen/Verformen offen war
function setTool(t, quiet) {
  if (mod !== "formen" && mod !== "anord" && mod !== "malen") toolPrevMod = mod
  tool = t === "shape" || t === "arrange" || t === "paint" ? t : "rotate"
  if (tool !== "rotate" && isLocked()) { toast(tx("ed.setTool.ebene_ist_gesperrt_nur")); tool = "rotate" }
  if (engine) engine.setTool(tool)
  $("#toolSeg")._set(tool); { const vr = $("#vrot"); if (vr) vr.classList.toggle("on", tool === "rotate") } stage.classList.toggle("shape", tool === "shape"); stage.classList.toggle("arrange", tool === "arrange"); stage.classList.toggle("paint", tool === "paint"); setHint(HINTS[tool])
  if (tool !== "paint") $("#brushRing").classList.remove("on", "ghost", "pv")
  syncBrush()
  if (tool === "paint" && window.brushPreview) brushPreview() // 18a: Pinselgröße gleich sehen
  if (tool === "shape") autoPanel("formen", !quiet)
  else if (tool === "arrange") autoPanel("anord", !quiet)
  else if (tool === "paint") autoPanel("malen", !quiet)
  else if (mod === "formen" || mod === "anord" || mod === "malen") { mod = innerWidth < 900 ? null : toolPrevMod; renderPanel(!quiet) }
  renderFormRows()
  if (!quiet) tick(8)
}
seg($("#toolSeg"), "rotate", (v) => setTool(v))
$("#vrot").addEventListener("click", (e) => { e.stopPropagation(); setTool("rotate") }) // 27a2
;(() => {
  const ring = document.createElement("div"); ring.id = "brushRing"; ring.innerHTML = "<i></i>"; document.body.appendChild(ring)
  // 18a: Ring auch am Handy – folgt dem Finger beim Malen, bleibt danach schwach stehen; Größe ändern zeigt ihn kurz deutlich
  let last = null, pvT = 0, mouse = false
  const place = (x, y) => { ring.style.left = x + "px"; ring.style.top = y + "px"; last = [x, y] }
  const off = () => ring.classList.remove("on", "ghost", "pv")
  stage.addEventListener("pointerdown", (e) => { if (tool !== "paint" || !e.isPrimary) return; mouse = e.pointerType === "mouse"; place(e.clientX, e.clientY); ring.classList.remove("ghost"); ring.classList.add("on") })
  stage.addEventListener("pointermove", (e) => {
    if (tool !== "paint") return off()
    if (e.pointerType === "touch" && !e.buttons && !e.pressure) return
    mouse = e.pointerType === "mouse"; place(e.clientX, e.clientY); ring.classList.remove("ghost"); ring.classList.add("on")
  })
  stage.addEventListener("pointerup", (e) => { if (tool === "paint" && e.pointerType !== "mouse") { ring.classList.remove("on"); ring.classList.add("ghost") } })
  stage.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") ring.classList.remove("on") })
  window.brushPreview = () => {
    if (tool !== "paint") return off()
    if (!last) { // Mitte des sichtbaren Bühnenbereichs (am Handy über dem Panel)
      const pw = $("#panelW"), r = pw && pw.getBoundingClientRect(), bottom = isPhone() && r && r.height && r.top > 80 ? r.top : innerHeight
      place(innerWidth / 2, Math.min(innerHeight / 2, (90 + bottom) / 2))
    } else place(last[0], last[1])
    ring.classList.add("on", "pv"); ring.classList.remove("ghost"); clearTimeout(pvT)
    pvT = setTimeout(() => { ring.classList.remove("pv"); if (!mouse) { ring.classList.remove("on"); ring.classList.add("ghost") } }, 1100)
  }
  syncBrush()
})()
// Handy: erster Tipp wählt das Werkzeug, ein Tipp auf das schon aktive Werkzeug öffnet bzw. schließt sein Panel
;(() => {
  const PAN = { shape: "formen", arrange: "anord", paint: "malen" }
  let before = null
  $("#toolSeg").addEventListener("pointerdown", () => (before = tool), true)
  $$("#toolSeg button[data-v]").forEach((b) => b.addEventListener("click", () => { if (!isPhone() && before === tool && tool === b.dataset.v && PAN[b.dataset.v] && !focusOn) setTool("rotate") }, true))
  $$("#toolSeg button[data-v]").forEach((b) => b.addEventListener("click", () => {
    const k = PAN[b.dataset.v]
    if (!isPhone() && k && !focusOn && before === tool && tool === b.dataset.v) { setTool("rotate"); return } // 27a2
    if (!isPhone() || !k || focusOn || tool !== b.dataset.v) return
    if (before === tool) { if (mod === k && !sheetPeek) setPeek(true); else { mod = k; renderPanel(true) } tick(6) }
    else if (!sessionStorageGet("tool-hint")) { sessionStorageSet("tool-hint", 1); toast(tx("ed.x.nochmal_antippen_oeffnet_die")) }
  }))
})()
function placeTool() {
  const d = $("#dockW").getBoundingClientRect(), t = $("#toolW")
  if (innerWidth < 900) {
    t.style.left = "auto"; t.style.right = "16px"; t.style.bottom = innerHeight - d.top + 10 + "px"
    $("#camW").style.bottom = innerHeight - d.top + 10 + "px"
    { const hw = $("#helpW"), cw = $("#camW"); hw.style.bottom = innerHeight - d.top + 10 + Math.max(0, (cw.offsetHeight - hw.offsetHeight) / 2) + "px" } // 28f: Hilfe/Feedback rechts neben dem Würfel
    // offenes Panel reicht bis ans Dock (Schalter ist dann ausgeblendet), eingeklappt sitzt es über dem Schalter
    const overDock = innerHeight - d.top + 10 + "px", overTool = innerHeight - d.top + 10 + t.offsetHeight + 10 + "px"
    $("#panelW").style.bottom = document.body.classList.contains("sheet-open") ? overDock : overTool; $("#mixer").style.bottom = overTool
  } else {
    $("#panelW").style.bottom = ""; $("#mixer").style.bottom = ""
    t.style.right = "auto"
    const tl = d.left - t.offsetWidth - 12
    // 20d: kein Platz links vom Dock (schmale Tablets) → Werkzeuge sitzen über dem Dock, bündig links
    if (tl < 16) { t.style.left = Math.max(16, d.left) + "px"; t.style.bottom = innerHeight - d.top + 10 + "px" }
    else { t.style.left = tl + "px"; t.style.bottom = innerHeight - d.bottom + (d.height - t.offsetHeight) / 2 + "px" }
  }
  // Hinweiszeile: schmaler als der Raum bis zum Schalter; Kamera rückt über die Zeile, wenn sie zweizeilig wird
  const h = $("#hint"), cam = $("#camW")
  if (innerWidth >= 900) {
    const room = d.left - 40 - 20 // 27a2: Werkzeuge sitzen im Dock
    h.style.display = room < 150 ? "none" : ""; h.style.maxWidth = Math.min(430, room) + "px"
    const hw = $("#helpW"); hw.style.bottom = ""; hw.style.left = ""; let base = 36 + hw.offsetHeight + 10
    // 28f: Dock zu nah (Tablet) → Würfel über die Dock-Kante, Hilfe/Feedback in derselben Reihe rechts daneben
    { const hr = hw.getBoundingClientRect(); if (hr.right + 12 > d.left && hr.bottom > d.top - 10) { base = innerHeight - d.top + 10; const cr = cam.getBoundingClientRect(); hw.style.left = cr.left + cam.offsetWidth + 10 + "px"; hw.style.bottom = base + Math.max(0, (cam.offsetHeight - hw.offsetHeight) / 2) + "px" } } // 28f: Hilfe/Feedback unten, Hinweiszeile darüber
    h.style.bottom = base + "px"
    cam.style.bottom = (h.style.display === "none" ? base : base + h.offsetHeight + 14) + "px"
    // 20d: Ansichtswürfel nie unter den Werkzeugen – kollidiert er, rückt er darüber
    cam.style.left = ""
    const tr = t.getBoundingClientRect(), cr = cam.getBoundingClientRect()
    if (cr.right + 12 > tr.left && cr.left < tr.right + 12 && cr.bottom + 10 > tr.top && cr.top < tr.bottom + 10) { cam.style.bottom = innerHeight - tr.top + 12 + "px"; cam.style.left = tr.left + "px" }
    placeStats()
  }
}
// 20d: Statuszeile – reicht der Platz rechts vom Dock nicht, steht sie über dem Dock (Text ändert sich laufend, darum auch im Takt prüfen)
function placeStats() {
  if (innerWidth < 900) return
  const st = $("#stats"), d = $("#dockW").getBoundingClientRect(); st.style.bottom = ""
  const sr = st.getBoundingClientRect()
  if (sr.width && sr.left < d.right + 16 && sr.top < d.bottom && sr.bottom > d.top) st.style.bottom = innerHeight - d.top + 10 + "px"
  const ls = $("#lstats"), lr = ls.getBoundingClientRect(), cm = $("#camW").getBoundingClientRect(), tw = $("#toolW").getBoundingClientRect()
  const hit = (r) => r.width && lr.bottom + 10 > r.top && lr.top < r.bottom && lr.left < r.right && lr.right > r.left
  ls.style.opacity = hit(cm) || hit(tw) ? "0" : ""
}
addEventListener("resize", () => { if (!isPhone()) setPeek(false); placeTool(); liftStage() })

// ---------- Kamera ----------
let camView = "front", camFree = false, pickView = null
// Ansicht frei gedreht: Name zeigt „Frei“, keine Würfelfläche mehr aktiv
function setCamFree() { if (camFree) return; camFree = true; $("#vname").textContent = tx("ui.frei"); $("#vname").classList.add("free"); $$("#vcube .vf").forEach((f) => f.classList.remove("on")); syncVReset() }
// Reset-Knopf nur kräftig, wenn es etwas zurückzusetzen gibt
function syncVReset() { const b = $("#vreset"); if (b) b.classList.toggle("idle", !camFree && camView === "front" && S.camera.zoom === 1 && !S.camera.x && !S.camera.y) }
function resetHome() { setCrop({ zoom: 1, panX: 0, panY: 0 }, true); pickView ? pickView("front") : ALL.setView("front"); syncVReset() }
// Ansichtswürfel
const VNAMES = { front: tx("ui.vorn"), back: tx("ui.hinten"), side: tx("ui.rechts"), left: tx("ui.links"), top: tx("ui.oben"), bottom: tx("ui.unten") }
;(() => {
  const cube = $("#vcube"), rot = document.createElement("div"); rot.className = "rot"
  const iso = document.createElement("div"); iso.className = "iso"
  $$(".vf", cube).forEach((f) => rot.appendChild(f)); iso.appendChild(rot); cube.appendChild(iso)
  const pick = (v) => { camView = v; ALL.setView(v); tick(8); camFree = false; $("#vname").textContent = VNAMES[v]; $("#vname").classList.remove("free"); $$(".vf", cube).forEach((f) => f.classList.toggle("on", f.dataset.v === v)); syncVReset() }
  pickView = pick
  $$(".vf", cube).forEach((f) => f.addEventListener("click", (e) => { e.stopPropagation(); pick(f.dataset.v) }))
  cube.addEventListener("dblclick", (e) => { e.preventDefault(); pick("front") })
  $("#vreset").addEventListener("click", (e) => { e.stopPropagation(); tick(8); resetHome() })
  // Drehen auf der Bühne (Werkzeug Drehen, mehr als ein paar Pixel) → Ansicht ist „Frei“
  let rd = null
  stage.addEventListener("pointerdown", (e) => { rd = tool === "rotate" && !spaceHeld && !e.altKey && e.button === 0 ? { x: e.clientX, y: e.clientY } : null }, true)
  stage.addEventListener("pointermove", (e) => { if (rd && touches.size < 2 && Math.hypot(e.clientX - rd.x, e.clientY - rd.y) > 6) { rd = null; setCamFree() } }, true)
  addEventListener("pointerup", () => (rd = null), true)
  const m = new THREE.Matrix4()
  ;(function spin() {
    if (engine && engine.getState) {
      m.makeRotationFromQuaternion(engine.getState().body)
      const e = m.elements.slice()
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) if ((r === 1) !== (c === 1)) e[c * 4 + r] = -e[c * 4 + r] // y zeigt im CSS nach unten
      rot.style.transform = `matrix3d(${e.map((x) => x.toFixed(4)).join(",")})`
    }
    requestAnimationFrame(spin)
  })()
  $$(".vf", cube).forEach((f) => f.classList.toggle("on", f.dataset.v === "front"))
})()

// ---------- Besucher ----------
// 26a2: Vorschau – vier Schalter statt Durchschalten; Glühen und Blitz dazu
const visFxOn = (k) => (k === "glitch" || k === "scan" ? [k, "both"].includes(S.interaction.touch) : !!(S.interaction[k] && S.interaction[k].on))
function syncVisFx() { $$("#visFx button").forEach((b) => { const on = visFxOn(b.dataset.k); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on) }) }
$$("#visFx button").forEach((b) => b.addEventListener("click", () => {
  const k = b.dataset.k; tick(8)
  edit((p) => {
    if (k === "glitch" || k === "scan") {
      let G = ["glitch", "both"].includes(p.interaction.touch), Sc = ["scan", "both"].includes(p.interaction.touch)
      if (k === "glitch") G = !G; else Sc = !Sc
      p.interaction.touch = G && Sc ? "both" : G ? "glitch" : Sc ? "scan" : "none"
    } else { p.interaction[k] = { ...clone(DEFAULT.interaction[k]), ...(p.interaction[k] || {}) }; p.interaction[k].on = !p.interaction[k].on }
  })
  syncVisFx()
}))

// ---------- Ebene ----------
$("#addLayer").addEventListener("click", () => { tick(8); addLayer() })
$("#fanBtn").addEventListener("click", () => { tick(8); toggleMixer() })
press($("#mixAdd"), () => addLayer())
$("#mixClose").addEventListener("click", () => toggleMixer(false))
$("#mixLooks").addEventListener("click", () => { tick(8); toggleMixer(false); mod = "wuerfel"; renderPanel(true) }) // 27a

// Karussell: hintere Karten (zyklisch: aktive+1, +2 …) schauen oben heraus; Klick, Scrollen oder Wischen holt sie nach vorn
const GHOST_P = 17, ADD_P = 26 // sichtbarer Streifen je Karte / der Geisterkarte „+“
function renderStack(anim) {
  const box = $("#ghosts"), n = S.layers.length, card = $("#layerCard")
  box.innerHTML = ""
  const back = Math.min(3, n - 1)
  for (let k = back; k >= 1; k--) {
    const i = (S.layer + k) % n, L = S.layers[i]
    const g = document.createElement("button"); g.className = "lghost sh fr" + (L.visible ? "" : " off"); g.style.setProperty("--gc", lcolOf(L))
    g.style.top = (back - k) * GHOST_P + "px"; g.style.setProperty("--s", 1 - k * 0.045); g.style.opacity = 1 - (k - 1) * 0.18; g.style.filter = `brightness(${1 - k * 0.09})`; g.style.zIndex = 4 - k
    g.setAttribute("aria-label", tx("ed.renderStack.ebene_nach_vorn_holen", { v: i + 1 }))
    g.innerHTML = `<span class="sh fr"><b>${escX(layerLabel(i))}</b><em style="font-style:normal">${i + 1}/${n}${L.blend !== "normal" ? " · " + BLEND_NAMES[L.blend] : ""}</em></span>`
    g.addEventListener("click", () => { stackDir = 1; switchLayer(i) })
    box.appendChild(g)
  }
  // ganz hinten: Geisterkarte zum Anlegen (solange Platz ist)
  const canAdd = n < MAX_LAYERS
  if (canAdd) {
    $$(".lghost", box).forEach((g) => (g.style.top = parseFloat(g.style.top) + ADD_P + "px"))
    const a = document.createElement("button"); a.className = "lghost addg sh fr"; a.style.top = "0px"; a.style.setProperty("--s", 1 - (back + 1) * 0.045); a.style.zIndex = 0
    a.setAttribute("aria-label", tx("ui.neue_leere_ebene")); a.title = tx("ed.renderStack.neue_leere_ebene_grundform")
    a.innerHTML = `<span class="sh fr"><b>+</b><em style="font-style:normal">${tx("ui.neue_ebene")}</em><i class="addScene" title="${tx("ed.addScene.title")}">${tx("ui.szene_als_ebenen")}</i></span>`
    a.addEventListener("click", (e) => { e.stopPropagation(); tick(8); if (e.target.closest(".addScene")) return $("#sceneIn").click(); addLayer() })
    box.insertBefore(a, box.firstChild)
  }
  $("#lstack").style.paddingTop = back * GHOST_P + (canAdd ? ADD_P : 0) + "px"
  const L = S.layers[S.layer]
  syncCard()
  $("#lyrTag").innerHTML = n > 1 ? `<span>${tx("ed.html.ebene", { v: S.layer + 1, n: n })}<button class="lcdot" id="cCol" style="--dc:${lcolOf(L)}" title="${tx("ui.ebenenfarbe")}" aria-label="${tx("ui.ebenenfarbe")}"></button></span>` +
    `<button class="bchip sh${L.blend !== "normal" ? " set" : ""}" id="cBlend" title="${tx("ed.html.mischmodus_wie_diese_ebene")}">${ICN.lblend[L.blend] || ""}${BLEND_NAMES[L.blend]}</button>` +
    (L.hull && hullName(L) ? hullChip(L, "cHull") : "") +
    (linkMates(S.layer).length ? `<button class="bchip sh set lkc" id="cLink" title="${tx("ed.html.verknuepft_verschieben_drehen_und")}">${LINK_IC}${linkMates(S.layer).length + 1}</button>` : "") +
    (L.visible ? "" : `<span>${tx("ui.ausgeblendet")}</span>`) : ""
  if ($("#cHull")) $("#cHull").addEventListener("click", (e) => { e.stopPropagation(); openHull(S.layer) })
  if ($("#cLink")) $("#cLink").addEventListener("click", (e) => { e.stopPropagation(); toggleMixer(true) })
  if (n > 1) { $("#cBlend").addEventListener("click", (e) => { e.stopPropagation(); openBlend(e.currentTarget, S.layer) }); $("#cCol").addEventListener("click", (e) => { e.stopPropagation(); openCol(e.currentTarget, S.layer) }) }
  if (anim && !reduce) { card.classList.remove("swapin", "swapback"); void card.offsetWidth; card.classList.add(stackDir < 0 ? "swapback" : "swapin") }
  stackDir = 1
}
let stackDir = 1, stackT = 0
const LOCK_ON = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2.5" y="6" width="9" height="6.5"/><path d="M4.5 6V4.2a2.5 2.5 0 015 0V6"/></svg>'
const LOCK_OFF = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2.5" y="6" width="9" height="6.5"/><path d="M4.5 6V4.2a2.5 2.5 0 014.8-1"/></svg>'
const TRASH_IC = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h11M6.5 4.5V2.8h3v1.7M4 4.5l.7 9h6.6l.7-9M6.7 7v4.5M9.3 7v4.5"/></svg>'
const EYE_S = (on) => (on ? EYE_ON : EYE_OFF).replace('width="16" height="16"', 'width="15" height="15"')
// 18a: Effekt-Schalter je Ebene – auf der Karte (Desktop) und im Ebenen-Blatt (Handy). Werte bleiben erhalten
const FX = [
  ["glow", "glow.enabled", tx("ui.glow2")], ["fur", "fur.enabled", tx("ui.fell2")], ["wind", "wind.enabled", tx("ui.wind2")],
  ["deform", "fx.deform", tx("ui.verformer"), (d) => (d.deform || []).length > 0], ["paint", "fx.paint", tx("ui.gemaltes"), (d) => !!(d.paint && (d.paint.d || d.paint.v1))],
  ["wuchs", "grow.on", tx("ui.wachstum2"), (d) => !!(d.grow && (d.grow.seeds || []).length)], // 26a
  ["wire", "fx.wire", tx("ui.drahtgitter2"), () => S.hud.wire.shape !== "off" && (S.hud.wire.show !== "scan" || touchHas("scan"))], // 26a3 · 27b · Schalten über setWireL (gleich wie im Panel)
]
const fxData = (i) => (i === S.layer ? S : { ...S, ...(S.layers[i].data || {}) })
const fxGet = (i, path) => { const v = get(fxData(i), path); return path.startsWith("fx.") ? v !== false : !!v }
function fxIcon(k) {
  if (k === "deform") return ($('#toolSeg button[data-v="shape"] svg') || {}).outerHTML || ""
  if (k === "paint") return ($('#toolSeg button[data-v="paint"] svg') || {}).outerHTML || ""
  if (k === "wuchs") return GROW_ICN().vein // 26a
  if (k === "wire") return WIRE_IC[S.hud.wire.shape === "box" ? "box" : "sphere"] // 26a3
  return svgIcon(k === "fur" ? "fell" : k)
}
function fxToggle(i, path) {
  if (path === "fx.wire") return setWireL(i, !wireOnL(i))
  if (S.layers[i].locked) return toast(tx("ui.ebene_ist_gesperrt"))
  const v = !fxGet(i, path); tick(8)
  if (i === S.layer) setP(path, v)
  else { edit((p) => { const L = p.layers[i]; L.data = L.data || {}; set(L.data, path, v) }); const x = LE[i]; if (x) x.eng.update(flatFor(i)) }
  syncDockOn(); renderStack(); renderMixer(); if (mod) renderPanel()
}
// 26a2: was auf einer Ebene gemalt ist – als lesbare Liste
const PAINT_NAMES = { dens: tx("ui.dichte"), size: tx("ui.groesse"), color: tx("ui.farbe"), fur: tx("ui.fell2"), relief: tx("ui.relief"), comb: tx("ui.kaemmen") }
function paintWhat(i) { const x = LE[i]; if (!x || !x.eng.paintUsage) return ""; const u = x.eng.paintUsage(); return Object.keys(PAINT_NAMES).filter((k) => u[k]).map((k) => PAINT_NAMES[k]).join(" · ") }
function fxRow(i) {
  const d = fxData(i), el = document.createElement("div"); el.className = "fxrow"
  FX.filter((f) => !f[3] || f[3](d)).forEach(([k, path, name]) => {
    const on = fxGet(i, path), b = document.createElement("button")
    b.className = "fxb sh" + (on ? " on" : ""); b.title = tx("ed.fxRow.schalten_einstellungen_bleiben", { name: name, v: on ? tx("ui.aus") : tx("ui.ein") })
    if (k === "paint") { const w = paintWhat(i); b.title = tx("ed.fxRow.gemaltes_bleibt_erhalten_loeschen", { v: w ? ": " + w : "", v2: on ? tx("ui.ausblenden").toLowerCase() : tx("ui.einblenden").toLowerCase() }) } // 26a2
    b.setAttribute("aria-label", b.title)
    b.innerHTML = fxIcon(k); b.addEventListener("click", (e) => { e.stopPropagation(); fxToggle(i, path) }); el.appendChild(b)
  })
  return el
}
// 18b: Effekte von einer anderen Ebene übernehmen – Gruppen wählbar; Gemaltes und Hülle bleiben (hängen an der Form)
const XFER = [
  ["glow", tx("ui.glow2"), ["glow"]], ["fur", tx("ui.fell2"), ["fur"]], ["wind", tx("ui.wind2"), ["wind"]],
  ["look", tx("ui.farbe_darstellung"), ["form.color", "form.grad", "form.pointSize", "form.particle", "form.depth", "form.core", "form.fog", "form.edge", "form.back"]],
  ["deform", tx("ui.verformer"), ["deform"]], ["grow", tx("ui.wachstum2"), ["grow"]], ["motion", tx("ui.animation_tempo"), ["motion"]],
]
function openXfer(i) { if (i !== S.layer) { stackDir = 1; switchLayer(i) } if (isPhone()) toggleMixer(false); mod = "xfer"; renderPanel(true); tick(6) }
function doXfer() {
  const j = S.layers.findIndex((l) => l.id === UIST.xferFrom), X = UIST.xfer || {}
  if (j < 0 || j === S.layer) return toast(tx("ed.doXfer.erst_eine_ebene_waehlen"))
  const groups = XFER.filter(([k]) => X[k] !== false); if (!groups.length) return toast(tx("ui.nichts_angehakt"))
  const src = fxData(j), tempo = S.layers[j].motion
  edit((p) => {
    groups.forEach(([k, , paths]) => paths.forEach((q) => { const v = get(src, q); if (v !== undefined) set(p, q, clone(v)) }))
    if (X.motion !== false) p.layers[p.layer].motion = tempo
  })
  tick(12); renderStack(); renderMixer(); renderPanel()
  toast(tx("ed.doXfer.von_uebernommen", { v: groups.length > 2 ? groups.length + tx("ed.doXfer.bereiche") : groups.map((g) => g[1]).join(" + "), v2: escX(layerLabel(j)) }))
}
function syncCard() {
  { const old = $("#cFx"), row = fxRow(S.layer); row.id = "cFx"; if (old) old.replaceWith(row); else $("#lyrTag").after(row) }
  const L = S.layers[S.layer], c = $("#layerCard")
  $("#cEye").innerHTML = EYE_S(L.visible); $("#cEye").classList.toggle("on", !L.visible); $("#cEye").title = $("#cEye").ariaLabel = L.visible ? tx("ui.ausblenden") : tx("ui.einblenden")
  $("#cLock").innerHTML = L.locked ? LOCK_ON : LOCK_OFF; $("#cLock").classList.toggle("on", L.locked); $("#cLock").title = $("#cLock").ariaLabel = L.locked ? tx("ui.entsperren") : tx("ui.sperren")
  c.classList.toggle("locked", L.locked)
  $("#cDel").disabled = !!L.locked
  $("#cDup").disabled = S.layers.length >= MAX_LAYERS; $("#cDup").title = S.layers.length >= MAX_LAYERS ? tx("ed.syncCard.hoechstens_ebenen", { MAXLAYERS: MAX_LAYERS }) : tx("ui.ebene_duplizieren")
  const ln = $("#layerName"); if (ln.contentEditable !== "true") ln.textContent = layerLabel(S.layer)
  applyLock()
}
// Sperre: keine Eingriffe auf der Bühne (nur drehen) und im Panel, nicht verschieben/löschen
function isLocked() { const L = S.layers[S.layer]; return !!(L && L.locked) }
function applyLock() {
  const lk = isLocked()
  if (engine) engine.setTool(lk || document.body.classList.contains("visitor") ? "rotate" : tool)
  const P = $("#panel"); P.classList.toggle("locked", lk && !!mod && !["plus", "wuerfel", "hgrund"].includes(mod))
}
function toggleLock() { tick(8); edit((p) => (p.layers[p.layer].locked = !p.layers[p.layer].locked)); syncCard(); renderMixer(); toast(isLocked() ? tx("ui.ebene_gesperrt") : tx("ui.ebene_entsperrt")) }
$("#cEye").addEventListener("click", () => { tick(8); edit((p) => (p.layers[p.layer].visible = !p.layers[p.layer].visible)); renderStack(); renderMixer() })
$("#cLock").addEventListener("click", toggleLock)
$("#cDup").addEventListener("click", () => { if (S.layers.length >= MAX_LAYERS) return; tick(8); addLayer("dup") })
{ const d = $("#cDel"); d.className = "ci sh"; d.innerHTML = TRASH_IC; $("#cMore").before(d) } // 28p: Löschen sichtbar zwischen den Karten-Symbolen, nicht nur im ⋯-Menü
press($("#cDel"), () => deleteLayer(S.layer))
$("#importBtn").addEventListener("click", () => $("#fileIn").click())
// Umbenennen: Doppelklick auf den Namen (oder ⋯ → Umbenennen); Enter übernimmt, Esc bricht ab
function startRename() {
  const ln = $("#layerName"); if (ln.contentEditable === "true") return
  ln.contentEditable = "true"; ln.textContent = S.layers[S.layer].name || layerLabel(S.layer); ln.focus()
  const r = document.createRange(); r.selectNodeContents(ln); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r)
  const end = (ok) => {
    ln.removeEventListener("keydown", key); ln.removeEventListener("blur", blur); ln.contentEditable = "false"
    if (ok) { const v = ln.textContent.replace(/\s+/g, " ").trim().slice(0, 40); edit((p) => (p.layers[p.layer].name = v)); renderStack(); renderMixer() }
    syncCard()
  }
  const key = (e) => { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); end(true) } else if (e.key === "Escape") { e.preventDefault(); end(false) } }
  const blur = () => end(true)
  ln.addEventListener("keydown", key); ln.addEventListener("blur", blur)
}
$("#layerName").addEventListener("dblclick", startRename)
// ⋯-Menü
$("#cMore").addEventListener("click", (e) => {
  e.stopPropagation(); const m = $("#lmenu"), r = $("#cMore").getBoundingClientRect()
  m.style.left = r.left + "px"; m.style.top = r.bottom + 6 + "px"
  $("#lmenuBox [data-a=del]").disabled = isLocked(); $("#lmenuBox [data-a=up]").disabled = S.layer >= S.layers.length - 1 || isLocked(); $("#lmenuBox [data-a=down]").disabled = S.layer <= 0 || isLocked(); $("#lmenuBox [data-a=hull]").disabled = S.layers.length < 2 || isLocked(); $("#lmenuBox [data-a=xfer]").disabled = S.layers.length < 2 || isLocked()
  m.classList.toggle("open"); tick(6)
})
$$("#lmenuBox button").forEach((b) => b.addEventListener("click", () => {
  $("#lmenu").classList.remove("open"); const a = b.dataset.a
  if (a === "rename") startRename(); else if (a === "dup") addLayer("dup"); else if (a === "up") moveLayer(S.layer, 1); else if (a === "down") moveLayer(S.layer, -1); else if (a === "del") deleteLayer(S.layer); else if (a === "looks") { mod = "wuerfel"; renderPanel(true) } else if (a === "hull") { mod = "huelle"; renderPanel(true) } else if (a === "xfer") { mod = "xfer"; renderPanel(true) } else if (a === "reset") resetLayerFx() // 26d
}))
document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#lmenu,#cMore")) $("#lmenu").classList.remove("open") })
// Entf/Backspace löscht die Ebene, solange der Zeiger über dem Stapel ist
let overStack = false
$("#lstack").addEventListener("pointerenter", () => (overStack = true)); $("#lstack").addEventListener("pointerleave", () => (overStack = false))
addEventListener("keydown", (e) => {
  if (!overStack || (e.key !== "Delete" && e.key !== "Backspace")) return
  if (e.target.closest && e.target.closest("input,textarea,[contenteditable=true]")) return
  e.preventDefault(); deleteLayer(S.layer)
})
$("#lstack").addEventListener("wheel", (e) => {
  if (S.layers.length < 2 || Math.abs(e.deltaY) < 4) return
  e.preventDefault()
  const now = performance.now(); if (now - stackT < 420) return; stackT = now
  const n = S.layers.length, d = e.deltaY > 0 ? 1 : -1
  stackDir = d; switchLayer((S.layer + d + n) % n)
}, { passive: false })
;(() => { // Wischen (Touch/Stift) auf Karte oder Stapel
  let y0 = null, x0 = 0
  const st = $("#lstack")
  st.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" && !e.target.closest("button:not(.lghost)")) { y0 = e.clientY; x0 = e.clientX } })
  st.addEventListener("pointerup", (e) => {
    if (y0 === null) return
    const dy = e.clientY - y0, dx = e.clientX - x0; y0 = null
    if (S.layers.length < 2 || Math.abs(dy) < 28 || Math.abs(dx) > Math.abs(dy)) return
    const n = S.layers.length, d = dy < 0 ? 1 : -1
    stackDir = d; switchLayer((S.layer + d + n) % n)
  })
  st.addEventListener("pointercancel", () => (y0 = null))
})()

// ---------- Fächern: alle Ebenen auf einen Blick – Sichtbarkeit, Deckkraft, Bewegung, Überblendung ----------
let mixCtls = [], mixT = 0
function toggleMixer(on) {
  const el = $("#mixer"), open = on === undefined ? !el.classList.contains("open") : on
  el.classList.toggle("open", open)
  $("#fanBtn").classList.toggle("on", open)
  clearInterval(mixT)
  if (open) { renderMixer(); mixT = setInterval(drawMixMinis, 450) }
}
function renderMixer() {
  const el = $("#mixer"); if (!el.classList.contains("open")) return
  const box = $("#mixRows"), n = S.layers.length
  box.innerHTML = ""; mixCtls = []
  $("#mixSub").textContent = n > 1 ? tx("ed.renderMixer.ebenen_oben_vorn", { n: n }) : tx("ed.renderMixer.eine_ebene_ebene_legt")
  for (let i = n - 1; i >= 0; i--) {
    const L = S.layers[i], act = i === S.layer
    const r = document.createElement("div"); r.className = "mrow sh fr" + (act ? " on" : "") + (L.visible ? "" : " off")
    r.innerHTML = `<div class="mtop"><canvas class="sh fr" width="128" height="96" data-i="${i}"></canvas>
      <div class="mname"><b><button class="lcdot" style="--dc:${lcolOf(L)}" title="${tx("ui.ebenenfarbe")}" aria-label="${tx("ui.ebenenfarbe")}"></button>${escX(layerLabel(i))}</b><span>${tx("ed.html.ebene2", { v: i + 1, v2: act ? tx("ed.mixer.aktiv") : tx("ed.renderMixer.antippen_zum_bearbeiten") })}</span></div>
      <div class="mbtns"><button class="eye sh${L.visible ? "" : " off"}" aria-label="${L.visible ? tx("ui.ausblenden") : tx("ui.einblenden")}" title="${L.visible ? tx("ui.ausblenden") : tx("ui.einblenden")}">${L.visible ? EYE_ON : EYE_OFF}</button>
      <button class="lock sh${L.locked ? " on" : ""}" aria-label="${L.locked ? tx("ui.entsperren") : tx("ui.sperren")}" title="${L.locked ? tx("ui.entsperren") : tx("ui.sperren")}">${L.locked ? LOCK_ON : LOCK_OFF}</button>
      <button class="up sh" aria-label="${tx("ui.nach_vorn")}" title="${tx("ui.nach_vorn")}"${i === n - 1 || L.locked ? " disabled" : ""}>↑</button><button class="dn sh" aria-label="${tx("ui.nach_hinten")}" title="${tx("ui.nach_hinten")}"${i === 0 || L.locked ? " disabled" : ""}>↓</button>
      <button class="del sh" aria-label="${tx("ui.loeschen2")}" title="${tx("ui.loeschen2")}"${L.locked ? " disabled" : ""}>${TRASH_IC.replace(/width="15" height="15"/, 'width="14" height="14"')}</button></div></div>
      <div class="mctl"></div>`
    // Formen der Ebene als Unterzeilen (bei mehr als einer Form) – Auge und ✕ wie auf der Karte
    const LD = act ? S : { ...S, ...L.data }
    if (LD.forms && LD.forms.length) {
      const sub = document.createElement("div"); sub.className = "msub"
      const rows = [{ src: LD.source, hid: !!LD.form.hidden, op: "" }].concat(LD.forms.map((f) => ({ src: f.source, hid: !!f.hidden, op: f.op })))
      sub.innerHTML = rows.map((f, k) => `<div class="frow${f.hid ? " hid" : ""}" data-k="${k}"><span class="op">${k ? OPS[f.op][0] : "●"}</span><span class="fn">${escX(f.src.type === "svg" ? (f.src.name || "SVG").replace(/\.svg$/i, "").toUpperCase() : NAMES[f.src.shape] || tx("ui.form"))}</span><span class="ft">${k ? OPS[f.op][1] : tx("ui.basis")}</span>` +
        (act ? `<span class="fx"><button class="feye" aria-label="${f.hid ? tx("ui.einblenden") : tx("ui.ausblenden")}">${(f.hid ? EYE_OFF : EYE_ON).replace(/width="16" height="16"/, 'width="13" height="13"')}</button><button class="fdel" aria-label="${tx("ui.form_entfernen")}"><svg width="9" height="9" viewBox="0 0 10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 2l6 6M8 2L2 8"/></svg></button></span>` : "") + `</div>`).join("")
      if (act) $$(".frow", sub).forEach((b) => { const k = +b.dataset.k; $(".feye", b).addEventListener("click", () => toggleFormVis(k)); $(".fdel", b).addEventListener("click", () => removeForm(k)) })
      else sub.title = tx("ed.renderMixer.ebene_antippen_um_ihre")
      $(".mtop", r).after(sub)
    }
    const ctl = $(".mctl", r)
    const op = slider({ label: tx("ui.deckkraft"), path: `layers.${i}.opacity`, min: 0, max: 1, step: 0.01, unit: "%" })
    // 11d: „Tempo“ statt „Bewegung“ – bremst Wind, Böen, Drehen … dieser Ebene, steht aber nie ganz still (min. 5 %)
    const mo = slider({ label: tx("ui.tempo"), path: `layers.${i}.motion`, min: 0.05, max: 2, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) })
    mo.title = tx("ed.renderMixer.tempo_der_ebene_wirkt")
    const bl = document.createElement("div"); bl.className = "mblend"
    bl.innerHTML = `<div class="label">${tx("ui.mischmodus")}</div><button class="bchip sh${L.blend !== "normal" ? " set" : ""}">${ICN.lblend[L.blend] || ""}${BLEND_NAMES[L.blend]}</button>` +
      (n > 1 ? `<span class="mhull"><span class="label">${tx("ui.huelle")}</span>${hullChip(L)}</span>` : "") +
      (n > 1 ? `<span class="mhull"><span class="label">${tx("ui.kette")}</span>${linkChip(i)}</span>` : "")
    $(".bchip", bl).addEventListener("click", (e) => { e.stopPropagation(); openBlend(e.currentTarget, i) })
    if (n > 1) { $$(".mhull .lkc", bl).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); if (b.dataset.a === "align") return linkAlign(); if (L.locked) return toast(tx("ui.ebene_ist_gesperrt")); linkToggle(i) })) }
    if (n > 1) $(".mhull .bchip:not(.lkc)", bl).addEventListener("click", (e) => { e.stopPropagation(); if (L.locked) return toast(tx("ui.ebene_ist_gesperrt")); openHull(i) })
    const fxw = document.createElement("div"); fxw.className = "mfx"; fxw.innerHTML = `<div class="label">${tx("ui.effekte")}</div>`; fxw.appendChild(fxRow(i))
    if (n > 1) { const xb = document.createElement("button"); xb.className = "bchip sh xfb"; xb.textContent = tx("ui.uebernehmen"); xb.title = tx("ed.renderMixer.effekte_von_einer_anderen"); xb.addEventListener("click", (e) => { e.stopPropagation(); if (L.locked) return toast(tx("ui.ebene_ist_gesperrt")); openXfer(i) }); fxw.appendChild(xb) }
    ctl.append(op, mo, bl, fxw); mixCtls.push(op, mo)
    const go = (e) => { if (e && e.target.closest(".lcdot")) return; if (!act) { stackDir = 1; switchLayer(i) } }
    $("canvas", r).addEventListener("click", go); $(".mname", r).addEventListener("click", go)
    $(".mname .lcdot", r).addEventListener("click", (e) => { e.stopPropagation(); openCol(e.currentTarget, i) })
    $(".eye", r).addEventListener("click", () => { tick(8); edit((p) => (p.layers[i].visible = !p.layers[i].visible)); renderStack(); renderMixer() })
    $(".up", r).addEventListener("click", () => moveLayer(i, 1))
    $(".dn", r).addEventListener("click", () => moveLayer(i, -1))
    $(".del", r).addEventListener("click", () => { tick(10); deleteLayer(i) })
    $(".lock", r).addEventListener("click", () => { tick(8); edit((p) => (p.layers[i].locked = !p.layers[i].locked)); syncCard(); renderMixer() })
    box.appendChild(r)
  }
  { // 27a: Bühne liegt hinter allen Ebenen – letzte Karte
    const r = document.createElement("div"); r.className = "mrow sh fr mstageRow"
    r.innerHTML = `<button class="mstage"><span class="bgPrev${S.background.enabled ? "" : " off"}" style="background:${bgCss(S.background)}"></span><span><b>${tx("ui.buehne")}</b><span>${escX(stageMeta())}</span></span></button>`
    $(".mstage", r).addEventListener("click", () => { tick(8); toggleMixer(false); mod = "hgrund"; renderPanel(true) })
    box.appendChild(r)
  }
  requestAnimationFrame(() => $$(".segx", box).forEach((s) => s._place && s._place()))
  const tot = LE.reduce((a, x) => a + x.eng.count, 0)
  $("#mixBudget").textContent = tx("ed.renderMixer.partikel_gesamt", { v: tot.toLocaleString(LOC) }) + (n > 1 ? tx("ed.renderMixer.geteilt_nach_groesse") : "") + (n >= MAX_LAYERS ? tx("ed.renderMixer.max_ebenen", { MAXLAYERS: MAX_LAYERS }) : "")
  $("#mixAdd").style.display = n >= MAX_LAYERS ? "none" : ""
  drawMixMinis()
}
const EYE_ON = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8z"/><circle cx="8" cy="8" r="2"/></svg>'
const EYE_OFF = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M1.5 8s2.4-4.5 6.5-4.5S14.5 8 14.5 8 12.1 12.5 8 12.5 1.5 8 1.5 8z" opacity=".45"/><path d="M2.5 13.5l11-11"/></svg>'
syncGuideBtn() // 23a
function drawMixMinis() {
  const col = isDark() ? "#ECE6DB" : "#1A1816"
  $$("#mixRows canvas[data-i]").forEach((cv) => { const x = LE[+cv.dataset.i]; if (!x) return; const i = +cv.dataset.i, a = aspectOf(S.output)
    if (isEmptyL(i)) emptyMini(cv.getContext("2d"), cv.width, cv.height, col, a); else x.eng.snapshot(cv.getContext("2d"), cv.width, cv.height, col, a) })
}
press($("#relinkBtn"), () => $("#fileIn").click())
$("#cLooks").addEventListener("click", (e) => { e.stopPropagation(); tick(8); if (mod === "wuerfel" && !sheetPeek) closePanel(); else { mod = "wuerfel"; renderPanel(true) } }) // 27a2
$("#cDice").addEventListener("click", (e) => { e.stopPropagation(); tick(8); randomize() })


$("#bgElIn").addEventListener("change", (e) => { const f = e.target.files[0]; e.target.value = ""; if (f) loadBgEl(f) })
$("#aseIn").addEventListener("change", (e) => { const f = e.target.files[0]; e.target.value = ""; if (f) importAse(f) })
// ---------- 12c: Begrüßung beim ersten Besuch – Demo läuft, Karte fordert zum eigenen Motiv auf ----------
function welcome(on) { document.body.classList.toggle("welcome", on) }
$("#scClose").addEventListener("click", () => { tick(6); welcome(false) })
$("#scPlay").addEventListener("click", () => { tick(6); welcome(false) })
press($("#scSvg"), () => { welcome(false); $("#fileIn").click() })
$("#scText").addEventListener("click", () => {
  tick(8); welcome(false)
  if (S.source.type !== "text") pickSource("text")
  mod = "quelle"; renderPanel(true)
  setTimeout(() => { const t = $("#panel textarea, #panel input[type=text]"); if (t) { t.focus(); t.select && t.select() } }, 120)
})
$("#scShape").addEventListener("click", () => { tick(8); welcome(false); if (S.source.type !== "primitive") pickSource("sphere"); mod = "quelle"; renderPanel(true) }) // 28p: dritter Einstieg
$("#scLooks").addEventListener("click", () => { tick(8); welcome(false); mod = "wuerfel"; renderPanel(true) })
addEventListener("drop", () => welcome(false), true)
// ---------- 11d: Mischmodus-Flyout (Name + Kurzbeschreibung, Vorschau beim Überfahren) ----------
let popFor = -1
function placePop(pop, anchor, side) {
  const r = anchor.getBoundingClientRect(), w = pop.firstElementChild.offsetWidth || 270, h = pop.firstElementChild.offsetHeight || 300
  // lange Liste (Mischmodi) seitlich neben der Karte, damit sie ohne Scrollen ganz zu sehen ist
  const box = side && anchor.closest(".card,.mrow"), br = box && box.getBoundingClientRect()
  if (br && br.right + w + 20 < innerWidth && innerWidth >= 900) { pop.style.left = br.right + 12 + "px"; pop.style.top = Math.max(12, Math.min(innerHeight - h - 12, r.top - 60)) + "px"; return }
  // 14d: aus dem rechten Panel heraus → links daneben, damit die Liste ganz sichtbar ist
  const pw = side && anchor.closest("#panelW"), pr = pw && pw.getBoundingClientRect()
  if (pr && pr.left - w - 20 > 0 && innerWidth >= 900) { pop.style.left = pr.left - w - 12 + "px"; pop.style.top = Math.max(12, Math.min(innerHeight - h - 12, r.top - 120)) + "px"; return }
  let x = Math.min(innerWidth - w - 12, Math.max(12, r.left)), y = r.bottom + 6
  if (y + h > innerHeight - 12) y = Math.max(12, r.top - h - 6)
  pop.style.left = x + "px"; pop.style.top = y + "px"
}
function previewBlend(i, b) { const x = LE[i]; if (x) x.wrap.style.mixBlendMode = BLENDS[b] || "normal" }
function closePops() {
  if ($("#blendPop").classList.contains("open") && typeof popFor === "number" && popFor >= 0) syncLayerDom() // Vorschau zurücknehmen
  if (typeof popFor === "string") drawBgEl(true)
  $("#blendPop").classList.remove("open"); $("#colPop").classList.remove("open"); popFor = -1
}
function openBlend(anchor, i) {
  const pop = $("#blendPop"), box = $("#blendBox")
  if (pop.classList.contains("open") && popFor === i) return closePops()
  closePops(); popFor = i
  const cur = S.layers[i].blend
  box.innerHTML = BLEND_INFO.map(([k, t, d]) => k ? `<button data-b="${k}" class="${k === cur ? "on" : ""}" role="option" aria-selected="${k === cur}">${ICN.lblend[k]}<b>${t}</b><span>${d}</span></button>` : `<hr><div class="bh">${t}</div>`).join("")
  const hover = matchMedia("(hover:hover) and (pointer:fine)").matches
  $$("button", box).forEach((b) => {
    if (hover) { b.addEventListener("pointerenter", () => previewBlend(i, b.dataset.b)); b.addEventListener("pointerleave", () => syncLayerDom()) }
    b.addEventListener("click", () => {
      const v = b.dataset.b; tick(8)
      edit((p) => (p.layers[i].blend = v)); closePops(); renderStack(); renderMixer()
      if (S.layers.length < 2) toast(tx("ed.openBlend.mischmodus_wirkt_erst_mit"))
    })
  })
  pop.classList.add("open"); placePop(pop, anchor, true); tick(6)
}
// ---------- 11d: Ebenenfarbe ----------
function openCol(anchor, i) {
  const pop = $("#colPop"), box = $("#colBox")
  if (pop.classList.contains("open") && popFor === i) return closePops()
  closePops(); popFor = i
  const cur = S.layers[i].color
  box.innerHTML = LCOL_ORDER.map((k) => `<button data-c="${k}" style="--dc:${LCOLS[k][0]}" class="${k === cur ? "on" : ""}" title="${LCOLS[k][1]}" aria-label="${LCOLS[k][1]}"></button>`).join("")
  $$("button", box).forEach((b) => b.addEventListener("click", () => {
    tick(8); edit((p) => (p.layers[i].color = b.dataset.c)); closePops(); syncLayerDom(); renderStack(); renderMixer()
  }))
  pop.classList.add("open"); placePop(pop, anchor); tick(6)
}
document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#blendPop,#colPop,.bchip,.lcdot")) closePops() })
addEventListener("keydown", (e) => { if (e.key === "Escape" && popFor >= 0) closePops() })
// ---------- 11d (Handy): leere Ebene – Hinweis mit Aktion über dem Dock ----------
$("#ehShape").addEventListener("click", () => { tick(8); mod = "quelle"; renderPanel(true) })
$("#ehText").addEventListener("click", () => { tick(8); pickSource("text"); mod = "quelle"; renderPanel(true) })
$("#ehSvg").addEventListener("click", () => { tick(8); $("#fileIn").click() })
$("#emptyShape").addEventListener("click", () => { tick(8); mod = "quelle"; renderPanel(true) })
$("#emptyText").addEventListener("click", () => { tick(8); pickSource("text"); mod = "quelle"; renderPanel(true) })
$("#emptySvg").addEventListener("click", () => { tick(8); $("#fileIn").click() })
// ---------- Looks: fertige Startpunkte – jeder zeigt eine Stärke von Phasik. Gelten für die aktive Ebene + Hintergrund. ----------
// 28p: Startszene – Phasik-Logo, das sich aus der Wolke zusammensetzt, langsam dreht, dezenter Glow. Kein Fell: der Kern des Tools zuerst
const START_LOOK = { id: null, set: { source: { type: "svg", builtin: "as-logo", name: tx("ui.as_logo"), mode: "all" },
  form: { extrusion: 0.5, pointSize: 0.9, depth: 0.75 }, glow: { enabled: true, outer: 0.35, inner: 0.15, radius: 0.4 }, fur: { enabled: false },
  wind: { enabled: false }, interaction: { touch: "glitch" }, motion: { intro: true, introStyle: "cloud", spin: 0.06, drift: 0.4 }, // 28p2: kein Wind, als Berührung nur Glitch
  background: { enabled: true, type: "radial", color: "#2A211C", color2: "#0E0C0B", cx: 0.5, cy: 0.45, spread: 1.1 } } }
const LOOKS = [
  { id: "typo", name: tx("ui.typo"), tip: tx("ed.x.text_mit_fell_waechst"),
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M5 5V4h12v1M11 4v14M8.5 18h5"/></g>',
    set: { source: { type: "text", text: "PHASIK", font: "heavy", weight: "bold", italic: false, tracking: 0.04, leading: 1, width: 1, align: "center", fit: false, caps: true, kern: true },
      form: { extrusion: 0.45, pointSize: 0.85, depth: 0.75 }, fur: { enabled: true, length: 0.14, share: 0.3, waber: 0.45, thickness: 0.8 },
      wind: { strength: 0.25, turbulence: 0.25, trails: 0.4 },
      motion: { introStyle: "grow", spin: 0.08, drift: 0.4 },
      background: { enabled: true, type: "radial", color: "#2A211C", color2: "#0E0C0B", cx: 0.5, cy: 0.45, spread: 1.1 } } },
  { id: "specimen", name: tx("ui.specimen"), tip: tx("ed.x.scan_hud_tracker_tech"),
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 8V4h4M14 4h4v4M18 14v4h-4M8 18H4v-4"/><circle cx="11" cy="11" r="2.6"/><path d="M11 6v2.4M11 13.6V16M6 11h2.4M13.6 11H16" opacity=".6"/></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { fill: "volume", pointSize: 0.85, depth: 0.85, core: 0.35, fog: 0.3 },
      wind: { strength: 0.15, gust: 0.2, trails: 0.3 }, motion: { introStyle: "scan", spin: 0.25, drift: 0.3 },
      interaction: { touch: "scan" }, hud: { style: "tech" },
      background: { enabled: true, type: "radial", color: "#1C2226", color2: "#07090B", cx: 0.5, cy: 0.5, spread: 1.15 } } },
  { id: "pelz", name: tx("ui.pelz"), tip: tx("ed.x.fell_im_wind_hell"),
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><ellipse cx="11" cy="12" rx="6" ry="4"/><path d="M6 9l-1.5-3M9 8l-.5-3.5M13 8l.5-3.5M16 9l1.5-3M5 14l-2 2M17 14l2 2"/></g>',
    set: { source: { type: "primitive", shape: "torus" }, form: { pointSize: 0.9 }, fur: { enabled: true, mode: "fur", length: 0.55, share: 0.6, waber: 0.55 },
      wind: { strength: 0.35, turbulence: 0.35, trails: 0.4 }, motion: { introStyle: "grow", spin: 0.12 },
      background: { enabled: true, type: "linear", angle: 180, color: "#F3EEE6", color2: "#D8CFC2" } } },
  { id: "glut", name: tx("ui.glut"), tip: tx("ed.x.glow_funkenflug_dunkel"),
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M11 18c-3.3 0-5-2.2-5-4.6 0-3.4 3.5-4.6 3.5-8.4 2.8 1.6 6.5 4.3 6.5 8.4 0 2.4-1.7 4.6-5 4.6z"/><path d="M15.5 4.5l.8-1.2M18 7.5l1.2-.6M6 4l-.6-1" opacity=".6"/></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { color: "#FF7A3A", fill: "volume", core: 0.4 },
      glow: { enabled: true, outer: 0.6, inner: 0.45, radius: 0.6, color: "#FF6A2A" }, wind: { strength: 0.45, turbulence: 0.3, trails: 0.6, spark: 0.65, sparkLife: 0.6 },
      motion: { introStyle: "cloud", spin: 0.1 }, background: { enabled: true, type: "radial", color: "#3A1A0E", color2: "#080606", cx: 0.5, cy: 0.6, spread: 1 } } },
  { id: "signal", name: tx("ui.signal"), tip: tx("ed.x.svg_glitch_hell"),
    icon: '<g fill="currentColor"><rect x="3" y="5" width="10" height="2.2"/><rect x="7" y="9.5" width="12" height="2.2"/><rect x="4" y="14" width="9" height="2.2"/><rect x="15" y="5" width="3" height="2.2" opacity=".45"/></g>',
    set: { source: { type: "svg", builtin: "as-logo", name: tx("ui.as_logo"), mode: "all" }, form: { extrusion: 0.6, color: "#1A1816", pointSize: 0.9 },
      wind: { strength: 0.2, trails: 0.35 }, motion: { introStyle: "scan", spin: 0 },
      interaction: { touch: "glitch", glitch: { look: "kanal", colorA: "#E8461E", colorB: "#2F7BD8" } },
      background: { enabled: true, type: "color", color: "#ECE6DB" } } },
  { id: "stroemung", name: tx("ui.stroemung2"), tip: tx("ed.x.kraftfelder_lange_trails"),
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M3 8c4-3 8 3 12 0s3-2 4-2M3 13c4-3 8 3 12 0s3-2 4-2M3 18c4-3 8 3 12 0" /></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { particle: { shape: "line", spin: 0.5, follow: true }, pointSize: 1.1 },
      wind: { strength: 0.6, turbulence: 0.2, trails: 0.85, vortices: [{ type: "swirl", x: 1.2, y: 0.4, z: 0, r: 0.9, s: 0.8, a: [0, 0, 1], len: 4 }, { type: "flow", x: -1.1, y: -0.4, z: 0, r: 0.8, s: 0.7, a: [0, 1, 0], len: 2 }] },
      motion: { introStyle: "swirl", spin: 0.15 }, background: { enabled: true, type: "linear", angle: 160, color: "#13202E", color2: "#05070B" } } },
  // 12b: neu
  { id: "galaxie", name: tx("ui.galaxie"), tip: tx("ed.x.gestreckte_scheibe_gekippt_leuchtender"),
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.3"><ellipse cx="11" cy="11" rx="8.5" ry="3.2" transform="rotate(-18 11 11)"/><circle cx="11" cy="11" r="1.8" fill="currentColor" stroke="none"/><ellipse cx="11" cy="11" rx="5" ry="1.8" transform="rotate(-18 11 11)" opacity=".55"/></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { fill: "volume", pointSize: 0.75, depth: 0.8, core: 0.7, fog: 0.2, color: "#DCE4FF", t: { s: 0.85, sx: 2.1, sy: 2.1, sz: 0.14, rx: 62, rz: -16 } },
      glow: { enabled: true, outer: 0.5, inner: 0.55, radius: 0.55, color: "#8FA6FF" }, wind: { strength: 0.12, gust: 0.15, trails: 0.45, turbulence: 0.2 },
      motion: { introStyle: "swirl", spin: 0, drift: 0.35 }, background: { enabled: true, type: "radial", color: "#141A2E", color2: "#04050A", cx: 0.5, cy: 0.5, spread: 1.2 } } },
  { id: "tusche", name: tx("ui.tusche"), tip: tx("ed.x.kleckse_auf_papier_weicher"),
    icon: '<g fill="currentColor"><circle cx="8" cy="9" r="3.4"/><circle cx="13.5" cy="12.5" r="2.4" opacity=".7"/><circle cx="15.5" cy="6.5" r="1.3" opacity=".5"/><circle cx="6" cy="15" r="1.1" opacity=".5"/></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { fill: "volume", color: "#1A1816", pointSize: 1.35, core: -0.35, depth: 0.6, particle: { shape: "blob", spin: 0.9, follow: false } },
      glow: { enabled: true, outer: 0.45, inner: 0.25, radius: 0.7, color: "#1A1816", curve: "haze" }, wind: { strength: 0.2, turbulence: 0.45, trails: 0.5 },
      motion: { introStyle: "cloud", spin: 0.05, drift: 0.5 }, background: { enabled: true, type: "color", color: "#F1ECE3" } } },
]
// tief zusammenführen: Look-Werte über die Standardwerte (so ist jeder Look reproduzierbar, egal was vorher eingestellt war)
const deepMerge = (a, b) => { if (!b || typeof b !== "object" || Array.isArray(b)) return b === undefined ? a : clone(b); const o = { ...(a || {}) }; for (const k in b) o[k] = deepMerge(a ? a[k] : undefined, b[k]); return o }
let curLook = null
function applyLook(L) {
  if (isLocked()) return toast(tx("ui.ebene_ist_gesperrt"))
  const empty = isEmptyL(S.layer) // 27c2: ein Look legt Farbe & Effekte über dein Objekt – eigene Form nur auf leerer Ebene
  edit((p) => {
    const keep = empty ? null : { t: clone(p.form.t), extrusion: p.form.extrusion, relief: p.form.relief, edge: p.form.edge, back: p.form.back, smooth: p.form.smooth, fill: p.form.fill }
    for (const k of ["form", "glow", "wind", "fur", "motion"]) p[k] = deepMerge(clone(DEFAULT[k]), L.set[k] || {})
    if (empty) { p.source = clone(L.set.source); p.forms = [] } else Object.assign(p.form, keep)
    p.background = deepMerge(clone(DEFAULT.background), L.set.background || {})
    p.interaction = deepMerge(clone(DEFAULT.interaction), L.set.interaction || {})
    p.hud = deepMerge(clone(DEFAULT.hud), L.set.hud || {})
    if (p.layers[p.layer] && p.layers[p.layer].empty) p.layers[p.layer].empty = false
  })
  curLook = L.id; lookBase = clone(S); renderLooks(); renderPanel(); renderStack() // 27c: Grundlage für Varianten
  setTimeout(() => ALL.intro(), 60)
  toast(tx("ed.applyLook.look_rueckgaengig_mit_z", { name: L.name, tip: L.tip }), () => undo(-1))
}
function renderLooks() { $$(".lgrid button").forEach((b) => b.classList.toggle("cur", b.dataset.id === curLook)) }
// leere Ebene: nur der Ausgabe-Rahmen, gestrichelt
function emptyMini(ctx, w, h, col, a) {
  ctx.clearRect(0, 0, w, h)
  let fw = w - 8, fh = fw / a; if (fh > h - 8) { fh = h - 8; fw = fh * a }
  ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 0.3; ctx.setLineDash([3, 3])
  ctx.strokeRect((w - fw) / 2 + 0.5, (h - fh) / 2 + 0.5, fw - 1, fh - 1); ctx.restore()
}
function drawMini() {
  if (!engine) return
  const cv = $("#mini"), ctx = cv.getContext("2d"), col = isDark() ? "#ECE6DB" : "#1A1816", a = aspectOf(S.output)
  if (isEmptyL(S.layer)) emptyMini(ctx, cv.width, cv.height, col, a)
  else engine.snapshot(ctx, cv.width, cv.height, col, a)
  drawMixMinis()
}

// ---------- SVG laden / ablegen / neu verknüpfen ----------
// ---------- 15d: mehrteiliges SVG beim Import aufteilen ----------
const SHAPE_SEL = "path,rect,circle,ellipse,polygon,polyline,line,text"
const NO_DRAW = "defs,clipPath,mask,symbol,pattern,marker"
const hex2 = (n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, "0")
const rgbHex = (str) => { const m = String(str).match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/); return m ? ("#" + hex2(+m[1]) + hex2(+m[2]) + hex2(+m[3])).toUpperCase() : null }
const avgHex = (list) => { const v = list.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))); const a = [0, 1, 2].map((k) => v.reduce((s, c) => s + c[k], 0) / v.length); return ("#" + a.map(hex2).join("")).toUpperCase() }
// SVG einmal unsichtbar ins Dokument hängen: berechnete Füllung (auch aus CSS-Klassen) und Größe je Form lesen
function svgAnalyse(text) {
  const doc = new DOMParser().parseFromString(text, "image/svg+xml"), root = doc.documentElement
  if (!root || root.nodeName.toLowerCase() !== "svg" || doc.querySelector("parsererror")) return null
  const host = document.createElement("div"); host.style.cssText = "position:fixed;left:-99999px;top:0;width:800px;height:800px;visibility:hidden;pointer-events:none"
  const svg = document.importNode(root, true); svg.removeAttribute("id"); host.appendChild(svg); document.body.appendChild(host)
  try {
    if (!svg.getAttribute("viewBox")) svg.setAttribute("viewBox", `0 0 ${parseFloat(svg.getAttribute("width")) || 300} ${parseFloat(svg.getAttribute("height")) || 300}`)
    const stopsOf = (id, depth = 0) => {
      const g = svg.querySelector(`[id="${CSS.escape(id)}"]`); if (!g || depth > 5) return []
      const st = Array.from(g.querySelectorAll("stop"))
      if (st.length) return st.map((x) => ({ p: Math.min(1, Math.max(0, parseFloat(x.getAttribute("offset")) || 0)), c: rgbHex(getComputedStyle(x).stopColor) || "#000000" }))
      const h = g.getAttribute("href") || g.getAttributeNS("http://www.w3.org/1999/xlink", "href")
      return h ? stopsOf(h.replace(/^#/, ""), depth + 1) : []
    }
    const paint = (v) => {
      if (!v || v === "none") return null
      const u = String(v).match(/url\(\s*["']?#([^"')]+)["']?\s*\)/)
      if (u) { const st = stopsOf(u[1]); if (!st.length) return null; return { key: "g:" + st.map((x) => x.p.toFixed(2) + x.c).join(","), color: avgHex(st.map((x) => x.c)), stops: st } }
      const h = rgbHex(v); return h ? { key: "c:" + h, color: h, stops: null } : null
    }
    const els = Array.from(svg.querySelectorAll(SHAPE_SEL)).filter((el) => !el.closest(NO_DRAW))
    const shapes = els.map((el, i) => {
      const cs = getComputedStyle(el), fill = paint(cs.fill), sw = parseFloat(cs.strokeWidth) || 0, stroke = sw > 0 ? paint(cs.stroke) : null
      let bb = { width: 0, height: 0 }; try { bb = el.getBBox() } catch (e) {}
      // Illustrator-Ebene = oberste Gruppe unter dem Wurzelelement
      let top = el; while (top.parentNode && top.parentNode !== svg) top = top.parentNode
      const layerName = top !== el && top.nodeName.toLowerCase() === "g" ? (top.getAttribute("data-name") || top.getAttribute("id") || tx("ui.ebene")).replace(/_/g, " ") : ""
      el.setAttribute("data-pk", i)
      return { i, el, fill, stroke, area: Math.max(1, bb.width * bb.height), name: (el.getAttribute("data-name") || el.getAttribute("id") || "").replace(/_/g, " "), layer: layerName, layerEl: top !== el ? top : null }
    }).filter((x) => x.fill || x.stroke)
    const vb = svg.getAttribute("viewBox"), ser = new XMLSerializer().serializeToString(svg)
    const layers = new Set(shapes.map((x) => x.layerEl).filter(Boolean))
    const filled = shapes.filter((x) => x.fill), front = filled.length ? filled[filled.length - 1] : null
    return { vb, ser, shapes, nShapes: shapes.length, nLayers: layers.size, nColors: new Set(shapes.map((x) => (x.fill ? x.fill.key : "stroke"))).size, nStroke: shapes.filter((x) => !x.fill).length, front }
  } finally { host.remove() }
}
// Teil-SVG: nur die gewählten Formen bleiben, Defs/Stile/viewBox bleiben – so passen alle Teile übereinander
function svgSubset(ser, keep, outline) {
  const doc = new DOMParser().parseFromString(ser, "image/svg+xml"), svg = doc.documentElement
  Array.from(svg.querySelectorAll("[data-pk]")).forEach((el) => {
    const k = +el.getAttribute("data-pk")
    if (!keep.has(k)) { el.remove(); return }
    if (outline && outline[k]) { el.style.fill = outline[k]; el.setAttribute("fill", outline[k]) }
    el.removeAttribute("data-pk")
  })
  // leere Gruppen raus, damit Illustrator-Export später sauber bleibt
  Array.from(svg.querySelectorAll("g")).reverse().forEach((g) => { if (!g.querySelector(SHAPE_SEL)) g.remove() })
  svg.removeAttribute("width"); svg.removeAttribute("height")
  return new XMLSerializer().serializeToString(svg)
}
// gemeinsamer Bezugsrahmen in Rasterpunkten (H = 640 wie in der Engine)
async function svgFrameOf(text) {
  const doc = new DOMParser().parseFromString(text, "image/svg+xml"), svg = doc.documentElement
  const a = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number)
  const vw = a.length === 4 ? a[2] : 300, vh = a.length === 4 ? a[3] : 300, H = 640, W = Math.max(8, Math.min(2000, Math.round((H * vw) / vh)))
  svg.setAttribute("width", W); svg.setAttribute("height", H)
  const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg)); await img.decode()
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const c = cv.getContext("2d", { willReadFrequently: true }); c.drawImage(img, 0, 0, W, H)
  const d = c.getImageData(0, 0, W, H).data
  let x0 = W, x1 = -1, y0 = H, y1 = -1
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
  if (x1 < 0) return null
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, s: Math.min(2.4 / Math.max(1, y1 - y0), 3.0 / Math.max(1, x1 - x0)) }
}
// Teile bilden: nach Ebenen, Einzelformen oder Farbe; Konturen ohne Füllung je nach Wahl
function svgGroups(an, split, stroke) {
  const groups = new Map(), outline = {}
  for (const x of an.shapes) {
    if (!x.fill) { if (stroke === "ignore") continue; if (stroke === "fill") outline[x.i] = x.stroke.color }
    const pnt = x.fill || x.stroke, key = split === "layers" ? "l:" + (x.layer || "–") : split === "shapes" ? "s:" + x.i : x.fill ? x.fill.key : stroke === "fill" ? x.stroke.key : "kontur"
    if (!groups.has(key)) groups.set(key, { keep: new Set(), area: 0, z: 0, colors: [], stops: null, name: "" })
    const g = groups.get(key); g.keep.add(x.i); g.area += x.area; g.z = Math.max(g.z, x.i); g.colors.push(pnt.color); if (pnt.stops && !g.stops) g.stops = pnt.stops
    if (!g.name) g.name = split === "layers" ? x.layer || tx("ui.ohne_ebene") : x.name || (!x.fill && stroke === "line" ? tx("ui.kontur") : "")
  }
  let list = Array.from(groups.values())
  // zu viele Teile: die größten bleiben, der Rest wird ein Teil „Rest“
  const lim = Math.max(1, Math.min(MAX_LAYERS, an.room || MAX_LAYERS))
  if (list.length > lim) {
    list.sort((a, b) => b.area - a.area)
    const rest = list.slice(lim - 1), keep = list.slice(0, lim - 1)
    const r = { keep: new Set(), area: 0, z: 0, colors: [], stops: null, name: tx("ui.rest") }
    rest.forEach((g) => { g.keep.forEach((k) => r.keep.add(k)); r.area += g.area; r.z = Math.max(r.z, g.z); r.colors.push(...g.colors) })
    list = keep.concat([r])
  }
  list.sort((a, b) => a.z - b.z) // Malreihenfolge: hinten zuerst
  list.forEach((g, k) => { g.color = avgHex(g.colors); if (!g.name) g.name = (split === "shapes" ? tx("ed.svgGroups.form") : tx("ed.svgGroups.flaeche")) + (k + 1) })
  return { list, outline }
}
const IMP = { split: "color", look: "card", stroke: "line" }
const IMP_ICN = {
  one: ic(`<rect x="3" y="3" width="10" height="10" ${FI}/>`),
  layers: ic('<path d="M8 2.5l5.5 3L8 8.5 2.5 5.5z"/><path d="M2.5 8.2L8 11.2l5.5-3M2.5 10.8L8 13.8l5.5-3" opacity=".6"/>'),
  shapes: ic(`<path d="M2.5 9l3-6 3 6z" ${FI}/><rect x="9.5" y="3" width="4" height="4"/><circle cx="11.5" cy="11.5" r="2"/>`),
  color: ic(`<rect x="2.5" y="2.5" width="5" height="11" ${FI}/><rect x="8.5" y="2.5" width="5" height="11" opacity=".45" ${FI}/>`),
  card: ic('<path d="M2 11l6-3 6 3-6 3z" opacity=".45"/><path d="M2 8l6-3 6 3-6 3z" opacity=".7"/><path d="M2 5l6-3 6 3-6 3z"/>'),
  front: ic(`<path d="M5 3h8v8H5z" ${FI}/><path d="M5 3L3 5v8l2-2M3 13h8l2-2" opacity=".55"/>`),
  line: ic('<path d="M3 13L8 3l5 10z"/>'),
  fill: ic(`<path d="M3 13L8 3l5 10z" ${FI}/>`),
  ignore: ic('<path d="M3 13L8 3l5 10z" stroke-dasharray="1.6 1.8" opacity=".55"/><path d="M3 3l10 10" />'),
}
function svgImportDialog(text, name, an) {
  return new Promise((done) => {
    const wrap = document.createElement("div"); wrap.className = "impdlg"
    const box = document.createElement("div"); box.className = "sh fr glass k14 impbox"; wrap.appendChild(box)
    const close = (v) => { wrap.remove(); removeEventListener("keydown", key, true); done(v) }
    const key = (e) => { if (e.key === "Escape") { e.stopPropagation(); close(null) } }
    addEventListener("keydown", key, true)
    wrap.addEventListener("pointerdown", (e) => { if (e.target === wrap) close(null) })
    const room = MAX_LAYERS - S.layers.length + 1
    const render = () => {
      box.innerHTML = ""
      const h = document.createElement("div"); h.className = "imphead"; h.innerHTML = `<b class="px">${tx("ui.svg_aufteilen")}</b><span>${tx("ed.html.formen", { name: escX(name), nShapes: an.nShapes, v: an.nStroke ? tx("ed.render.ohne_fuellung", { nStroke: an.nStroke }) : "" })}</span>`; box.appendChild(h)
      const one = IMP.look === "front"
      box.appendChild(segCtl(tx("ui.darstellung2"), null, [["card", IMP_ICN.card, tx("ed.render.pappen_jede_flaeche_wird")], ["front", IMP_ICN.front, tx("ed.render.nur_front_phasik_baut")]], true, { get: () => IMP.look, pick: (v) => { IMP.look = v; render() } }))
      if (!one) {
        const opts = [["one", IMP_ICN.one, tx("ed.render.als_eine_ebene_wie")], ...(an.nLayers > 1 ? [["layers", IMP_ICN.layers, tx("ed.render.nach_illustrator_ebenen", { nLayers: an.nLayers })]] : []), ["shapes", IMP_ICN.shapes, tx("ed.render.nach_einzelformen", { nShapes: an.nShapes })], ["color", IMP_ICN.color, tx("ed.render.nach_farbe", { nColors: an.nColors })]]
        if (IMP.split === "layers" && an.nLayers < 2) IMP.split = "color"
        box.appendChild(segCtl(tx("ui.aufteilen"), null, opts, true, { get: () => IMP.split, pick: (v) => { IMP.split = v; render() } }))
        if (an.nStroke) box.appendChild(segCtl(tx("ui.kontur_ohne_fuellung"), null, [["line", IMP_ICN.line, tx("ui.als_linie")], ["fill", IMP_ICN.fill, tx("ui.fuellen")], ["ignore", IMP_ICN.ignore, tx("ui.ignorieren")]], true, { get: () => IMP.stroke, pick: (v) => { IMP.stroke = v; render() } }))
      }
      let info = ""
      if (one) info = an.front ? tx("ed.render.nur_die_vorderste_flaeche") : tx("ed.render.keine_gefuellte_flaeche_gefunden")
      else if (IMP.split === "one") info = tx("ed.render.alles_in_einer_ebene")
      else {
        const { list } = svgGroups({ ...an, room }, IMP.split, IMP.stroke)
        info = `<div class="impparts">${list.map((g) => `<span><i style="background:${g.color}"></i>${escX(g.name)}</span>`).join("")}</div>`
          + (room < 2 ? tx("ed.render.es_ist_nur_noch") : tx("ed.render.wird_ebene_max_und", { length: list.length, v: list.length > 1 ? tx("ui.plural_ebene") : "", room: room }))
      }
      box.appendChild(note(info))
      const row = document.createElement("div"); row.className = "improw"
      row.appendChild(button(tx("ui.abbrechen"), () => close(null)))
      row.appendChild(button(tx("ui.importieren"), () => close({ ...IMP }), "primary"))
      box.appendChild(row)
    }
    render(); document.body.appendChild(wrap)
  })
}
const svgSrcOf = (text, name, extra) => { const size = new Blob([text]).size; svgCache[name] = text; return size <= INLINE_MAX ? { type: "svg", name, inline: text, mode: "all", ...extra } : { type: "svg", name, link: { name, size, hash: hashStr(text) }, mode: "all", ...extra } }
const faceOn15 = (place) => ({ on: true, mode: "original", color: "auto", stops: [], angle: 0, opacity: 1, blur: 0, place: place || "front", wave: 0 })
async function importSplit(text, name, an, o) {
  const base = name.replace(/\.svg$/i, "")
  if (o.look === "front") {
    const fr = an.front; if (!fr) return false
    const ftext = svgSubset(an.ser, new Set([fr.i]))
    const sides = an.shapes.filter((x) => x !== fr && x.fill), flank = sides.length ? avgHex(sides.sort((a, b) => b.area - a.area).slice(0, 3).map((x) => x.fill.color)) : "#77716A"
    const fcol = fr.fill.stops ? fr.fill.stops[0].c : fr.fill.color
    edit((p) => {
      p.source = svgSrcOf(ftext, base + tx("ed.importSplit.front_svg")); p.forms = []; p.form.hidden = false
      p.form.face = faceOn15("front"); p.form.extrusion = Math.max(0.5, p.form.extrusion || 0); p.form.fill = "shell"; p.form.edge = Math.max(0.4, p.form.edge || 0)
      p.form.grad = { on: true, mode: "flank", angle: 0, stops: [{ p: 0, c: fcol }, { p: 1, c: flank }] }
    })
    toast(tx("ed.importSplit.front_importiert_verlauf_front", { base: escX(base) })); return true
  }
  const room = MAX_LAYERS - S.layers.length + 1
  if (room < 2) { toast(tx("ed.importSplit.kein_platz_fuer_weitere", { MAXLAYERS: MAX_LAYERS })); return false }
  const { list, outline } = svgGroups({ ...an, room }, o.split, o.stroke)
  if (list.length < 2) return false
  const all = new Set(); list.forEach((g) => g.keep.forEach((k) => all.add(k)))
  const frame = await svgFrameOf(svgSubset(an.ser, all, outline))
  if (!frame) return false
  stashActive()
  const tpl = clone(S.layers[S.layer].data), at = S.layer, old = S.layers[at], n = list.length, used = S.layers.filter((_, i) => i !== at)
  const made = list.map((g, k) => {
    const d = clone(tpl)
    d.source = svgSrcOf(svgSubset(an.ser, g.keep, outline), `${base} · ${g.name}.svg`, { frame })
    d.forms = []; d.form.hidden = false; d.form.t = { ...clone(DEFAULT.form.t), z: +(((k - (n - 1) / 2) * 0.06).toFixed(3)) }
    d.form.extrusion = 0.04; d.form.face = faceOn15("front"); d.form.color = g.color; d.form.grad = { ...(d.form.grad || {}), on: !!g.stops, mode: "object", angle: 0, stops: g.stops ? g.stops.map((x) => ({ ...x })) : [] }
    const L = { id: "L" + Date.now().toString(36) + k, name: g.name.slice(0, 34), visible: true, locked: false, opacity: 1, motion: old.motion ?? 1, blend: "normal", color: freeColor(used), empty: false, data: d }
    used.push(L); return L
  })
  S.layers.splice(at, 1, ...made)
  S.layer = -1; loadLayer(at)
  selForm = 0; reconcileEngines(true); sceneSig = ""
  apply(); layout(); refreshCustomShape(); renderPanel(); renderStack(true); renderMixer(); commitHistory()
  toast(tx("ed.importSplit.aufgeteilt_in_ebenen_budget", { base: escX(base), n: n, v: Math.round(engine.count / 100) * 100 }))
  return true
}
async function loadSvgFile(file) {
  if (!file) return
  if (!/svg/i.test(file.type) && !/\.svg$/i.test(file.name)) return toast(tx("ed.loadSvgFile.bitte_eine_svg_datei"))
  const text = await file.text()
  if (!/<svg[\s>]/i.test(text)) return toast(tx("ed.loadSvgFile.das_ist_kein_lesbares"))
  const name = file.name, size = new Blob([text]).size
  const relink = missingLink && S.source.type === "svg" && S.source.link
  // 15d: mehrteilig? → fragen, wie aufgeteilt wird (nicht beim Neu-Verknüpfen)
  if (!relink && size < 2 * 1024 * 1024) {
    const an = svgAnalyse(text)
    if (an && an.nShapes >= 2) {
      const o = await svgImportDialog(text, name, an)
      if (!o) return
      if (o.look === "front" || o.split !== "one") { if (await importSplit(text, name, an, o)) { mod = "quelle"; renderPanel(true); return } }
    }
  }
  svgCache[name] = text
  const src = size <= INLINE_MAX ? { type: "svg", name, inline: text, mode: S.source.mode || "all" } : { type: "svg", name, link: { name, size, hash: hashStr(text) }, mode: S.source.mode || "all" }
  if (relink && S.source.link.name !== name) toast(tx("ed.loadSvgFile.neu_verknuepft_statt", { name: name, name2: S.source.link.name }))
  else toast(size <= INLINE_MAX ? tx("ed.loadSvgFile.eingebettet", { name: name, size: fmtKB(size) }) : tx("ed.loadSvgFile.verknuepft_zu_gross_fuers", { name: name, size: fmtKB(size) }))
  lastSvg = clone(src)
  edit((p) => (p.source = src))
  mod = "quelle"; renderPanel(true)
}
$("#fileIn").addEventListener("change", async (e) => {
  const file = e.target.files[0]; e.target.value = ""
  // „+ Form → SVG …“: Datei wird eine weitere Form der Ebene, nicht die Basis
  if (pendingFormSvg && Date.now() - pendingFormSvg < 120000 && file) {
    pendingFormSvg = false
    const text = await file.text()
    if (!/<svg[\s>]/i.test(text)) return toast(tx("ed.x.das_ist_kein_lesbares"))
    const name = file.name, size = new Blob([text]).size
    svgCache[name] = text
    const src = size <= INLINE_MAX ? { type: "svg", name, inline: text, mode: "all" } : { type: "svg", name, link: { name, size, hash: hashStr(text) }, mode: "all" }
    const n = S.forms.length
    edit((p) => p.forms.push({ source: src, op: "union", t: { ...clone(DEFAULT.form.t), ...baseXYZ(p), s: 0.6 } }))
    selForm = n + 1; setTool("arrange"); toast(tx("ed.x.als_form_hinzugefuegt", { name: escX(name) }))
    return
  }
  pendingFormSvg = false
  loadSvgFile(file)
})
$("#shapeIn").addEventListener("change", async (e) => {
  const file = e.target.files[0]; e.target.value = ""
  if (!file) return
  const text = await file.text()
  try { const pr = prepCustomShape(text); if (text.length > INLINE_MAX) return toast(tx("ed.x.form_svg_zu_gross")) ; if (pr.nodes > 400) toast(tx("ed.x.sehr_detailreiche_form_das")) }
  catch (err) { return toast(tx("ed.x.das_ist_kein_lesbares")) }
  edit((p) => { p.form.particle.svg = text; p.form.particle.name = file.name.replace(/\.svg$/i, ""); p.form.particle.shape = "custom" })
  await refreshCustomShape(); renderPanel(); toast(tx("ed.x.ist_jetzt_die_partikelform", { name: escX(file.name) }))
})
let dragDepth = 0
addEventListener("dragenter", (e) => { e.preventDefault(); dragDepth++; $("#drop").classList.add("on") })
addEventListener("dragleave", () => { if (--dragDepth <= 0) { dragDepth = 0; $("#drop").classList.remove("on") } })
addEventListener("dragover", (e) => e.preventDefault())
addEventListener("drop", (e) => { e.preventDefault(); dragDepth = 0; $("#drop").classList.remove("on"); loadSvgFile(e.dataTransfer.files[0]) })

// ---------- Zufall ----------
// 12b: Zufall mischt über alle Effekte – was mitgewürfelt wird, wählen die Häkchen im Looks-Panel; gilt nur für die aktive Ebene
const DICE_CATS = [["form", tx("ui.darstellung2")], ["farbe", tx("ui.farbwelt")], ["glow", tx("ui.glow2")], ["fell", tx("ui.fell2")], ["wuchs", tx("ui.wachstum2")], ["staub", tx("ui.staub")], ["move", tx("ui.bewegung2")], ["bg", tx("ui.hintergrund")], ["raum", tx("ui.raum2")]] // 27c2: fein abhakbar
// ---------- 27c: Würfeln mit Regeln – Grund zuerst, Farbwelten, höchstens zwei Effekte, Rezepte, Lesbarkeit ----------
const WORLDS = [
  { n: tx("ui.anthrazit"), dark: true, bg: ["#2A211C", "#0E0C0B"], part: ["#ECE6DB", "#E8461E", "#F3D9C4"], acc: ["#E8461E", "#F2C230"] },
  { n: tx("ui.nacht"), dark: true, bg: ["#141A2E", "#04050A"], part: ["#DCE4FF", "#5FD4FF", "#ECE6DB"], acc: ["#8FA6FF", "#5FD4FF"] },
  { n: tx("ui.petrol"), dark: true, bg: ["#13262B", "#040A0C"], part: ["#ECE6DB", "#7FE0D2"], acc: ["#5FD4FF", "#ECE6DB"] },
  { n: tx("ui.glut"), dark: true, bg: ["#3A1A0E", "#080606"], part: ["#FF7A3A", "#F2C230", "#FFD9B0"], acc: ["#FF6A2A", "#F2C230"] },
  { n: tx("ui.gold"), dark: true, bg: ["#1E1810", "#060505"], part: ["#F2C230", "#ECE6DB"], acc: ["#F2C230", "#FF9A3A"] },
  { n: tx("ui.graphit"), dark: true, bg: ["#1C2226", "#07090B"], part: ["#ECE6DB", "#9FD2FF"], acc: ["#E8461E", "#9FD2FF"] },
  { n: tx("ui.papier"), dark: false, bg: ["#F3EEE6", "#D8CFC2"], part: ["#1A1816", "#3A2E26"], acc: ["#E8461E", "#1A1816"] },
  { n: tx("ui.signal"), dark: false, bg: ["#ECE6DB", "#CFC6B8"], part: ["#E8461E", "#1A1816"], acc: ["#E8461E", "#1A1816"] },
  { n: tx("ui.tinte"), dark: false, bg: ["#F1ECE3", "#DDD5C8"], part: ["#1F3A8A", "#1A1816"], acc: ["#2F7BD8", "#1F3A8A"] },
]
const relLum = (hex) => { const n = parseInt(String(hex).replace("#", "").slice(0, 6), 16), f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4) }; return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255) }
const contrast = (a, b) => { const x = relLum(a), y = relLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const RECIPES = { klar: [], staub: ["staub"], pelz: ["fell"], glut: ["glow"], netz: ["wuchs"], geflecht: ["wuchs"], blitz: ["wuchs"] } // Rezept → nötige Häkchen
const RECIPE_NAMES = { klar: tx("ui.klar"), staub: tx("ui.staub"), pelz: tx("ui.pelz"), glut: tx("ui.glut"), netz: tx("ui.netz"), geflecht: tx("ui.geflecht"), blitz: tx("ui.blitz") }
// 27c3: Wurf-Historie – letzte 5 Würfe je Ebene, Antippen springt zurück (Objekt bleibt dabei stehen)
const DICE_KEYS = ["form", "glow", "fur", "grow", "wind", "motion", "hud", "background", "room"]
const OBJ_KEEP = ["t", "extrusion", "relief", "edge", "back", "smooth", "fill"]
let diceHist = [], diceCur = null
function pushDiceHist(label) {
  const lid = S.layers[S.layer] && S.layers[S.layer].id, s = {}
  DICE_KEYS.forEach((k) => S[k] !== undefined && (s[k] = clone(S[k])))
  const res = (c, dflt) => (!c || c === "auto" ? dflt : c === "signal" ? "#E8461E" : c)
  const dark = outDark(S), ground = S.background.enabled ? S.background.color : isDark() ? "#1F1C19" : "#ECE6DB"
  const e = { id: Date.now() + Math.random(), lid, s, look: curLook, label: label.replace(/<[^>]+>/g, ""),
    bg: S.background.enabled ? bgCss(S.background) : ground, ink: dark ? "#ECE6DB" : "#1A1816", col: res(S.form.color, dark ? "#ECE6DB" : "#1A1816"),
    fx: [S.glow.enabled && "glow", S.fur.enabled && "fell", S.grow && S.grow.on && "wuchs", S.wind.enabled && S.wind.strength > 0.35 && "wind"].filter(Boolean) }
  diceHist = [e].concat(diceHist.filter((x) => x.lid === lid)).slice(0, 5).concat(diceHist.filter((x) => x.lid !== lid))
  diceCur = e.id
}
function restoreDice(e) {
  if (isLocked()) return toast(tx("ui.ebene_ist_gesperrt"))
  edit((p) => { const keep = {}; OBJ_KEEP.forEach((k) => (keep[k] = clone(p.form[k]))); DICE_KEYS.forEach((k) => e.s[k] !== undefined && (p[k] = clone(e.s[k]))); OBJ_KEEP.forEach((k) => keep[k] !== undefined && (p.form[k] = keep[k])) })
  curLook = e.look; diceCur = e.id; renderLooks(); commitHistory(); renderPanel(); syncDockOn(); tick(8)
  toast(tx("ed.restoreDice.zurueck_zu", { label: escX(e.label) }), () => undo(-1))
}
function diceHistCtl() {
  const lid = S.layers[S.layer] && S.layers[S.layer].id, list = diceHist.filter((x) => x.lid === lid)
  if (!list.length) return []
  const el = document.createElement("div"); el.className = "dhist"
  // feste Punktwolke je Kachel (gleich für alle), nur Farbe ändert sich – zeigt Grund, Partikelfarbe und Effekte auf einen Blick
  const dots = (c) => { let s = ""; for (let i = 0; i < 46; i++) { const a = i * 2.39996, rr = 13 * Math.sqrt((i + 0.5) / 46); s += `<circle cx="${(36 + rr * Math.cos(a) * 1.25).toFixed(1)}" cy="${(26 + rr * Math.sin(a)).toFixed(1)}" r="1.4"/>` } return `<svg class="dots" viewBox="0 0 72 52" fill="${c}">${s}</svg>` }
  list.forEach((e, i) => {
    const b = document.createElement("button"); b.className = "sh" + (e.id === diceCur ? " cur" : ""); b.style.background = e.bg; b.title = e.label + tx("ed.diceHistCtl.antippen_springt_zurueck")
    b.innerHTML = dots(e.col) + `<span class="dfx" style="color:${e.ink}">${e.fx.map((k) => svgIcon(k)).join("")}</span><span class="dn" style="color:${e.ink}">${i === 0 ? tx("ui.neu") : i + 1}</span>`
    b.addEventListener("click", () => restoreDice(e)); el.appendChild(b)
  })
  return [sectionHead(tx("ui.letzte_wuerfe")), el]
}
let lookBase = null // Werte direkt nach dem letzten Look – Grundlage für Varianten
function diceCfg() { // ältere Häkchen (27c: fx/move · davor fell/wind/glow) übernehmen
  const D = UIST.dice = UIST.dice || {}
  if (D.fx !== undefined) { for (const k of ["glow", "fell", "wuchs", "staub"]) if (D[k] === undefined) D[k] = D.fx; delete D.fx }
  for (const [k, v] of [["form", true], ["farbe", true], ["glow", true], ["fell", true], ["wuchs", true], ["staub", true], ["move", true], ["bg", true], ["raum", false]]) if (D[k] === undefined) D[k] = k === "move" && D.wind !== undefined ? D.wind : v
  delete D.wind
  return D
}
// 27c2: Würfeln fasst nie das Objekt an (Quelle, Formen, Lage) – nur Darstellung, Farbwelt, Effekte, Bewegung und – wenn angehakt – die Bühne
function randomize() {
  if (isLocked()) return toast(tx("ui.ebene_ist_gesperrt"))
  const D = diceCfg(), cats = DICE_CATS.filter(([k]) => D[k])
  if (!cats.length) return toast(tx("ed.randomize.nichts_zum_wuerfeln_im"))
  const R = Math.random, r = (a, b) => +(a + R() * (b - a)).toFixed(2), pick = (a) => a[Math.floor(R() * a.length)], cl = (v, a, b) => Math.max(a, Math.min(b, v))
  const vary = (v, a, b, k = 0.35) => +cl((v ?? (a + b) / 2) * (1 - k + 2 * k * R()), a, b).toFixed(2)
  const variant = !!(curLook && lookBase), base = variant ? lookBase : null
  const textish = ["text", "svg", "flat"].includes(S.source.type) || (S.forms || []).some((f) => f.source && ["text", "svg", "flat"].includes(f.source.type))
  const minC = textish ? 7 : 4.5 // 27c2: strenger – kräftiger Kontrast
  const bgOn = !!S.background.enabled, rollBg = bgOn && D.bg && !variant, uiGround = isDark() ? "#1F1C19" : "#ECE6DB"
  let world = null, parts = [], info = []
  if (D.farbe && !variant) {
    const curDark = outDark(S)
    const pool = rollBg ? WORLDS : WORLDS.filter((w) => w.dark === curDark)
    const grounds = (w) => (rollBg ? w.bg : bgOn ? [S.background.color, S.background.color2 || S.background.color].filter(Boolean) : [uiGround])
    for (let tries = 0; tries < 10 && !parts.length; tries++) { world = pick(pool.length ? pool : WORLDS); parts = world.part.filter((c) => grounds(world).every((g) => contrast(c, g) >= minC)) }
    if (!parts.length) world = null; else info.push(world.n)
  }
  const dark = world && rollBg ? world.dark : outDark(S)
  // Rezept nur aus angehakten Effekten; Nebenrolle ebenso
  let recipe = null, side = null
  const fxCats = ["glow", "fell", "wuchs", "staub"].filter((k) => D[k])
  if (!variant && fxCats.length) {
    const ok = Object.keys(RECIPES).filter((k) => RECIPES[k].every((c) => D[c]) && !(textish && k === "blitz"))
    recipe = pick(ok)
    const sides = [["glow", tx("ui.glow2")], ["fell", tx("ui.fell2")], ["staub", tx("ui.staub")]].filter(([k]) => D[k] && !RECIPES[recipe].includes(k) && !(k === "glow" && recipe === "blitz"))
    side = sides.length && R() < 0.45 ? pick(sides) : null
    info.push(RECIPE_NAMES[recipe] + (side ? " + " + side[1] : ""))
  }
  let vSide = null
  if (variant) { // Variante: Kern des Looks bleibt, Nebenrolle wechselt
    const vs = [["fell", tx("ui.kurze_haare"), D.fell], ["funkeln", tx("ui.funkeln"), D.glow && base.glow.enabled], ["wind", tx("ui.wind_trails"), D.move], ["staub", tx("ui.staub"), D.staub], ["gitter", tx("ui.drahtgitter2"), D.form], ["glow", tx("ui.glow2"), D.glow && !base.glow.enabled]].filter((x) => x[2])
    vSide = vs.length ? pick(vs) : null
  }
  let needSeeds = false
  edit((p) => {
    // Objekt bleibt immer: source, forms, form.t, Extrusion werden nie angefasst
    if (D.form) {
      if (variant) { p.form.pointSize = vary(base.form.pointSize, 0.75, 2.2); p.form.depth = vary(base.form.depth, 0.3, 1); p.form.core = vary(base.form.core, -0.8, 0.8) }
      else {
        p.form.pointSize = textish ? r(0.8, 1.2) : r(0.85, 1.7); p.form.depth = r(0.4, 0.95); p.form.core = R() < 0.45 ? 0 : r(-0.5, 0.7); p.form.fog = r(0, 0.15)
        p.form.particle.shape = pick(textish ? ["dot", "dot", "square", "circle", "korn"] : ["dot", "dot", "kugel", "plate", "circle", "square", "tri", "hex", "line", "bristle", "blob", "chalk"]); p.form.particle.spin = r(0, 1)
        if (p.form.particle.shape === "korn") p.form.pointSize = Math.max(p.form.pointSize, 1)
      }
    }
    if (world) {
      p.form.color = pick(parts); if (p.form.grad) p.form.grad.on = false
      const acc = pick(world.acc); p.glow.color = dark ? acc : pick(parts); if (p.grow) p.grow.color = acc
      if (rollBg) {
        const [c1, c2] = world.bg; p.background.color = c1; p.background.color2 = c2; p.background.stops = []
        p.background.type = pick(["color", "linear", "radial", "radial"])
        if (p.background.type === "linear") p.background.angle = pick([150, 165, 180, 195, 210])
        if (p.background.type === "radial") { p.background.cx = 0.5; p.background.cy = r(0.4, 0.6); p.background.spread = r(0.9, 1.3) }
        info.push(tx("ui.hintergrund"))
      }
      if (D.raum) { p.room.on = R() < 0.6; if (p.room.on) { p.room.style = pick(["raster", "lineal", "koord"]); p.room.color = pick(["auto", acc]); p.room.opacity = r(0.2, 0.5) } info.push(p.room.on ? tx("ui.raum2") : tx("ui.ohne_raum")) }
    } else if (D.raum && !variant) { p.room.on = R() < 0.6; if (p.room.on) p.room.style = pick(["raster", "lineal", "koord"]) }
    const glowOn = (k = 1) => { p.glow.enabled = true; if (dark) { p.glow.light = pick(["auto", "auto", "glut"]); p.glow.outer = r(0.3, 0.7) * k; p.glow.inner = r(0.15, 0.5) * k } else { p.glow.light = pick(["russ", "rauch"]); p.glow.outer = r(0.15, 0.35) * k; p.glow.inner = r(0.05, 0.25) * k } p.glow.radius = r(0.3, 0.6) }
    const furOn = (k = 1) => { p.fur.enabled = true; p.fur.mode = pick(["fur", "fur", "grass", "hair"]); p.fur.length = r(0.12, textish ? 0.35 : 0.75) * k; p.fur.share = r(0.3, 0.85); p.fur.waber = r(0.2, 0.7); p.fur.thickness = r(0.8, 1.8); p.fur.variance = r(0.3, 0.8) }
    const dustOn = (lo, hi) => { p.form.dust = r(lo, hi); p.form.dustR = r(0.2, 0.55) }
    const growOn = (kind) => { if (!p.grow) return; p.grow.on = true; p.grow.kind = kind; p.grow.seeds = []; needSeeds = true }
    if (!variant && recipe) {
      if (D.glow) p.glow.enabled = false; if (D.fell) p.fur.enabled = false; if (D.wuchs && p.grow) p.grow.on = false; if (D.staub) p.form.dust = 0
      if (recipe === "staub") { dustOn(0.35, 0.7); p.form.pointSize = Math.max(p.form.pointSize || 1, 0.9) }
      else if (recipe === "pelz") furOn()
      else if (recipe === "glut") glowOn()
      else if (recipe === "netz") growOn("net")
      else if (recipe === "geflecht") growOn("vein")
      else if (recipe === "blitz") { growOn("bolt"); if (D.glow) glowOn(0.8) }
      if (side) { if (side[0] === "glow") glowOn(0.6); else if (side[0] === "fell") furOn(0.5); else dustOn(0.15, 0.4) }
    }
    if (variant) { // vom Look aus: Effekte zurück auf die Look-Werte, dann leicht verschieben + eine neue Nebenrolle
      p.fur = clone(base.fur); p.glow = clone(base.glow); p.form.dust = base.form.dust || 0; p.hud.wire = clone(base.hud.wire); if (base.grow) p.grow = clone(base.grow)
      if (p.glow.enabled) { p.glow.outer = vary(base.glow.outer, 0.1, 0.85); p.glow.inner = vary(base.glow.inner, 0, 0.7) }
      if (p.fur.enabled) { p.fur.length = vary(base.fur.length, 0.05, 1.1); p.fur.share = vary(base.fur.share, 0.1, 1) }
      if (vSide) {
        const k = vSide[0]
        if (k === "fell") furOn(0.35)
        else if (k === "funkeln") { p.glow.beam = Object.assign({}, p.glow.beam, { on: true, kind: "glint", glints: r(0.3, 0.8), length: r(0.3, 0.7), amount: r(0.5, 0.9) }) }
        else if (k === "staub") dustOn(0.2, 0.5)
        else if (k === "gitter") { p.hud.wire.shape = pick(["sphere", "box"]); p.hud.wire.show = "always"; p.hud.wire.opacity = r(0.3, 0.6) }
        else if (k === "glow") glowOn(0.6)
      }
    }
    if (D.move) {
      const wMax = textish ? 0.45 : 0.9, tMax = textish ? 0.5 : 0.9
      if (variant) {
        p.wind.strength = vary(base.wind.strength, 0.05, wMax); p.wind.trails = vary(base.wind.trails, 0.1, tMax); p.motion.drift = vary(base.motion.drift, 0.1, 0.9)
        if (vSide && vSide[0] === "wind") { p.wind.strength = r(0.3, wMax); p.wind.trails = r(0.45, tMax); p.wind.turbulence = r(0.2, 0.6) }
      } else {
        p.wind.strength = r(0.1, wMax); p.wind.gust = r(0, 0.8); p.wind.trails = r(0.15, tMax); p.wind.direction = Math.round(R() * 72) * 5
        p.wind.turbulence = R() < 0.5 ? 0 : r(0.15, 0.7); p.wind.swirl = r(0.2, 0.8); p.wind.flow = R() < 0.65 ? 0 : r(0.2, 0.7)
        p.motion.drift = r(0.2, 0.8); p.motion.spin = R() < 0.5 ? 0 : r(0.03, 0.2)
      }
    }
    if (p.layers[p.layer] && p.layers[p.layer].empty) p.layers[p.layer].empty = false
  })
  if (needSeeds) try { growRandom(4) } catch (e) {}
  if (!variant) curLook = null
  const label = variant ? tx("ed.randomize.variante_von", { v: (LOOKS.find((L) => L.id === curLook) || {}).name || tx("ui.look"), v2: vSide ? " · " + vSide[1] : "" }) : info.join(" · ") || cats.map((c) => c[1]).join(", ")
  pushDiceHist(label) // 27c3
  renderLooks(); commitHistory(); renderPanel(); syncDockOn()
  const what = variant ? tx("ed.randomize.variante_von2", { v: (LOOKS.find((L) => L.id === curLook) || {}).name || tx("ui.look"), v2: vSide ? " · " + vSide[1] : "" }) : `<b>${info.join(" · ") || cats.map((c) => c[1]).join(", ")}</b>`
  toast(tx("ed.randomize.gewuerfelt", { what: what }), () => undo(-1))
}

// ---------- Toast ----------
let tt = 0
function toast(html, action, label = tx("ui.rueckgaengig")) {
  const t = $("#toast"); $("#toastBox").innerHTML = html
  if (action) { const b = document.createElement("button"); b.className = "tact"; b.textContent = label; b.addEventListener("click", () => { t.classList.remove("show", "act"); action() }); $("#toastBox").appendChild(b) }
  t.classList.toggle("act", !!action); t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show", "act"), action ? 5000 : 2400)
}

// =====================================================================
// EXPORT · Framer-Code (echte Phasik_03) + Preset (phs1.)
// =====================================================================
function b64url(bytes) { let s = ""; bytes.forEach((b) => (s += String.fromCharCode(b))); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") }
function unb64url(str) { const s = atob(str.replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(s, (c) => c.charCodeAt(0)) }
function presetForExport() { return { ...clone(S), engine: ENGINE_V, meta: { ...S.meta, app: APP } } }
async function encode(obj) {
  const json = JSON.stringify(obj)
  if (typeof CompressionStream === "function") {
    const buf = await new Response(new Blob([json]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()
    return "phs1." + b64url(new Uint8Array(buf))
  }
  return "phs0." + b64url(new TextEncoder().encode(json))
}
async function decode(str) {
  str = str.trim(); if (!str.startsWith("{")) str = str.replace(/^.*#/, "") // Link → nur das #-Fragment; JSON nicht anfassen (Farben enthalten „#“)
  if (str.startsWith("{")) return JSON.parse(str)
  if (str.startsWith("phs0.")) return JSON.parse(new TextDecoder().decode(unb64url(str.slice(5))))
  if (str.startsWith("phs1.")) {
    const buf = await new Response(new Blob([unb64url(str.slice(5))]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()
    return JSON.parse(new TextDecoder().decode(buf))
  }
  throw new Error("Unbekanntes Format")
}
function applyPreset(p, msg) {
  S = normalize(p); if (S.source.type === "svg" && !S.source.builtin) lastSvg = clone(S.source)
  refreshCustomShape()
  reconcileEngines(); sceneSig = ""
  apply(); ALL.setCamera(fitCam(innerWidth, innerHeight)); layout(); renderPanel(); renderStack(); renderMixer(); commitHistory()
  if (missingLink) toast(tx("ed.applyPreset.verknuepfung_fehlt_links_neu", { missingLink: missingLink }))
  else if (msg) toast(msg)
  if (msg && window.PHASIK_MARK) PHASIK_MARK.breathe() // 24g: Szene geladen
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true } catch (e) {
    const ta = document.createElement("textarea"); ta.value = t; ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta); ta.select()
    let ok = false; try { ok = document.execCommand("copy") } catch (e2) {} ta.remove(); return ok
  }
}

// Framer-Komponente: Phasik_03 mit der Szene als Startwerten
const FRAMER_SRC = $("#framerSrc").textContent
function setCtl(src, group, key, val) {
  const start = src.indexOf("addPropertyControls(Phasik, {")
  const from = group ? src.indexOf("\n    " + group + ": {", start) : start
  const k = src.indexOf("\n" + (group ? "            " : "    ") + key + ": {", from)
  if (from < 0 || k < 0) return src
  const d = src.indexOf("defaultValue: ", k), m = /^defaultValue: ("(?:[^"\\]|\\.)*"|-?[\d.]+|true|false)/.exec(src.slice(d))
  return m ? src.slice(0, d) + "defaultValue: " + JSON.stringify(val) + src.slice(d + m[0].length) : src
}
function setBlock(src, marker, key, val) {
  const s = src.indexOf(marker), k = src.indexOf("\n    " + key + ": ", s)
  if (s < 0 || k < 0) return src
  const e = src.indexOf(",\n", k)
  return src.slice(0, k) + "\n    " + key + ": " + JSON.stringify(val) + src.slice(e)
}
function framerCode() {
  const f = toFlat(S), c = resolved(S)
  let s = FRAMER_SRC
  s = s.replace(/^\/\/ Phasik – .*$/m, tx("ed.framer.kopf", { name: S.meta.name, app: APP, date: today }))
  const svg = S.source.type === "svg" && !S.source.builtin ? (S.source.inline || (S.source.link && svgCache[S.source.link.name])) : null
  if (svg) { const esc = svg.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${"); s = s.replace(/const LOGO = `[\s\S]*?`\n/, () => "const LOGO = `" + esc + "`\n") }
  const source = S.source.type === "svg" ? "svg" : S.source.shape
  const bg = S.background.enabled ? S.background.color : "rgba(0,0,0,0)"
  const dir = Math.min(355, Math.round(S.wind.direction / 5) * 5)
  const flat = {
    source, particleColor: c.particle, background: bg, shapeMode: f.shapeMode, fill: f.fill, extrude: f.extrude, relief: f.relief, particleSize: f.particleSize,
    wind: S.wind.strength, windDirection: dir, intro: f.intro, interactive: f.interactive, settle: f.settle, drift: f.drift, returnHome: f.returnHome,
    homeDelay: f.homeDelay, spin: f.spin, glitchColorA: f.glitchColorA, glitchColorB: f.glitchColorB, hudStyle: f.hudStyle, hudFrame: f.hudFrame,
    hudColor: c.hudColor, hudAccent: c.hudAccent, hudTextSize: f.hudTextSize, hudStroke: f.hudStroke, hudCount: f.hudCount, hudWords: f.hudWords, hudDingbats: f.hudDingbats,
  }
  for (const [k, v] of Object.entries(flat)) s = setBlock(s, "const FLAT_DEFAULTS", k, v)
  for (const [k, v] of Object.entries({ source, particleColor: c.particle, background: bg })) s = setBlock(s, "Phasik.defaultProps = {", k, v)
  const t = S.interaction.touch
  const C = [
    [null, "source", source], [null, "particleColor", c.particle], [null, "background", bg],
    ["form", "shapeMode", f.shapeMode], ["form", "fill", f.fill], ["form", "extrude", f.extrude], ["form", "relief", f.relief], ["form", "particleSize", f.particleSize],
    ["wind", "enabled", S.wind.enabled], ["wind", "strength", S.wind.strength], ["wind", "direction", dir],
    ["motion", "intro", f.intro], ["motion", "interactive", f.interactive], ["motion", "settle", f.settle], ["motion", "drift", f.drift],
    ["motion", "returnHome", f.returnHome], ["motion", "homeDelay", f.homeDelay], ["motion", "spin", f.spin],
    ["glitch", "enabled", t === "both" || t === "glitch"], ["glitch", "colorA", f.glitchColorA], ["glitch", "colorB", f.glitchColorB],
    ["scan", "enabled", t === "both" || t === "scan"], ["scan", "style", f.hudStyle], ["scan", "frame", f.hudFrame], ["scan", "color", c.hudColor],
    ["scan", "accent", c.hudAccent], ["scan", "stroke", f.hudStroke], ["scan", "count", f.hudCount], ["scan", "words", f.hudWords], ["scan", "dingbats", f.hudDingbats],
  ]
  for (const [g, k, v] of C) s = setCtl(s, g, k, v)
  return s
}
function expChips() {
  const s = S.source, src = s.type === "svg" ? (s.builtin ? tx("ui.as_logo") : s.name) : s.type === "text" ? tx("ui.text3") + textLines(s.text).join(" ") + "“" : NAMES[s.shape]
  const rows = [
    [tx("ui.quelle2"), src], [tx("ui.farbe"), resolved(S).particle], [tx("ui.wind2"), S.wind.enabled ? Math.round(S.wind.strength * 100) + " % · " + Math.round(S.wind.direction) + "°" : tx("ui.aus")],
    [tx("ui.touch"), { both: tx("ui.scan_glitch"), scan: tx("ui.scan2"), glitch: tx("ui.glitch2"), none: tx("ui.aus") }[S.interaction.touch]], [tx("ui.hintergrund"), S.background.enabled ? S.background.color : "transparent"],
  ]
  const warn = []
  if (Math.abs(S.wind.gust - DEFAULT.wind.gust) > 0.01 || Math.abs(S.wind.trails - DEFAULT.wind.trails) > 0.01) warn.push(tx("ui.boeen_trails"))
  if (S.motion.direction !== 1) warn.push(tx("ui.drehrichtung"))
  if (S.wind.turbulence > 0) warn.push(tx("ui.turbulenz"))
  if (S.wind.flow > 0) warn.push(tx("ui.umstroemen"))
  if (S.wind.vortices.length) warn.push(tx("ui.wirbelpunkte2"))
  if (S.background.enabled && S.background.type !== "color") warn.push(tx("ed.expChips.hintergrund_verlauf_framer_nimmt"))
  if (S.fur.enabled) warn.push(tx("ui.fell2"))
  if (S.forms.length || !isIdT(S.form.t)) warn.push(tx("ui.formen_kombinieren"))
  if (S.form.particle.shape !== "dot") warn.push(tx("ui.partikelform2"))
  if (S.glow.enabled || S.glow.pulse > 0) warn.push(tx("ui.glow2"))
  if ((S.floor || DEFAULT.floor).shadow > 0.001) warn.push(tx("ui.bodenschatten2"))
  if (S.form.depth !== DEFAULT.form.depth || S.form.core || S.form.fog) warn.push(tx("ui.volumen"))
  const hcol = S.hud.colors; if (hcol.line !== hcol.frame || hcol.mark !== hcol.text) warn.push(tx("ui.hud_farben_linien_zeichen"))
  if (S.camera.zoom !== 1 || S.camera.x || S.camera.y) warn.push(tx("ui.ausschnitt"))
  if (Math.abs(aspectOf(S.output) - 16 / 9) > 0.01) warn.push(tx("ed.expChips.format_in_framer_die"))
  if (S.layers.length > 1) warn.push(tx("ed.expChips.ebenen_exportiert_wird_nur", { v: S.layer + 1, length: S.layers.length }))
  const wl = webLoad()
  $("#expChips").innerHTML = `<span class="chip sh fr"><span class="amp a${wl.lvl}"></span>${tx("ui.web_last")} <b>${wl.name}</b>${wl.why.length ? " · " + wl.why.join(", ") : ""} · ${WEB_TIP[wl.lvl]}</span>` + rows.map(([a, b]) => `<span class="chip sh fr">${a} <b>${b}</b></span>`).join("") +
    (warn.length ? `<span class="chip sh fr warn">${tx("ui.erst_ab_phasik_04")} <b>${warn.join(", ")}</b></span>` : "")
}
let expTab = "framer"
async function openExport() {
  $("#exp").classList.add("open"); requestAnimationFrame(() => requestAnimationFrame(() => $("#exp").classList.add("vis"))); expChips()
  $("#expSub").textContent = tx("ed.openExport.schema_v1_engine", { name: S.meta.name, ENGINEV: ENGINE_V })
  const p = presetForExport(), code = await encode(withoutLinkedSource(p))
  $("#codeBox").textContent = code
  const linkOk = code.length <= LINK_MAX // 30.11.: Handy-Link nur, wenn er kurz genug ist
  $("#codeLen").textContent = tx("ed.openExport.zeichen", { v: code.length.toLocaleString(LOC) }) + (linkOk ? tx("ed.openExport.passt_in_einen_link") : tx("ed.scene.link_zu_lang"))
  $("#copyLink").style.display = linkOk ? "" : "none"
  renderRecent()
  $("#jsonPre").textContent = JSON.stringify(p, (k, v) => (k === "inline" && v.length > 300 ? v.slice(0, 300) + " … (" + fmtKB(v.length) + ")" : v), 2)
  requestAnimationFrame(() => $("#expTabs")._place())
  if (expTab === "still") enterStill()
  if (expTab === "video") enterVideo()
}
function withoutLinkedSource(p) { return p } // verknüpfte SVGs stehen ohnehin nur als Name + Prüfsumme drin
seg($("#expTabs"), "framer", (v) => { expTab = v; $$(".tabpane").forEach((x) => x.classList.toggle("on", x.dataset.pane === v)); if (v === "still") enterStill(); if (v === "video") enterVideo(); else vidPreviewStop() })
// erst Button + Blase ausspielen lassen (~320 ms), dann blendet der Dialog weich darüber
press($("#exportBtn"), () => setTimeout(openExport, reduce ? 0 : 320))
const closeExp = () => { if (VIDRUN) return toast(tx("ed.closeExp.erst_das_video_abbrechen")); vidPreviewStop(); const x = $("#exp"); x.classList.remove("vis"); clearTimeout(x._t); x._t = setTimeout(() => x.classList.remove("open"), reduce ? 0 : 220) }
press($("#expClose"), closeExp)
$("#exp").addEventListener("pointerdown", (e) => { if (e.target.id === "exp") closeExp() })
;(() => {
  const b = $("#copyComp")
  b.addEventListener("pointerdown", () => {
    b.classList.add("is-pressed"); tick(6); if (b._busy) return; b._busy = true
    glitchBtn(b, async () => {
      const ok = await copyText(framerCode())
      const l = b.querySelector(".lbl"); l.textContent = ok ? tx("ui.kopiert") : tx("ed.x.kopieren_blockiert_als_tsx")
      if (ok && window.PHASIK_MARK) PHASIK_MARK.breathe()
      if (canVibrate) { try { navigator.vibrate([8, 40, 8]) } catch (e) {} } else tick()
      if (ok) toast(tx("ed.x.in_zwischenablage_framer_code"))
      setTimeout(() => { l.textContent = tx("ui.komponente_kopieren"); b._busy = false }, 1400)
    })
  })
  ;["pointerup", "pointercancel", "pointerleave"].forEach((t) => b.addEventListener(t, () => b.classList.remove("is-pressed")))
})()
press($("#saveTsx"), () => {
  const blob = new Blob([framerCode()], { type: "text/plain" }), a = document.createElement("a")
  a.href = URL.createObjectURL(blob); a.download = "Phasik.tsx"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  toast(tx("ui.phasik_tsx_gesichert"))
})
press($("#copyPreset"), async () => { const ok = await copyText($("#codeBox").textContent); toast(ok ? tx("ed.x.preset_in_der_zwischenablage") : tx("ed.x.kopieren_blockiert_code_markieren")) })
press($("#copyLink"), async () => {
  const url = location.href.split("#")[0] + "#" + $("#codeBox").textContent
  const ok = await copyText(url); toast(ok ? tx("ed.x.link_kopiert_oeffnet_diese") : tx("ui.kopieren_blockiert"))
})
press($("#pasteToggle"), () => { const b = $("#pasteBox"); b.style.display = b.style.display === "none" ? "block" : "none"; if (b.style.display === "block") $("#pasteIn").focus() })
$("#pasteIn").addEventListener("keydown", (e) => e.stopPropagation())
press($("#pasteApply"), async () => {
  let p; try { p = await decode($("#pasteIn").value) } catch (e) { return toast(tx("ed.x.das_ist_kein_gueltiges")) }
  if (!p || typeof p !== "object" || !p.source) return toast(tx("ed.x.das_ist_kein_gueltiges"))
  $("#pasteIn").value = ""; $("#pasteBox").style.display = "none"; askOpen(p)
})

// ---------- 30.11. SZENE · speichern, öffnen (ersetzen oder als Ebenen dazu), zuletzt verwendet ----------
const LINK_MAX = 8000, RECENT_KEY = "phasik-recent-scenes", RECENT_N = 5, RECENT_MAX = 1500000
const sceneName = (p) => ((p && p.meta && p.meta.name && !UNTITLED.has(p.meta.name)) ? p.meta.name : tx("ui.unbenannt"))
const fileSafe = (n) => n.replace(/[^\wäöüÄÖÜß-]+/g, "-").replace(/^-+|-+$/g, "") || tx("ed.file.szene")
function loadRecent() { try { const a = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); return Array.isArray(a) ? a : [] } catch (e) { return [] } }
function saveRecent(a) {
  while (a.length) { try { localStorage.setItem(RECENT_KEY, JSON.stringify(a)); return true } catch (e) { a.pop() } } // Speicher voll → ältesten Eintrag opfern
  try { localStorage.removeItem(RECENT_KEY) } catch (e) {} return false
}
// Vorschaubild: Hintergrund + alle sichtbaren Ebenen als Punktwolke (wie die Ebenen-Miniaturen)
function sceneThumb() {
  const w = 192, h = 120, cv = document.createElement("canvas"); cv.width = w; cv.height = h; const ctx = cv.getContext("2d")
  const bg = S.background.enabled ? bgTone(S.background) : isDark() ? "#1A1816" : "#E6E1D8"; ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h)
  const lum = (() => { const [r, g, b] = hx2(bg); return (0.299 * r + 0.587 * g + 0.114 * b) / 255 })(), col = lum > 0.5 ? "#1A1816" : "#ECE6DB", a = aspectOf(S.output)
  const tmp = document.createElement("canvas"); tmp.width = w; tmp.height = h; const tx2 = tmp.getContext("2d")
  LE.forEach((x, i) => { const L = S.layers[i]; if (!L || !L.visible || L.empty || !x.eng.snapshot) return; x.eng.snapshot(tx2, w, h, col, a); ctx.globalAlpha = L.opacity ?? 1; ctx.drawImage(tmp, 0, 0); ctx.globalAlpha = 1 })
  try { return cv.toDataURL("image/webp", 0.7) } catch (e) { return "" }
}
async function addRecent(quiet) {
  const p = presetForExport(), code = await encode(p)
  if (code.length > RECENT_MAX) { if (!quiet) toast(tx("ed.scene.zu_gross")); return false }
  const a = loadRecent().filter((r) => r.code !== code)
  a.unshift({ id: Date.now().toString(36), name: sceneName(p), t: Date.now(), thumb: sceneThumb(), code })
  return saveRecent(a.slice(0, RECENT_N))
}
function renderRecent() {
  const box = $("#recentScenes"); if (!box) return
  const a = loadRecent()
  if (!a.length) { box.innerHTML = `<div class="note">${tx("ed.scene.leer")}</div>`; return }
  const fmt = (t) => new Date(t).toLocaleString(LOC, { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
  box.innerHTML = a.map((r, k) => `<button class="rscene sh fr" data-k="${k}" title="${escX(r.name)}">${r.thumb ? `<img src="${r.thumb}" alt="">` : `<span class="rph"></span>`}<span class="rn">${escX(r.name)}</span><span class="rt">${fmt(r.t)}</span></button>`).join("")
  $$(".rscene", box).forEach((b) => b.addEventListener("click", async () => { tick(6); const r = loadRecent()[+b.dataset.k]; if (!r) return; try { askOpen(await decode(r.code)) } catch (e) { toast(tx("ed.scene.kein_format")) } }))
}
let sceneAskP = null
function askOpen(p) {
  sceneAskP = p
  $("#sceneAskT").innerHTML = tx("ed.scene.oeffnen_frage", { name: escX(sceneName(p)) })
  const room = MAX_LAYERS - S.layers.length; $("#sceneAdd").disabled = room <= 0; $("#sceneAdd").title = room <= 0 ? tx("ed.scene.voll", { max: MAX_LAYERS }) : ""
  const d = $("#sceneDlg"); d.classList.add("open"); setTimeout(() => $("#sceneReplace").focus(), 30)
}
async function openReplace(p) {
  await addRecent(true) // erst die jetzige Szene sichern
  applyPreset(p, tx("ed.scene.ersetzt", { name: escX(sceneName(p)) })); closeExp()
}
function openAddLayers(p) {
  const P = normalize(p), room = MAX_LAYERS - S.layers.length
  if (room <= 0) return toast(tx("ed.scene.voll", { max: MAX_LAYERS }))
  const src = P.layers.map((L, j) => ({ L, d: j === P.layer ? layerData(P) : L.data })).filter((x) => x.d && !x.L.empty)
  const take = src.slice(0, room)
  if (!take.length) return toast(tx("ed.scene.kein_format"))
  stashActive()
  const first = S.layers.length
  take.forEach(({ L, d }, k) => S.layers.push({ id: "L" + Date.now().toString(36) + k, name: (L.name || "").slice(0, 40), visible: L.visible !== false, locked: false, opacity: L.opacity ?? 1, motion: L.motion ?? 1, blend: L.blend || "normal", color: freeColor(S.layers), empty: false, density: BUDGETS[L.density] ? L.density : BUDGETS[P.budget] ? P.budget : "", data: clone(d) }))
  loadLayer(first); selForm = 0
  reconcileEngines(); sceneSig = ""
  apply(); layout(); refreshCustomShape(); renderPanel(); renderStack(true); renderMixer(); commitHistory()
  toast(take.length < src.length ? tx("ed.scene.zu_viele", { n: take.length, m: src.length, max: MAX_LAYERS }) : tx("ed.scene.hinzugefuegt", { n: take.length, name: escX(sceneName(P)) }), () => undo(-1))
  closeExp()
}
press($("#sceneSave"), async () => {
  const p = presetForExport(), name = fileSafe(sceneName(p))
  download(`Phasik_${name}.phasik`, new Blob([JSON.stringify(p)], { type: "application/json" }))
  await addRecent(true); renderRecent(); toast(tx("ed.scene.gespeichert", { name: escX(name + ".phasik") }))
})
press($("#sceneOpen"), () => $("#sceneIn").click())
$("#sceneIn").addEventListener("change", async (e) => {
  const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return
  try { const p = await decode(await f.text()); if (!p || typeof p !== "object" || !p.source) throw 0; askOpen(p) } catch (err) { toast(tx("ed.scene.kein_format")) }
})
press($("#sceneReplace"), () => { const p = sceneAskP; closeSceneDlg(); if (p) openReplace(p) })
press($("#sceneAdd"), () => { const p = sceneAskP; closeSceneDlg(); if (p) openAddLayers(p) })
press($("#sceneCancel"), () => { sceneAskP = null; closeSceneDlg() })
function closeSceneDlg() { $("#sceneDlg").classList.remove("open") }
$("#sceneDlg").addEventListener("click", (e) => { if (e.target.id === "sceneDlg") { sceneAskP = null; closeSceneDlg() } })
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#sceneDlg").classList.contains("open")) { e.stopImmediatePropagation(); e.preventDefault(); sceneAskP = null; closeSceneDlg() } }, true)
// 30.11. (Arne): Szene öffnen auch direkt im Editor – Icon im Ebenen-Kopf und an „+ Neue Ebene“
press($("#sceneOpenBtn"), () => $("#sceneIn").click())

// =====================================================================
// STANDBILD · anhalten, Einzelbild, Stempel, Vektor-Export
// =====================================================================
function syncTransport() {
  if (!engine) return
  const p = engine.paused, n = engine.stampCount
  document.body.classList.toggle("paused", p)
  const pb = $("#playBtn"); pb.classList.toggle("on", p); pb.setAttribute("aria-label", p ? tx("ui.weiterlaufen") : tx("ui.anhalten"))
  pb.title = p ? tx("ui.weiterlaufen_k") : tx("ui.standbild_k")
  pb.innerHTML = p ? '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M4 2.5v9l7.5-4.5z"/></svg>'
                   : '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="3" y="2.5" width="2.6" height="9"/><rect x="8.4" y="2.5" width="2.6" height="9"/></svg>'
  $("#frameNo").textContent = String(engine.frame).padStart(4, "0")
  const chip = $("#pauseChip"); chip.classList.toggle("on", (p || n > 0) && !document.body.classList.contains("visitor"))
  $("#chipTitle").textContent = p ? tx("ui.standbild") : tx("ui.effekte2")
  $("#chipText").textContent = p ? tx("ed.syncTransport.tippen_setzt_antippen_waehlt") : tx("ed.syncTransport.standbild_effekte_ruhen_sie", { n: n })
  requestAnimationFrame(() => { $("#stampSeg")._place && $("#stampSeg")._place(); $("#glAnchorSeg")._place && $("#glAnchorSeg")._place() })
  const cb = $("#clearStamps"); cb.style.display = n ? "" : "none"; cb.querySelector(".lbl").textContent = tx("ed.syncTransport.effekte_leeren", { n: n })
  try { syncStampOff() } catch (e) {} // 26a
}
function togglePause() { if (!engine) return; ALL.setPaused(!engine.paused); tick(8); syncTransport(); if (engine.paused && !sessionStorageGet("still-hint")) { toast(tx("ed.togglePause.standbild_oben_waehlen_was")); sessionStorageSet("still-hint", 1) } }
function stepBy(n) { if (!engine) return; ALL.step(n); tick(6); syncTransport() }
function sessionStorageGet(k) { try { return sessionStorage.getItem("phasik-" + k) } catch (e) { return null } }
function sessionStorageSet(k, v) { try { sessionStorage.setItem("phasik-" + k, v) } catch (e) {} }
press($("#playBtn"), togglePause)
press($("#stepBack"), () => stepBy(-1))
press($("#stepFwd"), () => stepBy(1))
// Stempel-Wahl gilt für alle Ebenen; wer stempeln will, braucht das Drehen-Werkzeug (Formen = verformen, Anordnen = auswählen)
$$("#stampSeg button").forEach((b) => { const k = b.dataset.v; if (ICN.stamp[k]) { b.setAttribute("aria-label", b.textContent); b.innerHTML = ICN.stamp[k] + `<span class="stl">${b.textContent}</span>` } })
// 23a: Glitch hängt an Bild oder Objekt – nur sichtbar, solange „Glitch“ gewählt ist
const GLA_ICN = { image: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="1.5" y="2.5" width="11" height="9"/><path d="M4 7h6" stroke-dasharray="1.5 1.5"/></svg>', object: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M7 1.5l5 2.8v5.4L7 12.5 2 9.7V4.3z"/><path d="M2 4.3l5 2.8 5-2.8M7 7.1v5.4"/></svg>' }
$$("#glAnchorSeg button").forEach((b) => { const k = b.dataset.v; b.setAttribute("aria-label", b.textContent); b.innerHTML = GLA_ICN[k] + `<span class="stl">${b.textContent}</span>` })
if (UIST.glAnchor !== "object") UIST.glAnchor = "image"
const syncStampKind = () => document.body.classList.toggle("stglitch", (UIST.stamp || "glitch") === "glitch")
// 26a: welcher Effekt hinter der Stempel-Wahl steckt – und ob er an ist
const STAMP_FX = {
  glitch: { on: () => ["glitch", "both"].includes(S.interaction.touch), set: () => setP("interaction.touch", S.interaction.touch === "scan" ? "both" : "glitch"), name: tx("ui.glitch2") },
  scan: { on: () => ["scan", "both"].includes(S.interaction.touch), set: () => setP("interaction.touch", S.interaction.touch === "glitch" ? "both" : "scan"), name: tx("ui.scan2") },
  light: { on: () => !!S.glow.enabled, set: () => setP("glow.enabled", true), name: tx("ui.glow2") },
}
function ensureStampFx(k) {
  const X = STAMP_FX[k]; if (!X || X.on()) return
  if (S.layers[S.layer].locked) return toast(tx("ed.ensureStampFx.ebene_ist_gesperrt") + X.name + tx("ed.ensureStampFx.ist_aus"))
  X.set(); syncDockOn(); if (mod) renderPanel(); syncStampOff()
  toast(tx("ed.ensureStampFx.war_aus_jetzt_eingeschaltet", { name: X.name }))
}
function syncStampOff() { $$("#stampSeg button").forEach((b) => { const X = STAMP_FX[b.dataset.v]; const off = !!X && !X.on(); b.classList.toggle("fxoff", off); b.title = off ? tx("ed.syncStampOff.ist_aus_antippen_schaltet", { name: X.name }) : b.title.replace(/ – antippen schaltet ein$/, "") }) }
$$("#stampSeg button").forEach((b) => b.addEventListener("click", () => ensureStampFx(b.dataset.v)))
syncStampKind()
seg($("#glAnchorSeg"), UIST.glAnchor, (v) => { UIST.glAnchor = v; saveUI(); ALL.setGlitchAnchor(v); tick(8); toast(v === "object" ? tx("ed.x.glitch_am_objekt_dreht") : tx("ed.x.glitch_an_der_bildebene")) })
seg($("#stampSeg"), UIST.stamp, (v) => { UIST.stamp = v; syncStampKind(); requestAnimationFrame(() => $("#glAnchorSeg")._place && $("#glAnchorSeg")._place()); ALL.setStampMode(v); if (tool !== "rotate") { setTool("rotate"); toast(tx("ed.x.werkzeug_drehen_tippen_setzt")) } tick(8) })
press($("#clearStamps"), () => { engine.clearStamps(); engine.relaxShape(); syncTransport(); toast(tx("ui.effekte_geleert")) })

// ---------- SVG-Stift: versteht die Canvas-Befehle, die das HUD benutzt ----------
const f1 = (n) => (Math.round(n * 10) / 10).toString()
const f2 = (n) => (Math.round(n * 100) / 100).toString()
const escX = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
class SvgPen {
  constructor() { this.globalCompositeOperation = "source-over"; this.out = []; this.d = ""; this.dash = []; this.globalAlpha = 1; this.strokeStyle = "#000"; this.fillStyle = "#000"; this.lineWidth = 1; this.font = "10px mono"; this.textBaseline = "alphabetic" }
  beginPath() { this.d = "" }
  moveTo(x, y) { this.d += `M${f1(x)} ${f1(y)}` }
  lineTo(x, y) { this.d += `L${f1(x)} ${f1(y)}` }
  closePath() { this.d += "Z" }
  rect(x, y, w, h) { this.d += `M${f1(x)} ${f1(y)}h${f1(w)}v${f1(h)}h${f1(-w)}Z` }
  arc(x, y, r) { this.d += `M${f1(x + r)} ${f1(y)}A${f1(r)} ${f1(r)} 0 1 1 ${f1(x - r)} ${f1(y)}A${f1(r)} ${f1(r)} 0 1 1 ${f1(x + r)} ${f1(y)}` }
  stroke() {
    if (!this.d) return
    const dash = this.dash.length ? ` stroke-dasharray="${this.dash.map(f1).join(" ")}"` : ""
    this.out.push(`<path d="${this.d}" fill="none" stroke="${this.strokeStyle}" stroke-width="${f2(this.lineWidth)}"${this.globalAlpha < 1 ? ` stroke-opacity="${f2(this.globalAlpha)}"` : ""}${dash}/>`)
  }
  fill() {
    if (!this.d) return
    let fill = this.fillStyle
    if (fill && typeof fill === "object" && fill.stops) { // 19a: Verlauf als SVG-linearGradient
      const id = "phHg" + (SvgPen.gid = (SvgPen.gid || 0) + 1)
      const st = fill.stops.map(([o, c]) => `<stop offset="${f2(o)}" stop-color="${c.slice(0, 7)}"${c.length > 7 ? ` stop-opacity="${f2(parseInt(c.slice(7, 9), 16) / 255)}"` : ""}/>`).join("")
      this.out.push(`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f1(fill.x0)}" y1="${f1(fill.y0)}" x2="${f1(fill.x1)}" y2="${f1(fill.y1)}">${st}</linearGradient></defs>`)
      fill = `url(#${id})`
    }
    const bm = this.globalCompositeOperation && this.globalCompositeOperation !== "source-over" ? ` style="mix-blend-mode:${this.globalCompositeOperation === "lighter" ? "screen" : this.globalCompositeOperation}"` : ""
    this.out.push(`<path d="${this.d}" fill="${fill}"${this.globalAlpha < 1 ? ` fill-opacity="${f2(this.globalAlpha)}"` : ""}${bm}/>`)
  }
  createLinearGradient(x0, y0, x1, y1) { return { x0, y0, x1, y1, stops: [], addColorStop(o, c) { this.stops.push([o, c]) } } }
  drawImage(img, x, y, w, h) { try { const u = img.toDataURL ? img.toDataURL("image/png") : img.src; this.out.push(`<image href="${u}" x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}"${this.globalAlpha < 1 ? ` opacity="${f2(this.globalAlpha)}"` : ""}/>`) } catch (_) {} }
  fillRect(x, y, w, h) { this.out.push(`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${this.fillStyle}"${this.globalAlpha < 1 ? ` fill-opacity="${f2(this.globalAlpha)}"` : ""}/>`) }
  fillText(t, x, y) {
    const size = parseFloat(this.font) || 10
    const fam = String(this.font).replace(/^[\d.]+px\s*/, "").replace(/"/g, "'") || "IBM Plex Mono, Menlo, monospace" // gewählte HUD-Schrift geht mit ins SVG
    this.out.push(`<text x="${f1(x)}" y="${f1(y)}" font-family="${escX(fam)}" font-size="${f1(size)}" fill="${this.fillStyle}"${this.globalAlpha < 1 ? ` fill-opacity="${f2(this.globalAlpha)}"` : ""}>${escX(t)}</text>`)
  }
  setLineDash(a) { this.dash = a || [] }
  setTransform() {} clearRect() {}
  // 28q: Zuschnitt (Hero-Bilder auf Rahmenform) als SVG-clipPath
  save() { (this.st = this.st || []).push(0) }
  clip() { const id = "phClip" + (SvgPen.cid = (SvgPen.cid || 0) + 1); this.out.push(`<defs><clipPath id="${id}"><path d="${this.d}"/></clipPath></defs>`, `<g clip-path="url(#${id})">`); if (this.st && this.st.length) this.st[this.st.length - 1]++ }
  restore() { const n = this.st && this.st.length ? this.st.pop() : 0; for (let i = 0; i < n; i++) this.out.push("</g>") }
}

// ---------- Szene auslesen und aufbereiten ----------
function hex2rgb(h) { const n = parseInt(h.replace("#", "").slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
function mixHex(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("") }
const keepIdx = (i, d) => d >= 0.999 || ((Math.imul(i + 1, 2654435761) >>> 0) % 10000) / 10000 < d
let still = null // { sc, parts, trails }
// Standbild über alle sichtbaren Ebenen: je Ebene Partikel/Schlieren/Fell aus ihrer Engine, gleiche Kamera, gleiches Bild
// Standbild-Chips HUD/Glitch nur anbieten, wenn im Bild wirklich etwas davon ist (Arne 29.11.)
const stillHas = (k) => LE.some((x, i) => S.layers[i] && S.layers[i].visible && !S.layers[i].empty && x.eng.stillHas && x.eng.stillHas()[k])
function computeStill() {
  const layers = []
  LE.forEach((x, i) => {
    const L = S.layers[i]
    if (!L.visible || L.empty || L.opacity <= 0.001) return
    const r = computeLayerStill(x.eng, i)
    Object.assign(r, { n: i, name: layerLabel(i), blend: L.blend, opacity: L.opacity, act: i === S.layer })
    layers.push(r)
  })
  const top = layers.find((l) => l.act) || layers[layers.length - 1]
  if (!layers.length) throw new Error(tx("ed.x.alle_ebenen_ausgeblendet"))
  still = { layers, sc: top.sc, hudSc: (layers.find((l) => l.act) || top).sc, frameH: lastFrameH, cgl: cglCapture(), shadow: shadowFromStage(top.sc.W) }
  return still
}
const customCache = new Map() // eigene Partikelform je Ebene: Vorbereitung + Bild (für PNG)
function customFor(text) {
  if (!text) return null
  const key = hashStr(text)
  if (customCache.has(key)) return customCache.get(key)
  const c = { prep: null, img: null }
  try {
    c.prep = prepCustomShape(text)
    const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.5 -0.5 1 1" width="256" height="256"><g transform="${c.prep.transform}">${c.prep.inner}</g></svg>`)
    img.decode().then(() => { c.img = img; if (still) renderStillPreview() }).catch(() => {})
  } catch (e) {}
  customCache.set(key, c)
  return c
}
function computeLayerStill(eng, li) {
  const p = layerPreset(li)
  const a = aspectOf(S.output)
  const BW = Math.min(4096, S.output.w || 1920)
  const sc = eng.exportScene({ aspect: a, width: BW, trails: STILL.trails, glitch: STILL.glitch, hud: STILL.hud, fur: STILL.fur, glow: STILL.glow, lineScale: 1080 / lastFrameH * (BW / a / 1080), zoom: S.camera.zoom, ox: S.camera.x, oy: S.camera.y })
  const f = flatFor(li), ink = f.particleColor, chans = [f.glitchColorA, ink, f.glitchColorB]
  const { A, B, C, D } = sc.cur, W = sc.W, H = sc.H, fogAmt = f.fog || 0, fogCol = f.fogColor
  const qh = (v) => hex2(Math.round(Math.min(1, Math.max(0, v)) * 31) * (255 / 31)) // 16b: gemalte Farben in 32 Stufen (hält das SVG klein)
  const LI = STILL.light !== false && f.lightOn && C ? { depth: f.lightDepth ?? 0.7, dark: !!f.lightDark, col: f.lightColor && f.lightColor !== "auto" ? f.lightColor : null } : null
  const gst = f.gradOn && C ? f.gradStops : null, gq = (t) => stopsAt(gst, Math.round(Math.min(1, Math.max(0, t)) * 24) / 24)
  // Drehung je Partikel: gleiche Formel wie im Shader (SVG-Winkel = −vRot)
  const PT = p.form.particle, wa = (p.wind.direction * Math.PI) / 180
  const parts = []
  for (let i = 0; i < (sc.hidePts ? 0 : sc.N); i++) { // 25d: „nur Geflecht“ → keine Partikel
    const o = i * 4, alpha = B[o + 3], cw = A[o + 3]
    if (cw <= 0 || alpha < 0.004) continue
    const x = (A[o] * 0.5 + 0.5) * W, y = (0.5 - A[o + 1] * 0.5) * H, ps = A[o + 2], r = ps * 0.36
    if (x < -ps || y < -ps || x > W + ps || y > H + ps) continue
    const g = B[o]
    const chv = B[o + 1] + 1e-4, chn = Math.floor(chv), lit = Math.min(1, (chv - chn) / 0.9)
    let ink0 = gst ? gq(C[o]) : ink
    if (D && D[o + 3] > 0.01) ink0 = mixHex(ink0, ("#" + qh(D[o]) + qh(D[o + 1]) + qh(D[o + 2])).toUpperCase(), Math.round(Math.min(1, D[o + 3]) * 12) / 12)
    let col = g > 0.02 ? mixHex(ink0, chans[chn] || ink0, Math.min(1, g * 2.2)) : ink0
    if (lit > 0.03) col = mixHex(col, f.litColor || "#E8461E", lit * 0.85)
    let la = 1
    if (LI) { // 24a: Licht in 12 Stufen (hält das SVG klein) – dunkler Grund: Deckkraft, heller Grund: dunklerer Ton
      const sh = Math.min(1, Math.max(0, C[o + 1])), sd = Math.round((1 - sh) * LI.depth * 12) / 12
      if (LI.col) col = mixHex(col, LI.col, Math.round(sh * sh * 0.55 * 12) / 12)
      if (LI.dark) { if (sd > 0) col = mixHex(col, "#000000", sd); la = 1 - sd * 0.55 } else la = 1 - Math.round(sh * LI.depth * 12) / 12 * 0.75
    }
    let fogged = false
    if (fogAmt > 0) {
      // gleiche Rechnung wie im Shader: Abstand zur Kamera → Nebel, in 12 Stufen (hält das SVG klein)
      const fz = Math.min(1, Math.max(-1, (sc.ez - cw) / 1.2)) * 0.5 + 0.5, k = Math.round(Math.min(1, fogAmt * Math.pow(1 - fz, 1.2)) * 12) / 12
      if (k > 0) { col = mixHex(col, fogCol, k); fogged = true }
    }
    const rj = sc.rand[i * 4] * 2 - 1, al = pAlign(PT), vr = al === "wind" ? wa + rj * 0.35 * PT.spin : al !== "random" ? (sc.axAng || 0) + rj * 0.35 * PT.spin : rj * Math.PI * PT.spin
    parts.push({ i, x, y, r, ps, th: -vr, pa: C ? -C[o + 2] : 0, pr: C ? C[o + 3] : 1, a: Math.min(1, alpha * la), col, gl: g > 0.02, fog: fogged || !!gst || !!(D && D[o + 3] > 0.01) || (!!LI && la !== 1) })
  }
  // Glitch-Farbkopien: Kopie 1 = Farbe A, Kopie 2 = Farbe B, nur wo es glitcht (volle Dichte je Farbe, wie live)
  if (sc.copies) for (const cp of sc.copies) {
    const cc = chans[cp.k === 1 ? 0 : 2] || ink
    for (let i = 0; i < sc.N; i++) {
      const o = i * 4, alpha = cp.B[o + 3], cw = cp.A[o + 3]
      if (cw <= 0 || alpha < 0.004) continue
      const x = (cp.A[o] * 0.5 + 0.5) * W, y = (0.5 - cp.A[o + 1] * 0.5) * H, ps = cp.A[o + 2], r = ps * 0.36
      if (x < -ps || y < -ps || x > W + ps || y > H + ps) continue
      const g = cp.B[o], rj = sc.rand[i * 4] * 2 - 1, al = pAlign(PT), vr = al === "wind" ? wa + rj * 0.35 * PT.spin : al !== "random" ? (sc.axAng || 0) + rj * 0.35 * PT.spin : rj * Math.PI * PT.spin
      parts.push({ i, x, y, r, ps, th: -vr, a: Math.min(1, alpha), col: mixHex(ink, cc, Math.min(1, g * 2.2)), gl: true, fog: false })
    }
  }
  // Schlieren: dieselben Partikel zu früheren Zeitpunkten → Linien
  const trails = []
  if (sc.trails.length) {
    for (let i = 0; i < sc.N; i++) {
      const o = i * 4
      if (B[o + 2] < 0.5 || B[o + 3] < 0.004 || A[o + 3] <= 0) continue
      const pts = [[(A[o] * 0.5 + 0.5) * W, (0.5 - A[o + 1] * 0.5) * H]]
      for (const tr of sc.trails) {
        if (tr.B[o + 2] < 0.5 || tr.B[o + 3] < 0.004 || tr.A[o + 3] <= 0) break
        const p = [(tr.A[o] * 0.5 + 0.5) * W, (0.5 - tr.A[o + 1] * 0.5) * H], q = pts[pts.length - 1]
        if (Math.hypot(p[0] - q[0], p[1] - q[1]) > H * 0.2) break // Sprung = Partikel neu gestartet
        pts.push(p)
      }
      if (pts.length > 2) trails.push({ i, pts, w: Math.max(0.5, A[o + 2] * 0.42), a: Math.min(1, B[o + 3]) * 0.4 })
    }
  }
  // Fell: je Haar eine spitz zulaufende, gefüllte Form aus den ausgelesenen Kurvenpunkten
  const hairs = []
  if (sc.fur) {
    const { A: FA, B: FB, C: FC, SN } = sc.fur
    for (let i = 0; i < sc.N; i++) {
      const o0 = i * SN * 4, ra = FB[o0], vb = FB[o0 + 1]
      if (!(ra > 0.004) || FA[o0 + 3] <= 0) continue
      const pts = []
      let inside = false
      for (let q = 0; q < SN; q++) {
        const o = (i * SN + q) * 4
        const x = (FA[o] * 0.5 + 0.5) * W, y = (0.5 - FA[o + 1] * 0.5) * H
        pts.push([x, y, Math.max(0.35, FA[o + 2])])
        if (x > -20 && y > -20 && x < W + 20 && y < H + 20) inside = true
      }
      if (!inside) continue
      const L = [], R = []
      for (let q = 0; q < SN; q++) {
        const a0 = pts[Math.max(0, q - 1)], a1 = pts[Math.min(SN - 1, q + 1)]
        let dx = a1[0] - a0[0], dy = a1[1] - a0[1]; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl
        const hw = pts[q][2] / 2
        L.push([pts[q][0] - dy * hw, pts[q][1] + dx * hw]); R.push([pts[q][0] + dy * hw, pts[q][1] - dx * hw])
      }
      let hInk = f.gradOn && FB[o0 + 3] >= 0 ? stopsAt(f.gradStops, Math.round(Math.min(1, FB[o0 + 3]) * 24) / 24) : ink
      if (FC && FC[o0 + 3] > 0.004) { // 16c: gemalte Fellfarbe, auf 32 Stufen gerundet (hält das SVG klein)
        const q = (v) => Math.round(Math.min(1, Math.max(0, v)) * 31) * (255 / 31), fh = "#" + [q(FC[o0]), q(FC[o0 + 1]), q(FC[o0 + 2])].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")
        hInk = mixHex(hInk, fh, Math.round(Math.min(1, FC[o0 + 3]) * 16) / 16)
      }
      let col = hInk, fz = FB[o0 + 2], fogK = fz - Math.floor(fz), hsh = Math.min(1, Math.floor(fz) / 15), ha = 1
      if (STILL.light !== false && f.lightOn) { const sd = Math.round((1 - hsh) * (f.lightDepth ?? 0.7) * 12) / 12; if (f.lightDark) { if (sd > 0) col = mixHex(col, "#000000", sd); ha = 1 - sd * 0.55 } else ha = 1 - Math.round(hsh * (f.lightDepth ?? 0.7) * 12) / 12 * 0.75 } // 24a
      if (fogK > 0.004) col = mixHex(hInk, fogCol, Math.round(Math.min(1, fogK) * 12) / 12)
      // auf dem Bildschirm blendet jedes Haar zur Spitze aus (Mittel ≈ halbe Deckkraft) → als eine Fläche entsprechend leichter
      hairs.push({ i, poly: L.concat(R.reverse()), a: Math.min(1, ra * vb * 0.55 * ha), col })
    }
  }
  // 24i: Funkeln – Sterne an den Partikeln, die gerade aufblitzen (Pass 4: Stärke, Größe in px, Drehversatz)
  const glints = []
  if (sc.cur.G && sc.glint) for (let i = 0; i < sc.N; i++) {
    const o = i * 4, gs = sc.cur.G[o]
    if (!(gs > 0.05) || A[o + 3] <= 0) continue
    const x = (A[o] * 0.5 + 0.5) * W, y = (0.5 - A[o + 1] * 0.5) * H, px = sc.cur.G[o + 1]
    if (x < -px || y < -px || x > W + px || y > H + px) continue
    glints.push({ x, y, s: gs, px, j: sc.cur.G[o + 2] })
  }
  const k = SHAPES[PT.shape] ? PT.shape : "dot", cu = k === "custom" ? (li === S.layer && customPrep ? { prep: customPrep, img: customImg } : customFor(PT.svg)) : null
  return { sc, parts, trails, hairs, glints, grow: sc.grow, ink, k, prep: cu && cu.prep, img: cu && cu.img, fur: p.fur.enabled, glowOn: p.glow.enabled }
}

// ---------- Formen schreiben: Kreis als Bogen, sonst Polygone; eigenes SVG als Symbol ----------
const isCircle = (k) => k === "dot" || k === "circle" || k === "korn" || k === "kugel"
// 24c: Korn geplättet als winziges Quadrat – sieht bei 1–2 px gleich aus, halbiert die Datei
function kornD(x, y, r) { const d = f2(2 * r); return `M${f1(x - r)} ${f1(y - r)}h${d}v${d}h-${d}Z` }
function circleD(x, y, r) { return `M${f1(x - r)} ${f1(y)}a${f2(r)} ${f2(r)} 0 1 0 ${f2(2 * r)} 0a${f2(r)} ${f2(r)} 0 1 0 ${f2(-2 * r)} 0Z` }
function polyD(polys, x, y, s, th, fm = f1) {
  const c = Math.cos(th), sn = Math.sin(th)
  return polys.map((p) => "M" + p.map(([u, v]) => fm(x + s * (c * u - sn * v)) + " " + fm(y + s * (sn * u + c * v))).join("L") + "Z").join("")
}
const f3 = (n) => (Math.round(n * 1000) / 1000).toString()
function plateD(x, y, r, ang, ratio) { // 24d: Ellipse als Pfad (kleine Achse = projizierte Normale)
  const ux = Math.cos(ang), uy = Math.sin(ang), mx = -uy * r, my = ux * r, rot = (Math.atan2(my, mx) * 180) / Math.PI, rb = Math.max(0.12, ratio) * r
  return `M${f1(x + mx)} ${f1(y + my)}A${f2(r)} ${f2(rb)} ${f1(rot)} 1 0 ${f1(x - mx)} ${f1(y - my)}A${f2(r)} ${f2(rb)} ${f1(rot)} 1 0 ${f1(x + mx)} ${f1(y + my)}Z`
}
function shapeD(k, p) { if (k === "plate") return plateD(p.x, p.y, p.ps * SHAPES.plate.circle, p.pa || 0, p.pr ?? 1); return isCircle(k) ? circleD(p.x, p.y, p.ps * SHAPES[k].circle) : polyD(SHAPES[k].polys, p.x, p.y, p.ps, p.th) }
const deg = (th) => f1((th * 180) / Math.PI)
const bucket = (a) => Math.max(0.25, Math.round(a * 4) / 4)
let customPrep = null, customImg = null
async function refreshCustomShape() {
  const t = S.form.particle.svg
  customPrep = null; customImg = null
  if (!t) return
  try {
    customPrep = prepCustomShape(t)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.5 -0.5 1 1" width="256" height="256"><g transform="${customPrep.transform}">${customPrep.inner}</g></svg>`
    const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); await img.decode(); customImg = img
  } catch (e) { customPrep = null }
}
const stillErr = (e) => (/WebGL2/.test(e && e.message) ? tx("ed.still.braucht_webgl2") : /Shader/.test(e && e.message) ? tx("ed.still.shader") : String((e && e.message) || e))
function stillSVG() {
  const { sc } = still, W = sc.W, H = sc.H, multi = still.layers.length > 1
  const o = [`<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`,
    `<!-- ${COPY} · Phasik ${RELEASE} -->`,
    `<metadata><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:dc="http://purl.org/dc/elements/1.1/"><rdf:Description dc:creator="Phasik ${RELEASE} · Arne Steiger" dc:rights="${COPY}"/></rdf:RDF></metadata>`,
    `<!-- Phasik · ${escX(S.meta.name)} · Bild ${sc.frame} · ${APP} · ${STILL.mode === "flat" ? tx("ui.geplaettet") : tx("ed.still.editierbar_kl")}${multi ? " · " + still.layers.length + tx("ed.stillSVG.ebenen") : ""} -->`]
  if (STILL.bg && S.background.enabled) o.push(`<g id="Hintergrund">${bgSvg(S.background, W, H)}</g>`)
  if (STILL.bg && S.room.on) o.push(S.room.blend && S.room.blend !== "normal" ? roomSvg(W, H, S.room, Math.max(0.6, H / 1080 * 1.6)).replace('<g id="Raum"', `<g id="Raum" style="mix-blend-mode:${S.room.blend === "add" ? "screen" : BLENDS[S.room.blend]}"`) : roomSvg(W, H, S.room, Math.max(0.6, H / 1080 * 1.6)))
  if (STILL.bg && S.bgEl.on && S.bgEl.svg) o.push(bgElSvg(W, H, S.bgEl))
  if (STILL.shadow && still.shadow) o.push(shadowSvg(still.shadow)) // 21c
  for (const Ls of still.layers) {
    const body = []
    layerSVG(Ls, body, multi ? "Partikelform-" + (Ls.n + 1) : tx("ui.partikelform2"))
    if (multi) body.forEach((l, q) => (body[q] = l.replace(/^<g id="(Glow|Schlieren|Fell|Partikel|Glitch)"/, `<g id="$1-${Ls.n + 1}"`)))
    if (!multi && Ls.blend === "normal" && Ls.opacity >= 0.999) { for (const x of body) o.push(x); continue } // 24c: kein Spread – bei 120.000 Punkten sprengt der den Stack
    // Addieren: Browser kennen plus-lighter, Illustrator nimmt screen (Negativ multiplizieren) als nächstbeste Wahl
    const bm = { normal: "", add: "mix-blend-mode:screen;mix-blend-mode:plus-lighter", screen: "mix-blend-mode:screen", multiply: "mix-blend-mode:multiply", overlay: "mix-blend-mode:overlay", soft: "mix-blend-mode:soft-light", difference: "mix-blend-mode:difference", exclusion: "mix-blend-mode:exclusion" }[Ls.blend] || ""
    o.push(`<g id="Ebene-${Ls.n + 1}" data-name="Ebene ${Ls.n + 1} · ${escX(Ls.name)}"${bm ? ` style="${bm}"` : ""}${Ls.opacity < 0.999 ? ` opacity="${f2(Ls.opacity)}"` : ""}>`); for (const x of body) o.push(x); o.push(`</g>`)
  }
  if (STILL.hud) { const pen = new SvgPen(); still.hudSc.hud(pen, H / still.frameH); if (pen.out.length) o.push(`<g id="HUD">`, ...pen.out, `</g>`) }
  if (STILL.glitch && still.cgl) o.push(...cglSvg(W, H, still.cgl.b, still.cgl.box)) // 9b: Balken als Vektor (Streifenversatz nur im PNG)
  o.push(`</svg>`)
  return svgNames(o.join("\n"))
}
// 28p: Ebenen-Namen im SVG (Illustrator-Ebenen) in der UI-Sprache
const SVG_EN = { "Fläche": "Surface", "Dicke": "Thickness", "Glitch über alles": "Glitch over all", "Glitch-ueber-alles": "Glitch-over-all", "Schliere": "Streak", "Schlieren": "Streaks", "Bodenschatten": "Floor-shadow", "Fell": "Fur", "Funkeln": "Sparkle", "Hintergrund": "Background", "Hintergrund-Element": "Background-element", "Raum": "Space", "Wachstum": "Growth" }
function svgNames(str) {
  if (lang === "de") return str
  str = str.replace(/(["#])Partikelform/g, "$1Particle-shape").replace(/(["#])Flaeche/g, "$1Surface")
  return str.replace(/(id|data-name)="Ebene([- ])/g, (m, a, c) => `${a}="Layer${c}`).replace(/<g ([^>]*)>/g, (m, at) => "<g " + at.replace(/(id|data-name)="([^"]+)"/g, (mm, a, v) => (SVG_EN[v] ? `${a}="${SVG_EN[v]}"` : mm)) + ">")
}
// 15b: Fläche als echter Vektor – Original-SVG mit Matrix auf die Bildlage, Farbe/Verlauf ersetzen die Füllungen
function faceSvg(fe, id) {
  const doc = new DOMParser().parseFromString(fe.text, "image/svg+xml"), svg = doc.documentElement
  if (!svg || svg.nodeName.toLowerCase() !== "svg") return ""
  let vb = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number)
  if (vb.length !== 4 || vb.some(isNaN)) vb = [0, 0, parseFloat(svg.getAttribute("width")) || 300, parseFloat(svg.getAttribute("height")) || 300]
  const [vx, vy, , vh] = vb, sc = 640 / vh, [a, b, c, d, e, f] = fe.M
  const mx = [a * sc, b * sc, c * sc, d * sc, a * -vx * sc + c * -vy * sc + e, b * -vx * sc + d * -vy * sc + f]
  const isNone = (v) => v && /^\s*none\s*$/i.test(v), isWhite = (v) => v && /^\s*(#fff(fff)?|white|rgb\(\s*255\s*,\s*255\s*,\s*255\s*\))\s*$/i.test(v)
  const shapes = Array.from(svg.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line,text,tspan"))
  if (fe.shapeMode === "nowhite") shapes.forEach((el) => { if (isWhite(el.getAttribute("fill")) || isWhite(el.style && el.style.fill)) el.remove() })
  const defs = []
  if (fe.mode === "color" || fe.mode === "grad") {
    let paint = fe.color
    if (fe.mode === "grad" && fe.line) {
      const L = fe.line.map((v, i) => (i % 2 ? vy : vx) + v / sc)
      defs.push(`<linearGradient id="${id}-verlauf" gradientUnits="userSpaceOnUse" x1="${f2(L[0])}" y1="${f2(L[1])}" x2="${f2(L[2])}" y2="${f2(L[3])}">${fe.stops.map((st) => `<stop offset="${f2(st.p)}" stop-color="${st.c}"/>`).join("")}</linearGradient>`)
      paint = `url(#${id}-verlauf)`
    }
    for (const el of svg.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line,text,tspan")) {
      if (!isNone(el.getAttribute("fill")) && !isNone(el.style && el.style.fill)) { el.setAttribute("fill", paint); el.style.fill = paint }
      const st = el.getAttribute("stroke") || (el.style && el.style.stroke); if (st && !isNone(st)) { el.setAttribute("stroke", paint); el.style.stroke = paint }
    }
  }
  if (fe.blurU > 0) defs.push(`<filter id="${id}-weich" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f2(fe.blurU / sc)}"/></filter>`)
  const ser = new XMLSerializer(), inner = Array.from(svg.childNodes).map((n) => ser.serializeToString(n)).join("")
  const mb = { multiply: "multiply", screen: "screen", add: "plus-lighter", subtract: "difference" }[fe.blend] // 26d: Mischmodus (Abziehen im SVG als Differenz angenähert)
  const mxOf = (M) => [M[0] * sc, M[1] * sc, M[2] * sc, M[3] * sc, M[0] * -vx * sc + M[2] * -vy * sc + M[4], M[1] * -vx * sc + M[3] * -vy * sc + M[5]].map((v) => +v.toFixed(5)).join(" ")
  const blurA = fe.blurU > 0 ? ` filter="url(#${id}-weich)"` : ""
  // 26f: Schliere als Bild unter der Fläche (normal + aufhellend), Dicke als abgedunkelte Kopien
  let pre = ""
  if (fe.smear && fe.smear.cv) { const S0 = fe.smear, url = S0.url || (S0.url = S0.cv.toDataURL("image/png")), w = (fe.W640 + 2 * fe.pu) * (1 + 2 * S0.G), h = (640 + 2 * fe.pu) * (1 + 2 * S0.G), x0 = -fe.pu - S0.G * (fe.W640 + 2 * fe.pu), y0 = -fe.pu - S0.G * (640 + 2 * fe.pu), kk = 0.85 * (S0.glow ?? 0.5)
    const im = (op, st) => `<image x="${f2(x0)}" y="${f2(y0)}" width="${f2(w)}" height="${f2(h)}" preserveAspectRatio="none" opacity="${f2(op)}"${st ? ` style="${st}"` : ""} href="${url}" xlink:href="${url}"/>`
    pre += `<g data-name="Schliere" transform="matrix(${fe.M.map((v) => +v.toFixed(5)).join(" ")})">${im(1 - kk)}${kk > 0.01 ? im(kk, "mix-blend-mode:plus-lighter") : ""}</g>` }
  if (fe.slices && fe.slices.length) {
    fe.slices.forEach((s, j) => { defs.push(`<filter id="${id}-d${j}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (c === r ? f2(1 - s.dim) : "0")).join(" ")).join(" ")} 0 0 0 1 0"/></filter>`) })
    defs.push(`<g id="${id}-form">${inner}</g>`)
    const use = `<use href="#${id}-form" xlink:href="#${id}-form"/>`
    pre += `<g data-name="Dicke">${fe.slices.map((s, j) => `<g filter="url(#${id}-d${j})"><g transform="matrix(${mxOf(s.M)})"${blurA}>${use}</g></g>`).join("")}</g>`
    return `<g id="${id}" data-name="Fläche"${fe.opacity < 0.999 ? ` opacity="${f2(fe.opacity)}"` : ""}${fe.place !== "back" && mb ? ` style="mix-blend-mode:${mb}"` : ""}><defs>${defs.join("")}</defs>${pre}<g transform="matrix(${mxOf(fe.M)})"${blurA}>${use}</g></g>`
  }
  return `<g id="${id}" data-name="Fläche"${fe.opacity < 0.999 ? ` opacity="${f2(fe.opacity)}"` : ""}${fe.place !== "back" && mb ? ` style="mix-blend-mode:${mb}"` : ""}>${defs.length ? `<defs>${defs.join("")}</defs>` : ""}${pre}<g transform="matrix(${mx.map((v) => +v.toFixed(5)).join(" ")})"${blurA}>${inner}</g></g>`
}
function faceDraw(ctx, fe) {
  const [a, b, c, d, e, f] = fe.M
  if (fe.smear && fe.smear.cv) { const S0 = fe.smear, kk = 0.85 * (S0.glow ?? 0.5), w = (fe.W640 + 2 * fe.pu) * (1 + 2 * S0.G), h = (640 + 2 * fe.pu) * (1 + 2 * S0.G), x0 = -fe.pu - S0.G * (fe.W640 + 2 * fe.pu), y0 = -fe.pu - S0.G * (640 + 2 * fe.pu)
    ctx.save(); ctx.transform(a, b, c, d, e, f); ctx.globalAlpha = fe.opacity * (1 - kk); ctx.drawImage(S0.cv, x0, y0, w, h)
    if (kk > 0.01) { ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = fe.opacity * kk; ctx.drawImage(S0.cv, x0, y0, w, h) } ctx.restore() }
  for (const s of fe.slices || []) { const M = s.M; ctx.save(); ctx.transform(M[0], M[1], M[2], M[3], M[4], M[5]); ctx.globalAlpha = fe.opacity; ctx.filter = `brightness(${(1 - s.dim).toFixed(3)})`
    ctx.drawImage(fe.canvas, -fe.pu, -fe.pu, fe.W640 + 2 * fe.pu, 640 + 2 * fe.pu); ctx.restore() }
  ctx.save(); ctx.transform(a, b, c, d, e, f); ctx.globalAlpha = fe.opacity
  if (fe.place !== "back") { const op = { multiply: "multiply", screen: "screen", add: "lighter", subtract: "difference" }[fe.blend]; if (op) ctx.globalCompositeOperation = op } // 26d
  ctx.drawImage(fe.canvas, -fe.pu, -fe.pu, fe.W640 + 2 * fe.pu, 640 + 2 * fe.pu); ctx.restore()
}
function layerSVG(Ls, o, symId) {
  const { sc, parts, trails, ink, k } = Ls, W = sc.W, H = sc.H, d = STILL.density, flat = STILL.mode === "flat"
  const custom = k === "custom" && Ls.prep, useSym = custom || (!flat && STILL.symbols && !isCircle(k) && k !== "plate")
  // Symbol: Form einmal in Einheitsgröße, jedes Partikel nur ein Verweis
  if (useSym) {
    const body = custom ? `<g transform="${Ls.prep.transform}">${Ls.prep.inner}</g>` : `<path d="${polyD(SHAPES[k].polys, 0, 0, 1, 0, f3)}"/>`
    o.push(`<defs><symbol id="${symId}" viewBox="-0.5 -0.5 1 1" overflow="visible">${body}</symbol></defs>`)
  }
  const useEl = (p, fill) => `<use href="#${symId}" xlink:href="#${symId}" x="-0.5" y="-0.5" width="1" height="1" transform="translate(${f1(p.x)} ${f1(p.y)}) rotate(${deg(p.th)}) scale(${f2(p.ps)})"${fill ? ` fill="${p.col}"` : ""}${p.a < 0.99 ? ` opacity="${f2(p.a)}"` : ""}/>`
  const glow = STILL.glow && sc.glow
  const glowImg = () => `<g id="Glow"${sc.glow.mode === "light" ? ` style="mix-blend-mode:screen"` : ""}><image width="${W}" height="${H}" preserveAspectRatio="none" href="${sc.glow.url}" xlink:href="${sc.glow.url}"/></g>`
  if (glow && sc.glow.mode !== "light") o.push(glowImg()) // Hof liegt unter der Form
  const faces = STILL.face !== false && sc.face ? sc.face : [], faceId = (q) => symId.replace("Partikelform", "Flaeche") + (faces.length > 1 ? "-" + (q + 1) : "")
  faces.forEach((fe, q) => { if (fe.place === "back") o.push(faceSvg(fe, faceId(q))) })
  if (STILL.trails && trails.length) {
    o.push(`<g id="Schlieren" fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">`)
    if (flat) {
      const G = new Map()
      for (const t of trails) { if (!keepIdx(t.i, d)) continue; const key = Math.max(0.05, Math.round(t.a * 10) / 10) + "|" + Math.max(0.5, Math.round(t.w * 2) / 2); G.set(key, (G.get(key) || "") + "M" + t.pts.map((p) => f1(p[0]) + " " + f1(p[1])).join("L")) }
      for (const [key, dd] of G) { const [aa, ww] = key.split("|"); o.push(`<path d="${dd}" stroke-width="${ww}" stroke-opacity="${aa}"/>`) }
    } else for (const t of trails) if (keepIdx(t.i, d)) o.push(`<path d="M${t.pts.map((p) => f1(p[0]) + " " + f1(p[1])).join("L")}" stroke-width="${f2(t.w)}" stroke-opacity="${f2(t.a)}"/>`)
    o.push(`</g>`)
  }
  if (STILL.fur && Ls.hairs.length) {
    o.push(`<g id="Fell" stroke="none">`)
    if (flat) {
      const G = new Map()
      // geplättet: kaum sichtbare Haare fallen weg, jede zweite Stützstelle reicht
      const fr = (n) => (Math.round(n * 2) / 2).toString()
      for (const hh of Ls.hairs) {
        if (!keepIdx(hh.i, d) || hh.a < 0.06) continue
        const key = hh.col + "|" + bucket(hh.a), pp = hh.poly.filter((_, n) => n % 2 === 0 || n === hh.poly.length - 1)
        G.set(key, (G.get(key) || "") + "M" + pp.map((p) => fr(p[0]) + " " + fr(p[1])).join("L") + "Z")
      }
      for (const [key, dd] of G) { const [c, aa] = key.split("|"); o.push(`<path d="${dd}" fill="${c}"${+aa < 0.99 ? ` fill-opacity="${aa}"` : ""}/>`) }
    } else for (const hh of Ls.hairs) if (keepIdx(hh.i, d)) o.push(`<path d="M${hh.poly.map((p) => f1(p[0]) + " " + f1(p[1])).join("L")}Z" fill="${hh.col}"${hh.a < 0.99 ? ` fill-opacity="${f2(hh.a)}"` : ""}/>`)
    o.push(`</g>`)
  }
  if (Ls.grow && Ls.grow.polys.length) { // 25a: Wachstum als gefüllte Pfade (zur Spitze dünner)
    const P2 = (pp) => "M" + pp.map((p) => f1(p[0]) + " " + f1(p[1])).join("L") + "Z"
    // 26b: Tiefe wie auf der Bühne – vier Stufen Deckkraft (geplättet: ein Pfad je Stufe)
    const lv = (pp) => Math.round(((pp.k ?? 1) - 0.55) / 0.45 * 3), op = (s) => Ls.grow.a * (0.55 + 0.45 * s / 3), oa = (a) => (a < 0.99 ? ` fill-opacity="${f2(a)}"` : "")
    o.push(`<g id="Wachstum" fill="${Ls.grow.col}">`)
    if (flat) for (let s = 0; s <= 3; s++) { const ps = Ls.grow.polys.filter((pp) => lv(pp) === s); if (ps.length) o.push(`<path d="${ps.map(P2).join("")}"${oa(op(s))}/>`) }
    else for (const pp of Ls.grow.polys) o.push(`<path d="${P2(pp)}"${oa(op(lv(pp)))}/>`)
    o.push(`</g>`)
    if (Ls.grow.hot) { // 26b: Impulse – eingefrorener Moment
      o.push(`<g id="Impulse" fill="${Ls.grow.hot.col}">`)
      for (const h of Ls.grow.hot.polys) o.push(`<path d="${P2(h.p)}"${oa(Math.min(1, h.a) * Ls.grow.a)}/>`)
      o.push(`</g>`)
    }
  }
  const layer = (id, list) => {
    if (!list.length) return
    o.push(`<g id="${id}" fill="${ink}">`)
    if (flat && !custom) {
      // Geplättet: je Farbe und Deckkraft-Stufe EIN zusammengesetzter Pfad; Winzlinge fallen weg
      const G = new Map()
      for (const p of list) { if (k !== "korn" && p.ps * 0.36 < 0.35) continue; const key = p.col + "|" + bucket(p.a); G.set(key, (G.get(key) || "") + (k === "korn" ? kornD(p.x, p.y, Math.max(0.4, p.ps * SHAPES.korn.circle)) : shapeD(k, p))) } // 24c: Korn fällt nicht weg
      for (const [key, dd] of G) { const [c, aa] = key.split("|"); o.push(`<path d="${dd}" fill="${c}"${+aa < 0.99 ? ` fill-opacity="${aa}"` : ""}/>`) }
    } else if (useSym) for (const p of list) o.push(useEl(p, p.fog || p.gl))
    else for (const p of list) {
      const op = p.a < 0.99 ? ` opacity="${f2(p.a)}"` : "", fc = p.fog || p.gl ? ` fill="${p.col}"` : ""
      o.push(isCircle(k) ? `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f2(p.ps * SHAPES[k].circle)}"${fc}${op}/>` : `<path d="${shapeD(k, p)}"${fc}${op}/>`)
    }
    o.push(`</g>`)
  }
  layer(tx("ui.partikel"), parts.filter((p) => !p.gl && keepIdx(p.i, d)))
  layer(tx("ui.glitch2"), parts.filter((p) => p.gl && keepIdx(p.i, d)))
  faces.forEach((fe, q) => { if (fe.place !== "back") o.push(faceSvg(fe, faceId(q))) })
  if (glow && sc.glow.mode === "light") o.push(glowImg()) // Leuchten liegt über der Form
  if (STILL.glow && sc.glint && Ls.glints && Ls.glints.length) { // 24i: Funkeln als echte Vektorzacken
    const G = new Map()
    for (const g of Ls.glints) { const a = glintAlpha(g, sc.glint), key = bucket(a); G.set(key, (G.get(key) || "") + glintD(g, sc.glint)) }
    o.push(`<g id="Funkeln" fill="${sc.glint.col}"${sc.glint.add ? ` style="mix-blend-mode:screen"` : ""}>`)
    for (const [key, dd] of G) o.push(`<path d="${dd}"${+key < 0.99 ? ` fill-opacity="${key}"` : ""}/>`)
    o.push(`</g>`)
  }
}
const COMP = { normal: "source-over", add: "lighter", screen: "screen", multiply: "multiply", overlay: "overlay", soft: "soft-light", difference: "difference", exclusion: "exclusion" }
function drawStill(ctx, kk) {
  const { sc } = still, W = sc.W, H = sc.H
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
  ctx.setTransform(kk, 0, 0, kk, 0, 0)
  if (STILL.bg && S.background.enabled) bgPaint(ctx, S.background, W, H)
  if (STILL.bg && S.room.on) { ctx.globalCompositeOperation = COMP[S.room.blend] || "source-over"; roomPaint(ctx, W, H, S.room, Math.max(0.6, H / 1080 * 1.6)); ctx.globalCompositeOperation = "source-over" }
  if (STILL.bg && S.bgEl.on && S.bgEl.svg) { ctx.globalCompositeOperation = COMP[S.bgEl.blend] || "source-over"; bgElPaint(ctx, W, H, S.bgEl); ctx.globalCompositeOperation = "source-over" }
  if (STILL.shadow && still.shadow && !drawStill._fg) shadowPaint(ctx, still.shadow) // 21c: Bodenschatten (bleibt beim Glitch ruhig wie der Hintergrund)
  for (const Ls of still.layers) {
    if (Ls.blend === "normal" && Ls.opacity >= 0.999) { drawLayerStill(ctx, kk, Ls); continue }
    // Ebene erst für sich zeichnen, dann mit ihrer Überblendung und Deckkraft aufs Bild
    const off = document.createElement("canvas"); off.width = ctx.canvas.width; off.height = ctx.canvas.height
    const oc = off.getContext("2d"); oc.setTransform(kk, 0, 0, kk, 0, 0); drawLayerStill(oc, kk, Ls)
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = Ls.opacity; ctx.globalCompositeOperation = COMP[Ls.blend] || "source-over"
    ctx.drawImage(off, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.setTransform(kk, 0, 0, kk, 0, 0)
  }
  ctx.globalAlpha = 1
  if (STILL.hud) still.hudSc.hud(ctx, H / still.frameH)
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1
  if (STILL.glitch && still.cgl && !drawStill._fg) { // 9b: eingefrorener Burst – Farbversatz aus dem Bild ohne Hintergrund
    const w = ctx.canvas.width, h = ctx.canvas.height, [fc, fx] = cglBuf("sfg", w, h), bg = STILL.bg
    STILL.bg = false; drawStill._fg = true
    try { drawStill(fx, kk) } finally { STILL.bg = bg; drawStill._fg = false }
    const [bc, bx] = cglBuf("sbg", w, h); bx.setTransform(kk, 0, 0, kk, 0, 0); if (STILL.bg) cglPaintBg(bx, W, H); if (STILL.shadow && still.shadow) shadowPaint(bx, still.shadow); bx.setTransform(1, 0, 0, 1, 0, 0)
    cglDraw(ctx, w, h, still.cgl.b, { fg: fc, bg: bc, R: { x: 0, y: 0, w, h }, box: still.cgl.box })
  }
}
function drawLayerStill(ctx, kk, Ls) {
  const { sc, parts, trails, ink, k } = Ls, W = sc.W, H = sc.H, d = STILL.density
  const glow = STILL.glow && sc.glow
  if (glow && sc.glow.mode !== "light") ctx.drawImage(sc.glow.canvas, 0, 0, W, H)
  const faces = STILL.face !== false && sc.face ? sc.face : []
  faces.forEach((fe) => { if (fe.place === "back") faceDraw(ctx, fe) })
  if (STILL.trails) {
    ctx.strokeStyle = ink; ctx.lineCap = "round"; ctx.lineJoin = "round"
    for (const t of trails) {
      if (!keepIdx(t.i, d)) continue
      ctx.globalAlpha = t.a; ctx.lineWidth = t.w; ctx.beginPath()
      t.pts.forEach((p, n) => (n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke()
    }
  }
  if (STILL.fur) for (const hh of Ls.hairs) {
    if (!keepIdx(hh.i, d)) continue
    ctx.globalAlpha = hh.a; ctx.fillStyle = hh.col; ctx.beginPath()
    hh.poly.forEach((p, n) => (n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill()
  }
  if (Ls.grow && Ls.grow.polys.length) { // 25a
    ctx.fillStyle = Ls.grow.col
    for (const pp of Ls.grow.polys) { ctx.globalAlpha = Ls.grow.a * (pp.k ?? 1); ctx.beginPath(); pp.forEach((p, n) => (n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill() } // 26b: Tiefe wie auf der Bühne
    if (Ls.grow.hot) { ctx.fillStyle = Ls.grow.hot.col; for (const h of Ls.grow.hot.polys) { ctx.globalAlpha = Math.min(1, h.a) * Ls.grow.a; ctx.beginPath(); h.p.forEach((p, n) => (n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill() } } // 26b: Impulse
    ctx.globalAlpha = 1
  }
  for (const p of parts) {
    if (!keepIdx(p.i, d)) continue
    ctx.globalAlpha = p.a; ctx.fillStyle = p.col
    if (k === "custom") {
      if (!Ls.img) continue
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.th); ctx.drawImage(Ls.img, -p.ps / 2, -p.ps / 2, p.ps, p.ps); ctx.restore()
    } else if (isCircle(k)) { ctx.beginPath(); ctx.arc(p.x, p.y, p.ps * SHAPES[k].circle, 0, Math.PI * 2); ctx.fill() }
    else if (k === "plate") { const r = p.ps * SHAPES.plate.circle, ux = Math.cos(p.pa || 0), uy = Math.sin(p.pa || 0); ctx.beginPath(); ctx.ellipse(p.x, p.y, r, r * Math.max(0.12, p.pr ?? 1), Math.atan2(ux, -uy), 0, Math.PI * 2); ctx.fill() }
    else ctx.fill(new Path2D(shapeD(k, p)))
  }
  ctx.globalAlpha = 1
  faces.forEach((fe) => { if (fe.place !== "back") faceDraw(ctx, fe) })
  if (glow && sc.glow.mode === "light") { ctx.globalCompositeOperation = "lighter"; ctx.drawImage(sc.glow.canvas, 0, 0, W, H); ctx.globalCompositeOperation = "source-over" }
  if (STILL.glow && sc.glint && Ls.glints && Ls.glints.length) { // 24i: Funkeln
    ctx.fillStyle = sc.glint.col; if (sc.glint.add) ctx.globalCompositeOperation = "lighter"
    for (const g of Ls.glints) { ctx.globalAlpha = glintAlpha(g, sc.glint); ctx.fill(new Path2D(glintD(g, sc.glint))) }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"
  }
}
// 24i: ein Stern als Vektor – je Zacke ein schmales Dreieck vom Kern zur Spitze (8 Zacken: Diagonalen kürzer) + kleiner Kern
const glintAlpha = (g, L) => Math.min(1, g.s * (0.25 + 1.5 * L.amt))
function glintD(g, L) {
  const n = L.arms, R = g.px / 2, hw = Math.max(0.45, g.px * 0.012) * (0.6 + 0.4 * g.s), f = (v) => (Math.round(v * 10) / 10).toString()
  let d = ""
  for (let q = 0; q < n; q++) {
    const th = L.rot + g.j + (q * 2 * Math.PI) / n, len = R * 0.85 * (n > 7 && q % 2 ? 0.55 : 1), ux = Math.cos(th), uy = -Math.sin(th)
    d += `M${f(g.x - uy * hw)} ${f(g.y + ux * hw)}L${f(g.x + ux * len)} ${f(g.y + uy * len)}L${f(g.x + uy * hw)} ${f(g.y - ux * hw)}Z`
  }
  const rc = Math.max(0.5, R * 0.09)
  return d + `M${f(g.x - rc)} ${f(g.y)}a${f(rc)} ${f(rc)} 0 1 0 ${f(2 * rc)} 0a${f(rc)} ${f(rc)} 0 1 0 ${f(-2 * rc)} 0Z`
}
function renderStillPreview() {
  if (!still) return
  const cv = $("#stillPrev"), w = Math.round(cv.getBoundingClientRect().width * Math.min(2, devicePixelRatio || 1)) || 800
  cv.width = w; cv.height = Math.round(w * still.sc.H / still.sc.W)
  drawStill(cv.getContext("2d"), w / still.sc.W)
  const n = still.layers.reduce((a, Ls) => a + Ls.parts.filter((p) => keepIdx(p.i, STILL.density)).length, 0), svgOut = STILL.mode !== "png"
  const kb = svgOut ? fmtKB(new Blob([stillSVG()]).size) : null
  const nl = still.layers.length
  $("#stillInfo").textContent = tx("ed.renderStillPreview.bild_punkte", { v: String(still.sc.frame).padStart(4, "0"), W: still.sc.W, H: still.sc.H, v2: nl > 1 ? tx("ed.renderStillPreview.ebenen", { nl: nl }) : "", v3: n.toLocaleString(LOC) }) + (kb ? ` · ≈ ${kb}` : "")
  $("#stillSave .lbl").textContent = svgOut ? tx("html.stillSave.svg_sichern") : tx("ed.stillSave.png_speichern", { v: still.sc.W * STILL.scale })
  const nh = still.layers.reduce((a, Ls) => a + Ls.hairs.filter((hh) => keepIdx(hh.i, STILL.density)).length, 0)
  if (nh) $("#stillInfo").textContent += tx("ed.renderStillPreview.haare", { v: nh.toLocaleString(LOC) })
  const notes = {
    edit: tx("ed.renderStillPreview.editierbar_jedes_partikel_und") + (still.layers.some((l) => !isCircle(l.k) && l.k !== "plate" && l.k !== "custom") ? (STILL.symbols ? tx("ed.renderStillPreview.formen_als_symbol_in") : "") : tx("ed.still.instanzen_tipp")),
    flat: tx("ed.renderStillPreview.geplaettet_je_farbe_und"),
    png: tx("ed.renderStillPreview.bild_png_mit_transparentem"),
  }
  const blends = still.layers.filter((l) => l.blend !== "normal")
  $("#stillNote").innerHTML = notes[STILL.mode] + (still.layers.some((l) => l.sc.glow) && STILL.glow && svgOut ? tx("ed.renderStillPreview.glow_liegt_als_eingebettetes") : "") +
    (nl > 1 && svgOut ? tx("ed.renderStillPreview.jede_ebene_ist_eine") : "") + (blends.some((l) => l.blend === "add") && svgOut ? tx("ed.renderStillPreview.addieren_kennt_illustrator_nicht") : "") + tx("ed.renderStillPreview.glitch_und_scan_setzt")
}
let stillCtls = []
function buildStillCtl() {
  const box = $("#stillCtl"); box.innerHTML = ""
  stillCtls = [
    segCtl(tx("ui.stufe"), "still.mode", [["edit", ICN.still.edit + `<small class="segcap">${tx("ui.editierbar")}</small>`, tx("ui.editierbar")], ["flat", ICN.still.flat + `<small class="segcap">${tx("ui.geplaettet2")}</small>`, tx("ui.geplaettet2")], ["png", ICN.still.png + `<small class="segcap">${tx("ui.pixel")}</small>`, tx("ui.pixel")]], false), // 30.11.: Stufen mit Beschriftung
    slider({ label: tx("ui.dichte"), path: "still.density", min: 0.1, max: 1, step: 0.05, unit: "%" }),
  ]
  const lp = S.layers.map((_, i) => layerPreset(i)).filter((p, i) => S.layers[i].visible && !S.layers[i].empty)
  // „Im Bild“: alles auf einen Blick – was nicht in der Szene ist, steht ausgegraut da (statt zu verschwinden)
  {
    const items = [["bg", tx("ui.hintergrund"), S.background.enabled], ["shadow", tx("ui.schatten"), (S.floor || DEFAULT.floor).shadow > 0.001], ["face", tx("ui.flaeche2"), lp.some((p) => p.form.face && p.form.face.on)], ["light", tx("ui.licht2"), lp.some((p) => p.light && p.light.enabled)], ["glow", tx("ui.glow2"), lp.some((p) => p.glow.enabled)], ["fur", tx("ui.fell2"), lp.some((p) => p.fur.enabled)], ["hud", "HUD", stillHas("hud")], ["glitch", tx("ui.glitch2"), stillHas("glitch") || !!(still && still.cgl)], ["trails", tx("ui.schlieren"), true]]
    const el = document.createElement("div"); el.innerHTML = `<div class="label">${tx("ui.im_bild")}</div><div class="ichips"></div>`
    const box2 = $(".ichips", el)
    const sync = () => $$("button", box2).forEach((b) => b.classList.toggle("on", !b.disabled && !!STILL[b.dataset.k]))
    items.forEach(([k, n, has]) => {
      const b = document.createElement("button"); b.className = "fchip sh"; b.dataset.k = k; b.textContent = n; b.disabled = !has
      b.title = has ? n + tx("ed.buildStillCtl.an_aus_nur_fuer") : n + tx("ed.buildStillCtl.ist_in_der_szene")
      b.addEventListener("click", () => { tick(8); STILL[k] = !STILL[k]; sync(); stillChanged(k) })
      box2.appendChild(b)
    })
    el._sync = sync; sync(); stillCtls.push(el)
  }
  const kk = (p) => (SHAPES[p.form.particle.shape] ? p.form.particle.shape : "dot")
  if (STILL.mode === "edit" && lp.some((p) => !isCircle(kk(p)) && kk(p) !== "custom" && kk(p) !== "plate")) stillCtls.splice(1, 0, toggle(tx("ui.formen_als_symbol"), "still.symbols"))
  if (STILL.mode === "png") stillCtls.splice(1, 0, segCtl(tx("ui.groesse"), "still.scale", [["1", "1×"], ["2", "2×"], ["4", "4×"]]))
  stillCtls.forEach((c) => box.appendChild(c))
  requestAnimationFrame(() => $$(".segx", box).forEach((s) => s._place && s._place()))
}
let stillT = 0
function stillChanged(key) {
  stillCtls.forEach((c) => c._sync && c._sync())
  if (key === "mode") buildStillCtl()
  clearTimeout(stillT)
  stillT = setTimeout(() => {
    try { if (["trails", "glitch", "hud", "fur", "glow", "light"].includes(key)) computeStill(); renderStillPreview() } catch (e) { toast(stillErr(e)) }
  }, key === "density" ? 60 : 0)
}
function enterStill() {
  if (!engine) return
  if (!engine.paused) { ALL.setPaused(true); syncTransport(); toast(tx("ed.enterStill.moment_angehalten_bild") + engine.frame) }
  buildStillCtl()
  try { computeStill(); requestAnimationFrame(renderStillPreview) } catch (e) { $("#stillInfo").textContent = stillErr(e) }
}
// ===================== 20a: VIDEO-EXPORT =====================
// Bild für Bild: alle sichtbaren Ebenen rechnen in Ausgabegröße mit fester Zeitschrittweite, werden wie im Standbild zusammengesetzt
// (Hintergrund, Raum, Element, Ebenen mit Mischmodus/Deckkraft, HUD) und per WebCodecs zu MP4 (H.264) bzw. WebM (VP9) kodiert.
let VIDRUN = null, vidBlob = null, vidCtls = [], vidRaf = 0
function vidOpts() { UIST.video = Object.assign({ len: 6, fps: 30, scale: 1, loop: true, shadow: true }, UIST.video || {}); return UIST.video }
function vidSize() {
  const a = aspectOf(S.output), o = vidOpts(), w0 = Math.min(3840, (S.output.w || 1920) * o.scale)
  const w = Math.max(64, 2 * Math.round(w0 / 2)), h = Math.max(64, 2 * Math.round(w / a / 2))
  return { a, w, h }
}
function vidCodec() { return typeof VideoEncoder === "undefined" ? "" : "ok" }
// 30.11.: langsame Dauerdrehung + nahtloser Loop → Länge auf ganze Umdrehungen anbieten (sonst bleibt nur die Überblendung)
function loopTurn(L) {
  let slow = null
  S.layers.forEach((Ly, i) => { if (!Ly.visible || Ly.empty) return; const sp = (layerPreset(i).motion || {}).spin || 0; if (sp <= 0) return
    const rate = sp * (Ly.motion ?? 1) * 1.2, turns = (rate * L) / (Math.PI * 2); if (turns < 0.5 && (!slow || rate < slow.rate)) slow = { rate } })
  if (!slow) return null
  const P = (Math.PI * 2) / slow.rate, k = Math.max(1, Math.round(L / P)), len = Math.round(k * P * 10) / 10
  return len <= 20 ? { len, k } : { tooSlow: true }
}
function syncLoopHint() {
  const el = $("#loopHint"); if (!el) return
  const o = vidOpts(), r = o.loop ? loopTurn(o.len) : null
  if (!r) { el.innerHTML = ""; return }
  if (r.tooSlow) { el.innerHTML = `<div class="note">${tx("ed.vid.dreh_zu_langsam")}</div>`; return }
  el.innerHTML = `<div class="note">${tx("ed.vid.dreh_langsam")}</div>`
  const b = button(tx("ed.vid.laenge_umdrehung", { v: String(r.len).replace(".", DEC), k: r.k }), () => { UIST.video.len = r.len; saveUI(); vidCtls.forEach((c) => c._sync && c._sync()); vidInfo() }, "ghost"); el.appendChild(b)
}
function vidInfo() {
  const o = vidOpts(), z = vidSize()
  syncLoopHint()
  $("#vidInfo").textContent = `${z.w} × ${z.h} · ${String(o.len).replace(".", DEC)} s · ${o.fps} fps${o.loop ? tx("ed.vidInfo.nahtlose_schleife") : ""}`
  const est = Math.round(((o.len + (o.loop ? 0.4 : 0)) * o.fps * (z.w * z.h) / (1920 * 1080)) / (isPhone() ? 4 : 12))
  $("#vidNote").innerHTML = (vidCodec() ? tx("ed.vidInfo.wird_als_mp4_h", { v: est < 60 ? tx("ui.unter_einer_minute") : tx("ed.vidInfo.etwa") + Math.round(est / 60) + tx("ed.vidInfo.minuten") }) : tx("ed.vidInfo.dieser_browser_kann_noch")) +
    tx("ed.vidInfo.live_eingriffe_scan_glitch")
}
function buildVidCtl() {
  const box = $("#vidCtl"); box.innerHTML = ""; vidCtls = []; vidOpts()
  const add = (el) => { box.appendChild(el); vidCtls.push(el); return el }
  add(slider({ label: tx("ui.laenge"), path: "ui.video.len", min: 2, max: 20, step: 1, unit: " s" }))
  add(segCtl(tx("ui.bilder_pro_sekunde"), "ui.video.fps", [["30", "30"], ["60", "60"]], true, { get: () => String(UIST.video.fps), pick: (v) => { UIST.video.fps = +v; saveUI(); vidInfo(); vidCtls.forEach((c) => c._sync && c._sync()) } }))
  add(segCtl(tx("ui.groesse"), "ui.video.scale", [["1", "100 %"], ["0.5", "50 %"]], true, { get: () => String(UIST.video.scale), pick: (v) => { UIST.video.scale = +v; saveUI(); vidInfo(); vidCtls.forEach((c) => c._sync && c._sync()) } }))
  add(toggle(tx("ui.ein_loop_nahtlos"), "ui.video.loop", () => vidInfo()))
  add(note(tx("ed.vid.loop_suche"))) // 30.11.
  { const lh = document.createElement("div"); lh.id = "loopHint"; box.appendChild(lh) }
  if ((S.floor || DEFAULT.floor).shadow > 0.001) add(toggle(tx("ui.bodenschatten2"), "ui.video.shadow"))
  add(note(tx("ed.buildVidCtl.ein_loop_das_ende")))
  requestAnimationFrame(() => $$(".segx", box).forEach((x) => x._place && x._place()))
}
function enterVideo() {
  if (!engine) return
  buildVidCtl(); vidInfo()
  const w = $(".vidPrevW"); if (!VIDRUN && !vidBlob) w.classList.remove("done")
  const z = vidSize(); w.style.aspectRatio = `${z.w} / ${z.h}`
  vidPreviewStart()
}
// Vorschau: zeigt live den Ausgabe-Rahmen, so wie er gerechnet wird
function vidLayers() { return LE.map((x, i) => ({ x, i, L: S.layers[i] })).filter((o) => o.L && o.L.visible && !o.L.empty && o.L.opacity > 0.001) }
function vidCompose(ctx, w, h, srcs, shg) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.clearRect(0, 0, w, h)
  if (S.background.enabled) bgPaint(ctx, S.background, w, h)
  if (S.room.on) { ctx.globalCompositeOperation = COMP[S.room.blend] || "source-over"; roomPaint(ctx, w, h, S.room, Math.max(0.6, (h / 1080) * 1.6)); ctx.globalCompositeOperation = "source-over" }
  if (S.bgEl.on && S.bgEl.svg) { ctx.globalCompositeOperation = COMP[S.bgEl.blend] || "source-over"; bgElPaint(ctx, w, h, S.bgEl); ctx.globalCompositeOperation = "source-over" }
  if (shg) shadowPaint(ctx, shg) // 21c
  for (const s of srcs) {
    ctx.globalAlpha = s.L.opacity; ctx.globalCompositeOperation = COMP[s.L.blend] || "source-over"
    ctx.drawImage(s.gl, s.r[0], s.r[1], s.r[2], s.r[3], 0, 0, w, h)
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"
    if (s.hud && s.hud.width) ctx.drawImage(s.hud, s.rh[0], s.rh[1], s.rh[2], s.rh[3], 0, 0, w, h)
  }
}
function vidPreviewStart() {
  vidPreviewStop()
  LE.forEach((x) => x.eng.setMirror && x.eng.setMirror(true)) // 26a
  const cv = $("#vidPrev"), ctx = cv.getContext("2d"), fr = $("#frame")
  const loop = () => {
    vidRaf = requestAnimationFrame(loop)
    if (VIDRUN || !$("#exp").classList.contains("open") || expTab !== "video") return
    const z = vidSize(), pw = 640, ph = Math.round(pw * z.h / z.w); if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph }
    const fx = fr.offsetLeft, fy = fr.offsetTop, fw = fr.offsetWidth, fh = fr.offsetHeight
    const srcs = vidLayers().map(({ x, L }) => {
      const g = x.eng.canvas, hd = x.eng.hudCanvas, kw = g.width / Math.max(1, g.clientWidth), kh = g.height / Math.max(1, g.clientHeight), hk = hd ? hd.width / Math.max(1, hd.clientWidth) : 1
      return { L, gl: x.eng.mirror && x.eng.mirror.width ? x.eng.mirror : g, r: [fx * kw, fy * kh, fw * kw, fh * kh], hud: hd, rh: [fx * hk, fy * hk, fw * hk, fh * hk] }
    })
    vidCompose(ctx, pw, ph, srcs, vidOpts().shadow ? shadowFromStage(pw, true) : null)
  }
  loop()
}
function vidPreviewStop() { if (vidRaf) cancelAnimationFrame(vidRaf); vidRaf = 0; LE.forEach((x) => x.eng.setMirror && x.eng.setMirror(false)) }
const nextTick = () => new Promise((r) => setTimeout(r, 0))
async function vidMuxer(kind) {
  // Muxer-Bibliotheken (MIT), beim Bauen mit eingebündelt – lädt nichts aus dem Netz
  return kind === "mp4" ? import("mp4-muxer") : import("webm-muxer")
}
async function renderVideo() {
  if (VIDRUN) return
  if (typeof VideoEncoder === "undefined") return toast(tx("ed.renderVideo.dieser_browser_kann_keine"))
  const o = vidOpts(), z = vidSize(), fps = o.fps, out = Math.round(o.len * fps), ovF = o.loop ? Math.min(24, Math.round(fps * 0.4)) : 0, total = out + ovF
  // Codec wählen: H.264 (MP4) bevorzugt, sonst VP9 (WebM)
  const avc = { codec: z.w * z.h > 1920 * 1088 ? "avc1.640033" : "avc1.640028", width: z.w, height: z.h, bitrate: Math.round(10e6 * (z.w * z.h) / (1920 * 1080)) + 2e6, framerate: fps }
  const vp9 = { codec: "vp09.00.40.08", width: z.w, height: z.h, bitrate: avc.bitrate, framerate: fps }
  let cfg = null, kind = ""
  try { if ((await VideoEncoder.isConfigSupported(avc)).supported) { cfg = avc; kind = "mp4" } } catch (_) {}
  if (!cfg) try { if ((await VideoEncoder.isConfigSupported(vp9)).supported) { cfg = vp9; kind = "webm" } } catch (_) {}
  if (!cfg) return toast(tx("ed.renderVideo.kein_passender_video_codec"))
  let M
  try { M = await vidMuxer(kind) } catch (e) { return toast(tx("ed.renderVideo.video_bibliothek_liess_sich")) }
  save() // Sicherheitsnetz: Szene ist gespeichert, bevor die Grafikkarte loslegt
  const run = (VIDRUN = { stop: false }), wrap = $(".vidPrevW"), bar = $("#vidBar i")
  window.PHASIK_MARK && PHASIK_MARK.hold() // 24g: Video rechnet = Logo bleibt flüssig
  wrap.classList.add("busy"); wrap.classList.remove("done"); $("#vidGo").style.display = "none"; $("#vidStop").style.display = ""; $("#vidSave").style.display = "none"
  vidPreviewStop()
  const layers = vidLayers(), began = []
  const vc = document.createElement("canvas"); vc.width = z.w; vc.height = z.h; const vx = vc.getContext("2d")
  const pv = $("#vidPrev"), px = pv.getContext("2d")
  const muxer = new M.Muxer({ target: new M.ArrayBufferTarget(), video: { codec: kind === "mp4" ? "avc" : "V_VP9", width: z.w, height: z.h, frameRate: fps }, ...(kind === "mp4" ? { fastStart: "in-memory" } : {}) })
  let encErr = null
  const enc = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error: (e) => (encErr = e) })
  const keep = []
  try {
    enc.configure(cfg)
    for (const l of layers) { l.size = l.x.eng.videoBegin({ aspect: z.a, width: z.w, zoom: S.camera.zoom, ox: S.camera.x, oy: S.camera.y, loopLen: o.loop ? out / fps : 0 }); began.push(l) } // 30.11.: Loop-Modus – Drehung/Wabern schließen nach genau einer Länge
    const step = () => layers.forEach((l) => l.x.eng.videoFrame(1 / fps))
    const l0w = () => layers[0].size.width || z.w, l0h = () => layers[0].size.height || z.h
    // 21c: Bodenschatten folgt dem Objekt im Video wie auf der Bühne (gleiche Nachführung, je Bild umgerechnet)
    const frEl = $("#frame"), sfw = Math.max(1, frEl.offsetWidth), sfh = Math.max(1, frEl.offsetHeight), shOn = o.shadow && (S.floor || DEFAULT.floor).shadow > 0.001 && shadowFallback
    const shK = 1 - Math.pow(0.82, 60 / fps / 3); let shCur = null, shG = null
    const shadowStep = (snap) => {
      if (!shOn) return
      let B = null
      for (const l of layers) { const bb = l.x.eng.objBox && l.x.eng.objBox(); if (!bb) continue; const kx = sfw / (l.size.width || z.w), ky = sfh / (l.size.height || z.h), b2 = { x0: bb.x0 * kx, y0: bb.y0 * ky, x1: bb.x1 * kx, y1: bb.y1 * ky }; B = B ? { x0: Math.min(B.x0, b2.x0), y0: Math.min(B.y0, b2.y0), x1: Math.max(B.x1, b2.x1), y1: Math.max(B.y1, b2.y1) } : b2 }
      if (B) { const t = shadowTarget(B); if (!shCur || snap) shCur = { ...t }; else for (const k in t) shCur[k] += (t[k] - shCur[k]) * shK }
      if (!shCur) return // kein Objekt im Bild: Schatten bleibt, wo er war
      shG = shadowGeom(shCur, 0, 0, z.w / sfw)
    }
    const compose = () => { shadowStep(); vidCompose(vx, z.w, z.h, layers.map((l) => ({ L: l.L, gl: l.x.eng.canvas, r: [0, 0, l.size.width, l.size.height], hud: l.x.eng.hudCanvas, rh: [0, 0, l.size.width, l.size.height] })), shG) }
    for (let k = 0; k < 20; k++) step() // Vorlauf: Schlieren und Fell kommen in Schwung
    shadowStep(true)
    for (let f = 0; f < total; f++) {
      if (run.stop) break
      if (encErr) throw encErr
      step(); compose()
      { const k = f - ovF, quiet = o.loop && (f < ovF || k >= out - ovF - Math.round(fps * 0.1)); const b = quiet ? null : cglAt(layers[0].x.eng.frame / 60)
        if (b) { const srcs = layers.map((l) => ({ L: l.L, gl: l.x.eng.canvas, r: [0, 0, l.size.width, l.size.height], hud: l.x.eng.hudCanvas, rh: [0, 0, l.size.width, l.size.height] }))
          const [bc, bx] = cglBuf("vbg", z.w, z.h); cglPaintBg(bx, z.w, z.h); if (shG) shadowPaint(bx, shG)
          cglDraw(vx, z.w, z.h, b, { fg: cglFg(z.w, z.h, srcs), bg: bc, R: { x: 0, y: 0, w: z.w, h: z.h }, box: cglBox(b, layers.map((l) => l.x), (bb) => ({ x0: bb.x0 / l0w(), y0: bb.y0 / l0h(), x1: bb.x1 / l0w(), y1: bb.y1 / l0h() })) }) } } // 9b: Uhr der ersten Ebene; Hintergrund bleibt ruhig
      if (f < ovF) { keep.push(await createImageBitmap(vc)); continue } // Anfang für die Überblendung merken
      const k = f - ovF // Ausgabebild k
      if (ovF && k >= out - ovF) { const j = k - (out - ovF); vx.globalAlpha = (j + 1) / (ovF + 1); vx.drawImage(keep[j], 0, 0); vx.globalAlpha = 1 }
      const vf = new VideoFrame(vc, { timestamp: Math.round((k * 1e6) / fps), duration: Math.round(1e6 / fps) })
      enc.encode(vf, { keyFrame: k % (fps * 2) === 0 }); vf.close()
      if (k % 3 === 0) { px.drawImage(vc, 0, 0, pv.width, pv.height); bar.style.width = ((f + 1) / total) * 100 + "%" }
      while (enc.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 4))
      await nextTick() // Seite bleibt bedienbar, Abbrechen kommt an
    }
    if (run.stop) { toast(tx("ui.video_abgebrochen")); return }
    await enc.flush(); muxer.finalize()
    vidBlob = new Blob([muxer.target.buffer], { type: kind === "mp4" ? "video/mp4" : "video/webm" }); vidBlob.ext = kind
    const vo = $("#vidOut"); if (vo.src) URL.revokeObjectURL(vo.src); vo.src = URL.createObjectURL(vidBlob); vo.play().catch(() => {})
    wrap.classList.add("done"); $("#vidSave").style.display = ""
    toast(tx("ed.renderVideo.video_fertig_mb", { v: (vidBlob.size / 1048576).toFixed(1).replace(".", DEC) }))
  } catch (e) {
    toast(tx("ed.renderVideo.video_ging_schief") + escX(String(e.message || e)).slice(0, 120))
  } finally {
    keep.forEach((b) => b.close && b.close())
    try { if (enc.state !== "closed") enc.close() } catch (_) {}
    began.forEach((l) => l.x.eng.videoEnd())
    VIDRUN = null; wrap.classList.remove("busy"); bar.style.width = "0"
    window.PHASIK_MARK && PHASIK_MARK.release()
    $("#vidGo").style.display = ""; $("#vidStop").style.display = "none"
    if (!wrap.classList.contains("done")) vidPreviewStart()
    layout()
  }
}
press($("#vidGo"), () => renderVideo())
press($("#vidStop"), () => { if (VIDRUN) VIDRUN.stop = true })
press($("#vidSave"), () => { if (vidBlob) download(tx("ed.x.phasik_s", { v: (S.meta.name || tx("ui.szene")).replace(/[^\wäöüÄÖÜß-]+/g, "-"), len: vidOpts().len, v2: vidOpts().loop ? tx("ui.loop") : "", v3: vidBlob.ext || "mp4" }), vidBlob) })
function download(name, blob) {
  window.PHASIK_MARK && PHASIK_MARK.breathe() // 24g: Export gesichert = ein Atemzug
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 3000)
}
const stillName = (ext) => tx("ed.stillName.phasik_bild", { v: (S.meta.name || tx("ui.szene")).replace(/[^\wäöüÄÖÜß-]+/g, "-"), v2: String(still.sc.frame).padStart(4, "0"), v3: STILL.mode === "flat" ? "_flach" : "", ext: ext })
press($("#stillSave"), () => {
  if (!still) return
  if (STILL.mode !== "png") { download(stillName("svg"), new Blob([stillSVG()], { type: "image/svg+xml" })); toast(tx("ed.svg.gespeichert")) }
  else {
    const k = STILL.scale, cv = document.createElement("canvas")
    cv.width = still.sc.W * k; cv.height = still.sc.H * k
    try { drawStill(cv.getContext("2d"), k) } catch (e) { return toast(tx("ed.x.png_zu_gross_fuer")) }
    cv.toBlob((b) => { if (!b) return toast(tx("ed.x.png_zu_gross_fuer")); download(stillName("png"), b); toast(tx("ed.png.gesichert", { w: cv.width, h: cv.height })) }, "image/png")
  }
})

// =====================================================================
// TASTATUR
// =====================================================================
addEventListener("keydown", (e) => {
  if (e.defaultPrevented) return
  if (e.target.closest && e.target.closest("input,textarea,[contenteditable=true]")) return
  if (e.code === "Space") { e.preventDefault(); if (!spaceHeld) { spaceHeld = true; stage.classList.add("space") } return }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
    e.preventDefault()
    if (isVisitor()) return // Vorschau ist ein Sandkasten – nichts daraus landet in der Historie
    if (!e.shiftKey && engine && engine.paused && engine.stampCount) { engine.popStamp(); syncTransport(); toast(tx("ui.letzten_effekt_entfernt")); return }
    undo(e.shiftKey ? 1 : -1); return
  }
  if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "d") { e.preventDefault(); if (!isVisitor() && !isEmptyL(S.layer)) dupForm(tool === "arrange" ? Math.min(selForm, formCount() - 1) : 0); return } // Form duplizieren
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if ((e.key === "Delete" || e.key === "Backspace") && engine && engine.paused && !overStack && engine.deleteSelected()) { e.preventDefault(); return }
  const vis = isVisitor()
  if (e.key === "?" || (e.shiftKey && e.code === "Slash")) { e.preventDefault(); toggleKeys(); return }
  if ($("#keys").classList.contains("open")) { if (e.key === "Escape") toggleKeys(false); return }
  if (e.shiftKey && e.code === "Digit0") { e.preventDefault(); if (!vis) { setCrop({ zoom: 1 }, true); toast(tx("ui.ausschnitt_100")); syncVReset() } return }
  if (e.shiftKey && e.code === "Digit1") { e.preventDefault(); if (!vis) { setCrop({ zoom: 1, panX: 0, panY: 0 }, true); toast(tx("ui.ausschnitt_eingepasst")); syncVReset() } return }
  if (vis && "dDvVaAeEbB".includes(e.key)) return // Vorschau: nur ansehen
  if (e.key === "f" || e.key === "F") { cycleFrame(); tick(8) }
  if ((e.key === "g" || e.key === "G") && !vis) { toggleGuides(); return }
  if (e.key === "Escape") { if ($("#exp").classList.contains("open")) closeExp(); else if (document.body.classList.contains("visitor")) setVisitor(false); else if (mod) closePanel() }
  if (e.key === "e" || e.key === "E") openExport()
  if (e.key === "k" || e.key === "K") togglePause()
  if (focusOn && "dDvVaAbB".includes(e.key)) { toast(tx("ui.fokus_ist_an"), () => setFocus(false), tx("ui.loesen")); return }
  if (e.key === "d" || e.key === "D") setTool("rotate")
  if (e.key === "v" || e.key === "V") setTool("shape")
  if (e.key === "a" || e.key === "A") setTool("arrange")
  if (e.key === "b" || e.key === "B") setTool("paint")
  if (tool === "paint" && (e.key === "[" || e.key === "]")) { UIST.brush.r = Math.round(Math.min(240, Math.max(8, UIST.brush.r * (e.key === "]" ? 1.15 : 1 / 1.15)))); syncBrush(); saveUI(); if (mod === "malen") renderPanel() }
  if (tool === "paint" && (e.key === "x" || e.key === "X")) { const L = PCH_MODES[UIST.brush.chan || "dens"].map((m) => m[0]); UIST.brush.mode = L[(L.indexOf(UIST.brush.mode) + 1) % L.length]; syncBrush(); saveUI(); tick(6); if (mod === "malen") renderPanel() }
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); stepBy((e.key === "ArrowRight" ? 1 : -1) * (e.shiftKey ? 10 : 1)) }
})
addEventListener("keyup", (e) => { if (e.code === "Space") { spaceHeld = false; stage.classList.remove("space") } })
addEventListener("blur", () => { spaceHeld = false; stage.classList.remove("space") })

// ---------- Web-Last: Schätzung, was die Szene später im Browser der Besucher kostet ----------
// Einheiten = Partikel × Aufwand je Partikel. Fell (Bänder mit 12 Segmenten) ist der große Posten, Glow ein zweiter Durchgang.
const WEB_LIMIT = [32000, 56000]
function webLoad() {
  let u = 0
  const why = []
  S.layers.forEach((L, i) => {
    if (!L.visible || L.empty || !LE[i] || L.opacity <= 0.001) return
    const p = layerPreset(i), n = LE[i].eng.count
    let k = 1
    if (n > 30000) why.push(tx("ui.dichte")) // 24c/d: viele Punkte kosten Besucher-Geräte mehr als den eigenen Rechner
    if (p.fur.enabled) { k += 2 * p.fur.share * Math.min(1, (smallDev() ? 12000 : 24000) / n); why.push(tx("ui.fell2")) } // Fell ist auf 24k/12k Haare begrenzt
    if (p.glow.enabled) { k *= 1.35; why.push(tx("ui.glow2")) }
    if (p.wind.enabled && p.wind.trails > 0.3) { k *= 1.1; why.push(tx("ui.trails")) }
    if (p.wind.enabled && p.wind.spark > 0) { k *= p.glow.enabled ? 1.05 : 1.3; why.push(tx("ui.funkenflug2")) }
    if (p.form.particle.shape !== "dot") k *= 1.1
    u += n * k
  })
  const lvl = u <= WEB_LIMIT[0] ? 0 : u <= WEB_LIMIT[1] ? 1 : 2
  return { u: Math.round(u), lvl, name: [tx("ui.leicht"), tx("ui.mittel"), tx("ui.schwer")][lvl], why: [...new Set(why)] }
}
const WEB_TIP = [tx("ed.x.website_besucher_laeuft_auch"), tx("ed.x.website_besucher_desktop_gut"), tx("ed.x.website_besucher_als_hero")]

// ---------- 9b: Canvas-Glitch über alles (21b: feiner, mehr Elemente, nah an der Form) ----------
// Bursts in zufälligen Abständen. Der Zeitplan hängt an der Szenen-Uhr – live, Video und Standbild sehen denselben Burst.
// Abstände: Zeitfenster der Länge (min+max)/2, Start je Fenster zufällig verschoben → Abstand liegt zwischen min und max.
// Glitch trifft nur Form, Schlieren und HUD – der Hintergrund bleibt ruhig.
// style: heute nur „streifen“ (Streifen + Farbzone + Elemente) – weitere Glitch-Arten später.
const fmtS = (v) => String(+(+v).toFixed(1)).replace(".", DEC)
const cglHash = (s, k) => { let x = Math.imul((s | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((k | 0) + 0x632be5ab, 0xc2b2ae35); x ^= x >>> 16; x = Math.imul(x, 0x7feb352d); x ^= x >>> 15; x = Math.imul(x, 0x846ca68b); x ^= x >>> 16; return (x >>> 0) / 4294967296 }
function cglRand(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
let cglManual = null // „Jetzt auslösen“: { t0, dur, seed }
const cglClock = () => (engine ? engine.frame / 60 : 0)
function cglAt(t) {
  if (cglManual) {
    const u = t - cglManual.t0
    if (u >= 0 && u < cglManual.dur) return { p: u / cglManual.dur, seed: cglManual.seed }
    if (u >= cglManual.dur || u < -0.5) cglManual = null
  }
  const c = S.cglitch
  if (!c || !c.on || reduce) return null
  const a = Math.max(1.5, +c.min || 5), b = Math.max(a + 0.5, +c.max || 10), L = (a + b) / 2, J = (b - a) / 4, k0 = Math.floor(t / L)
  for (let k = k0 + 1; k >= k0 - 1; k--) {
    if (k < 1) continue // gleich nach dem Start Ruhe
    const st = k * L + (cglHash(c.seed, k) - 0.5) * 2 * J, dur = 0.25 + 0.4 * cglHash(c.seed + 99, k)
    if (t >= st && t < st + dur) return { p: (t - st) / dur, seed: ((c.seed | 0) * 7919 + k) >>> 0 }
  }
  return null
}
const cglNow = () => cglAt(cglClock())
function cglFire() { const paused = engine && engine.paused; cglManual = { t0: cglClock() - (paused ? 0.3 : 0), dur: 0.6, seed: (Math.random() * 1e9) >>> 0 }; tick(8); cglWatch(true) } // angehalten: Burst steht auf dem Höhepunkt
const cglEnv = (p) => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, p))), 0.35)
// Achse eines Elements: h = waagerecht, v = senkrecht
function cglAxis(R) {
  const d = S.cglitch.dir || "wind"
  if (d === "h" || d === "v") return d
  if (d === "both") return R() < 0.5 ? "h" : "v"
  const a = ((S.wind && S.wind.direction) || 0) * Math.PI / 180
  return Math.abs(Math.cos(a)) >= Math.abs(Math.sin(a)) ? "h" : "v"
}
// Umriss der Form(en) als Anteil des Rahmens – je Burst einmal gemessen
let cglBoxKey = "", cglBoxVal = null
function cglBox(b, xs, norm) {
  const key = b.seed + "|" + xs.length + "|" + (VIDRUN ? "v" : "l")
  if (key === cglBoxKey) return cglBoxVal
  let u = null
  for (const x of xs) { const bb = x.eng.objBox && x.eng.objBox(); if (!bb) continue; u = u ? { x0: Math.min(u.x0, bb.x0), y0: Math.min(u.y0, bb.y0), x1: Math.max(u.x1, bb.x1), y1: Math.max(u.y1, bb.y1) } : { ...bb } }
  cglBoxKey = key; cglBoxVal = u ? norm(u) : null
  return cglBoxVal
}
// Elemente (Balken, Haarlinien, Rahmen, Klammern, Platten, Schnitte) im Rahmen R – gleiche Liste für Canvas und SVG
function cglEls(R, b, box) {
  const c = S.cglitch, env = cglEnv(b.p)
  if (env < 0.1) return []
  const amt = c.amount ?? 0.45, bw = c.barW ?? 0.35, near = c.near ?? 0.7
  const n = Math.round(2 + 22 * amt), Rr = cglRand(b.seed * 17 + Math.floor(b.p * 10) + 5)
  const gx = R.w / 48, gy = R.h / 48, hair = Math.max(1, R.h * 0.0013), T = Math.max(hair * 1.5, gy * (0.12 + 2.6 * Math.pow(bw, 1.6)))
  const bx = box ? { x0: Math.max(-0.1, box.x0 - 0.12), y0: Math.max(-0.1, box.y0 - 0.12), x1: Math.min(1.1, box.x1 + 0.12), y1: Math.min(1.1, box.y1 + 0.12) } : null
  const snap = (v, g) => Math.round(v / g) * g
  const out = []
  // Achse h: Länge entlang x; Achse v: Länge entlang y (Element wird gedreht)
  const rect = (ax, x, y, len, th, o) => out.push(ax === "h" ? { x, y, w: len, h: th, ...o } : { x, y, w: th, h: len, ...o })
  for (let i = 0; i < n; i++) {
    const ax = cglAxis(Rr), atForm = bx && Rr() < near
    const ux = atForm ? bx.x0 + Rr() * (bx.x1 - bx.x0) : Rr(), uy = atForm ? bx.y0 + Rr() * (bx.y1 - bx.y0) : Rr()
    const x = R.x + snap(ux * R.w, gx), y = R.y + snap(uy * R.h, gy), g = ax === "h" ? gx : gy
    const col = Rr() < 0.55 ? c.colorA : c.colorB, k = Rr(), keep = Rr() < 0.9
    if (!keep) continue
    if (k < 0.28) rect(ax, x, y, (3 + Math.floor(Rr() * 14)) * g, T * (0.5 + Rr() * 1.1), { fill: col, grad: Rr() < 0.35, a: Rr() < 0.3 ? 0.75 : 1 })
    else if (k < 0.5) rect(ax, x, y, (4 + Math.floor(Rr() * 22)) * g, hair * (1 + Math.floor(Rr() * 2)), { fill: Rr() < 0.15 ? "#ECE6DB" : col, a: 0.9 })
    else if (k < 0.6) { const L = (3 + Math.floor(Rr() * 9)) * g, H = (1 + Math.floor(Rr() * 4)) * (ax === "h" ? gy : gx), s = Math.max(hair, T * 0.22); out.push(ax === "h" ? { x, y, w: L, h: H, stroke: col, sw: s } : { x, y, w: H, h: L, stroke: col, sw: s }) }
    else if (k < 0.72) { // Klammer: lange Linie + Haken
      const L = (4 + Math.floor(Rr() * 10)) * g, H = (1 + Math.floor(Rr() * 3)) * (ax === "h" ? gy : gx), s = Math.max(hair * 1.5, T * 0.3), end = Rr() < 0.5
      rect(ax, x, y, L, s, { fill: col })
      if (ax === "h") out.push({ x: end ? x + L - s : x, y, w: s, h: H, fill: col }); else out.push({ x, y: end ? y + L - s : y, w: H, h: s, fill: col })
    }
    else if (k < 0.86) rect(ax, x, y, (2 + Math.floor(Rr() * 9)) * g, (1 + Rr() * 3.5) * (ax === "h" ? gy : gx), { fill: col, a: 0.38 + Rr() * 0.3 })
    else { const ax2 = ax === "h" ? "v" : "h"; rect(ax2, x, y, (2 + Math.floor(Rr() * 8)) * (ax2 === "h" ? gx : gy), T * (0.6 + Rr() * 0.8), { fill: "#000", a: 0.9 }) }
  }
  return out
}
const cglCvs = {}
function cglBuf(key, w, h) { let c = cglCvs[key]; if (!c) c = cglCvs[key] = document.createElement("canvas"); if (c.width !== w || c.height !== h) { c.width = w; c.height = h } const x = c.getContext("2d"); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, w, h); return [c, x] }
function cglTint(key, src, w, h, col) { const [c, x] = cglBuf(key, w, h); x.drawImage(src, 0, 0); x.globalCompositeOperation = "multiply"; x.fillStyle = col; x.fillRect(0, 0, w, h); x.globalCompositeOperation = "destination-in"; x.drawImage(src, 0, 0); x.globalCompositeOperation = "source-over"; return c }
function cglPaintBg(ctx, W, H) { // nur Hintergrund (wie in vidCompose)
  if (S.background.enabled) bgPaint(ctx, S.background, W, H)
  if (S.room.on) { ctx.globalCompositeOperation = COMP[S.room.blend] || "source-over"; roomPaint(ctx, W, H, S.room, Math.max(0.6, (H / 1080) * 1.6)); ctx.globalCompositeOperation = "source-over" }
  if (S.bgEl.on && S.bgEl.svg) { ctx.globalCompositeOperation = COMP[S.bgEl.blend] || "source-over"; bgElPaint(ctx, W, H, S.bgEl); ctx.globalCompositeOperation = "source-over" }
}
// Effekt auf ein fertig gemischtes Bild. o.fg = nur Form/HUD (gleiche Größe), o.bg = nur Hintergrund oder null (dann durchsichtig),
// o.R = Ausgabe-Rahmen im Bild (Pixel), o.box = Formumriss als Anteil des Rahmens
function cglDraw(ctx, w, h, b, o) {
  const c = S.cglitch, env = cglEnv(b.p)
  if (env < 0.02 || !o || !o.fg) return
  const { fg, bg, R } = o, str = c.strength ?? 0.6, amt = c.amount ?? 0.45, fine = c.fine ?? 0.6
  const step = Math.floor(b.p * 12), Rr = cglRand(b.seed * 31 + step)
  const A = cglTint("a", fg, w, h, c.colorA), B = cglTint("b", fg, w, h, c.colorB)
  const sgnW = (() => { const a = ((S.wind && S.wind.direction) || 0) * Math.PI / 180; return { h: Math.cos(a) >= 0 ? 1 : -1, v: Math.sin(a) >= 0 ? 1 : -1 } })()
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0)
  // Stelle frei machen: Hintergrund zurück bzw. durchsichtig
  const clear = (x, y, ww, hh) => { if (bg) ctx.drawImage(bg, x, y, ww, hh, x, y, ww, hh); else ctx.clearRect(x, y, ww, hh) }
  // 1) Streifen: fein geschnitten, springen entlang ihrer Achse, mit Farbsaum
  const rows = Math.round(24 + 120 * fine), nS = Math.round((3 + 22 * amt) * (0.6 + 0.8 * fine))
  for (let i = 0; i < nS; i++) {
    const ax = cglAxis(Rr), span = ax === "h" ? R.h : R.w, len = ax === "h" ? R.w : R.h, g = span / rows
    const pos = (ax === "h" ? R.y : R.x) + Math.floor(Rr() * rows) * g, size = Math.max(1, (1 + Math.floor(Rr() * Rr() * 6)) * g)
    const jit = (Rr() - 0.5) * 0.25, d = (Rr() < 0.3 ? -1 : 1) * sgnW[ax] * (0.04 + 0.96 * Rr() * Rr()) * len * 0.09 * str * env * (1 + jit), f = d * 0.25 + sgnW[ax] * g * 0.8
    const blit = (src, off) => (ax === "h" ? ctx.drawImage(src, 0, pos, w, size, off, pos, w, size) : ctx.drawImage(src, pos, 0, size, h, pos, off, size, h))
    if (ax === "h") clear(0, pos, w, size); else clear(pos, 0, size, h)
    blit(fg, d)
    ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = 0.85 * env
    blit(A, d + f); blit(B, d - f)
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1
  }
  // 2) Farbzone: Partikel zerfallen in die zwei Farben (an der Form, wenn bekannt)
  const nZ = amt < 0.12 ? 0 : amt < 0.5 ? 1 : 2
  for (let i = 0; i < nZ; i++) {
    if (Rr() < 0.15) continue
    const bx = o.box || { x0: 0.3, y0: 0.3, x1: 0.7, y1: 0.7 }
    const zw = R.w * (bx.x1 - bx.x0) * (0.25 + Rr() * 0.45), zh = R.h * (bx.y1 - bx.y0) * (0.2 + Rr() * 0.5)
    const zx = R.x + R.w * (bx.x0 + Rr() * Math.max(0, bx.x1 - bx.x0)) - zw / 2, zy = R.y + R.h * (bx.y0 + Rr() * Math.max(0, bx.y1 - bx.y0)) - zh / 2
    const dz = Math.max(2, R.h * 0.006 * (0.5 + str) * env)
    clear(zx, zy, zw, zh)
    ctx.save(); ctx.beginPath(); ctx.rect(zx, zy, zw, zh); ctx.clip()
    ctx.globalCompositeOperation = "lighter"
    ctx.drawImage(A, dz, -dz * 0.3); ctx.drawImage(B, -dz, dz * 0.3)
    ctx.restore()
  }
  // 3) Elemente – nur im Rahmen (wie im Export)
  ctx.beginPath(); ctx.rect(R.x, R.y, R.w, R.h); ctx.clip()
  for (const r of cglEls(R, b, o.box)) cglPaintEl(ctx, r)
  ctx.restore()
}
function cglPaintEl(ctx, r) {
  ctx.globalAlpha = r.a ?? 1
  if (r.stroke) { ctx.strokeStyle = r.stroke; ctx.lineWidth = r.sw; ctx.strokeRect(r.x + r.sw / 2, r.y + r.sw / 2, Math.max(0, r.w - r.sw), Math.max(0, r.h - r.sw)) }
  else {
    if (r.grad) { const gr = r.w >= r.h ? ctx.createLinearGradient(r.x, 0, r.x + r.w, 0) : ctx.createLinearGradient(0, r.y, 0, r.y + r.h); gr.addColorStop(0, r.fill); gr.addColorStop(1, r.fill + "1f"); ctx.fillStyle = gr }
    else ctx.fillStyle = r.fill
    ctx.fillRect(r.x, r.y, r.w, r.h)
  }
  ctx.globalAlpha = 1
}
function cglSvg(W, H, b, box) {
  const els = cglEls({ x: 0, y: 0, w: W, h: H }, b, box); if (!els.length) return []
  const f1 = (v) => +v.toFixed(1), defs = [], o = []
  els.forEach((r, i) => {
    const op = r.a != null && r.a < 0.99 ? ` opacity="${+r.a.toFixed(2)}"` : ""
    if (r.stroke) { o.push(`<rect x="${f1(r.x + r.sw / 2)}" y="${f1(r.y + r.sw / 2)}" width="${f1(Math.max(0, r.w - r.sw))}" height="${f1(Math.max(0, r.h - r.sw))}" fill="none" stroke="${r.stroke}" stroke-width="${f1(r.sw)}"${op}/>`); return }
    let fill = r.fill
    if (r.grad) { const id = `glitch-verlauf-${i}`, hz = r.w >= r.h; defs.push(`<linearGradient id="${id}" x1="0" y1="0" x2="${hz ? 1 : 0}" y2="${hz ? 0 : 1}"><stop offset="0" stop-color="${r.fill}"/><stop offset="1" stop-color="${r.fill}" stop-opacity="0.12"/></linearGradient>`); fill = `url(#${id})` }
    o.push(`<rect x="${f1(r.x)}" y="${f1(r.y)}" width="${f1(r.w)}" height="${f1(r.h)}" fill="${fill}"${op}/>`)
  })
  return [`<g id="Glitch-ueber-alles" data-name="Glitch über alles">`, ...(defs.length ? [`<defs>${defs.join("")}</defs>`] : []), ...o, `</g>`]
}
function cglFg(w, h, srcs) {
  const [c, x] = cglBuf("fg", w, h)
  for (const s of srcs) { x.globalAlpha = s.L.opacity; x.globalCompositeOperation = COMP[s.L.blend] || "source-over"; x.drawImage(s.gl, s.r[0], s.r[1], s.r[2], s.r[3], 0, 0, w, h); x.globalAlpha = 1; x.globalCompositeOperation = "source-over"; if (s.hud && s.hud.width) x.drawImage(s.hud, s.rh[0], s.rh[1], s.rh[2], s.rh[3], 0, 0, w, h) }
  return c
}
// Formumriss auf der Bühne → Anteil des Ausgabe-Rahmens
function cglLiveNorm() { const fr = $("#frame"), fx = fr.offsetLeft, fy = fr.offsetTop, fw = fr.offsetWidth || 1, fh = fr.offsetHeight || 1; return (u) => ({ x0: (u.x0 - fx) / fw, y0: (u.y0 - fy) / fh, x1: (u.x1 - fx) / fw, y1: (u.y1 - fy) / fh }) }
function cglCapture() { const b = cglNow(); return b ? { b, box: cglBox(b, vidLayers().map((o) => o.x), cglLiveNorm()) } : null }
// Live: Überlagerung über der ganzen Bühne, nur während eines Bursts. Die echten Ebenen treten so lange zurück (body.cgl-on),
// der Hintergrund (DOM) bleibt stehen – kein Rechteck, keine Doppelbilder.
const cglCv = document.createElement("canvas"); cglCv.id = "cglCv"; stage.insertBefore(cglCv, hudLayer.nextSibling)
let cglRaf = 0
function cglOff() { cglCv.style.display = "none"; document.body.classList.remove("cgl-on") }
function cglFrame() {
  cglRaf = 0
  const b = !VIDRUN && engine ? cglNow() : null
  const srcL = b ? vidLayers() : []
  if (!b || !srcL.length) return cglOff()
  const sw = stage.clientWidth, sh = stage.clientHeight
  if (sw < 4 || sh < 4) return cglOff()
  const k = Math.min(1.5, devicePixelRatio || 1, 2600 / sw), pw = Math.round(sw * k), ph = Math.round(sh * k)
  if (cglCv.width !== pw || cglCv.height !== ph) { cglCv.width = pw; cglCv.height = ph }
  const fr = $("#frame"), R = { x: fr.offsetLeft * k, y: fr.offsetTop * k, w: fr.offsetWidth * k, h: fr.offsetHeight * k }
  const srcs = srcL.map(({ x, L }) => { const g = x.eng.canvas, hd = x.eng.hudCanvas; return { L, gl: g, r: [0, 0, g.width, g.height], hud: hd, rh: [0, 0, hd ? hd.width : 0, hd ? hd.height : 0] } })
  const fg = cglFg(pw, ph, srcs), ctx = cglCv.getContext("2d")
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; ctx.clearRect(0, 0, pw, ph); ctx.drawImage(fg, 0, 0)
  cglDraw(ctx, pw, ph, b, { fg, bg: null, R, box: cglBox(b, srcL.map((o) => o.x), (u) => ({ x0: (u.x0 * k - R.x) / R.w, y0: (u.y0 * k - R.y) / R.h, x1: (u.x1 * k - R.x) / R.w, y1: (u.y1 * k - R.y) / R.h })) })
  cglCv.style.display = "block"; document.body.classList.add("cgl-on")
  cglRaf = requestAnimationFrame(cglFrame) // läuft nach den Ebenen: deren Bild ist in diesem Takt noch gültig
}
// Wächter: startet die Überlagerung aus einem Timer heraus (nicht aus einem Animations-Takt), damit sie hinter den Ebenen zeichnet
function cglWatch(now) { if (!cglRaf && (now || cglNow())) cglRaf = requestAnimationFrame(cglFrame) }
setInterval(() => cglWatch(), 50)

// ---------- 20c: Auflösung automatisch ----------
// Bricht die Bildrate ein (unter 42 fps für 2 s), rechnet die Bühne mit weniger Pixeln (bis 55 %);
// ist wieder Luft (über 56 fps für 5 s), geht sie in Stufen zurück. Kippt es direkt nach dem Hochstufen, bleibt die Stufe 60 s stehen.
let QL = 1, qLow = 0, qHigh = 0, qUpAt = 0, qUpBlock = 0, qQuiet = performance.now() + 4000
function autoQuality(f) {
  const now = performance.now()
  if (VIDRUN || document.hidden || now < qQuiet || !LE.some((x) => !x.eng.sleeping)) { qLow = qHigh = 0; return }
  if (f < 42) { qLow++; qHigh = 0 } else if (f > 56) { qHigh++; qLow = 0 } else qLow = qHigh = 0
  let q = QL
  if (qLow >= 4 && QL > 0.55) { q = Math.max(0.55, QL - 0.15); if (now - qUpAt < 12000) qUpBlock = now + 60000 }
  else if (qHigh >= 10 && QL < 1 && now > qUpBlock) { q = Math.min(1, QL + 0.1); qUpAt = now }
  if (q !== QL) { QL = +q.toFixed(2); qLow = qHigh = 0; qQuiet = now + 1500; LE.forEach((x) => x.eng.setQuality(QL)) }
}
// ---------- Statuszeile ----------
setInterval(() => {
  if (!engine) return
  autoQuality(engine.fps)
  const f = Math.round(engine.fps), live = LE.filter((x) => !x.eng.sleeping), sl = LE.length - live.length
  const n = live.reduce((a, x) => a + x.eng.count, 0).toLocaleString(LOC) + tx("ed.x.partikel") + (LE.length > 1 ? tx("ed.x.ebenen", { length: LE.length, v: sl ? tx("ed.x.pausiert", { n: sl }) : "" }) : "")
  const wl = webLoad()
  if (!engine.paused) $("#frameNo").textContent = String(engine.frame).padStart(4, "0")
  $("#lstats").innerHTML = `<span class="amp a${wl.lvl}" title="${WEB_TIP[wl.lvl]}"></span>${tx("ed.html.web_last_fps", { name: wl.name, f: f })}<br>${n}${QL < 1 ? `<br><span class="q" title="${tx("ed.html.bildrate_war_zu_niedrig")}">${tx("ed.html.aufloesung", { v: Math.round(QL * 100) })}</span>` : ""}`
  const cr = `Phasik ${RELEASE_LABEL}<br>${COPY}`; if ($("#stats")._c !== cr) { $("#stats").innerHTML = cr; $("#stats")._c = cr }
  placeStats()
}, 500)

// =====================================================================
// START · Link (#phs1.) > letzter Stand > Standard
// =====================================================================
document.body.classList.toggle("dark", theme === "dark")
// 21d: Fenster ohne Fokus (andere App vorn) → Bühne rechnet mit 30 statt 60 Bildern/s; jede Berührung weckt sofort
window.__phIdle = false
addEventListener("blur", () => (window.__phIdle = true))
;["focus", "pointerdown", "pointermove", "keydown", "wheel"].forEach((t) => addEventListener(t, () => (window.__phIdle = false), { passive: true, capture: true }))
;(async () => {
  let start = null, msg = null
  try { const s = localStorage.getItem(LS + "-svg"); if (s) { const o = JSON.parse(s); svgCache[o.name] = o.text } } catch (e) {}
  if (/^#phs[01]\./.test(location.hash)) { try { start = await decode(location.hash.slice(1)); msg = tx("ed.x.szene_aus_dem_link") } catch (e) {} }
  if (!start) { try { const s = localStorage.getItem(LS); if (s) start = JSON.parse(s) } catch (e) {} }
  const firstVisit = !start
  S = normalize(start || DEFAULT)
  if (firstVisit) { const L = START_LOOK; for (const k of ["form", "glow", "wind", "fur", "motion", "interaction"]) S[k] = deepMerge(clone(DEFAULT[k]), L.set[k] || {}); S.source = clone(L.set.source); S.background = deepMerge(clone(DEFAULT.background), L.set.background); curLook = L.id; renderLooks() }
  if (S.source.type === "svg" && !S.source.builtin) lastSvg = clone(S.source)
  reconcileEngines()
  apply(); ALL.setCamera(fitCam(innerWidth, innerHeight)); layout(); renderPanel(); renderStack(); commitHistory(); syncTransport()
  ALL.setShape({ radius: UIST.shapeRadius, hard: UIST.shapeHard, keep: UIST.shapeKeep }); setTool("rotate", true)
  refreshCustomShape()
  requestAnimationFrame(placeTool); document.fonts && document.fonts.ready.then(placeTool)
  if (missingLink) toast(tx("ed.x.verknuepfung_fehlt_links_neu", { missingLink: missingLink }))
  else if (msg) toast(msg)
  if (firstVisit) welcome(true)
})()
;(() => { const t0 = performance.now(); const tick = () => { if ((LE.length && LE[0].eng.frame > 1) || performance.now() - t0 > 12000) return window.PHASIK_MARK && PHASIK_MARK.ready(); requestAnimationFrame(tick) }; tick() })() // 24g: erstes Bild steht → Ladeanimation setzt sich
