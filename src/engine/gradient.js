// Farben & Verläufe – gemeinsam genutzt von Engine und Editor
// Verlauf = Liste von Farbstopps {p 0…1, c}. Ohne Liste gelten Farbe 1 → Farbe 2 (ältere Presets, Looks)
const hx2 = (h) => { h = String(h || "#000").replace("#", ""); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); const n = parseInt(h.slice(0, 6), 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255] }
const toHex = (a) => "#" + a.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("").toUpperCase()
const lerpHex = (a, b, t) => { const x = hx2(a), y = hx2(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)) }
function bgStops(b) {
  const st = Array.isArray(b.stops) && b.stops.length >= 2 ? b.stops : [{ p: 0, c: b.color }, { p: 1, c: b.color2 }]
  return st.map((s) => ({ p: Math.min(1, Math.max(0, +s.p || 0)), c: s.c })).sort((x, y) => x.p - y.p)
}
function stopsAt(st, p) {
  if (p <= st[0].p) return st[0].c
  for (let i = 1; i < st.length; i++) if (p <= st[i].p) { const a = st[i - 1], b = st[i]; return lerpHex(a.c, b.c, (p - a.p) / Math.max(1e-4, b.p - a.p)) }
  return st[st.length - 1].c
}

// 30.11. (Arne): Weichheit – Übergänge ohne harte Kante an den Stopps. Bei soft > 0: Mischung in OKLab (kein Grauschleier
// zwischen kräftigen Farben) und sanft ein-/auslaufend (smootherstep). Wird zum Zeichnen in viele Zwischenstopps aufgelöst,
// damit CSS, SVG und Canvas exakt dasselbe zeigen. soft = 0 → unverändert (alte Szenen sehen aus wie bisher)
const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) }
const gam = (v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)
function toLab(h) {
  const [r, g, b] = hx2(h).map(lin)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]
}
function fromLab([L, A, B]) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3
  return toHex([4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(gam))
}
const smoother = (t) => t * t * t * (t * (t * 6 - 15) + 10)
function bgDrawStops(b) {
  const st = bgStops(b), soft = Math.min(1, Math.max(0, +b.soft || 0))
  if (soft < 0.001) return st
  const out = [{ p: st[0].p, c: st[0].c }], N = 16
  for (let i = 1; i < st.length; i++) {
    const a = st[i - 1], z = st[i], la = toLab(a.c), lz = toLab(z.c)
    for (let k = 1; k <= N; k++) {
      const t = k / N, e = t + (smoother(t) - t) * soft
      out.push({ p: a.p + (z.p - a.p) * t, c: k === N ? z.c : fromLab(la.map((v, j) => v + (lz[j] - v) * e)) })
    }
  }
  return out
}

export { hx2, toHex, lerpHex, bgStops, stopsAt, bgDrawStops }
