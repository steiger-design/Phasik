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

export { hx2, toHex, lerpHex, bgStops, stopsAt }
