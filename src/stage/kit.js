// Phasik – Bühnen-Bausteine: Hintergrund, Raum, Hintergrund-Element, Canvas-Glitch.
// Gemeinsam für Editor (Bühne, Standbild, Video) und den Framer-Player – beide zeichnen exakt dasselbe.
// Reine Zeichenfunktionen: kein Editor-Zustand, alles kommt über Parameter.
import { parseColor } from "../engine/engine.js"
import { hx2, toHex, bgStops, stopsAt, bgDrawStops } from "../engine/gradient.js"

function lum(hex) { const n = parseInt(hex.slice(1), 16); return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255 }
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0).toString(36) }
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
const COMP = { normal: "source-over", add: "lighter", screen: "screen", multiply: "multiply", overlay: "overlay", soft: "soft-light", difference: "difference", exclusion: "exclusion" }

// ---------- Raum ----------
function roomColor(r, b, dark) {
  if (r.color && r.color !== "auto") return r.color === "signal" ? "#E8461E" : r.color
  if (b.enabled) return lum(bgTone(b)) < 0.5 ? "#ECE6DB" : "#1A1816"
  return dark ? "#ECE6DB" : "#1A1816"
}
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
function roomPaint(ctx, W, H, r, k = 1, col = "#1A1816") {
  if (!r || !r.on) return
  const { L, T, fa } = roomPrims(W, H, r), base = (r.stroke ?? 1) * k, pc = parseColor(col), rgba = (a) => `rgba(${Math.round(pc.r * 255)},${Math.round(pc.g * 255)},${Math.round(pc.b * 255)},${a.toFixed(3)})`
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

// ---------- Hintergrund-Element ----------
const bgElCache = new Map()
function bgElInfo(svg, onReady) {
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
    img.decode().then(() => { info.img = img; info.ok = true; onReady && onReady() }).catch(() => {})
  } catch (e) {}
  bgElCache.set(key, info)
  return info
}
function bgElGeo(e, info, W, H) {
  const [, , vw, vh] = info.vb, sc = (H * (e.size ?? 0.6)) / Math.max(vw, vh)
  return { cx: (e.x ?? 0.5) * W, cy: (e.y ?? 0.5) * H, sc, w: vw * sc, h: vh * sc }
}
function bgElPaint(ctx, W, H, e, onReady) {
  if (!e || !e.on || !e.svg) return
  const info = bgElInfo(e.svg, onReady); if (!info || !info.img) return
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

// ---------- Canvas-Glitch ----------
const cglHash = (s, k) => { let x = Math.imul((s | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((k | 0) + 0x632be5ab, 0xc2b2ae35); x ^= x >>> 16; x = Math.imul(x, 0x7feb352d); x ^= x >>> 15; x = Math.imul(x, 0x846ca68b); x ^= x >>> 16; return (x >>> 0) / 4294967296 }
function cglRand(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
function cglSchedule(c, t) {
  if (!c || !c.on) return null
  const a = Math.max(1.5, +c.min || 5), b = Math.max(a + 0.5, +c.max || 10), L = (a + b) / 2, J = (b - a) / 4, k0 = Math.floor(t / L)
  for (let k = k0 + 1; k >= k0 - 1; k--) {
    if (k < 1) continue // gleich nach dem Start Ruhe
    const st = k * L + (cglHash(c.seed, k) - 0.5) * 2 * J, dur = 0.25 + 0.4 * cglHash(c.seed + 99, k)
    if (t >= st && t < st + dur) return { p: (t - st) / dur, seed: ((c.seed | 0) * 7919 + k) >>> 0 }
  }
  return null
}
const cglEnv = (p) => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, p))), 0.35)
function cglAxis(c, wd, R) {
  const d = c.dir || "wind"
  if (d === "h" || d === "v") return d
  if (d === "both") return R() < 0.5 ? "h" : "v"
  const a = (wd || 0) * Math.PI / 180
  return Math.abs(Math.cos(a)) >= Math.abs(Math.sin(a)) ? "h" : "v"
}
function cglEls(c, wd, R, b, box) {
  const env = cglEnv(b.p)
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
    const ax = cglAxis(c, wd, Rr), atForm = bx && Rr() < near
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
function cglDraw(c, wd, ctx, w, h, b, o) {
  const env = cglEnv(b.p)
  if (env < 0.02 || !o || !o.fg) return
  const { fg, bg, R } = o, str = c.strength ?? 0.6, amt = c.amount ?? 0.45, fine = c.fine ?? 0.6
  const step = Math.floor(b.p * 12), Rr = cglRand(b.seed * 31 + step)
  const A = cglTint("a", fg, w, h, c.colorA), B = cglTint("b", fg, w, h, c.colorB)
  const sgnW = (() => { const a = (wd || 0) * Math.PI / 180; return { h: Math.cos(a) >= 0 ? 1 : -1, v: Math.sin(a) >= 0 ? 1 : -1 } })()
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0)
  // Stelle frei machen: Hintergrund zurück bzw. durchsichtig
  const clear = (x, y, ww, hh) => { if (bg) ctx.drawImage(bg, x, y, ww, hh, x, y, ww, hh); else ctx.clearRect(x, y, ww, hh) }
  // 1) Streifen: fein geschnitten, springen entlang ihrer Achse, mit Farbsaum
  const rows = Math.round(24 + 120 * fine), nS = Math.round((3 + 22 * amt) * (0.6 + 0.8 * fine))
  for (let i = 0; i < nS; i++) {
    const ax = cglAxis(c, wd, Rr), span = ax === "h" ? R.h : R.w, len = ax === "h" ? R.w : R.h, g = span / rows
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
  for (const r of cglEls(c, wd, R, b, o.box)) cglPaintEl(ctx, r)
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

export { lum, stopsCss, hashStr, bgTone, bgCss, bgGeo, bgSvg, bgPaint, COMP, roomColor, roomPrims, ROOM_FONT, roomPaint, bgElInfo, bgElGeo, bgElPaint, cglHash, cglRand, cglSchedule, cglEnv, cglAxis, cglEls, cglBuf, cglTint, cglDraw, cglPaintEl }
