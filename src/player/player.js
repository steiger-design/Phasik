// Phasik – Player: spielt eine gebackene Szene ab (Framer-Komponente Phasik_04, später auch Website-Einbettung).
// Dieselbe Engine wie die Suite, dieselben Bühnen-Bausteine (src/stage/kit.js). Keine Editor-UI, keine Schriften:
// Text kommt schon als Pfade aus der Suite, eigene SVGs sind eingebettet.
//
// Szene (play: 1) – erzeugt von der Suite (bakeScene im Editor):
//   { play, app, name, aspect, camera: { zoom, x, y }, dark, bg, room, bgEl, floor, cglitch, windDir,
//     layers: [{ id, opacity, blend, hull, n: [Rechner, Tablet/Handy], flat }] }
import { createEngine } from "../engine/engine.js"
import { bgCss, roomPaint, bgElPaint, cglSchedule, cglDraw, cglBuf, COMP } from "../stage/kit.js"

const BLENDS = { normal: "normal", add: "plus-lighter", screen: "screen", multiply: "multiply", overlay: "overlay", soft: "soft-light", difference: "difference", exclusion: "exclusion" }
const exportZ = (a) => Math.max(6.2, 5.6 / a) // identisch zur Suite → gleicher Bildausschnitt wie der Ausgabe-Rahmen
const DENS_CAP = (small) => (small ? 60000 : 240000)
const isSmall = () => Math.min(innerWidth, innerHeight) < 700 || matchMedia("(pointer: coarse)").matches
const css = (el, o) => Object.assign(el.style, o)
const div = (parent, style) => { const d = document.createElement("div"); css(d, { position: "absolute", inset: "0", pointerEvents: "none", ...style }); parent.appendChild(d); return d }
const cv = (parent, style) => { const c = document.createElement("canvas"); css(c, { position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none", ...style }); parent.appendChild(c); return c }

// Hinweis-Texte (Sprache des Browsers)
const hintText = () => ((typeof navigator !== "undefined" && (navigator.language || "").toLowerCase().startsWith("de")) ? { drag: "Ziehen zum Drehen", both: "Berühren & ziehen" } : { drag: "Drag to turn", both: "Touch & drag" })

/**
 * @param {HTMLElement} host  Behälter (bekommt position:relative, overflow:hidden)
 * @param {object} scene      gebackene Szene (play: 1)
 * @param {object} opt        { intro, interactive, allowScroll, hint, background, canvas (Framer-Canvas: immer zeichnen, kein Intro) }
 */
export function createPlayer(host, scene, opt = {}) {
  opt = { intro: true, interactive: true, allowScroll: true, hint: true, background: true, canvas: false, ...opt }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
  const S = scene || {}
  const layersIn = Array.isArray(S.layers) ? S.layers : []
  css(host, { position: "relative", overflow: "hidden" })
  const root = div(host, { pointerEvents: "auto", touchAction: opt.interactive ? (opt.allowScroll ? "pan-y" : "none") : "auto", userSelect: "none", WebkitUserSelect: "none", WebkitTouchCallout: "none" })

  // ---------- Hintergrund · Raum · Element (wie in der Suite: ruhig, dreht nicht mit) ----------
  const bgOn = opt.background && S.bg && S.bg.enabled
  const bgDiv = div(root, { background: bgOn ? bgCss(S.bg) : "transparent" })
  const roomCv = S.room && S.room.on && opt.background ? cv(root, { mixBlendMode: BLENDS[S.room.blend] || "normal" }) : null
  const elCv = S.bgEl && S.bgEl.on && S.bgEl.svg && opt.background ? cv(root, { mixBlendMode: BLENDS[S.bgEl.blend] || "normal" }) : null
  let W = 0, H = 0
  function paintBack() {
    const dpr = Math.min(2, devicePixelRatio || 1), Wp = Math.round(W * dpr), Hp = Math.round(H * dpr)
    for (const [c, fn] of [[roomCv, (x) => roomPaint(x, W, H, S.room, Math.max(0.6, (H / 1080) * 1.6), S.room.color)], [elCv, (x) => bgElPaint(x, W, H, S.bgEl, paintBack)]]) {
      if (!c) continue
      if (c.width !== Wp || c.height !== Hp) { c.width = Wp; c.height = Hp }
      const x = c.getContext("2d"); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H); fn(x)
    }
  }

  // ---------- Bodenschatten (folgt dem Objekt, weich nachgeführt) ----------
  const F = S.floor || {}
  const shadow = F.shadow > 0.001 ? div(root, { inset: "auto", borderRadius: "50%", background: `radial-gradient(closest-side,${F.color || (S.dark ? "rgba(0,0,0,.85)" : "rgba(40,30,20,.42)")},transparent)`, opacity: "0" }) : null
  let shCur = null

  // ---------- Ebenen: eine Engine je Ebene, gestapelt (Mischmodus + Deckkraft per CSS) ----------
  const small = isSmall()
  const want = layersIn.map((L) => (L.n ? L.n[small ? 1 : 0] : small ? 12000 : 24000) || 12000)
  const tot = want.reduce((a, b) => a + b, 0), k = tot > DENS_CAP(small) ? DENS_CAP(small) / tot : 1
  const hudLayer = div(root, { zIndex: "3" })
  const L = []
  const onResize = (w, h) => ({ z: exportZ(w / h), zoom: (S.camera && S.camera.zoom) || 1, panX: ((S.camera && S.camera.x) || 0) * h, panY: ((S.camera && S.camera.y) || 0) * h })
  let state = null
  layersIn.forEach((lay, i) => {
    const wrap = div(root, { zIndex: "2", mixBlendMode: BLENDS[lay.blend] || "normal", opacity: String(lay.opacity ?? 1) })
    const flat = { ...lay.flat, ...(Array.isArray(opt.heroImgs) ? { hudHeroImgs: opt.heroImgs } : {}), intro: opt.intro && !opt.canvas && lay.flat.intro !== false, interactive: opt.interactive && lay.flat.interactive !== false, allowScroll: !!opt.allowScroll }
    let eng = null
    try {
      eng = createEngine(wrap, flat, { budget: Math.max(2000, Math.round((want[i] * k) / 100) * 100), share: 1, state, noIntro: opt.canvas, alwaysVisible: opt.canvas, onResize })
    } catch (e) { console.error("Phasik:", e); wrap.remove(); return }
    if (!state && eng.getState) state = eng.getState() // alle Ebenen teilen dieselbe Uhr
    eng.setTool && eng.setTool("rotate")
    eng.setHandles && eng.setHandles(false)
    hudLayer.appendChild(eng.hud)
    eng.canvas.style.touchAction = root.style.touchAction
    L.push({ lay, eng, wrap })
  })
  // Gesten: nur die oberste Ebene nimmt sie an und reicht sie an die anderen weiter (Drehen gilt für die ganze Szene)
  const top = L[L.length - 1]
  L.forEach((x) => { x.wrap.style.pointerEvents = x === top && opt.interactive ? "auto" : "none" })
  let feeding = null, touched = false
  if (top && opt.interactive) {
    const c = top.eng.canvas
    const px = (e) => ({ clientX: e.clientX, clientY: e.clientY, pointerType: e.pointerType, shiftKey: e.shiftKey, altKey: false, type: "feed", pointerId: undefined })
    c.addEventListener("pointerdown", (e) => { touched = true; hideHint(); if (L.length < 2) return; feeding = L.filter((o) => o !== top).map((o) => o.eng); feeding.forEach((o) => o.feed.down(px(e))) })
    c.addEventListener("pointermove", (e) => { if (feeding) feeding.forEach((o) => o.feed.move(px(e))) })
    const up = (e) => { if (!feeding) return; const f = feeding; feeding = null; f.forEach((o) => o.feed.up(px(e))) }
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up)
  }

  // ---------- Hinweis für Berührungs-Effekte ----------
  const af = top ? top.lay.flat : {}
  const touchFx = !!(af.glitchOn || af.scanOn || af.touchEmber || af.touchBolt || af.touchStorm)
  let hint = null
  if (opt.hint && opt.interactive && top) {
    const HINT = hintText(), txt = touchFx ? HINT.both : HINT.drag
    hint = div(root, { inset: "auto", left: "50%", bottom: "14px", transform: "translateX(-50%)", zIndex: "5", display: "flex", alignItems: "center", gap: "8px", padding: "7px 12px 7px 10px", borderRadius: "999px",
      font: "500 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace", letterSpacing: ".08em", textTransform: "uppercase", whiteSpace: "nowrap",
      color: S.dark ? "#ECE6DB" : "#1A1816", background: S.dark ? "rgba(26,24,22,.55)" : "rgba(236,230,219,.7)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
      opacity: "0", transition: "opacity .6s ease" })
    const dot = document.createElement("span")
    css(dot, { width: "8px", height: "8px", borderRadius: "50%", background: "#E8461E", boxShadow: "0 0 0 0 rgba(232,70,30,.6)", animation: reduce ? "none" : "phasikPulse 1.6s ease-out infinite" })
    hint.appendChild(dot); hint.appendChild(document.createTextNode(txt))
    if (!document.getElementById("phasik-kf")) { const st = document.createElement("style"); st.id = "phasik-kf"; st.textContent = "@keyframes phasikPulse{0%{box-shadow:0 0 0 0 rgba(232,70,30,.55)}100%{box-shadow:0 0 0 10px rgba(232,70,30,0)}}"; document.head.appendChild(st) }
    setTimeout(() => { if (hint && !touched) hint.style.opacity = "1" }, opt.canvas ? 0 : opt.intro && !reduce ? 1800 : 400)
  }
  function hideHint() { if (!hint || opt.canvas) return; hint.style.opacity = "0" }

  // ---------- Canvas-Glitch über alles (Bursts nach Zeitplan der Szenen-Uhr) ----------
  const cgl = S.cglitch && S.cglitch.on && !reduce ? cv(root, { zIndex: "4", display: "none" }) : null
  const clock = () => (L[0] ? L[0].eng.frame / 60 : 0)

  // ---------- Takt: Größe, Hülle, Schatten, Glitch ----------
  let raf = 0, alive = true, n = 0
  function objectBounds() {
    let B = null
    for (const x of L) { const b = x.eng.objBox && x.eng.objBox(); if (!b) continue; B = B ? { x0: Math.min(B.x0, b.x0), y0: Math.min(B.y0, b.y0), x1: Math.max(B.x1, b.x1), y1: Math.max(B.y1, b.y1) } : b }
    return B
  }
  function loop() {
    raf = 0; if (!alive) return
    const w = host.clientWidth, h = host.clientHeight
    if (w !== W || h !== H) { W = w; H = h; paintBack(); shCur = null }
    // Hülle: Ebene wird von der Form einer anderen begrenzt
    for (const x of L) { const hl = x.lay.hull, src = hl && hl.id !== x.lay.id ? L.find((o) => o.lay.id === hl.id) : null; x.eng.setHull && x.eng.setHull(src && src.eng.hullState ? src.eng.hullState() : null, src ? hl : null) }
    if (shadow && ++n % 3 === 0) placeShadow()
    if (cgl) drawCgl()
    raf = requestAnimationFrame(loop)
  }
  function placeShadow() {
    const B = objectBounds(); if (!B) return
    const bw = Math.max(24, B.x1 - B.x0), bh = Math.max(24, B.y1 - B.y0)
    const t = { cx: (B.x0 + B.x1) / 2, w: bw * 1.15 * (F.size ?? 1), bottom: B.y1 + Math.min(bw, bh) * (0.06 + 0.4 * (F.gap ?? 0.5)) }
    if (!shCur) shCur = { ...t }; else for (const q in t) shCur[q] += (t[q] - shCur[q]) * 0.18
    const c = shCur, sh = Math.max(6, c.w * (0.12 + 0.1 * (F.soft ?? 0.5)))
    css(shadow, { left: c.cx - c.w / 2 + "px", top: c.bottom - sh / 2 + "px", width: c.w + "px", height: sh + "px",
      opacity: ((S.dark ? 0.85 : 0.42) * (F.shadow ?? 0.85) / 0.85).toFixed(3), filter: `blur(${(2 + (F.soft ?? 0.5) * Math.min(40, c.w * 0.08)).toFixed(1)}px)` })
  }
  function drawCgl() {
    const b = cglSchedule(S.cglitch, clock())
    if (!b || !W || !H) { if (cgl.style.display !== "none") { cgl.style.display = "none"; L.forEach((x) => (x.wrap.style.visibility = "")); hudLayer.style.visibility = "" } return }
    const kk = Math.min(1.5, devicePixelRatio || 1, 2600 / W), pw = Math.round(W * kk), ph = Math.round(H * kk)
    if (cgl.width !== pw || cgl.height !== ph) { cgl.width = pw; cgl.height = ph }
    const [fg, fx] = cglBuf("pfg", pw, ph)
    for (const x of L) {
      fx.globalAlpha = x.lay.opacity ?? 1; fx.globalCompositeOperation = COMP[x.lay.blend] || "source-over"
      fx.drawImage(x.eng.canvas, 0, 0, pw, ph); fx.globalAlpha = 1; fx.globalCompositeOperation = "source-over"
      if (x.eng.hud && x.eng.hud.width) fx.drawImage(x.eng.hud, 0, 0, pw, ph)
    }
    const R = { x: 0, y: 0, w: pw, h: ph }, B = objectBounds()
    const box = B ? { x0: B.x0 / W, y0: B.y0 / H, x1: B.x1 / W, y1: B.y1 / H } : null
    const ctx = cgl.getContext("2d"); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, pw, ph); ctx.drawImage(fg, 0, 0)
    cglDraw(S.cglitch, S.windDir || 0, ctx, pw, ph, b, { fg, bg: null, R, box })
    cgl.style.display = "block"; L.forEach((x) => (x.wrap.style.visibility = "hidden")); hudLayer.style.visibility = "hidden"
  }
  raf = requestAnimationFrame(loop)

  return {
    get layers() { return L.length },
    destroy() {
      alive = false; if (raf) cancelAnimationFrame(raf)
      L.forEach((x) => { try { x.eng.destroy() } catch (e) {} })
      root.remove()
    },
  }
}
