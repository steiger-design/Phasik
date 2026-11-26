
import * as THREE from "three"

// =====================================================================
// ENGINE · herausgelöst aus Phasik_03.tsx (ohne React/Framer)
// Später: eigenes Modul phasik-engine.js – Framer und Editor teilen denselben Kern.
// =====================================================================
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 366.97 383.01"><g fill="#fff">
<path d="M227.15,225.78c-16.64,0-31.69-3.27-45.18-9.81-13.5-6.54-24.34-16.15-32.52-28.83-1.57-2.43-2.84-5.03-4.11-7.64h-15.32c-16.48,0-28.1-16.15-22.88-31.78l27.81-83.11c.27-1.09.88-2.04,1.82-2.86.96-.82,2.12-1.23,3.48-1.23s2.52.35,3.47,1.02c.96.69,1.71,1.71,2.26,3.07l7.62,24.05c6.96-9.43,15.54-17.07,25.91-22.75,2.85-1.56,5.78-2.93,8.78-4.12,9.46-3.75,14.35-14.2,10.85-23.76-4.65-13.08-12.34-22.69-23.11-28.83-10.77-6.13-22.83-9.2-36.18-9.2s-25.35,3.21-35.97,9.61c-10.63,6.4-18.4,16.01-23.31,28.83L1.7,254.11c-3.07,8.4-1.8,17.02,2.37,23.83,2.44,5.25,7.74,8.96,13,11.14.55.23,1.12.42,1.69.6.73.24,1.47.46,2.23.65,2.01.54,4.01,1.07,5.77,2.17,6.36,3.96,9.36,11.68,9.91,19,.62,8.33.27,16.91-.75,25.07-.58,4.66-1.6,9.24-3.07,13.72-.39,1.19-.6,3.27-.4,4.43,1.43,8.49,16.89,4.28,11.23-5.51-2.79-4.83-3.42-9.96-3.22-15.45.43-11.47,3.2-35.93,21.49-52.42l-.55.15c1.81-2.26,3.26-4.85,4.24-7.7l12.91-37.86h85.96c21.15,0,39.9,13.61,46.45,33.72l4.62,14.19h55.73c5.46,0,10.37-1.29,14.73-3.88.53-.32.92-.77,1.42-1.11l-19.46-53.06h-40.85Z"/>
<path d="M178.55,283.84c-14.07,0-26.64,9.8-29.05,23.66-3.16,18.2,10.77,33.99,28.38,33.99h42.49c-1.43-4.99-2.43-10.16-2.43-15.61v-34.75l-2.37-7.28h-37.02Z"/>
<path d="M355.94,205.34c-7.37-12.53-17.79-22.28-31.29-29.23-13.49-6.95-29.36-10.43-47.63-10.43h-31.06l22.04,60.1h3.3c5.46,0,10.29,1.37,14.52,4.09,4.23,2.73,7.63,6.27,10.22,10.63s3.88,9.27,3.88,14.72-1.23,9.95-3.67,14.31c-2.15,3.83-5.18,6.85-8.8,9.31l4.5,12.28h.19v49.74c11.55-1.28,22.33-4.6,32.31-10,13.09-7.08,23.44-17.58,31.07-31.48,7.63-13.9,11.45-30.52,11.45-49.88,0-16.9-3.68-31.61-11.03-44.16h0Z"/>
<path d="M137.19,141.56c0,14.33,2.81,26.92,8.15,37.94h7.22c14.76,0,25.26-14.34,20.81-28.41l-19.77-62.43c-1.73,2.35-3.44,4.73-4.96,7.31-7.63,12.95-11.45,28.15-11.45,45.59h0Z"/>
<path d="M281.23,341.49h-7.44c-26.69,0-28.15,40.16-1.5,41.45.92.04,1.85.07,2.78.07h17.07v-30.76c0-6-4.91-10.76-10.92-10.75h0Z"/>
<path d="M254.92,114.29c5.25,0,9.91,1.32,13.99,3.94,4.07,2.63,7.35,6.05,9.85,10.25,2.11,3.55,3.31,7.48,3.64,11.78h54.13c5.33,0,9.67-4.3,9.68-9.63.01-3.88-.06-7.85-.36-9.63-1.54-9.27-4.6-18.29-9.37-26.41-7.09-12.08-17.14-21.48-30.15-28.18-13.01-6.7-28.31-10.05-45.91-10.05h0c-18.45,0-33.4,14.96-33.4,33.4v24.32l-.24-.64c-3.34.47-6.54,1.33-9.47,2.98-4.08,2.31-7.22,5.52-9.41,9.61-2.17,4.09-3.27,8.45-3.27,13.08,0,5.18,1.09,9.75,3.27,13.7,2.19,3.96,5.33,7.09,9.41,9.41,4.1,2.31,8.59,3.48,13.5,3.48h15.12l-18.85-51.4h27.84Z"/>
</g></svg>`

// ---------------------------------------------------------------------------
// Hilfen
// ---------------------------------------------------------------------------

function parseColor(str) {
    // Framer liefert Hex, rgb() oder rgba(). Über ein 2D-Canvas normalisieren.
    const ctx = document.createElement("canvas").getContext("2d")
    ctx.fillStyle = "#000"
    ctx.fillStyle = str || "#000"
    const s = ctx.fillStyle
    if (s[0] === "#") {
        const n = parseInt(s.slice(1), 16)
        return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: 1 }
    }
    const m = s.match(/[\d.]+/g) || ["0", "0", "0", "1"]
    return { r: +m[0] / 255, g: +m[1] / 255, b: +m[2] / 255, a: m[3] !== undefined ? +m[3] : 1 }
}

function easeCPU(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// ---------------------------------------------------------------------------
// Shader
// ---------------------------------------------------------------------------

// Gemeinsamer Kern für Punkte und Fell: Position, Intro, Glitch, Wind, Turbulenz, Umströmen.
// So sitzen die Haarwurzeln immer exakt auf den Partikeln.
const SH_HEAD = `
uniform float uGradOn, uGradMode;
// 16a: Malvolumen – 64³ Voxel als 8 × 8 Kacheln (512²), R = ausgedünnt, G = Größe, B = Fell-Länge (16b/16c)
uniform sampler2D tPaint, tPaint2; uniform float uPaintOn; uniform vec3 uPaintBox; uniform vec4 uPaintInv;
// 16c: Fell malen – tPaint3 = R Fell hier · G länger · B kürzer · A dicker; tPaint2.A = dünner; tPaint4 = Fellfarbe × Deckung (vormultipliziert)
uniform sampler2D tPaint3, tPaint4; uniform float uFurOnly;
// 17b: Relief – tPaint5 R = raus · G = rein (entlang der Oberflächen-Normale) · 17c: tPaint6 = Kämmrichtung × Gewicht (vormultipliziert)
uniform sampler2D tPaint5, tPaint6; uniform float uRelief, uComb;
// 16b: tPaint = R ausgedünnt · G größer · B kleiner · A Farbdeckung; tPaint2 = Farbe × Deckung (vormultipliziert)
vec4 paintAt(sampler2D tPaint, vec3 q) {
  vec3 qn = q / (2.0 * uPaintBox) + 0.5;
  vec3 ob = max(-qn, qn - 1.0); float ov = max(ob.x, max(ob.y, ob.z));
  if (ov > 0.03) return vec4(0.0); // 26a2: außerhalb des Malbereichs nichts (weicher Saum 3 %)
  vec3 u = clamp(qn, 0.0, 1.0) * 63.0;
  float z0 = floor(u.z), z1 = min(z0 + 1.0, 63.0), fz = u.z - z0;
  vec2 a0 = (vec2(mod(z0, 8.0), floor(z0 / 8.0)) * 64.0 + u.xy + 0.5) / 512.0, a1 = (vec2(mod(z1, 8.0), floor(z1 / 8.0)) * 64.0 + u.xy + 0.5) / 512.0;
  return mix(texture2D(tPaint, a0), texture2D(tPaint, a1), fz) * (1.0 - smoothstep(0.0, 0.03, ov));
}
uniform vec3 uGradDir;
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec4 aRand;
attribute float aCore;
attribute vec3 aNormal;
uniform float uIntroStyle; // Auftritt: 0 Wolke · 1 Wachsen · 2 Einwirbeln · 3 Scanlinie
uniform float uTime, uMorph, uExplode, uSize, uPt, uScale, uWind, uWindAngle, uGust, uCue, uCamZ, uGlitch, uRadius, uPass, uFade;
uniform float uTurb, uTurbSize, uCore, uFog, uFlow, uPoints;
uniform float uLiOn, uLiHard; uniform vec3 uLiDir; // 24a: Licht (raumfest)
uniform float uDensK; // 24c
uniform float uDust, uDustR, uGlit, uGlintN, uGlintLen, uGlintOn; // 24d/e · 24i: Staubhof (Menge, Weite) · Plättchen-Glitzer
varying vec3 vNrm, vLv; varying float vSpec; // 24d: Blickraum-Normale + Licht für Kugel/Plättchen
varying float vShade; // 24a: 1 = Lichtseite, 0 = Schattenseite
uniform float uWindShow; // 23a: 0 = Wind wirkt, aber nichts löst sich ab (nur Haare/Fell bewegen sich)
uniform float uStampZ[8]; // 23a: Tiefe der Glitch-Stempel am Objekt (w = 2)
uniform vec3 uHullR;
uniform mat4 uInvModel;
uniform vec3 uGlK; // Glitch-Variante: Riss-Stärke, Kanal-Versatz, Block-Anteil
uniform vec2 uGlDir; // Richtung: x = waagerechte Risse, y = senkrechte
uniform float uGlScan, uGlNoise, uGlShape; // 19d: Scanlines, Rauschen (Zusätze), Block-Form 0 Rechteck · 1 Kreis · 2 Dreieck
uniform float uGlStr, uGlQ, uWindTilt;
uniform float uSpark, uSparkLife, uSparkCool; // Funkenflug
uniform float uCopy, uSplit; // Farbkopien: 0 = Grundbild, 1/2 = Kopie in Ebene 1/3; uSplit 1 = Grundbild bleibt Tinte
uniform vec4 uStamps[8]; // xy, Stärke, w = 1: an der Bildebene (Welt), 0: am Objekt
uniform vec4 uLights[6]; // Leuchten-Stempel: Objekt-Koordinaten + Stärke
uniform float uLightR;
uniform vec4 uEmb[8]; // 25c: Glut-Punkte beim Berühren (Objekt-Koordinaten + Hitze)
uniform float uEmbR;
uniform vec2 uTouch;
uniform float uDefOn, uDefR, uPinchK;
uniform vec3 uDefC[6], uDefD[6];
uniform vec3 uPinchC, uPinchA;
uniform vec4 uVort[6];   // xyz = Ort (raumfest), w = Stärke
uniform vec4 uVortA[6];  // xyz = Achse, w = Radius
uniform float uVortT[6]; // 0 Wirbel · 1 Kraftpunkt · 2 Strömung
uniform float uVortL[6]; // halbe Länge des Schlauchs entlang der Achse (0 = unbegrenzt)
uniform sampler2D uSdf;
uniform vec3 uSdfMin, uSdfSize;
uniform float uSdfOn;
// Distanzfeld als 2D-Kachel-Atlas (48 Scheiben à 48², 8 × 6), dreifach-linear gelesen
vec2 sdfUV(float z, vec2 xy) { float tx = mod(z, 8.0), ty = floor(z / 8.0); return vec2((tx * 48.0 + xy.x + 0.5) / 384.0, (ty * 48.0 + xy.y + 0.5) / 288.0); }
float sdfAt(vec3 q) {
  vec3 g = clamp((q - uSdfMin) / uSdfSize, 0.0, 1.0) * 47.0;
  float z0 = floor(g.z), fz = g.z - z0, z1 = min(z0 + 1.0, 47.0);
  float a = texture2D(uSdf, sdfUV(z0, g.xy)).r, b = texture2D(uSdf, sdfUV(z1, g.xy)).r;
  return mix(a, b, fz) * 1.5 - 0.5;
}
// 16d: Form als Hülle – Distanzfeld einer anderen Ebene (gleiches Atlas-Format), in deren Objektraum gelesen
uniform sampler2D uHull; uniform vec3 uHullMin, uHullSize; uniform float uHullOn, uHullSoft, uHullGap; uniform mat4 uHullInv, uHullM;
float hullRaw(vec3 q) {
  vec3 g = clamp((q - uHullMin) / uHullSize, 0.0, 1.0) * 47.0;
  float z0 = floor(g.z), fz = g.z - z0, z1 = min(z0 + 1.0, 47.0);
  float a = texture2D(uHull, sdfUV(z0, g.xy)).r, b = texture2D(uHull, sdfUV(z1, g.xy)).r;
  return mix(a, b, fz) * 1.5 - 0.5;
}
// außerhalb des Feldes: Abstand zum Feld dazurechnen, damit weit draußen nichts als „drin“ gilt
float hullAt(vec3 q) { vec3 c = clamp(q, uHullMin, uHullMin + uHullSize); return hullRaw(c) + length(q - c); }
vec3 hullGrad(vec3 q) {
  vec3 h = uHullSize / 47.0;
  return normalize(vec3(hullRaw(q + vec3(h.x, 0.0, 0.0)) - hullRaw(q - vec3(h.x, 0.0, 0.0)), hullRaw(q + vec3(0.0, h.y, 0.0)) - hullRaw(q - vec3(0.0, h.y, 0.0)), hullRaw(q + vec3(0.0, 0.0, h.z)) - hullRaw(q - vec3(0.0, 0.0, h.z))) + vec3(1e-5));
}
vec3 sdfGrad(vec3 q) {
  vec3 h = uSdfSize / 47.0;
  return normalize(vec3(sdfAt(q + vec3(h.x, 0.0, 0.0)) - sdfAt(q - vec3(h.x, 0.0, 0.0)), sdfAt(q + vec3(0.0, h.y, 0.0)) - sdfAt(q - vec3(0.0, h.y, 0.0)), sdfAt(q + vec3(0.0, 0.0, h.z)) - sdfAt(q - vec3(0.0, 0.0, h.z))) + vec3(1e-5));
}
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// Turbulenz: drei Stromfunktionen (xy, yz, zx), analytisch rotiert → quellenfreies Wirbelfeld.
// Hängt nur von Ort und Engine-Uhr ab → Standbild, Einzelbild und SVG-Export sehen dasselbe.
vec3 swirl(vec3 p, float t) {
  vec3 v = vec3(0.0);
  float a1 = p.x * 1.1 + t * 0.31, b1 = p.y * 1.3 - t * 0.23;
  v.x += 1.3 * sin(a1) * cos(b1);  v.y -= 1.1 * cos(a1) * sin(b1);
  float a2 = p.y * 2.3 - t * 0.41, b2 = p.z * 2.1 + t * 0.37;
  v.y += 0.5 * 2.1 * sin(a2) * cos(b2);  v.z -= 0.5 * 2.3 * cos(a2) * sin(b2);
  float a3 = p.z * 1.7 + t * 0.19, b3 = p.x * 1.9 - t * 0.29;
  v.z += 0.6 * 1.9 * sin(a3) * cos(b3);  v.x -= 0.6 * 1.7 * cos(a3) * sin(b3);
  return v;
}
float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) * 0.5; }
// Kern ↔ Rand: c = 0 an der Oberfläche … 1 im Kern, < 0 = keine Angabe (Hülle)
float coreK(float c) {
  if (c < 0.0) return 1.0;
  // 11d: stärker gespreizt (vorher 0,18 Rest-Helligkeit, flache Kurve)
  float k = abs(uCore);
  return uCore >= 0.0 ? mix(1.0, 0.03 + 0.97 * pow(c, mix(0.6, 1.25, k)), k) : mix(1.0, 0.03 + 0.97 * pow(1.0 - c, mix(2.0, 3.6, k)), k);
}
// 17a: Verformer-Stapel – bis zu 6, der Reihe nach im Objektraum. A = Typ (1 Twist · 2 Bend · 3 Taper · 4 Wave · 5 Noise), Stärke, Achse (0 X · 1 Y · 2 Z), Frequenz · B.x = Tempo
uniform vec4 uDfA[6], uDfB[6]; uniform float uDfN;
// Achsen-Rahmen: x = Hauptachse, y = Richtung, in die gebogen/gewellt wird, z = dritte Achse (Tausch ist selbst-invers)
vec3 dfF(vec3 q, float ax) { return ax < 0.5 ? q : (ax < 1.5 ? q.yxz : q.zyx); }
vec3 deformAll(vec3 q) {
  for (int i = 0; i < 6; i++) {
    if (float(i) >= uDfN) break;
    vec4 A = uDfA[i]; float ty = A.x, amt = A.y, ax = A.z, fr = A.w, sp = uDfB[i].x;
    if (ty > 4.5) { // Noise: weiches Pseudo-Rauschen, mit Tempo fließend
      vec3 nq = q * fr + vec3(uTime * sp * 0.35, uTime * sp * 0.27, -uTime * sp * 0.31);
      q += (sin(nq.yzx * 1.7 + 1.3) * cos(nq.zxy * 2.3 - 0.4) + 0.5 * sin(nq * 3.1 + nq.yzx * 1.3)) * amt * 0.22;
      continue;
    }
    vec3 f = dfF(q, ax);
    float ext = max(0.05, ax < 0.5 ? uHullR.x : (ax < 1.5 ? uHullR.y : uHullR.z)), u = f.x / ext;
    float osc = sp > 0.0 ? sin(uTime * sp) : 1.0; // Twist/Bend/Taper pendeln mit Tempo
    if (ty < 1.5) { float an = amt * 3.14159 * u * osc, c = cos(an), sn = sin(an); f.yz = vec2(c * f.y - sn * f.z, sn * f.y + c * f.z); }
    else if (ty < 2.5) { float k = amt * 1.5 / ext * osc; if (abs(k) > 0.0001) { float r = 1.0 / k, th = f.x * k, rr = r - f.y; f.x = rr * sin(th); f.y = r - rr * cos(th); } }
    else if (ty < 3.5) { f.yz *= max(0.05, 1.0 + amt * u * osc); }
    else { f.y += amt * 0.3 * ext * sin(u * fr * 3.14159 + uTime * sp); }
    q = dfF(f, ax);
  }
  return q;
}
`
const SH_BODY = `
  float ti = ease(clamp((uMorph - aRand.x * 0.4) / 0.6, 0.0, 1.0));
  vec3 base = mix(aFrom, aTo, ti);
  // Formen: elastischer Griff + Pinch (Objektraum → bleibt beim Drehen an der Form)
  if (uDefOn > 0.5) {
    // bis zu 6 Beulen addieren sich (je eigener Griffpunkt, gemessen an der unverformten Form)
    vec3 b0 = base;
    for (int di = 0; di < 6; di++) { vec3 dr = b0 - uDefC[di]; base += uDefD[di] * exp(-dot(dr, dr) / (uDefR * uDefR) * 2.0); }
    // Pinch dehnt/staucht die Gegend um den Griff entlang einer Achse, gemessen von der Formmitte aus
    vec3 pr = base - uPinchC;
    float pw = exp(-dot(pr, pr) / (uDefR * uDefR * 1.7) * 2.0) * uPinchK;
    base += uPinchA * dot(base, uPinchA) * pw;
  }
  vec3 sw = vec3(sin(aRand.y * 40.0 + uTime * 0.9), cos(aRand.z * 40.0 + uTime * 0.7), sin(aRand.w * 40.0 + uTime * 0.8));
  base += sw * sin(ti * 3.14159) * 0.35;

  float ei = 0.0, aIntro = 1.0;
  float e1 = 1.0 - uExplode; // 0 → 1 = Aufbau
  if (uIntroStyle < 0.5) {
    // Wolke: Partikel fliegen aus allen Richtungen zusammen
    ei = smoothstep(aRand.x * 0.35, 0.65 + aRand.x * 0.35, uExplode);
    vec3 edir = normalize(base + (aRand.xyz - 0.5) * 0.4 + vec3(0.0001));
    base += (edir * (0.3 + aRand.y * 0.95) + sw * 0.3) * ei;
    aIntro = 1.0 - ei * 0.5;
  } else if (uIntroStyle < 1.5) {
    // Wachsen: steigen aus dem Boden auf, unten zuerst – die Form baut sich wie eine Pflanze
    float h = clamp((base.y + 1.1) / 2.2, 0.0, 1.0);
    float ti = smoothstep(h * 0.55 + aRand.x * 0.08, h * 0.55 + 0.42 + aRand.x * 0.08, e1);
    vec3 st = vec3(base.x * 0.3 + (aRand.y - 0.5) * 0.35, -1.3, base.z * 0.3 + (aRand.z - 0.5) * 0.35);
    float mid = ti * (1.0 - ti) * 4.0;
    base = mix(st, base, ti) + vec3(sin(aRand.w * 30.0 + uTime * 3.0), 0.0, cos(aRand.w * 30.0 + uTime * 2.3)) * 0.1 * mid;
    ei = 1.0 - ti; aIntro = smoothstep(0.0, 0.12, ti);
  } else if (uIntroStyle < 2.5) {
    // Einwirbeln: auf einer Spirale von außen hinein, wie in einen Strudel gesaugt
    float ti = smoothstep(aRand.x * 0.45, 0.55 + aRand.x * 0.45, e1);
    float an = (1.0 - ti) * (5.0 + aRand.y * 3.0), sc = 1.0 + (1.0 - ti) * (2.2 + aRand.z * 1.6);
    float cs = cos(an), sn = sin(an);
    base = vec3((cs * base.x - sn * base.z) * sc, base.y * (1.0 + (1.0 - ti) * 0.5), (sn * base.x + cs * base.z) * sc);
    ei = 1.0 - ti; aIntro = smoothstep(0.0, 0.25, ti);
  } else {
    // Scanlinie: eine Kante fährt von oben nach unten, dahinter erscheint die Form Zeile für Zeile
    float h = clamp((1.1 - base.y) / 2.2, 0.0, 1.0);
    float front = e1 * 1.12 - 0.04;
    float ti = smoothstep(h - 0.02, h, front);
    base.x += (1.0 - ti) * (aRand.y - 0.5) * 0.06;
    ei = 1.0 - ti; aIntro = ti * (1.0 + smoothstep(0.05, 0.0, front - h) * 0.8);
  }
  float alpha = aIntro * uFade;

  vec3 p = base;
  // 16a: Dichte malen – ausgedünnte Stellen blenden einen Teil der Partikel aus (gleichmäßig verteilt, kein Flackern)
  float pSize = 1.0; vec4 pCol = vec4(0.0);
  if (uPaintOn > 0.5) {
    vec4 pv = paintAt(tPaint, p); float dens = abs(uPaintInv.x - pv.r);
    alpha *= step(dens, fract(aRand.w * 7.31 + aRand.x * 3.17) * 0.998 + 0.001);
    pSize = (1.0 + pv.g * 2.0) * (1.0 - pv.b * 0.85); // 16b: Größe malen – bis 3 × größer bzw. auf 15 %
    if (pv.a > 0.004) pCol = vec4(clamp(paintAt(tPaint2, p).rgb / pv.a, 0.0, 1.0), pv.a); // 16b: Farbe malen
  }
  vec3 pPaint = p; // 16c: Ruhelage für Fell malen
  // 17b: Relief malen – Form aufblasen/eindrücken entlang der Normale (aus dem Distanzfeld), vor den Verformern
  if (uPaintOn > 0.5 && uRelief > 0.5) {
    vec4 rv = paintAt(tPaint5, p); float rd = rv.r - rv.g;
    if (abs(rd) > 0.002) { vec3 rn = uSdfOn > 0.5 ? sdfGrad(p) : normalize(p + vec3(0.0001)); base += rn * rd * 0.3 * (uHullR.x + uHullR.y + uHullR.z) / 3.0; }
  }
  if (uDfN > 0.5) base = deformAll(base); // 17a: Verformer – Farben, Malstand, Stempel bleiben an der unverformten Form (p)
  // 13b: Partikel-Verlauf – Wert 0…1 je Partikel. Achse objektfest (dreht mit) · Achse raumfest (bleibt stehen) · Kern ↔ Rand. −1 = aus
  float gradT = -1.0;
  if (uGradOn > 0.5) {
    if (uGradMode < 1.5) {
      vec3 gq = uGradMode < 0.5 ? p : (modelMatrix * vec4(p, 1.0)).xyz;
      float ext = max(0.05, dot(abs(uGradDir), uHullR));
      gradT = clamp(dot(gq, uGradDir) / (2.0 * ext) + 0.5, 0.0, 1.0);
    } else if (uGradMode < 2.5) gradT = aCore >= 0.0 ? clamp(1.0 - aCore, 0.0, 1.0) : clamp(length(p / uHullR), 0.0, 1.0);
    else { vec3 nn = normalize(aNormal + vec3(0.0001)); gradT = smoothstep(0.2, 0.85, 1.0 - abs(nn.z)); } // 15d: Front ↔ Flanke – Vorder-/Rückseite erste Farbe, Seitenwände letzte
  }
  float g = uGlitch * smoothstep(uRadius, uRadius * 0.2, distance(p.xy, uTouch));
  vec2 pw2 = (modelMatrix * vec4(p, 1.0)).xy; // Bildebene: Glitch-Stempel bleiben stehen, die Form dreht darunter
  for (int si = 0; si < 8; si++) {
    // w 1 = Bildebene (bleibt stehen) · 2 = am Objekt in 3D (dreht mit, 23a) · 0 = alt: Objekt-xy
    float sd = uStamps[si].w > 1.5 ? distance(p, vec3(uStamps[si].xy, uStampZ[si])) : distance(uStamps[si].w > 0.5 ? pw2 : p.xy, uStamps[si].xy);
    g = max(g, uStamps[si].z * smoothstep(uRadius, uRadius * 0.2, sd));
  }
  // Leuchten-Stempel: kleben an der Form und wandern beim Drehen mit
  float lit = 0.0;
  for (int li = 0; li < 6; li++) { if (uLights[li].w > 0.0) lit = max(lit, uLights[li].w * smoothstep(uLightR, uLightR * 0.15, distance(p, uLights[li].xyz))); }
  float emb = 0.0; // 25c: Glut
  for (int ei = 0; ei < 8; ei++) { if (uEmb[ei].w > 0.0) emb = max(emb, uEmb[ei].w * smoothstep(uEmbR, uEmbR * 0.1, distance(p, uEmb[ei].xyz))); }
  g = min(1.6, g * uGlStr);
  float tick = floor(uTime * 12.0);
  // 19d: Zusätze – Scanlines (Zeilen fallen aus und versetzen sich) und digitales Rauschen (springende, flackernde Punkte)
  if (g > 0.001) {
    if (uGlScan > 0.0) { float sl = step(0.5, fract(pw2.y * 26.0 - uTime * 0.6)); alpha *= 1.0 - sl * min(1.0, g) * uGlScan * 0.85; base.x += (sl - 0.5) * 0.03 * g * uGlScan; }
    if (uGlNoise > 0.0) { float nz = h(vec2(aRand.x * 91.0 + tick, aRand.y * 37.0)); base += (vec3(h(vec2(nz, 1.3)), h(vec2(nz, 2.7)), h(vec2(nz, 4.1))) - 0.5) * 0.09 * g * uGlNoise; alpha *= mix(1.0, step(0.25, nz), min(1.0, g) * uGlNoise); }
  }
  // Risse: Bänder reißen aus – waagerecht (Zeilen verschieben sich seitlich) und/oder senkrecht (Spalten nach oben/unten)
  float band = floor(p.y * 14.0 + h(vec2(tick, 1.0)) * 3.0), rb = h(vec2(band, tick));
  base.x += step(0.55, rb) * (rb - 0.775) * 1.5 * g * uGlK.x * uGlDir.x;
  float bandV = floor(p.x * 14.0 + h(vec2(tick, 2.0)) * 3.0), rbv = h(vec2(bandV, tick + 7.0));
  base.y += step(0.55, rbv) * (rbv - 0.775) * 1.5 * g * uGlK.x * uGlDir.y;
  vec2 blk = floor(p.xy * 5.0);
  float rz = h(blk + tick * 0.37);
  float gdir = h(blk + 3.1) > 0.5 ? 1.0 : -1.0;
  // 19d: Blöcke als Formen – nur Partikel innerhalb von Kreis bzw. Dreieck je Zelle springen
  vec2 glb = fract(p.xy * 5.0) - 0.5;
  float shp = uGlShape < 0.5 ? 1.0 : (uGlShape < 1.5 ? step(length(glb), 0.42) : step(-0.4, glb.y) * step(abs(glb.x), (0.42 - glb.y) * 0.6));
  base.z += step(0.6, rz) * (rz - 0.6) * 4.0 * g * gdir * mix(0.6, 1.4, uGlK.z) * shp;
  float snapOn = step(mix(0.85, 0.35, uGlK.z), h(blk * 1.7 + tick)) * shp;
  base = mix(base, floor(base * uGlQ) / uGlQ, snapOn * min(1.0, g));
  // drei Farbebenen: Kanal 0 / Tinte / Kanal 2 gegeneinander versetzt – in Richtung der Risse
  float ch = floor(aRand.y * 3.0);
  vec2 cdir = normalize(uGlDir + vec2(0.0001));
  // Live: Grundbild in Tinte, dazu zwei versetzte Kopien (RGB-Split, volle Dichte je Farbe). Auslesung/Export: Aufteilung wie bisher
  float chv = uCopy < 0.5 ? (uSplit > 0.5 ? 1.0 : ch) : (uCopy < 1.5 ? 0.0 : 2.0);
  base += vec3((chv - 1.0) * 0.06 * uGlK.y * cdir.x, (chv - 1.0) * 0.06 * uGlK.y * cdir.y, (chv - 1.0) * 0.14) * g;

  vec4 wp = modelMatrix * vec4(base, 1.0);
  vec3 wd = vec3(cos(uWindAngle) * cos(uWindTilt), sin(uWindAngle) * cos(uWindTilt), sin(uWindTilt));
  vec3 perp = normalize(vec3(-sin(uWindAngle), cos(uWindAngle), 0.0));
  vec3 nW = normalize(mat3(modelMatrix) * aNormal + vec3(0.0001));
  float side = smoothstep(-0.5, 1.0, dot(wp.xyz, wd) / 1.2 + (aRand.z - 0.5) * 0.5);
  // Umströmen: Ablösung an der Windseite und an den Kanten statt nur im Windschatten
  float facing = -dot(nW, wd), edgeW = 1.0 - abs(dot(nW, wd));
  side = mix(side, smoothstep(0.1, 0.9, max(facing, edgeW * 0.85) + (aRand.z - 0.5) * 0.5), uFlow);
  float share = side * (0.12 + 0.55 * uWind) * (1.0 + uFlow * 0.9) * uWindShow;
  float windy = step(aRand.w, share) * step(0.001, uWind) * (1.0 - ei);
  float ph = fract(uTime * (0.07 + 0.13 * aRand.y) * (0.6 + uWind) + aRand.z * 7.0);
  float travel = ph * ph * 2.8 + ph * 0.5;
  vec3 drift = wd * travel * (0.6 + uWind)
             + perp * sin(ph * 6.0 + aRand.x * 20.0) * (0.06 + 0.3 * uGust) * ph * 2.0
             + vec3(0.0, 0.0, sin(ph * 4.0 + aRand.z * 10.0) * 0.35 * uGust);
  wp.xyz += drift * windy;
  if (uFlow > 0.0 && windy > 0.5) {
    // … und gleiten an der echten Oberfläche um die Form herum (Distanzfeld), statt durch sie hindurch
    vec3 q = (uInvModel * wp).xyz;
    if (uSdfOn > 0.5) {
      float d = sdfAt(q), mg = 0.05 + uFlow * 0.1;
      if (d < mg) { q += sdfGrad(q) * (mg - d) * uFlow; wp = modelMatrix * vec4(q, 1.0); }
    } else {
      float e = length(q / uHullR);
      if (e < 1.0) { q = mix(q, q / max(e, 0.05), uFlow); wp = modelMatrix * vec4(q, 1.0); }
    }
  }
  // Wirbelpunkte (raumfest): drehen bzw. drücken abgelöste Partikel, Wirkung wächst mit der Flugstrecke
  if (windy > 0.5) {
    for (int vi = 0; vi < 6; vi++) {
      vec4 vt = uVort[vi];
      if (vt.w == 0.0) continue;
      // Kraftfeld im Raum: Ort xyz, Achse, Wirkung als Schlauch um die Achse (Radius quer, Länge längs)
      vec3 vax = uVortA[vi].xyz;
      vec3 rel = wp.xyz - vt.xyz;
      float hh = dot(rel, vax);
      vec3 rad = rel - vax * hh;
      float fall = exp(-dot(rad, rad) / (uVortA[vi].w * uVortA[vi].w));
      if (uVortL[vi] > 0.0) fall *= exp(-(hh * hh) / (uVortL[vi] * uVortL[vi]));
      float amt = vt.w * fall * ph;
      if (uVortT[vi] < 0.5) { float an = amt * 4.0; wp.xyz = vt.xyz + vax * hh + rad * cos(an) + cross(vax, rad) * sin(an); } // Wirbel: dreht um die Achse
      else if (uVortT[vi] < 1.5) wp.xyz = vt.xyz + vax * hh + rad * max(0.05, 1.0 + amt * 1.6); // Kraftpunkt: drückt von der Achse weg bzw. zieht hin
      else wp.xyz += vax * amt * 2.4; // Strömung: schiebt entlang der Achse
    }
  }
  float tw = uTurb * step(0.001, uWind);
  if (tw > 0.0) {
    float fq = mix(3.2, 0.55, uTurbSize);
    vec3 sv = swirl(wp.xyz * fq, uTime * (0.45 + 0.9 * uTurb));
    wp.xyz += sv * tw * (windy * ph * (0.22 + 0.4 * uTurbSize) + (1.0 - windy) * 0.016 * (0.4 + uWind));
  }
  alpha *= mix(1.0, smoothstep(0.0, 0.08, ph) * (1.0 - ph), windy);
  float gustWave = sin(uTime * 0.7 + dot(wp.xyz, wd) * 1.5) * 0.5 + 0.5;
  wp.xyz += perp * sin(uTime * 2.3 + aRand.x * 30.0 + dot(wp.xyz, wd) * 3.0) * 0.014 * uWind * uGust * (0.4 + gustWave);
  // 16d: Form als Hülle – Maske: außerhalb unsichtbar (weicher Rand) · Grenze: draußen wird an die Innenwand gelegt (staut sich, gleitet entlang)
  if (uHullOn > 0.5) {
    vec3 hq = (uHullInv * wp).xyz;
    float hd = hullAt(hq);
    if (uHullOn < 1.5) alpha *= 1.0 - smoothstep(-uHullSoft, 0.004 + uHullSoft * 0.25, hd);
    else if (hd > -uHullGap) {
      vec3 qq = clamp(hq, uHullMin, uHullMin + uHullSize);
      for (int it = 0; it < 3; it++) { float dd = hullRaw(qq); if (dd > -uHullGap) qq -= hullGrad(qq) * (dd + uHullGap); }
      wp = uHullM * vec4(qq, 1.0);
    }
  }
#ifndef PH_FUR
  // 24d: Staubhof – ein kleiner Anteil schwebt locker um die Form, nach außen dünner, treibt langsam
  if (uDust > 0.0 && windy < 0.5) {
    float dsel = fract(aRand.x * 113.17 + aRand.y * 7.31);
    if (dsel < uDust * 0.3) {
      float dt = pow(fract(aRand.y * 53.7 + aRand.x * 3.1), 3.2); // 24e: enger an der Form, weniger Ausreißer
      vec3 dr = normalize(nW + (vec3(fract(aRand.x * 17.3), fract(aRand.y * 31.1), fract(aRand.w * 7.7)) - 0.5) * 1.6);
      wp.xyz += dr * (0.03 + dt * 1.15) * mix(0.25, 1.6, uDustR) + vec3(sin(uTime * 0.31 + aRand.x * 20.0), cos(uTime * 0.23 + aRand.y * 20.0), sin(uTime * 0.27 + aRand.w * 20.0)) * 0.025;
      alpha *= mix(0.9, 0.22, dt);
    }
  }
#endif
`
const VERT = SH_HEAD + `
varying float vAlpha;
varying float vLit, vEmb;
varying float vBright;
varying float vChan;
varying float vG;
varying float vFog;
varying float vRot;
uniform float uSpin, uFollow, uSizeMul, uAxisAng;
uniform float uGlowPass, uGlowBase;
varying float vSparkC;
varying float vGradT;
varying float vSparkT;
uniform float uSparkGradOn;
varying vec4 vPaintC;
void main() {
` + SH_BODY + `
  vGradT = gradT;
  vPaintC = pCol;
  alpha *= uPoints * uDensK; // 24c: mehr Punkte → jeder etwas leiser, sonst wird dichte Fläche einfach weiß und das Licht verschwindet
  if (uCopy > 0.5) alpha *= smoothstep(0.03, 0.2, g); // Kopien nur, wo es glitcht
  // Partikelform-Drehung: leicht zufällig … ganz zufällig, oder entlang der Windrichtung
  float rj = aRand.x * 2.0 - 1.0;
  vRot = mix(rj * 3.14159 * uSpin, (uFollow > 1.5 ? uAxisAng : uWindAngle) + rj * 0.35 * uSpin, min(uFollow, 1.0)); // 15a: 2 = entlang einer Objektachse
  float loose = max(windy, ei);
  if (uPass > 1.5) alpha *= loose;
  else if (uPass > 0.5) alpha *= 1.0 - loose;
  // Funkenflug: abgelöste Partikel glühen auf und verglimmen auf dem Weg. Im Glow-Pass leuchten sie kräftig – bei Glow aus nur sie.
  float spark = windy * uSpark * pow(1.0 - ph, mix(2.6, 0.35, uSparkLife)) * smoothstep(0.0, 0.06, ph);
  vSparkC = clamp(spark * 2.2, 0.0, 1.0) * mix(1.0, 1.0 - ph, uSparkCool);
  vSparkT = uSparkGradOn > 0.5 ? clamp(ph * 1.25, 0.0, 1.0) : -1.0; // 13d: Glut-Verlauf entlang der Flugbahn
  float gp = step(0.5, uGlowPass);
  alpha *= mix(1.0 + spark * 0.9, uGlowBase + spark * 6.0, gp);

  vec4 mv = viewMatrix * wp;
  float rel = clamp((uCamZ + mv.z) / 1.2, -1.0, 1.0);
  float f = rel * 0.5 + 0.5;
  float sizeK = mix(1.0, 0.3 + 1.25 * f, uCue); // 11d: vorher 0,5 + 0,95 f
  sizeK *= 1.0 + spark * mix(0.3, 1.4, gp);
  sizeK *= pSize;
  vBright = mix(1.0, 0.05 + 0.95 * pow(f, 1.35), uCue) * coreK(aCore) * (1.0 + lit * 1.0 + emb * 1.2);
  vFog = uFog * pow(1.0 - f, 1.2);
  vLit = lit; vEmb = emb;

  vShade = uLiOn > 0.5 ? smoothstep(0.5 - mix(0.48, 0.03, uLiHard), 0.5 + mix(0.48, 0.03, uLiHard), dot(nW, uLiDir) * 0.5 + 0.5) : 1.0; // 24a
  vec3 nTilt = normalize(nW + (vec3(fract(aRand.x * 71.3), fract(aRand.y * 43.7), fract(aRand.w * 19.1)) - 0.5) * uGlit * 1.3); // 24e: Verkippung je Plättchen
  vNrm = normalize(mat3(viewMatrix) * nTilt); vLv = normalize(mat3(viewMatrix) * uLiDir); // 24d
  vSpec = pow(max(dot(reflect(-vLv, vNrm), vec3(0.0, 0.0, 1.0)), 0.0), mix(26.0, 60.0, uGlit)) * (1.0 + uGlit * 2.5);
  vChan = chv; vG = g; vAlpha = alpha;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = alpha < 0.002 ? 0.0 : max(1.0, uPt * uSize * uSizeMul * uScale / -mv.z * sizeK * (1.0 + g * 0.6));
}
`

// ---------------------------------------------------------------------------
// Fell / Gras / Haar: ein verjüngtes Band je Partikel (aus Labor 06c), Wurzel = Partikel
// readback = true → gleiche Rechnung, schreibt aber jeden Kurvenpunkt in eine Textur (SVG-Export)
// ---------------------------------------------------------------------------
const FUR_SEG = 12
function furVert(readback) {
  return "#define PH_FUR\n" + SH_HEAD + `
attribute float aEnd;
attribute float aSide;
${readback ? "attribute float aHid;\nuniform float uOut, uTexW, uTexH;\nvarying vec4 vOut;" : ""}
uniform float uLen, uVar, uMode, uLagAmt, uBrush, uRootA, uDens, uWave, uWaber, uThick, uDpr, uGrow, uOutl, uTufts, uTaper;
uniform vec2 uRes;
uniform mat4 uLagM;
varying float vA;
varying float vB;
varying float vS;
varying float vW;
varying float vFogF;
varying float vT;
varying float vPh;
varying float vGT;
uniform float uCatch;
varying vec4 vFurC;
vec3 R0; vec3 D; vec3 P1; vec3 P2; vec3 BEND; float L; float PH;
vec3 curve(float t) {
  vec3 c = R0 + D * L * t + BEND * L * t * t;
  float w = sin(t * 9.0 - uTime * 2.4 + PH) * uWave * L * 0.16 * t;
  float w2 = cos(t * 7.0 - uTime * 1.9 + PH * 1.7) * uWave * L * 0.1 * t;
  vec3 swy = (P1 * sin(uTime * 0.85 + PH) + P2 * cos(uTime * 0.63 + PH * 2.3)) * uWaber * L * 0.45 * t * t;
  float curl = sin(t * 3.1 + uTime * 0.7 + PH) * uWaber * L * 0.12 * t;
  return c + P1 * (w + curl) + P2 * w2 + swy;
}
void main() {
` + SH_BODY + `
  // Wuchsrichtung: Fell = Oberflächen-Richtung (außen/innen gemischt), Gras = nach oben, Haar = hängend
  vec3 dir;
  if (uMode < 0.5) {
    float inward = step((uGrow + 1.0) * 0.5, fract(aRand.x * 57.31 + aRand.w * 11.17));
    vec3 n = normalize(aNormal + (aRand.xyz - 0.5) * 0.45 + vec3(0.0001));
    dir = normalize(mat3(modelMatrix) * n) * (1.0 - 2.0 * inward);
  } else if (uMode < 1.5) {
    dir = normalize(vec3((aRand.x - 0.5) * 0.35, 1.0, (aRand.z - 0.5) * 0.35));
  } else {
    dir = normalize(vec3((aRand.x - 0.5) * 0.25, -1.0, (aRand.z - 0.5) * 0.25));
  }
  // 17c: Kämmen – gemalte Strichrichtung (Objektraum) legt die Haare flach in diese Richtung, leicht vom Körper weg
  if (uPaintOn > 0.5 && uComb > 0.5) {
    vec4 cv = paintAt(tPaint6, pPaint);
    if (cv.a > 0.004) {
      vec3 cd = mat3(modelMatrix) * (clamp(cv.rgb / cv.a, 0.0, 1.0) * 2.0 - 1.0);
      vec3 ct = cd - dir * dot(cd, dir); float cl = length(ct);
      if (cl > 0.01) dir = normalize(mix(dir, normalize(ct / cl + dir * 0.22), clamp(cv.a * 1.15, 0.0, 0.94)));
    }
  }
  // losgerissene Haare taumeln
  dir = normalize(mix(dir, normalize(dir + wd * 1.5 + sw * 0.8), windy * ph));
  // Länge: Varianz, Ausreißer (einzelne sehr lange Haare), Büschel (Längen in Flecken, objektfest)
  float lv = 1.0 - uVar + uVar * aRand.w * 1.6;
  float outl = step(1.0 - uOutl * 0.12, fract(aRand.y * 37.13 + aRand.x * 5.31));
  lv *= 1.0 + outl * (1.8 + 2.0 * fract(aRand.z * 19.7));
  float tf = clamp((sin(aTo.x * 3.7 + 1.3) * sin(aTo.y * 3.1 + 0.4) + 0.6 * sin(aTo.z * 4.3 + aTo.x * 1.7 + 2.2)) * 0.6 + 0.5, 0.0, 1.0);
  lv *= mix(1.0, 0.12 + 1.75 * tf * tf, uTufts);
  L = uLen * lv * 0.6;
  // 16c: Fell malen – Länge (länger · kürzer bis 0 · nur wo gemalt), Dicke, Farbe
  float fLen = 1.0, fThk = 1.0; vFurC = vec4(0.0);
  if (uPaintOn > 0.5) {
    vec4 f3 = paintAt(tPaint3, pPaint), f2 = paintAt(tPaint2, pPaint), f4 = paintAt(tPaint4, pPaint);
    fLen = (1.0 + f3.g * 2.0) * (1.0 - f3.b) * (uFurOnly > 0.5 ? smoothstep(0.02, 0.6, f3.r) : 1.0);
    fThk = (1.0 + f3.a * 2.0) * (1.0 - f2.a * 0.85);
    if (f4.a > 0.004) vFurC = vec4(clamp(f4.rgb / f4.a, 0.0, 1.0), f4.a);
  } else if (uFurOnly > 0.5) fLen = 0.0;
  L *= fLen;
  R0 = wp.xyz; D = dir; PH = aRand.y * 6.2832 + aRand.z * 3.0;
  vec3 up = abs(dir.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
  P1 = normalize(cross(dir, up)); P2 = cross(dir, P1);

  vec3 bend = vec3(0.0);
  float swy2 = sin(uTime * 1.6 + dot(wp.xyz, wd) * 2.5 + aRand.y * 6.28) * 0.5 + 0.5;
  bend += wd * uWind * (0.3 + 0.55 * swy2) * (1.0 - windy) * (1.0 + uFlow * 0.6 * (edgeW - 0.5)) * (1.0 + uCatch * 2.2);
  // 17c: Windfang – Haare flattern im Wind (eigene Phase je Haar)
  bend += (P1 * sin(uTime * 6.3 + PH * 3.0) + P2 * cos(uTime * 4.7 + PH * 2.0) * 0.6) * uCatch * uWind * 0.45 * (0.5 + swy2);
  // 23a: Kraftfelder kämmen die Haare – Wirbel legt sie im Kreis, Kraftpunkt drückt/zieht, Strömung schiebt entlang der Achse
  for (int vi = 0; vi < 6; vi++) {
    vec4 vt = uVort[vi];
    if (vt.w == 0.0) continue;
    vec3 vax = uVortA[vi].xyz, rel = R0 - vt.xyz;
    float hh = dot(rel, vax); vec3 rad = rel - vax * hh;
    float fall = exp(-dot(rad, rad) / (uVortA[vi].w * uVortA[vi].w));
    if (uVortL[vi] > 0.0) fall *= exp(-(hh * hh) / (uVortL[vi] * uVortL[vi]));
    vec3 fd = uVortT[vi] < 0.5 ? normalize(cross(vax, rad) + vec3(0.0001)) : (uVortT[vi] < 1.5 ? normalize(rad + vec3(0.0001)) : vax);
    bend += fd * vt.w * fall * 1.5 * (0.8 + 0.2 * swy2) * (1.0 + uCatch);
  }
  vec3 lag = (uLagM * vec4(base, 1.0)).xyz - (modelMatrix * vec4(base, 1.0)).xyz;
  bend += lag * uLagAmt * 2.4 / max(L, 0.05);
  vec2 dd = base.xy - uTouch;
  float fo = smoothstep(uRadius, 0.0, length(dd)) * uBrush;
  bend += normalize(mat3(modelMatrix) * vec3(dd + vec2(0.0001), 0.3)) * 1.6 * fo;
  bend -= dir * dot(bend, dir);
  float bl = length(bend);
  float bmax = 1.6 + uCatch * 0.9;
  if (bl > bmax) bend *= bmax / bl;
  BEND = bend;

  float hid = step(uDens, fract(aRand.y * 91.7 + aRand.z * 13.3) - 0.0001);
  hid = max(hid, step(fLen, 0.03)); // 16c: weggemalt bzw. nicht hingemalt = kein Haar
${readback ? "" : "  if (hid > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }"}
  float t = aEnd;
  vec3 p0 = curve(t);
  float tn = t < 0.999 ? t + 0.02 : t - 0.02;
  vec3 p1 = curve(tn);
  mat4 vp = projectionMatrix * viewMatrix;
  vec4 c0 = vp * vec4(p0, 1.0);
  vec4 c1 = vp * vec4(p1, 1.0);
  vec2 sd = (c1.xy / c1.w - c0.xy / c0.w) * uRes;
  if (t >= 0.999) sd = -sd;
  vec2 nn = length(sd) > 0.0001 ? normalize(vec2(-sd.y, sd.x)) : vec2(1.0, 0.0);
  // Dicke im Weltmaß (wie die Partikel): wächst mit Zoom, Ausschnitt und Ausgabegröße. 1,2 ≈ früheres Bild bei 100 %
  vec4 mvR = viewMatrix * vec4(R0, 1.0);
  float hairK = uThick * 0.009 * uScale / max(0.1, -mvR.z) * fThk;
  float wpx = hairK * (1.0 - uVar * 0.7 + uVar * 0.7 * aRand.y * 2.0) * (1.0 - t * 0.97 * uTaper);
  float wd2 = max(wpx, 1.0);
  vec4 mv = viewMatrix * vec4(p0, 1.0);
  float f = clamp((uCamZ + mv.z) / 1.2, -1.0, 1.0) * 0.5 + 0.5;
  vB = mix(1.0, 0.05 + 0.95 * pow(f, 1.35), uCue) * coreK(aCore);
  vShade = uLiOn > 0.5 ? smoothstep(0.5 - mix(0.48, 0.03, uLiHard), 0.5 + mix(0.48, 0.03, uLiHard), dot(nW, uLiDir) * 0.5 + 0.5) : 1.0; // 24a
  vGT = gradT;
  vA = alpha * uRootA * (1.0 - t * mix(0.45, 1.0, uTaper)) * min(1.0, wpx); // ohne Verjüngung bleibt die Spitze sichtbarer
  vFogF = uFog * pow(1.0 - f, 1.2);
  vS = aSide;
  vW = wd2;
  vT = t; vPh = fract(aRand.y * 7.31 + aRand.w * 3.17);
${readback ? `  vOut = uOut < 0.5 ? vec4(c0.xy / c0.w, wpx, c0.w) : (uOut < 1.5 ? vec4(alpha * uRootA * (1.0 - hid) * min(1.0, hairK), vB, clamp(vFogF, 0.0, 0.99) + floor(vShade * 15.0 + 0.5), gradT) : vFurC);
  float idx = aHid * ${FUR_SEG + 1}.0 + floor(aEnd * ${FUR_SEG}.0 + 0.5);
  float px = mod(idx, uTexW), py = floor(idx / uTexW);
  gl_Position = vec4((px + 0.5) / uTexW * 2.0 - 1.0, (py + 0.5) / uTexH * 2.0 - 1.0, 0.0, 1.0);
  gl_PointSize = 1.0;` : `  c0.xy += nn * aSide * wd2 / uRes * c0.w;
  gl_Position = c0;`}
}
`
}
const FUR_FRAG = `
precision mediump float;
uniform vec3 uInk, uFogCol, uPulseCol;
uniform highp float uLiOn; uniform float uLiDepth, uLiDark, uLiTint; uniform vec3 uLiCol; varying float vShade; // 24a
uniform highp float uTime; // gleiche Genauigkeit wie im Vertex-Shader, sonst verweigert WebGL das Programm
uniform float uGlowPass, uFurGrad, uPulse, uPulseReach, uPulseSpd, uPulseW, uPulseN, uPulseRnd;
uniform vec3 uFurLit; uniform float uFurLitOn; // 17c: eigene Lichtfarbe des Fells (Puls, Schein bei „Farbe wie Partikel“)
varying float vA;
varying float vB;
varying float vS;
varying float vW;
varying float vFogF;
varying float vT;
varying float vPh;
varying float vGT;
varying vec4 vFurC;
uniform sampler2D uGradTex;
void main() {
  // satter Kern, nur ~1 px Kantenglättung – dicke Haare werden dicker, nicht bloß heller
  float aa = clamp((1.0 - abs(vS)) * vW * 0.5 + 0.5, 0.0, 1.0);
  float edge = mix(1.0, aa, clamp((vW - 1.5) / 1.5, 0.0, 1.0));
  float a = vA * vB * edge;
  // Lichtpuls: wandert die Haare entlang bis zur Reichweite
  // Wellen laufen von der Wurzel nach außen; Anzahl = Pulse gleichzeitig je Haar, Zufall = versetzter Start je Haar
  float dd = fract(vT * uPulseN / max(uPulseReach, 0.05) - uTime * uPulseSpd - vPh * uPulseRnd);
  float pulse = uPulse * exp(-pow(min(dd, 1.0 - dd) * uPulseW, 2.0)) * step(vT, uPulseReach + 0.05);
  a *= 1.0 + pulse * 1.5;
  if (uGlowPass > 0.5) {
    // Glow-Verlauf entlang des Haars: + = nur Wurzel (dickes Ende), − = Spitze
    float gr = uFurGrad >= 0.0 ? mix(1.0, 1.0 - vT, uFurGrad) : mix(1.0, vT * 1.6, -uFurGrad);
    a *= gr * (1.0 + pulse * 3.0);
  }
  a = min(a, 1.0);
  if (a < 0.003) discard;
  vec3 ink = vGT >= 0.0 ? texture2D(uGradTex, vec2(vGT, 0.5)).rgb : uInk;
  ink = mix(ink, vFurC.rgb, clamp(vFurC.a, 0.0, 1.0)); // 16c: gemalte Fellfarbe
  vec3 col = mix(ink, uFogCol, clamp(vFogF, 0.0, 1.0));
  vec3 litC = uFurLitOn > 0.5 ? uFurLit : uPulseCol;
  col = mix(col, litC, clamp(pulse, 0.0, 1.0));
  if (uGlowPass > 0.5 && uFurLitOn > 0.5) col = mix(uFurLit, litC, clamp(pulse, 0.0, 1.0));
  if (uLiOn > 0.5) { float sd = (1.0 - vShade) * uLiDepth; col = mix(col, uLiCol, vShade * vShade * uLiTint); if (uLiDark > 0.5) { col *= 1.0 - sd; a *= 1.0 - sd * 0.55; } else a *= 1.0 - vShade * uLiDepth * 0.75; } // 24a
  gl_FragColor = vec4(col * a, a);
}
`

const FRAG = `
precision mediump float;
uniform vec3 uInk, uGlA, uGlB, uFogCol, uLitCol; uniform vec3 uEmbCol; uniform float uEmbTint; // 26a3: Glühen in eigener Farbe
uniform vec3 uSparkCol;
uniform highp float uLiOn; uniform float uLiDepth, uLiDark, uLiTint; uniform vec3 uLiCol; varying float vShade; // 24a
varying vec3 vNrm, vLv; varying float vSpec; // 24d
uniform float uSoot;
varying float vSparkC;
varying float vGradT;
varying float vSparkT;
uniform sampler2D uGradTex, uSparkTex;
uniform float uShape;
varying vec4 vPaintC;
varying float vLit, vEmb;
uniform sampler2D uAtlas;
varying float vFog;
varying float vAlpha;
varying float vBright;
varying float vChan;
varying float vG;
varying float vRot;
// Formen als Distanzfelder (gleiche Maße wie die Vektor-Formen im Export)
float sdTri(vec2 p, float r) { const float k = 1.7320508; p.y = -p.y; p.x = abs(p.x) - r; p.y = p.y + r / k; if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0; p.x -= clamp(p.x, -2.0 * r, 0.0); return -length(p) * sign(p.y); }
float sdHex(vec2 p, float r) { const vec3 k = vec3(-0.866025404, 0.5, 0.577350269); p = abs(p); p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy; p -= vec2(clamp(p.x, -k.z * r, k.z * r), r); return length(p) * sign(p.y); }
void main() {
  if (vAlpha < 0.002) discard;
  vec2 c = gl_PointCoord - 0.5;
  float cs = cos(vRot), sn = sin(vRot);
  vec2 q = vec2(cs * c.x - sn * c.y, sn * c.x + cs * c.y);
  float soft, kSh = 1.0, kSp = 0.0;
  if (uShape > 10.5) { // 24d: Plättchen – liegt auf der Oberfläche, wird beim Kippen schmal, blitzt im Licht
    vec2 cc = vec2(c.x, -c.y), dn = normalize(vNrm.xy + vec2(1e-4, 0.0));
    float rr = length(vec2(dot(cc, dn) / max(abs(vNrm.z), 0.12), dot(cc, vec2(-dn.y, dn.x))));
    soft = 1.0 - smoothstep(0.40, 0.46, rr);
    kSh = 0.62 + 0.38 * abs(vNrm.z); kSp = min(vSpec * 1.6, 2.5);
  }
  else if (uShape > 9.5) { // 24d: Kugel – jeder Punkt eine winzige beleuchtete Kugel mit Glanzpunkt
    float r = length(c); if (r > 0.46) discard; soft = 1.0 - smoothstep(0.42, 0.46, r);
    vec3 kn = vec3(c.x / 0.46, -c.y / 0.46, 0.0); kn.z = sqrt(max(0.0, 1.0 - dot(kn.xy, kn.xy)));
    kSh = 0.38 + 0.62 * max(dot(kn, vLv), 0.0); kSp = pow(max(dot(reflect(-vLv, kn), vec3(0.0, 0.0, 1.0)), 0.0), 22.0) * 0.75;
  }
  else if (uShape < 0.5) { float r = length(c); if (r > 0.5) discard; soft = smoothstep(0.5, 0.2, r); }
  else if (uShape < 1.5) soft = 1.0 - smoothstep(0.40, 0.46, length(c));
  else if (uShape < 2.5) soft = 1.0 - smoothstep(0.30, 0.345, max(abs(q.x), abs(q.y)));
  else if (uShape < 3.5) soft = 1.0 - smoothstep(-0.02, 0.02, sdTri(q, 0.4));
  else if (uShape < 4.5) soft = 1.0 - smoothstep(-0.02, 0.02, sdHex(q, 0.4));
  else if (uShape < 5.5) soft = (1.0 - smoothstep(0.42, 0.47, abs(q.x))) * (1.0 - smoothstep(0.035, 0.08, abs(q.y)));
  else {
    vec2 uv = q + 0.5;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) discard;
    soft = texture2D(uAtlas, vec2((uShape - 6.0 + uv.x) / 4.0, 1.0 - uv.y)).a;
  }
  if (soft < 0.01) discard;
  vec3 ink = vGradT >= 0.0 ? texture2D(uGradTex, vec2(vGradT, 0.5)).rgb : uInk; // 13b: Partikel-Verlauf
  ink = mix(ink, vPaintC.rgb, clamp(vPaintC.a, 0.0, 1.0)); // 16b: gemalte Farbe ersetzt die Grundfarbe
  vec3 chc = vChan < 0.5 ? uGlA : (vChan < 1.5 ? ink : uGlB);
  vec3 col = mix(ink, chc, clamp(vG * 2.2, 0.0, 1.0));
  col = mix(col, uFogCol, clamp(vFog, 0.0, 1.0)); // Tiefennebel: hinten zur Grundfarbe
  col = mix(col, uLitCol, clamp(vLit * 1.2, 0.0, 1.0)); // Leuchten-Stempel in der Glow-Farbe
  col = mix(col, vSparkT >= 0.0 ? texture2D(uSparkTex, vec2(vSparkT, 0.5)).rgb : uSparkCol, vSparkC); // Funkenflug (13d: optional als Verlauf)
  col = mix(col, vec3(0.10, 0.09, 0.085), vSparkC * uSoot * 0.92); // 14e: Ruß-Funken – auf hellem Grund dunkel statt hell
  col = col * kSh + vec3(kSp) * (uLiOn > 0.5 ? mix(vec3(1.0), uLiCol, uLiTint) : vec3(1.0)); // 24d
  // 25c: Glut – Farbe nach Hitze (dunkelrot → Signal → gelb → weiß), leuchtet unabhängig vom Licht
  float he = clamp(vEmb, 0.0, 1.3);
  vec3 hcol = he < 0.45 ? mix(vec3(0.35, 0.03, 0.0), vec3(0.91, 0.27, 0.12), he / 0.45) : (he < 0.85 ? mix(vec3(0.91, 0.27, 0.12), vec3(1.0, 0.78, 0.38), (he - 0.45) / 0.4) : mix(vec3(1.0, 0.78, 0.38), vec3(1.0, 0.97, 0.9), min(1.0, (he - 0.85) / 0.4)));
  vec3 tcol = he < 0.6 ? mix(uEmbCol * 0.22, uEmbCol, he / 0.6) : mix(uEmbCol, mix(uEmbCol, vec3(1.0), 0.85), min(1.0, (he - 0.6) / 0.7)); // 26a3: dunkel getönt → Farbe → heller Kern
  hcol = mix(hcol, tcol, uEmbTint);
  col = mix(col, hcol, clamp(vEmb * 1.5, 0.0, 1.0));
  float a = vAlpha * soft * vBright;
  if (uLiOn > 0.5) { // 24a: Licht – dunkler Grund: Schattenseite versinkt · heller Grund: Schattenseite wird dunkler Ton
    float sd = (1.0 - vShade) * uLiDepth;
    col = mix(col, uLiCol, vShade * vShade * uLiTint);
    // dunkler Grund: Schattenseite wird Ton → schwarz (sonst addieren sich dichte Stellen wieder zu Hell)
    // heller Grund: wie Bleistift – Schattenseite bleibt satt, die Lichtseite hellt sich zum Papier auf
    if (uLiDark > 0.5) { col *= 1.0 - sd; a *= 1.0 - sd * 0.55; } else a *= 1.0 - vShade * uLiDepth * 0.75;
  }
  gl_FragColor = vec4(col * a, a); // vormultipliert → funktioniert auf hellem und dunklem Grund
}
`

// ---------------------------------------------------------------------------
// Partikelformen als Vektor (Einheitsquadrat −0,5…0,5, y nach unten) – dieselben Maße wie im Shader.
// Pinsel sind Polygone: live als Textur, im Export als echte Pfade.
// ---------------------------------------------------------------------------
function seeded(n) { let x = n; return () => ((x = (x * 16807) % 2147483647) / 2147483647) }
function brushBristle() {
  const r = seeded(7), out = []
  for (let k = 0; k < 6; k++) {
    const y0 = -0.17 + k * 0.068 + (r() - 0.5) * 0.02, th = 0.022 + r() * 0.03, x0 = -0.47 + r() * 0.1, x1 = 0.36 + r() * 0.12, pts = []
    for (let i = 0; i <= 8; i++) { const t = i / 8, x = x0 + (x1 - x0) * t; pts.push([x, y0 - th * (1 - t * 0.7) + Math.sin(t * 6 + k) * 0.008]) }
    for (let i = 8; i >= 0; i--) { const t = i / 8, x = x0 + (x1 - x0) * t; pts.push([x, y0 + th * (1 - t * 0.85) + Math.sin(t * 5 + k * 2) * 0.008]) }
    out.push(pts)
  }
  return out
}
function brushBlob() {
  const r = seeded(13), main = []
  for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2, rr = 0.27 + (r() - 0.5) * 0.09 + Math.sin(a * 3) * 0.03; main.push([Math.cos(a) * rr - 0.04, Math.sin(a) * rr]) }
  const drops = [[0.33, -0.18, 0.05], [0.4, 0.12, 0.035], [0.27, 0.3, 0.025]].map(([cx, cy, rr]) => Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr] }))
  return [main, ...drops]
}
function brushChalk() {
  const r = seeded(29), out = []
  for (let k = 0; k < 9; k++) {
    const cx = -0.36 + (k / 8) * 0.72 + (r() - 0.5) * 0.05, cy = (r() - 0.5) * 0.16, w = 0.05 + r() * 0.06, h = 0.018 + r() * 0.03, a = (r() - 0.5) * 0.6
    const ca = Math.cos(a), sa = Math.sin(a)
    out.push([[-w, -h], [w, -h], [w, h], [-w, h]].map(([x, y]) => [cx + x * ca - y * sa, cy + x * sa + y * ca]))
  }
  return out
}
const SHAPES = {
  dot: { id: 0, circle: 0.36, size: 1, label: "Punkt" },
  circle: { id: 1, circle: 0.44, size: 0.86, label: "Kreis" },
  korn: { id: 1, circle: 0.44, size: 0.4, label: "Korn – winzig und hart, wie Filmkorn" }, // 24c
  kugel: { id: 10, circle: 0.44, size: 1.1, label: "Kugel – jeder Punkt beleuchtet, mit Glanzpunkt" }, // 24d
  plate: { id: 11, circle: 0.44, size: 1.25, label: "Plättchen – liegt auf der Oberfläche, kippt mit und blitzt im Licht" }, // 24d
  square: { id: 2, polys: [[[-0.325, -0.325], [0.325, -0.325], [0.325, 0.325], [-0.325, 0.325]]], size: 1.05, label: "Quadrat" },
  tri: { id: 3, polys: [[[0, -0.462], [0.4, 0.231], [-0.4, 0.231]]], size: 1.32, label: "Dreieck" },
  hex: { id: 4, polys: [[[-0.231, -0.4], [0.231, -0.4], [0.462, 0], [0.231, 0.4], [-0.231, 0.4], [-0.462, 0]]], size: 0.92, label: "Sechseck" },
  line: { id: 5, polys: [[[-0.445, -0.055], [0.445, -0.055], [0.445, 0.055], [-0.445, 0.055]]], size: 1.9, label: "Strich" },
  bristle: { id: 6, polys: brushBristle(), size: 2.1, label: "Pinsel" },
  blob: { id: 7, polys: brushBlob(), size: 1.6, label: "Klecks" },
  chalk: { id: 8, polys: brushChalk(), size: 2.1, label: "Kreide" },
  custom: { id: 9, size: 1.5, label: "Eigene" },
}
const SHAPE_ORDER = ["korn", "kugel", "plate", "dot", "circle", "square", "tri", "hex", "line", "bristle", "blob", "chalk", "custom"]
// Eigenes SVG → Einheitsquadrat (für Atlas und Symbol im Export)
function prepCustomShape(text) {
  const doc = new DOMParser().parseFromString(text, "image/svg+xml"), svg = doc.documentElement
  if (!svg || svg.nodeName.toLowerCase() !== "svg" || doc.querySelector("parsererror")) throw new Error("Kein lesbares SVG")
  let vb = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number)
  if (vb.length !== 4 || vb.some(isNaN)) vb = [0, 0, parseFloat(svg.getAttribute("width")) || 100, parseFloat(svg.getAttribute("height")) || 100]
  const inner = svg.innerHTML.replace(/<script[\s\S]*?<\/script>/gi, "")
  const k = 0.92 / Math.max(vb[2], vb[3]), tx = -vb[0] - vb[2] / 2, ty = -vb[1] - vb[3] / 2
  const nodes = (inner.match(/[0-9.]+[ ,]+-?[0-9.]+/g) || []).length
  return { inner, transform: `scale(${k}) translate(${tx} ${ty})`, vb, nodes }
}

const QUAD_VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

function createEngine(host, initial, OPTS = {}) {
    let P = { ...initial }
    const isSmall = Math.min(window.innerWidth, window.innerHeight) < 700 || window.matchMedia("(pointer: coarse)").matches
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // Partikelbudget: Desktop 24.000 / Handy 12.000 – bei mehreren Ebenen teilt der Editor es auf (OPTS.count)
    // 24c: Dichte wählbar (Normal · Fein · Sehr fein) – OPTS.budget = Gesamtbudget aller Ebenen
    const N = Math.max(2000, Math.round((OPTS.budget || (isSmall ? 12000 : 24000)) * Math.min(1, OPTS.share || 1)))
    const FUR_N = Math.min(N, isSmall ? 12000 : 24000) // 24c: Fell bleibt beim alten Budget – sonst Millionen Haar-Ecken
    const PR_CAP = 1.5 // 21d: Bühne höchstens 1,5-fach (Retina 2× = fast doppelt so viele Pixel, sichtbar kaum schärfer) – Standbild/Video rechnen eigene Größen
    let destroyed = false

    const canvas = document.createElement("canvas")
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;"
    host.appendChild(canvas)

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" })
    renderer.autoClear = false
    const FOV = 35
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100)
    const scene = new THREE.Scene()
    const group = new THREE.Group()
    scene.add(group)

    const sparkTex = new THREE.DataTexture(new Uint8Array(256 * 4).fill(255), 256, 1, THREE.RGBAFormat); sparkTex.magFilter = sparkTex.minFilter = THREE.LinearFilter; sparkTex.wrapS = sparkTex.wrapT = THREE.ClampToEdgeWrapping; sparkTex.needsUpdate = true
    const gradTex = new THREE.DataTexture(new Uint8Array(256 * 4).fill(255), 256, 1, THREE.RGBAFormat); gradTex.magFilter = THREE.LinearFilter; gradTex.minFilter = THREE.LinearFilter; gradTex.wrapS = gradTex.wrapT = THREE.ClampToEdgeWrapping; gradTex.needsUpdate = true
    const uniforms = {
        uTime: { value: 0 }, uMorph: { value: 1 }, uExplode: { value: 0 }, uIntroStyle: { value: 0 },
        uSize: { value: 1 }, uPt: { value: 0.0095 }, uScale: { value: 600 },
        uWind: { value: 0.5 }, uWindAngle: { value: 0 }, uGust: { value: 0.4 },
        uCue: { value: 0.7 }, uCamZ: { value: 6 },
        uTurb: { value: 0 }, uTurbSize: { value: 0.5 }, uCore: { value: 0 }, uFog: { value: 0 }, uFogCol: { value: new THREE.Color(0xe6e1d8) },
        uDfA: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uDfB: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uDfN: { value: 0 },
        uDefOn: { value: 0 }, uDefR: { value: 0.7 }, uPinchK: { value: 0 }, uDefC: { value: Array.from({ length: 6 }, () => new THREE.Vector3()) }, uDefD: { value: Array.from({ length: 6 }, () => new THREE.Vector3()) },
        uPinchC: { value: new THREE.Vector3() }, uPinchA: { value: new THREE.Vector3() },
        uVort: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, uVortT: { value: [0, 0, 0, 0, 0, 0] },
        uVortA: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 1, 1)) }, uVortL: { value: [0, 0, 0, 0, 0, 0] },
        uSpin: { value: 0.35 }, uFollow: { value: 0 }, uSizeMul: { value: 1 }, uShape: { value: 0 }, uAtlas: { value: null },
        uGlowPass: { value: 0 }, uFurGrad: { value: 0 }, uPulse: { value: 0 }, uPulseReach: { value: 1 }, uPulseSpd: { value: 0.45 }, uPulseW: { value: 9 }, uPulseN: { value: 1 }, uPulseRnd: { value: 1 }, uPulseCol: { value: new THREE.Color(0xe8461e) },
        uSdf: { value: null }, uSdfMin: { value: new THREE.Vector3(-2, -2, -2) }, uSdfSize: { value: new THREE.Vector3(4, 4, 4) }, uSdfOn: { value: 0 }, uHull: { value: null }, uHullMin: { value: new THREE.Vector3() }, uHullSize: { value: new THREE.Vector3(1, 1, 1) }, uHullOn: { value: 0 }, uHullSoft: { value: 0.12 }, uHullGap: { value: 0.02 }, uHullInv: { value: new THREE.Matrix4() }, uHullM: { value: new THREE.Matrix4() },
        uFlow: { value: 0 }, uPoints: { value: 1 }, uWindShow: { value: 1 }, uDust: { value: 0 }, uDustR: { value: 0.5 }, uGlit: { value: 0.5 }, uGlintN: { value: 0.5 }, uGlintLen: { value: 0.5 }, uGlintOn: { value: 0 }, uDensK: { value: Math.pow(Math.min(1, (isSmall ? 12000 : 24000) / (OPTS.budget || (isSmall ? 12000 : 24000))), 0.6) }, uLiOn: { value: 0 }, uLiHard: { value: 0.35 }, uLiDir: { value: new THREE.Vector3(-0.6, 0.45, 0.65) }, uLiDepth: { value: 0.7 }, uLiDark: { value: 1 }, uLiTint: { value: 0 }, uLiCol: { value: new THREE.Color(1, 1, 1) }, uStampZ: { value: new Array(8).fill(0) }, uHullR: { value: new THREE.Vector3(1.1, 1.1, 1.1) }, uInvModel: { value: new THREE.Matrix4() },
        uGlitch: { value: 0 }, uRadius: { value: 0.6 }, uGlK: { value: new THREE.Vector3(1, 1, 0.4) }, uGlDir: { value: new THREE.Vector2(1, 0) }, uGlScan: { value: 0 }, uGlNoise: { value: 0 }, uGlShape: { value: 0 }, uGlStr: { value: 1 }, uGlQ: { value: 16 }, uWindTilt: { value: 0 }, uCopy: { value: 0 }, uSplit: { value: 1 }, uTouch: { value: new THREE.Vector2() },
        uPass: { value: 0 }, uFade: { value: 1 }, uStamps: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uLights: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 0)) }, uWave: { value: Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, 0, -1000)) } /* 26c: Gewitter auf Berührung */ /* 26b: w = 0 (Vector4 startet mit w = 1 → Leuchten am Ursprung) */, uEmb: { value: Array.from({ length: 8 }, () => new THREE.Vector4()) }, uEmbR: { value: 0.4 }, uLightR: { value: 0.55 }, uLitCol: { value: new THREE.Color(0xe8461e) }, uEmbCol: { value: new THREE.Color(1, 1, 1) }, uEmbTint: { value: 0 },
        uSpark: { value: 0 }, uSparkLife: { value: 0.5 }, uSparkCool: { value: 0.4 }, uGlowBase: { value: 1 }, uGradOn: { value: 0 }, uGradMode: { value: 0 }, uGradDir: { value: new THREE.Vector3(0, 1, 0) }, uGradTex: { value: gradTex }, uSparkGradOn: { value: 0 }, uSparkTex: { value: sparkTex }, uSparkCol: { value: new THREE.Color(0xe8461e) }, uSoot: { value: 0 }, uAxisAng: { value: 0 }, tPaint: { value: null }, tPaint2: { value: null }, tPaint3: { value: null }, tPaint4: { value: null }, uFurOnly: { value: 0 }, tPaint5: { value: null }, tPaint6: { value: null }, uRelief: { value: 0 }, uComb: { value: 0 }, uPaintOn: { value: 0 }, uPaintBox: { value: new THREE.Vector3(2, 2, 2) }, uPaintInv: { value: new THREE.Vector4(0, 0, 0, 0) },
        uInk: { value: new THREE.Color(0xebeae4) }, uGlA: { value: new THREE.Color(0xff4a5c) }, uGlB: { value: new THREE.Color(0x5fd4ff) },
    }
    // Formen-Atlas: 4 Zellen à 128 px (Pinsel, Klecks, Kreide, eigenes SVG) – live als Textur
    const atlasCv = document.createElement("canvas"); atlasCv.width = 512; atlasCv.height = 128
    const actx = atlasCv.getContext("2d")
    ;["bristle", "blob", "chalk"].forEach((k, cell) => {
        actx.save(); actx.translate(cell * 128 + 64, 64); actx.scale(128, 128); actx.fillStyle = "#fff"
        for (const poly of SHAPES[k].polys) { actx.beginPath(); poly.forEach(([x, y], n) => (n ? actx.lineTo(x, y) : actx.moveTo(x, y))); actx.closePath(); actx.fill() }
        actx.restore()
    })
    const atlas = new THREE.CanvasTexture(atlasCv)
    atlas.minFilter = THREE.LinearFilter; atlas.generateMipmaps = false
    uniforms.uAtlas.value = atlas
    let customKey = ""
    async function setCustomShape(text, key) {
        if (key === customKey) return
        customKey = key
        actx.clearRect(384, 0, 128, 128)
        if (text) {
            try {
                const pr = prepCustomShape(text)
                const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.5 -0.5 1 1" width="128" height="128"><g transform="${pr.transform}" fill="#fff" stroke="#fff">${pr.inner}</g></svg>`
                const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); await img.decode()
                if (key !== customKey) return
                actx.drawImage(img, 384, 0, 128, 128)
            } catch (e) { console.warn("Phasik: eigene Form", e) }
        }
        atlas.needsUpdate = true
    }
    const material = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, depthTest: false })
    material.blending = THREE.CustomBlending
    material.blendSrc = THREE.OneFactor
    material.blendDst = THREE.OneMinusSrcAlphaFactor
    material.blendSrcAlpha = THREE.OneFactor
    material.blendDstAlpha = THREE.OneMinusSrcAlphaFactor

    // Trails: Ping-Pong-Puffer (vormultipliert, transparent)
    const quadGeo = new THREE.PlaneGeometry(2, 2)
    const fadeMat = new THREE.ShaderMaterial({
        uniforms: { tPrev: { value: null }, uDecay: { value: 0.9 } },
        vertexShader: QUAD_VS,
        fragmentShader: `precision mediump float; uniform sampler2D tPrev; uniform float uDecay; varying vec2 vUv;
          void main(){ vec4 c = texture2D(tPrev, vUv) * uDecay; c = max(c - 1.6 / 255.0, 0.0); gl_FragColor = c; }`,
        depthTest: false, depthWrite: false,
    })
    const showMat = new THREE.ShaderMaterial({
        uniforms: { tCur: { value: null }, uBg: { value: new THREE.Vector4(0.043, 0.047, 0.059, 1) } },
        vertexShader: QUAD_VS,
        fragmentShader: `precision mediump float; uniform sampler2D tCur; uniform vec4 uBg; varying vec2 vUv;
          void main(){ vec4 t = texture2D(tCur, vUv); vec4 bg = vec4(uBg.rgb * uBg.a, uBg.a); gl_FragColor = t + bg * (1.0 - t.a); }`,
        depthTest: false, depthWrite: false,
    })
    const fadeScene = new THREE.Scene(); fadeScene.add(new THREE.Mesh(quadGeo, fadeMat))
    const showScene = new THREE.Scene(); showScene.add(new THREE.Mesh(quadGeo, showMat))
    const quadCam = new THREE.Camera()
    let rtA = null, rtB = null
    function makeTargets() {
        const size = new THREE.Vector2()
        renderer.getDrawingBufferSize(size)
        const opts = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false }
        if (rtA) { rtA.dispose(); rtB.dispose() }
        rtA = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), opts)
        rtB = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), opts)
        renderer.setClearColor(0x000000, 0)
        ;[rtA, rtB].forEach((rt) => { renderer.setRenderTarget(rt); renderer.clear() })
        renderer.setRenderTarget(null)
    }

    // ---------- Geometrie ----------
    const geo = new THREE.BufferGeometry()
    const aFrom = new Float32Array(N * 3), aTo = new Float32Array(N * 3), aRand = new Float32Array(N * 4)
    const seed = new Float32Array(N * 3)
    const aCore = new Float32Array(N).fill(-1)
    let coreNext = new Float32Array(N).fill(-1)
    // Oberflächen-Richtung je Partikel (Objektraum) – Zwischenschicht: heute aus Form/Kantenabstand, später aus Distanzfeldern
    const aNormal = new Float32Array(N * 3), normNext = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) aNormal[i * 3 + 2] = normNext[i * 3 + 2] = 1
    const setN = (i, x, y, z) => { const l = Math.hypot(x, y, z) || 1; normNext[i * 3] = x / l; normNext[i * 3 + 1] = y / l; normNext[i * 3 + 2] = z / l }
    for (let i = 0; i < N * 4; i++) aRand[i] = Math.random()
    for (let i = 0; i < N * 3; i++) seed[i] = Math.random()
    const perm = new Uint32Array(N)
    for (let i = 0; i < N; i++) perm[i] = i
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = perm[i]; perm[i] = perm[j]; perm[j] = t }
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3))
    geo.setAttribute("aFrom", new THREE.BufferAttribute(aFrom, 3))
    geo.setAttribute("aTo", new THREE.BufferAttribute(aTo, 3))
    geo.setAttribute("aRand", new THREE.BufferAttribute(aRand, 4))
    geo.setAttribute("aCore", new THREE.BufferAttribute(aCore, 1))
    geo.setAttribute("aNormal", new THREE.BufferAttribute(aNormal, 3))
    const points = new THREE.Points(geo, material)
    points.frustumCulled = false
    group.add(points)
    // Farbkopien für den Glitch: dieselben Partikel noch zweimal, nur sichtbar, solange irgendwo geglitcht wird
    const copies = [1, 2].map((k) => {
        const m = material.clone(); m.uniforms = { ...uniforms, uCopy: { value: k } }
        m.blending = material.blending; m.blendSrc = material.blendSrc; m.blendDst = material.blendDst; m.blendSrcAlpha = material.blendSrcAlpha; m.blendDstAlpha = material.blendDstAlpha
        const c = new THREE.Points(geo, m); c.frustumCulled = false; c.visible = false; group.add(c); return c
    })

    // ---------- Fell: ein Band-Netz, als Instanz je Partikel; teilt sich alle Partikel-Daten ----------
    const ONE = new THREE.Vector3(1, 1, 1)
    const fur = (() => {
        const SEG = FUR_SEG, NV = (SEG + 1) * 2
        const g = new THREE.InstancedBufferGeometry()
        const fe = new Float32Array(NV), fsd = new Float32Array(NV), ix = []
        for (let q = 0; q <= SEG; q++) {
            fe[q * 2] = fe[q * 2 + 1] = q / SEG; fsd[q * 2] = -1; fsd[q * 2 + 1] = 1
            if (q < SEG) ix.push(q * 2, q * 2 + 1, q * 2 + 2, q * 2 + 1, q * 2 + 3, q * 2 + 2)
        }
        g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(NV * 3), 3))
        g.setAttribute("aEnd", new THREE.BufferAttribute(fe, 1))
        g.setAttribute("aSide", new THREE.BufferAttribute(fsd, 1))
        g.setIndex(ix)
        const SHARED = [["aFrom", aFrom, 3], ["aTo", aTo, 3], ["aRand", aRand, 4], ["aCore", aCore, 1], ["aNormal", aNormal, 3]]
        const inst = (gg) => { for (const [n, arr, k] of SHARED) gg.setAttribute(n, new THREE.InstancedBufferAttribute(arr, k)); gg.instanceCount = N }
        inst(g); g.instanceCount = FUR_N // 24c
        const U = {
            ...uniforms, uLen: { value: 0.45 }, uVar: { value: 0.6 }, uMode: { value: 0 }, uLagAmt: { value: 0.7 }, uBrush: { value: 0 }, uRootA: { value: 0.6 },
            uDens: { value: 0.5 }, uCatch: { value: 0 }, uFurLit: { value: new THREE.Color(1, 1, 1) }, uFurLitOn: { value: 0 }, uWave: { value: 0.4 }, uWaber: { value: 0.4 }, uThick: { value: 1.2 }, uTaper: { value: 0.85 }, uDpr: { value: 1 }, uRes: { value: new THREE.Vector2(1, 1) },
            uGrow: { value: 1 }, uOutl: { value: 0 }, uTufts: { value: 0 }, uLagM: { value: new THREE.Matrix4() },
        }
        const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: furVert(false), fragmentShader: FUR_FRAG, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide })
        mat.blending = THREE.CustomBlending; mat.blendSrc = THREE.OneFactor; mat.blendDst = THREE.OneMinusSrcAlphaFactor
        mat.blendSrcAlpha = THREE.OneFactor; mat.blendDstAlpha = THREE.OneMinusSrcAlphaFactor
        const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = -1; mesh.visible = false
        group.add(mesh)
        // Federung: eine nachlaufende Drehung (Feder + Dämpfung) – die Spitzen hängen beim Drehen hinterher und schwingen nach
        let LQ = null
        const LW = new THREE.Vector3(), FE = new THREE.Vector3(), qi = new THREE.Quaternion(), dq = new THREE.Quaternion(), qs = new THREE.Quaternion(), ax = new THREE.Vector3()
        function tickLag(dt, P, drag) {
            if (!LQ) LQ = group.quaternion.clone()
            qi.copy(LQ).conjugate(); dq.multiplyQuaternions(group.quaternion, qi)
            if (dq.w < 0) { dq.x *= -1; dq.y *= -1; dq.z *= -1; dq.w *= -1 }
            const fw = Math.min(1, dq.w), fs = Math.sqrt(1 - fw * fw), fa = 2 * Math.acos(fw)
            FE.set(0, 0, 0); if (fs > 1e-5) FE.set((dq.x / fs) * fa, (dq.y / fs) * fa, (dq.z / fs) * fa)
            const st = P.furStiff ?? 0.35, fk = 14 + 240 * st, fd = 2 * Math.sqrt(fk) * (0.18 + 0.7 * st)
            LW.x += (FE.x * fk - LW.x * fd) * dt; LW.y += (FE.y * fk - LW.y * fd) * dt; LW.z += (FE.z * fk - LW.z * fd) * dt
            const wl = LW.length() * dt
            if (wl > 1e-7) { ax.copy(LW).normalize(); qs.setFromAxisAngle(ax, wl); LQ.premultiply(qs).normalize() }
            U.uLagM.value.compose(group.position, LQ, ONE)
            U.uLagAmt.value = 1 - 0.75 * st
            U.uBrush.value += ((drag ? 1 : 0) - U.uBrush.value) * (1 - Math.exp(-dt * (drag ? 10 : 3)))
        }
        let rbGeo = null, rb = null
        function touch() { for (const [n] of SHARED) { if (n === "aRand") continue; g.attributes[n].needsUpdate = true; if (rbGeo) rbGeo.attributes[n].needsUpdate = true } }
        // Auslesung für den SVG-Export: jeder Kurvenpunkt jedes Haars landet als Texel in einer Float-Textur
        function ensureRB() {
            if (rb) return rb
            const SN = FUR_SEG + 1
            const g2 = new THREE.InstancedBufferGeometry()
            const e2 = new Float32Array(SN), s2 = new Float32Array(SN)
            for (let q = 0; q < SN; q++) e2[q] = q / FUR_SEG
            g2.setAttribute("position", new THREE.BufferAttribute(new Float32Array(SN * 3), 3))
            g2.setAttribute("aEnd", new THREE.BufferAttribute(e2, 1))
            g2.setAttribute("aSide", new THREE.BufferAttribute(s2, 1))
            inst(g2); g2.instanceCount = FUR_N
            const hid = new Float32Array(N); for (let i = 0; i < N; i++) hid[i] = i
            g2.setAttribute("aHid", new THREE.InstancedBufferAttribute(hid, 1))
            rbGeo = g2
            const TWf = 1024, THf = Math.ceil((N * SN) / TWf)
            const m2 = new THREE.ShaderMaterial({
                uniforms: { ...U, uOut: { value: 0 }, uTexW: { value: TWf }, uTexH: { value: THf }, uCopy: { value: 0 }, uSplit: { value: 0 } },
                vertexShader: furVert(true), fragmentShader: "precision highp float; varying vec4 vOut; void main(){ gl_FragColor = vOut; }",
                depthTest: false, depthWrite: false, blending: THREE.NoBlending,
            })
            const pts = new THREE.Points(g2, m2); pts.frustumCulled = false; pts.matrixAutoUpdate = false
            const sc = new THREE.Scene(); sc.add(pts)
            const rt = new THREE.WebGLRenderTarget(TWf, THf, { type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, stencilBuffer: false })
            rb = { m2, pts, sc, rt, TWf, THf, SN }
            return rb
        }
        return { mesh, U, tickLag, touch, ensureRB, dispose() { g.dispose(); mat.dispose(); if (rbGeo) { rbGeo.dispose(); rb.m2.dispose(); rb.rt.dispose() } } }
    })()

    // ---------- Glow: Szene in halber Auflösung → weichzeichnen → als Leuchten (dunkel) oder Hof (hell) darüber ----------
    const BLUR_FS = `precision mediump float; uniform sampler2D tSrc; uniform vec2 uDir; varying vec2 vUv;
      void main(){ vec4 c = texture2D(tSrc, vUv) * 0.2270270270;
        c += texture2D(tSrc, vUv + uDir * 1.3846153846) * 0.3162162162; c += texture2D(tSrc, vUv - uDir * 1.3846153846) * 0.3162162162;
        c += texture2D(tSrc, vUv + uDir * 3.2307692308) * 0.0702702703; c += texture2D(tSrc, vUv - uDir * 3.2307692308) * 0.0702702703;
        gl_FragColor = c; }`
    const blurMat = new THREE.ShaderMaterial({ uniforms: { tSrc: { value: null }, uDir: { value: new THREE.Vector2() } }, vertexShader: QUAD_VS, fragmentShader: BLUR_FS, depthTest: false, depthWrite: false, blending: THREE.NoBlending })
    const blurScene = new THREE.Scene(); blurScene.add(new THREE.Mesh(quadGeo, blurMat))
    // 24f: Lichtstrahlen – der weiche Schein wird in eine Richtung gezogen (2 Durchgänge: fein, dann lang)
    const BEAM_FS = `precision mediump float; uniform sampler2D tSrc, tOrig; uniform vec2 uDir; uniform float uAmt, uBoth, uFinal; varying vec2 vUv;
      void main(){ vec4 acc = vec4(0.0); float ws = 0.0;
        for (int i = 0; i < 14; i++) { float fi = float(i); float w = exp(-fi * 0.22); acc += texture2D(tSrc, vUv - uDir * fi) * w; if (uBoth > 0.5 && i > 0) acc += texture2D(tSrc, vUv + uDir * fi) * w; ws += uBoth > 0.5 && i > 0 ? 2.0 * w : w; }
        acc /= ws;
        if (uFinal > 0.5) { // Strahlen statt Fläche: quer zur Richtung ein ruhiges Streifenmuster (wie Licht durch Dunst)
          vec2 nd = normalize(uDir + vec2(1e-6)); float q = dot(vUv, vec2(-nd.y, nd.x)) * 90.0, i0 = floor(q), f = fract(q);
          float h0 = fract(sin(i0 * 12.9898) * 43758.5453), h1 = fract(sin((i0 + 1.0) * 12.9898) * 43758.5453);
          float ray = 0.25 + 1.1 * pow(mix(h0, h1, f * f * (3.0 - 2.0 * f)), 1.6);
          acc *= ray; }
        gl_FragColor = uFinal > 0.5 ? min(texture2D(tOrig, vUv) + acc * uAmt, vec4(1.0)) : acc; }`
    const beamMat = new THREE.ShaderMaterial({ uniforms: { tSrc: { value: null }, tOrig: { value: null }, uDir: { value: new THREE.Vector2() }, uAmt: { value: 1 }, uBoth: { value: 0 }, uFinal: { value: 0 } }, vertexShader: QUAD_VS, fragmentShader: BEAM_FS, depthTest: false, depthWrite: false, blending: THREE.NoBlending })
    const beamScene = new THREE.Scene(); beamScene.add(new THREE.Mesh(quadGeo, beamMat))
    // 24i: Funkeln – kurze, harte Sterne nur auf Partikeln, die gerade im Licht aufblitzen (Plättchen/Kugel: Glanz je Partikel),
    // bei anderen Formen glimmen einzelne zufällig auf. Gleiche Rechnung live und in der Export-Auslesung (Pass 4).
    const GLINT_VS = `
  float gSel = step(fract(aRand.w * 91.7 + aRand.x * 13.1), mix(0.05, 0.42, uGlintN));
  float gLitS = smoothstep(mix(0.82, 0.3, uGlintN), 1.0, vSpec / (1.0 + uGlit * 2.5));
  float gTw = pow(max(0.0, sin(uTime * (0.35 + aRand.z * 0.6) + aRand.y * 62.83)), 14.0) * step(fract(aRand.z * 37.13 + aRand.x * 5.7), 0.08); // 26a: ruhiger // ohne Glanz: nur wenige glimmen kurz auf
  float gS = uGlintOn * mix(gTw, gLitS, step(9.5, uShape)) * gSel * step(0.004, alpha) * (1.0 - loose);
  float gPx = min(900.0, mix(0.06, 0.7, uGlintLen) * uScale / -mv.z * (0.45 + 0.55 * gS));
  float gJ = (aRand.x - 0.5) * 0.25;
`
    const GLINT_FS = `precision mediump float; uniform vec3 uGlintCol; uniform float uGlintArms, uGlintAng, uGlintAmt, uGlintCore; varying float vGS, vGPx, vGJ;
      void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; p.y = -p.y; float r = length(p); if (r >= 1.0) discard;
        float n = uGlintArms, seg = 6.2831853 / n, a = atan(p.y, p.x) - uGlintAng - vGJ;
        float am = mod(a + seg * 0.5, seg) - seg * 0.5, idx = mod(floor((a + seg * 0.5) / seg), 2.0);
        float len = (n > 7.0 && idx > 0.5) ? 0.55 : 1.0; // 8 Zacken: Diagonalen kürzer
        float perp = r * abs(sin(am)), w = max(1.1 / vGPx, 0.012);
        float arm = exp(-(perp * perp) / (w * w)) * pow(max(0.0, 1.0 - r / len), 1.8) * step(0.0, cos(am));
        float core = exp(-r * r * 90.0) + 0.3 * exp(-r * r * 14.0);
        float k = clamp((arm + core) * vGS * (0.25 + 1.5 * uGlintAmt), 0.0, 1.0);
        vec3 gc = mix(uGlintCol, vec3(1.0), clamp((exp(-r * r * 60.0) + 0.25 * arm * (1.0 - r)) * uGlintCore, 0.0, 1.0)); // 26c: heller Kern, Zacken in Farbe
        gl_FragColor = vec4(gc * k, k); }`
    let glintPts = null, glintMat = null
    const glintScene = new THREE.Scene(), _gv2 = new THREE.Vector2()
    function drawGlint(cam) {
        if (!P.glintOn || !P.glowOn || P.growHidePts) return // 26a2: ohne Partikel kein Funkeln
        if (!glintPts) {
            const END = "  gl_Position = projectionMatrix * mv;\n  gl_PointSize = alpha < 0.002 ? 0.0 : max(1.0, uPt * uSize * uSizeMul * uScale / -mv.z * sizeK * (1.0 + g * 0.6));"
            if (VERT.indexOf(END) < 0) return
            const vs = "uniform float uShape;\nvarying float vGS, vGPx, vGJ;\n" + VERT.replace(END, GLINT_VS + "  vGS = gS; vGPx = gPx; vGJ = gJ;\n  gl_Position = projectionMatrix * mv;\n  gl_PointSize = gS < 0.02 ? 0.0 : gPx;")
            glintMat = new THREE.ShaderMaterial({ uniforms: { ...uniforms, uGlintCol: { value: new THREE.Color() }, uGlintArms: { value: 4 }, uGlintAng: { value: 0 }, uGlintAmt: { value: 0.6 }, uGlintCore: { value: 0.85 } }, vertexShader: vs, fragmentShader: GLINT_FS, transparent: true, depthTest: false, depthWrite: false })
            glintMat.blending = THREE.CustomBlending; glintMat.blendSrc = glintMat.blendSrcAlpha = THREE.OneFactor; glintMat.blendDstAlpha = THREE.OneMinusSrcAlphaFactor
            glintPts = new THREE.Points(geo, glintMat); glintPts.frustumCulled = false; glintPts.matrixAutoUpdate = false; glintScene.add(glintPts)
        }
        const L = glintLook(), gu = glintMat.uniforms
        gu.uGlintCol.value.set(L.col); gu.uGlintArms.value = L.arms; gu.uGlintAng.value = L.rot; gu.uGlintAmt.value = L.amt
        glintMat.blendDst = L.add ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor
        glintPts.matrix.copy(group.matrixWorld); glintPts.matrixWorldNeedsUpdate = true
        renderer.render(glintScene, cam)
    }
    // Aussehen der Sterne: auf dunklem Grund leuchten sie in der Glow-Farbe (addiert), auf hellem in der Signal-/Lichtfarbe (deckend)
    const glintLook = () => { const add = P.glowMode === "light", c = parseColor(P.glintCol || (add ? P.glowColor : P.glowHot) || (add ? "#ECE6DB" : "#E8461E")); /* 26c: eigene Funkelfarbe */ return { add, col: "#" + [c.r, c.g, c.b].map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, "0")).join(""), arms: P.glintArms || 4, rot: ((P.glintRot || 0) * Math.PI) / 180, amt: P.glintAmt ?? 0.6, len: P.glintLen ?? 0.5 } }

    // ---------- 25a: Wachstum – Äste/Venen/Tentakel wachsen von Startpunkten auf der Form in den Raum ----------
    // Pfade werden auf der CPU erzeugt (fester Zufall je Startpunkt → gleiche Form live, im Standbild und im Video),
    // gezeichnet als Band, das zur Spitze dünner wird; Wabern und Wachstumsfront rechnet der Shader (und für den Export die CPU gleich).
    const GROW_VS = `uniform float uTime, uGrow, uMaxA, uSway, uThick, uPxH, uCamZ;
      uniform vec4 uEmb[8]; uniform float uEmbR; uniform vec4 uLights[6]; uniform float uLightR; // 26b: Berührung wirkt aufs Wachstum
      uniform float uImpOn, uImpFreq, uImpSpeed, uImpFlick; // 26b: Neuronen-Gewitter
      uniform float uBoltX; uniform vec4 uWave[4]; // 26c: Impuls beim Einschlag · Gewitter auf Berührung
      attribute vec4 aPrev, aNext; attribute float aSide, aA, aW, aR;
      varying float vK, vF, vSide, vEmb, vLit, vImp, vW; varying vec3 vSv, vTc;
      float gh(float x){ return fract(sin(x) * 43758.5453); }
      vec3 gdisp(vec3 p, float a){ float k = uSway * 0.09 * min(a, 1.5); return p + k * vec3(sin(uTime * 1.1 + a * 3.0 + p.y * 2.0), sin(uTime * 0.9 + a * 2.6 + p.z * 2.0 + 1.7), sin(uTime * 0.8 + a * 2.2 + p.x * 2.0 + 3.1)); }
      void main(){
        float front = uGrow * uMaxA, vis = step(aA, front + 1e-4);
        vec4 c = projectionMatrix * modelViewMatrix * vec4(gdisp(position, aA), 1.0);
        vec4 cp = projectionMatrix * modelViewMatrix * vec4(gdisp(aPrev.xyz, aPrev.w), 1.0);
        vec4 cn = projectionMatrix * modelViewMatrix * vec4(gdisp(aNext.xyz, aNext.w), 1.0);
        float asp = projectionMatrix[1][1] / projectionMatrix[0][0];
        vec2 d = cn.xy / cn.w - cp.xy / cp.w; d.x *= asp;
        d = length(d) < 1e-6 ? vec2(1.0, 0.0) : normalize(d);
        vec2 nr = vec2(-d.y, d.x); nr.x /= asp;
        float tip = smoothstep(0.0, 0.06, front - aA);
        // Impulse laufen von den Wurzeln nach außen; nicht jeder Ast feuert jede Welle; einzelne Verbindungen glimmen zufällig auf
        float per = mix(7.0, 1.0, uImpFreq), vel = mix(0.25, 2.2, uImpSpeed), L = uTime * vel - aA, cyc = floor(L / (per * vel)), dd = L - cyc * per * vel;
        float fire = step(gh(aR * 13.1 + cyc * 0.37), 0.35 + 0.65 * uImpFreq);
        float wave = fire * exp(-dd / 0.11) * step(0.0, L);
        float fc = floor(uTime * 3.0 + aR * 7.0), fl = step(1.0 - 0.08 * uImpFlick, gh(aR * 91.7 + fc)) * (0.6 + 0.4 * sin(uTime * 23.0 + aR * 40.0));
        vImp = uImpOn * max(wave, fl * uImpFlick);
        if (uBoltX >= 0.0) vImp = max(vImp, 1.3 * exp(-abs(aA / max(uMaxA, 0.001) - uBoltX) / 0.05)); // 26c: Lichtstoß läuft beim Einschlag durch die Verästelung
        for (int wi = 0; wi < 4; wi++) { float age = uTime - uWave[wi].w; if (age > 0.0 && age < 3.0) { float sp = 0.45 + 0.9 * gh(aR * 3.7 + uWave[wi].w), lag = 0.35 * gh(aR * 11.9 + uWave[wi].w * 1.7); float ag = max(0.0, age - lag); float dw = abs(distance(position, uWave[wi].xyz) * (0.8 + 0.4 * gh(aR * 5.1)) - ag * sp); vImp = max(vImp, 1.4 * exp(-dw / 0.05) * exp(-age / 1.1) * step(gh(aR * 7.3 + uWave[wi].w * 3.1), 0.6)); } } // 26c · 26d: Gewitter auf Berührung – je Strang eigenes Tempo und Verzögerung, nicht mehr kreisrund
        vW = aW;
        float w = max(aW * uThick * projectionMatrix[1][1] / c.w * tip, 1.0 / uPxH) * vis * (1.0 + 0.9 * min(1.0, vImp)); // 26b: Impuls macht den Strang kurz dicker
        c.xy += nr * w * aSide * c.w;
        vK = vis; vF = clamp((uCamZ + (modelViewMatrix * vec4(position, 1.0)).z) / 1.2, -1.0, 1.0) * 0.5 + 0.5;
        // 26b: Röhren-Normale für das Licht (quer zur Linie, zur Kamera gewölbt)
        vSide = aSide; vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
        vec3 tw = mat3(modelMatrix) * (aNext.xyz - aPrev.xyz); tw = length(tw) < 1e-6 ? vec3(1.0, 0.0, 0.0) : normalize(tw);
        vTc = normalize(cameraPosition - wp); vec3 sv = cross(tw, vTc); vSv = length(sv) < 1e-6 ? vec3(0.0, 1.0, 0.0) : normalize(sv);
        float emb = 0.0; for (int ei = 0; ei < 8; ei++) { if (uEmb[ei].w > 0.0) emb = max(emb, uEmb[ei].w * smoothstep(uEmbR, uEmbR * 0.1, distance(position, uEmb[ei].xyz))); }
        float lit = 0.0; for (int li = 0; li < 6; li++) { if (uLights[li].w > 0.0) lit = max(lit, uLights[li].w * smoothstep(uLightR, uLightR * 0.15, distance(position, uLights[li].xyz))); }
        vEmb = emb; vLit = lit;
        gl_Position = c; }`
    const GROW_FS = `precision mediump float; uniform vec3 uCol; uniform float uOp; varying float vK, vF;
      uniform vec3 uLitCol, uEmbCol, uImpCol, uLiDir, uLiCol; uniform float uEmbTint, uImpBright, uLiOn, uLiHard, uLiDepth, uLiDark, uLiTint, uGrLight, uCore;
      varying float vSide, vEmb, vLit, vImp, vW; varying vec3 vSv, vTc;
      void main(){
        float a = uOp * vK * (0.55 + 0.45 * vF); vec3 col = uCol;
        if (uLiOn > 0.5 && uGrLight > 0.5) { // 26b: Licht – Schattenseite wie bei den Partikeln
          float s = clamp(vSide, -1.0, 1.0); vec3 n = normalize(vSv * s + vTc * sqrt(max(0.0, 1.0 - s * s)));
          float sh = smoothstep(0.5 - mix(0.48, 0.03, uLiHard), 0.5 + mix(0.48, 0.03, uLiHard), dot(n, uLiDir) * 0.5 + 0.5), sd = (1.0 - sh) * uLiDepth;
          col = mix(col, uLiCol, sh * sh * uLiTint);
          if (uLiDark > 0.5) col *= 1.0 - sd; else a *= 1.0 - sh * uLiDepth * 0.6;
        }
        col = mix(col, uLitCol, clamp(vLit * 1.2, 0.0, 1.0)); a = max(a, min(1.0, vLit) * vK * uOp);
        if (uCore > 0.0) { float c0 = pow(1.0 - min(1.0, abs(vSide)), 2.0) * smoothstep(0.3, 1.0, vW); col = mix(col, vec3(1.0), uCore * c0 * 0.88); } // 26c: Blitz – fast weißer Kern in den starken Kanälen
        float he = clamp(vEmb, 0.0, 1.3);
        vec3 hcol = he < 0.45 ? mix(vec3(0.35, 0.03, 0.0), vec3(0.91, 0.27, 0.12), he / 0.45) : (he < 0.85 ? mix(vec3(0.91, 0.27, 0.12), vec3(1.0, 0.78, 0.38), (he - 0.45) / 0.4) : mix(vec3(1.0, 0.78, 0.38), vec3(1.0, 0.97, 0.9), min(1.0, (he - 0.85) / 0.4)));
        vec3 tcol = he < 0.6 ? mix(uEmbCol * 0.22, uEmbCol, he / 0.6) : mix(uEmbCol, mix(uEmbCol, vec3(1.0), 0.85), min(1.0, (he - 0.6) / 0.7));
        hcol = mix(hcol, tcol, uEmbTint);
        col = mix(col, hcol, clamp(vEmb * 1.5, 0.0, 1.0)); a = max(a, min(1.0, vEmb * 1.2) * vK * uOp);
        float im = clamp(vImp * uImpBright, 0.0, 1.5);
        col = mix(col, mix(uImpCol, vec3(1.0), 0.7 * min(1.0, im)), clamp(im * 1.4, 0.0, 1.0)); a = min(1.0, a + im * vK * uOp * 0.8);
        gl_FragColor = vec4(col * a, a); }`
    const growth = (() => {
        const U = { uTime: uniforms.uTime, uCamZ: uniforms.uCamZ, uGrow: { value: 1 }, uMaxA: { value: 1 }, uSway: { value: 0.4 }, uThick: { value: 0.02 }, uCol: { value: new THREE.Color() }, uOp: { value: 0.9 }, uPxH: { value: 1000 },
            // 26b: geteilt mit den Partikeln (Licht, Glühen, Leuchten) + eigene Impuls-Werte
            uEmb: uniforms.uEmb, uEmbR: uniforms.uEmbR, uLights: uniforms.uLights, uLightR: uniforms.uLightR, uLitCol: uniforms.uLitCol, uEmbCol: uniforms.uEmbCol, uEmbTint: uniforms.uEmbTint,
            uLiDir: uniforms.uLiDir, uLiOn: uniforms.uLiOn, uLiHard: uniforms.uLiHard, uLiDepth: uniforms.uLiDepth, uLiDark: uniforms.uLiDark, uLiTint: uniforms.uLiTint, uLiCol: uniforms.uLiCol,
            uGrLight: { value: 1 }, uCore: { value: 0 }, uBoltX: { value: -1 }, uWave: uniforms.uWave, uImpOn: { value: 0 }, uImpFreq: { value: 0.5 }, uImpSpeed: { value: 0.5 }, uImpFlick: { value: 0.3 }, uImpBright: { value: 0.7 }, uImpCol: { value: new THREE.Color(1, 1, 1) } }
        const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: GROW_VS, fragmentShader: GROW_FS, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })
        mat.blending = THREE.CustomBlending; mat.blendSrc = mat.blendSrcAlpha = THREE.OneFactor; mat.blendDst = mat.blendDstAlpha = THREE.OneMinusSrcAlphaFactor
        let mesh = null, gkey = "", skey = null, lines = [], maxA = 1, start = -1e9, boltK = 0, pendK = "", pendAt = 0
        const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
        const nz = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
        const isBolt = () => P.growKind === "bolt"
        // 25b: Blitz – Mittelpunkt-Verschiebung (zackig, kantig), Gabelungen werden feiner; nach außen oder von Punkt zu Punkt
        // 26c: Raster der Partikel, damit Blitz-Punkte auf die Form einrasten können (Plasmakugel)
        let snapG = null, snapK = ""
        function snapP(p) {
            const sk = formSig()
            if (sk !== snapK || !snapG) { const g = new Map(), cs = 0.06, st = N > 60000 ? 3 : N > 30000 ? 2 : 1; for (let j = 0; j < N; j += st) { const key = (Math.floor(aTo[j * 3] / cs) * 73856093) ^ (Math.floor(aTo[j * 3 + 1] / cs) * 19349663) ^ (Math.floor(aTo[j * 3 + 2] / cs) * 83492791); let c = g.get(key); if (!c) g.set(key, (c = [])); c.push(j) } snapG = { g, cs }; snapK = sk }
            const { g, cs } = snapG, cx = Math.floor(p[0] / cs), cy = Math.floor(p[1] / cs), cz = Math.floor(p[2] / cs)
            let b = -1, bd = 1e9
            for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let w = -1; w <= 1; w++) { const c = g.get(((cx + u) * 73856093) ^ ((cy + v) * 19349663) ^ ((cz + w) * 83492791)); if (c) for (const j of c) { const d = (aTo[j * 3] - p[0]) ** 2 + (aTo[j * 3 + 1] - p[1]) ** 2 + (aTo[j * 3 + 2] - p[2]) ** 2; if (d < bd) { bd = d; b = j } } }
            return b < 0 ? null : [aTo[b * 3], aTo[b * 3 + 1], aTo[b * 3 + 2]]
        }
        function genBolt(k, SEEDS, O) {
            O = O || {}
            const inside = O.inward || (!O.out && P.growTarget === "inside") // 26c · 26d: Berührung kann auch hineingehen
            const seeds = SEEDS || P.growSeeds || [], out = [], jag = O.jag ?? P.growJag ?? 0.5, br = O.br ?? P.growBranch ?? 0.5, ns = Math.max(1, Math.min(8, Math.round(O.ns ?? P.growStrands ?? 2)))
            const L = O.L ?? 0.3 + 2.4 * Math.pow(P.growLen ?? 0.5, 1.2)
            let budget = 24000
            const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])
            const perp = (d, R) => { const r = nz([R() - 0.5, R() - 0.5, R() - 0.5]), q = r[0] * d[0] + r[1] * d[1] + r[2] * d[2]; return nz([r[0] - d[0] * q, r[1] - d[1] * q, r[2] - d[2] * q]) }
            const line = (a, b, depth, a0, w0, R) => {
                if (budget <= 0) return
                if (inside && depth > 0) { const sb = snapP(b); if (!sb) return; b = sb } // 26c: Gabelungen enden auf der Form
                let pts = [a, b], seg = dist(a, b), dsp = seg * (0.12 + 0.3 * jag)
                const dm = nz([b[0] - a[0], b[1] - a[1], b[2] - a[2]])
                while (seg > 0.03 && pts.length < 257) {
                    const np = [pts[0]]
                    for (let i = 0; i < pts.length - 1; i++) {
                        const p = pts[i], q = pts[i + 1], d = nz([q[0] - p[0], q[1] - p[1], q[2] - p[2]]), o = perp(d, R), m = (R() - 0.5) * 2 * dsp
                        np.push([(p[0] + q[0]) / 2 + o[0] * m, (p[1] + q[1]) / 2 + o[1] * m, (p[2] + q[2]) / 2 + o[2] * m], q)
                    }
                    pts = np; seg /= 2; dsp *= 0.5
                    if (inside) pts = pts.map((p, i) => { if (!i) return p; const s = snapP(p); return s ? [p[0] + (s[0] - p[0]) * 0.8, p[1] + (s[1] - p[1]) * 0.8, p[2] + (s[2] - p[2]) * 0.8] : p }) // 26c: an der Form entlang kriechen
                }
                const poly = []; let acc = a0
                pts.forEach((p, i) => { if (i) acc += dist(pts[i - 1], p); poly.push([p[0], p[1], p[2], acc, w0 * (1 - 0.55 * (i / (pts.length - 1)))]) })
                out.push(poly); budget -= poly.length
                if (depth < 3) { // Gabelungen: seitlich in Laufrichtung, kürzer, dünner
                    const nf = Math.round(br * (4 - depth) * (0.4 + R()))
                    for (let f = 0; f < nf; f++) {
                        const ix = Math.floor((0.12 + 0.7 * R()) * (pts.length - 1)), st = pts[ix], sd = perp(dm, R), fl = dist(a, b) * (0.2 + 0.35 * R()) * (1 - ix / pts.length)
                        if (fl < 0.05) continue
                        line(st, [st[0] + (dm[0] * 0.75 + sd[0] * 0.7) * fl, st[1] + (dm[1] * 0.75 + sd[1] * 0.7) * fl, st[2] + (dm[2] * 0.75 + sd[2] * 0.7) * fl], depth + 1, poly[ix][3], w0 * 0.55, R)
                    }
                }
            }
            // 26d: Zufallsweg – kleine Schritte, jeder rastet auf das nächste Partikel ein; Richtung schwankt (Zacken), Gabelungen zweigen ab
            const walk = (p0, d0, len, depth, a0, w0, R) => {
                if (budget <= 0) return
                const st = 0.055, n = Math.max(3, Math.round(len / st)), pts = [p0]
                let p = p0, d = d0 || nz([R() - 0.5, R() - 0.5, R() - 0.5])
                for (let i = 0; i < n; i++) {
                    d = nz([d[0] + (R() - 0.5) * (0.6 + 1.6 * jag), d[1] + (R() - 0.5) * (0.6 + 1.6 * jag), d[2] + (R() - 0.5) * (0.6 + 1.6 * jag)])
                    const s = snapP([p[0] + d[0] * st, p[1] + d[1] * st, p[2] + d[2] * st]); if (!s) break
                    const q = [s[0] + (R() - 0.5) * 0.012, s[1] + (R() - 0.5) * 0.012, s[2] + (R() - 0.5) * 0.012]
                    if (dist(q, p) < st * 0.25) { d = nz([-d[1], d[0], d[2] + 0.3]); continue } // hängt fest → Richtung wechseln
                    d = nz([q[0] - p[0], q[1] - p[1], q[2] - p[2]]); pts.push(q); p = q
                }
                if (pts.length < 2) return
                const poly = []; let acc = a0
                pts.forEach((q, i) => { if (i) acc += dist(pts[i - 1], q); poly.push([q[0], q[1], q[2], acc, w0 * (1 - 0.6 * (i / (pts.length - 1)))]) })
                out.push(poly); budget -= poly.length
                if (depth < 3) { const nf = Math.round(br * (4 - depth) * (0.5 + R())); for (let k2 = 0; k2 < nf; k2++) { const ix = 1 + Math.floor(R() * (pts.length - 2)); if (ix < 1 || ix >= pts.length) continue; walk(pts[ix], null, len * (0.25 + 0.3 * R()) * (1 - ix / pts.length), depth + 1, poly[ix][3], w0 * 0.55, R) } }
            }
            const link = !O.out && P.growTarget === "link" && seeds.length > 1
            seeds.forEach((sd, si) => {
                const R = rng(1000 + si * 7919 + k * 104729), p0 = [sd[0], sd[1], sd[2]]
                if (link) { // Kette: jeder Punkt zum nächsten (bei zwei Punkten nur einmal), 1–3 Entladungen je Paar
                    if (seeds.length === 2 && si === 1) return
                    const q = seeds[(si + 1) % seeds.length]
                    for (let n = 0; n < Math.ceil(ns / 3); n++) line(p0, [q[0], q[1], q[2]], 0, 0, 1, R)
                    return
                }
                if (inside) { for (let n = 0; n < ns; n++) walk(p0, null, L, 0, 0, 1, R); return } // 26d: Plasmakugel – Zufallsweg über die Form
                for (let n = 0; n < ns; n++) {
                    const d = nz([sd[3] + (R() - 0.5) * 1.2, sd[4] + (R() - 0.5) * 1.2, sd[5] + (R() - 0.5) * 1.2]), l = L * (0.6 + 0.4 * R())
                    line(p0, [p0[0] + d[0] * l, p0[1] + d[1] * l, p0[2] + d[2] * l], 0, 0, 1, R)
                }
            })
            return out
        }
        // Gewitter: Zeitfenster je Schlag, alles aus der Szenen-Zeit → live, Standbild und Video gleich
        const hsh = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
        function boltState(t) {
            if (P.growMode === "static") return { k: 1 + (P.growBoltSeed || 0), g: 1, op: 1 }
            const per = 0.35 + 3.2 * (1 - (P.growFreq ?? 0.5)), k = Math.floor(t / per), off = hsh(k) * per * 0.45, dur = 0.14 + 0.3 * hsh(k + 7), x = t - k * per - off
            if (x < 0 || x > dur) return { k, g: 1, op: 0 }
            const fl = x < dur * 0.35 ? 1 : 0.5 + 0.5 * (hsh(Math.floor(t * 38) + k * 3) > 0.35 ? 1 : 0.3)
            return { k, g: Math.min(1, x / 0.05), op: fl * (1 - Math.max(0, (x - dur * 0.7) / (dur * 0.3))), p: x / dur }
        }
        // 25d: Geflecht (wie „Growing Letters“) – Space Colonization: die Partikel der Form sind Zielpunkte,
        // von den Startpunkten wachsen Äste schrittweise auf die nächstgelegenen zu, bis die Form erschlossen ist.
        // Dicke nach dem Röhren-Prinzip: je mehr Spitzen ein Ast versorgt, desto kräftiger (Wurzel dick, Enden haarfein).
        const formSig = () => N + ":" + aTo[0].toFixed(3) + ":" + aTo[((N * 3) >> 1) - 1].toFixed(3) + ":" + aTo[N * 3 - 1].toFixed(3)
        let vStat = null
        function genVein() {
            const seeds = P.growSeeds || []
            if (!seeds.length) return []
            const R = rng(4242 + seeds.length * 31), dens = P.growVDens ?? 0.7, fine = P.growVFine ?? 0.7, reach = P.growVReach ?? 0.4, spill = P.growVSpill ?? 0.25
            const D = 0.04 - 0.028 * fine, di = D * (5 + 10 * reach), dk = D * 1.7, nA = Math.round(900 + 4600 * dens)
            // Zielpunkte aus den Partikeln (ein Teil leicht nach außen versetzt → Überstand wie im Vorbild)
            const ax = new Float32Array(nA), ay = new Float32Array(nA), az = new Float32Array(nA), alive = new Uint8Array(nA).fill(1)
            for (let i = 0; i < nA; i++) {
                const j = Math.floor(R() * N), o = R() < spill ? (0.03 + R() * 0.16) : 0
                ax[i] = aTo[j * 3] + aNormal[j * 3] * o; ay[i] = aTo[j * 3 + 1] + aNormal[j * 3 + 1] * o; az[i] = aTo[j * 3 + 2] + aNormal[j * 3 + 2] * o
            }
            const oc = D * 1.6, occ = new Set(), ok3 = (x, y, z) => (Math.floor(x / oc) * 73856093) ^ (Math.floor(y / oc) * 19349663) ^ (Math.floor(z / oc) * 83492791)
            for (let j = 0; j < N; j += N > 60000 ? 2 : 1) occ.add(ok3(aTo[j * 3], aTo[j * 3 + 1], aTo[j * 3 + 2]))
            const tol = Math.round(spill * 2.5)
            const inside = (x, y, z) => { const cx = Math.floor(x / oc), cy = Math.floor(y / oc), cz = Math.floor(z / oc); for (let u = -tol; u <= tol; u++) for (let v = -tol; v <= tol; v++) for (let w = -tol; w <= tol; w++) if (occ.has(((cx + u) * 73856093) ^ ((cy + v) * 19349663) ^ ((cz + w) * 83492791))) return true; return false }
            const px = [], py = [], pz = [], par = [], arc = []
            const cs = di, grid = new Map(), key = (x, y, z) => (Math.floor(x / cs) * 73856093) ^ (Math.floor(y / cs) * 19349663) ^ (Math.floor(z / cs) * 83492791)
            // 26a2: nächster Knoten je Ziel wird mitgeführt – neue Knoten prüfen nur die Ziele in ihrer Nähe (statt jede Runde alle Ziele gegen alle Knoten)
            const agrid = new Map(), near = new Int32Array(nA).fill(-1), nd = new Float32Array(nA).fill(di * di)
            for (let a = 0; a < nA; a++) { const k = key(ax[a], ay[a], az[a]); let c = agrid.get(k); if (!c) agrid.set(k, (c = [])); c.push(a) }
            const consider = (n) => {
                const x = px[n], y = py[n], z = pz[n], cx = Math.floor(x / cs), cy = Math.floor(y / cs), cz = Math.floor(z / cs)
                for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let w = -1; w <= 1; w++) {
                    const c = agrid.get(((cx + u) * 73856093) ^ ((cy + v) * 19349663) ^ ((cz + w) * 83492791)); if (!c) continue
                    for (const a of c) { if (!alive[a]) continue; const dx = ax[a] - x, dy = ay[a] - y, dz = az[a] - z, d = dx * dx + dy * dy + dz * dz; if (d < nd[a]) { nd[a] = d; near[a] = n } }
                }
            }
            const add = (x, y, z, p, a) => { const i = px.length; px.push(x); py.push(y); pz.push(z); par.push(p); arc.push(a); const k = key(x, y, z); let c = grid.get(k); if (!c) grid.set(k, (c = [])); c.push(i); consider(i); return i }
            for (const sd of seeds) add(sd[0], sd[1], sd[2], -1, 0)
            let roots = 0
            const fc3 = D * 0.55, fine3 = new Set(), ok3f = (x, y, z) => (Math.floor(x / fc3) * 73856093) ^ (Math.floor(y / fc3) * 19349663) ^ (Math.floor(z / fc3) * 83492791)
            const MAXN = 30000, t0 = performance.now() // 26a2: schneller gerechnet → etwas mehr Knoten erlaubt
            let acc = new Map()
            let it = 0
            for (; it < 2500 && px.length < MAXN && performance.now() - t0 < 1400; it++) {
                acc.clear()
                let any = false
                for (let a = 0; a < nA; a++) {
                    if (!alive[a]) continue
                    const best = near[a], bd = nd[a], x = ax[a], y = ay[a], z = az[a]
                    if (best < 0) continue
                    if (bd < dk * dk) { alive[a] = 0; continue }
                    const l = Math.sqrt(bd), e = acc.get(best) || [0, 0, 0, 0]
                    e[0] += (x - px[best]) / l; e[1] += (y - py[best]) / l; e[2] += (z - pz[best]) / l; e[3]++; acc.set(best, e)
                }
                for (const [n, e] of acc) {
                    const l = Math.hypot(e[0], e[1], e[2]); if (l < 1e-4) continue
                    const j = 0.12 // etwas Zufall, sonst pendeln Äste zwischen zwei gleich weiten Zielen
                    let dx = e[0] / l + (R() - 0.5) * j, dy = e[1] / l + (R() - 0.5) * j, dz = e[2] / l + (R() - 0.5) * j
                    const m = Math.hypot(dx, dy, dz); dx /= m; dy /= m; dz /= m
                    const nx2 = px[n] + dx * D, ny2 = py[n] + dy * D, nz2 = pz[n] + dz * D
                    if (!inside(nx2, ny2, nz2)) continue // nicht über Lücken (z. B. zwischen Buchstaben) wachsen
                    { const fk = ok3f(nx2, ny2, nz2); if (fine3.has(fk)) continue; fine3.add(fk) } // 26a2: kein zweiter Knoten auf derselben Stelle (Pendeln → Klumpen, Endlosschleife)
                    add(nx2, ny2, nz2, n, arc[n] + D); any = true
                    if (px.length >= MAXN) break
                }
                if (!any) {
                    // nichts in Reichweite: Startpunkte, die noch keinen Ast haben, wachsen aufs nächste Ziel zu
                    let moved = false
                    for (let si = 0; si < seeds.length; si++) {
                        if (par.indexOf(si) >= 0) continue
                        let best = -1, bd = 1e9
                        for (let a = 0; a < nA; a++) if (alive[a]) { const d = (ax[a] - px[si]) ** 2 + (ay[a] - py[si]) ** 2 + (az[a] - pz[si]) ** 2; if (d < bd) { bd = d; best = a } }
                        if (best < 0 || bd < di * di) continue
                        const l = Math.sqrt(bd); add(px[si] + (ax[best] - px[si]) / l * D, py[si] + (ay[best] - py[si]) / l * D, pz[si] + (az[best] - pz[si]) / l * D, si, arc[si] + D); moved = true
                    }
                    if (!moved) {
                        let left = 0; for (let a = 0; a < nA; a++) left += alive[a]
                        if (left < nA * 0.04 || roots >= 140) break // 26a2: mehr Sprung-Wurzeln → Form wird vollständig erschlossen
                        // nächstes unerschlossenes Ziel zum bisherigen Geflecht suchen → dort neue Wurzel (Sprung wird nicht gezeichnet)
                        let ba = -1, bn = -1, bd = 1e9
                        for (let a = 0; a < nA; a += 3) if (alive[a]) for (let q = 0; q < px.length; q += Math.max(1, (px.length / 400) | 0)) { const d = (ax[a] - px[q]) ** 2 + (ay[a] - py[q]) ** 2 + (az[a] - pz[q]) ** 2; if (d < bd) { bd = d; ba = a; bn = q } }
                        if (ba < 0) break
                        add(ax[ba], ay[ba], az[ba], -1, arc[bn] + Math.sqrt(bd) * 0.5); roots++
                        alive[ba] = 0
                    }
                }
            }
            // Röhren-Prinzip: Spitzen zählen, von außen nach innen aufsummieren
            const n = px.length, cnt = new Float32Array(n).fill(1), ch = Array.from({ length: n }, () => [])
            vStat = { n, ms: Math.round(performance.now() - t0), capped: n >= MAXN || performance.now() - t0 >= 1400 || it >= 2500, it, roots, left: (() => { let l = 0; for (let a = 0; a < nA; a++) l += alive[a]; return l / nA })() } // 26a2
            for (let i = n - 1; i >= 0; i--) if (par[i] >= 0) { cnt[par[i]] += cnt[i]; ch[par[i]].push(i) }
            let mx = 1; for (let i = 0; i < n; i++) mx = Math.max(mx, cnt[i])
            const wOf = (i) => Math.min(1, 0.06 + Math.pow(cnt[i] / mx, 0.42))
            const pt = (i) => [px[i], py[i], pz[i], arc[i], wOf(i)]
            // Ketten: dem kräftigsten Kind folgen, die anderen beginnen eigene Linien am Abzweig
            const out = [], st = []
            for (let i = 0; i < n; i++) if (par[i] < 0) st.push(i)
            while (st.length) {
                let cur = st.pop(); const poly = [pt(cur)]
                // 26a: Abzweig beginnt in der eigenen Stärke (nicht der des Elternasts) – sonst stapeln sich dicke Enden zu hellen Punkten
                if (par[cur] >= 0) { const q = pt(par[cur]); q[4] = wOf(cur); poly.unshift(q) }
                else if (ch[cur].length) poly[0][4] = Math.min(poly[0][4], wOf(ch[cur].slice().sort((a, b) => cnt[b] - cnt[a])[0]) * 0.75)
                while (ch[cur].length) {
                    const c = ch[cur].slice().sort((a, b) => cnt[b] - cnt[a])
                    for (let q = 1; q < c.length; q++) st.push(c[q])
                    cur = c[0]; poly.push(pt(cur))
                }
                if (poly.length > 1) out.push(poly)
            }
            return out
        }
        // 26e: Netz – Knoten gleichmäßig in der Form (Poisson), verbunden nach dem Beta-Skelett (Gabriel ↔ RNG): geschlossene Maschen,
        // Kanten in der Mitte dünn, an den Enden breit → an den Knoten wachsen sie zu „Schwimmhäuten“ zusammen
        let nStat = null
        function genNet() {
            const seeds = P.growSeeds || [], R = rng(9157 + seeds.length * 17)
            const dens = P.growNDens ?? 0.5, mesh = P.growNMesh ?? 0.6, web = P.growNWeb ?? 0.5, t0 = performance.now()
            let mnx = 1e9, mny = 1e9, mnz = 1e9, mxx = -1e9, mxy = -1e9, mxz = -1e9
            for (let j = 0; j < N; j += 7) { const x = aTo[j * 3], y = aTo[j * 3 + 1], z = aTo[j * 3 + 2]; if (x < mnx) mnx = x; if (x > mxx) mxx = x; if (y < mny) mny = y; if (y > mxy) mxy = y; if (z < mnz) mnz = z; if (z > mxz) mxz = z }
            const ext = Math.max(0.2, mxx - mnx, mxy - mny), r = ext * (0.11 - 0.085 * dens), cs = r, H = (x, y, z, s) => (Math.floor(x / s) * 73856093) ^ (Math.floor(y / s) * 19349663) ^ (Math.floor(z / s) * 83492791)
            // Knoten: zufällige Partikel, Mindestabstand r
            const nx = [], ny = [], nz = [], grid = new Map()
            const free = (x, y, z) => { const cx = Math.floor(x / cs), cy = Math.floor(y / cs), cz = Math.floor(z / cs); for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let w = -1; w <= 1; w++) { const c = grid.get(((cx + u) * 73856093) ^ ((cy + v) * 19349663) ^ ((cz + w) * 83492791)); if (c) for (const i of c) if ((nx[i] - x) ** 2 + (ny[i] - y) ** 2 + (nz[i] - z) ** 2 < r * r) return false } return true }
            for (let k = 0; k < Math.min(30000, N * 2) && nx.length < 1800; k++) {
                const j = Math.floor(R() * N), x = aTo[j * 3], y = aTo[j * 3 + 1], z = aTo[j * 3 + 2]
                if (!free(x, y, z)) continue
                const i = nx.length; nx.push(x); ny.push(y); nz.push(z); const key = H(x, y, z, cs); let c = grid.get(key); if (!c) grid.set(key, (c = [])); c.push(i)
            }
            const n = nx.length; if (n < 2) return []
            // Form-Test (wie Geflecht): Kante darf keine Lücke überspringen
            const oc = r * 0.45, occ = new Set()
            for (let j = 0; j < N; j += N > 60000 ? 2 : 1) occ.add(H(aTo[j * 3], aTo[j * 3 + 1], aTo[j * 3 + 2], oc))
            const inside = (x, y, z) => { const cx = Math.floor(x / oc), cy = Math.floor(y / oc), cz = Math.floor(z / oc); for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let w = -1; w <= 1; w++) if (occ.has(((cx + u) * 73856093) ^ ((cy + v) * 19349663) ^ ((cz + w) * 83492791))) return true; return false }
            // Kanten: Beta-Skelett – Maschen 0 = RNG (luftig), 1 = Gabriel (dicht, viele Dreiecke)
            const beta = 2 - Math.max(0, Math.min(1, mesh)), reach = r * 2.6, cs2 = reach, g2 = new Map()
            for (let i = 0; i < n; i++) { const key = H(nx[i], ny[i], nz[i], cs2); let c = g2.get(key); if (!c) g2.set(key, (c = [])); c.push(i) }
            const near = (x, y, z, fn) => { const cx = Math.floor(x / cs2), cy = Math.floor(y / cs2), cz = Math.floor(z / cs2); for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (let w = -1; w <= 1; w++) { const c = g2.get(((cx + u) * 73856093) ^ ((cy + v) * 19349663) ^ ((cz + w) * 83492791)); if (c) for (const i of c) fn(i) } }
            const E = [], adj = Array.from({ length: n }, () => [])
            for (let a = 0; a < n; a++) {
                near(nx[a], ny[a], nz[a], (b) => {
                    if (b <= a) return
                    const dx = nx[b] - nx[a], dy = ny[b] - ny[a], dz = nz[b] - nz[a], d = Math.sqrt(dx * dx + dy * dy + dz * dz); if (d > reach || d < 1e-6) return
                    const Rb = (beta * d) / 2, s = beta / 2
                    const c1x = nx[a] + dx * s, c1y = ny[a] + dy * s, c1z = nz[a] + dz * s, c2x = nx[b] - dx * s, c2y = ny[b] - dy * s, c2z = nz[b] - dz * s
                    let blocked = false
                    near((nx[a] + nx[b]) / 2, (ny[a] + ny[b]) / 2, (nz[a] + nz[b]) / 2, (c) => { if (blocked || c === a || c === b) return; if ((nx[c] - c1x) ** 2 + (ny[c] - c1y) ** 2 + (nz[c] - c1z) ** 2 < Rb * Rb && (nx[c] - c2x) ** 2 + (ny[c] - c2y) ** 2 + (nz[c] - c2z) ** 2 < Rb * Rb) blocked = true })
                    if (blocked) return
                    for (const t of [0.25, 0.5, 0.75]) if (!inside(nx[a] + dx * t, ny[a] + dy * t, nz[a] + dz * t)) return
                    E.push([a, b, d]); adj[a].push([b, d]); adj[b].push([a, d])
                })
            }
            // Wuchs-Reihenfolge: kürzester Weg von den Startpunkten (Dijkstra, einfache Liste reicht bei < 2000 Knoten)
            const arc = new Float32Array(n).fill(1e9), done = new Uint8Array(n)
            const starts = seeds.length ? seeds : [[nx[0], ny[0], nz[0]]]
            for (const sd of starts) { let bi = 0, bd = 1e9; for (let i = 0; i < n; i++) { const d = (nx[i] - sd[0]) ** 2 + (ny[i] - sd[1]) ** 2 + (nz[i] - sd[2]) ** 2; if (d < bd) { bd = d; bi = i } } arc[bi] = 0 }
            for (;;) {
                let u = -1, best = 1e9; for (let i = 0; i < n; i++) if (!done[i] && arc[i] < best) { best = arc[i]; u = i }
                if (u < 0) break
                done[u] = 1; for (const [v, d] of adj[u]) if (arc[u] + d < arc[v]) arc[v] = arc[u] + d
            }
            let mA = 0; for (let i = 0; i < n; i++) if (arc[i] < 1e9) mA = Math.max(mA, arc[i])
            for (let i = 0; i < n; i++) if (arc[i] >= 1e9) arc[i] = mA * (0.7 + 0.3 * R()) // Inseln ohne Verbindung wachsen gegen Ende mit
            // Kanten als leicht gebogene Stränge: Enden breit, Mitte schmal (Knoten verschmelzen)
            const mid = 0.16 + 0.4 * (1 - web), ex = 1.2 + 2.6 * web, out = []
            for (const [a0, b0, d] of E) {
                const a = arc[a0] <= arc[b0] ? a0 : b0, b = a === a0 ? b0 : a0
                const bend = (R() - 0.5) * 0.18 * d, px = (R() - 0.5), py = (R() - 0.5), pz = (R() - 0.5)
                const poly = []
                for (const t of [0, 0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92, 1]) {
                    const k = Math.sin(Math.PI * t) * bend, w = mid + (1 - mid) * Math.pow(Math.abs(2 * t - 1), ex)
                    poly.push([nx[a] + (nx[b] - nx[a]) * t + px * k, ny[a] + (ny[b] - ny[a]) * t + py * k, nz[a] + (nz[b] - nz[a]) * t + pz * k, arc[a] + t * d, w])
                }
                out.push(poly)
            }
            nStat = { nodes: n, edges: E.length, ms: Math.round(performance.now() - t0) }
            return out
        }
        function gen() {
            if (isBolt()) return genBolt(boltK)
            if (P.growKind === "vein") return genVein()
            if (P.growKind === "net") return genNet() // 26e
            const seeds = P.growSeeds || [], out = []
            const L = 0.25 + 2.2 * Math.pow(P.growLen ?? 0.5, 1.3), st = 0.035, br = P.growBranch ?? 0.5, cu = P.growCurl ?? 0.5, ns = Math.max(1, Math.min(8, Math.round(P.growStrands ?? 3)))
            let budget = 30000
            const grow = (p, d, len, depth, a0, w0, R) => {
                const n = Math.max(2, Math.round(len / st)), ph = R() * 100, pts = [[p[0], p[1], p[2], a0, w0]]
                let pos = p.slice(), dir = d.slice()
                for (let i = 1; i <= n && budget > 0; i++, budget--) {
                    const u = i / n
                    dir = nz([dir[0] + (Math.sin(pos[1] * 2.3 + ph) * 0.32 + (R() - 0.5) * 0.25) * cu, dir[1] + (Math.sin(pos[2] * 2.1 + ph * 1.3) * 0.32 + (R() - 0.5) * 0.25) * cu, dir[2] + (Math.sin(pos[0] * 2.5 + ph * 0.7) * 0.32 + (R() - 0.5) * 0.25) * cu])
                    pos = [pos[0] + dir[0] * st, pos[1] + dir[1] * st, pos[2] + dir[2] * st]
                    const w = w0 * Math.pow(1 - u, 0.75)
                    pts.push([pos[0], pos[1], pos[2], a0 + i * st, w])
                    if (depth < 3 && i > 3 && i < n - 3 && out.length < 700 && R() < br * 0.09) { // Abzweig: seitlich weg, kürzer, dünner
                        const r = nz([R() - 0.5, R() - 0.5, R() - 0.5]), sd = nz([dir[1] * r[2] - dir[2] * r[1], dir[2] * r[0] - dir[0] * r[2], dir[0] * r[1] - dir[1] * r[0]])
                        grow(pos, nz([dir[0] * 0.55 + sd[0] * 0.85, dir[1] * 0.55 + sd[1] * 0.85, dir[2] * 0.55 + sd[2] * 0.85]), len * (1 - u) * (0.5 + 0.35 * R()), depth + 1, a0 + i * st, w * 0.75, R)
                    }
                }
                if (pts.length > 1) out.push(pts)
            }
            seeds.forEach((sd, si) => {
                const R = rng(1000 + si * 7919)
                for (let k = 0; k < ns; k++) {
                    const d = nz([sd[3] + (R() - 0.5) * 1.1, sd[4] + (R() - 0.5) * 1.1, sd[5] + (R() - 0.5) * 1.1])
                    grow([sd[0], sd[1], sd[2]], d, L * (0.6 + 0.4 * R()), 0, 0, 1, R)
                }
            })
            return out
        }
        function build() {
            lines = gen()
            if (mesh) { group.remove(mesh); mesh.geometry.dispose(); mesh = null }
            const r = makeGeo(lines); maxA = r.maxA
            if (!r.g) return
            mesh = new THREE.Mesh(r.g, mat); mesh.frustumCulled = false; mesh.renderOrder = -1; group.add(mesh)
        }
        const lineR = (i) => ((i * 0.6180339887) % 1 + 0.0137) % 1
        // 26b: dieselbe Impuls-Rechnung wie im Shader – fürs Standbild (eingefrorener Moment)
        const gh = (x) => { const s = Math.sin(x) * 43758.5453; return s - Math.floor(s) }
        function impAt(a, r, t) {
            const fq = P.growImpFreq ?? 0.5, per = 7 - 6 * fq, vel = 0.25 + 1.95 * (P.growImpSpeed ?? 0.5), L = t * vel - a, cyc = Math.floor(L / (per * vel)), d = L - cyc * per * vel
            const fire = gh(r * 13.1 + cyc * 0.37) < 0.35 + 0.65 * fq ? 1 : 0, wave = L >= 0 ? fire * Math.exp(-d / 0.11) : 0
            const fk = P.growImpFlick ?? 0.3, fc = Math.floor(t * 3 + r * 7), fl = (gh(r * 91.7 + fc) >= 1 - 0.08 * fk ? 1 : 0) * (0.6 + 0.4 * Math.sin(t * 23 + r * 40))
            return Math.max(wave, fl * fk)
        }
        function makeGeo(lines) {
            let nv = 0, ni = 0, maxA = 0.001
            for (const l of lines) { nv += l.length * 2; ni += (l.length - 1) * 6; for (const q of l) maxA = Math.max(maxA, q[3]) }
            if (!nv) return { g: null, maxA }
            const pos = new Float32Array(nv * 3), pv = new Float32Array(nv * 4), nx = new Float32Array(nv * 4), sd = new Float32Array(nv), aa = new Float32Array(nv), ww = new Float32Array(nv), rr = new Float32Array(nv), ix = new Uint32Array(ni)
            let v = 0, k = 0, li = 0
            for (const l of lines) {
                const v0 = v, lr = lineR(li++) // 26b: Zufall je Strang (Impulse)
                for (let i = 0; i < l.length; i++) {
                    const q = l[i], a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)]
                    for (const side of [-1, 1]) {
                        pos.set([q[0], q[1], q[2]], v * 3); pv.set([a[0], a[1], a[2], a[3]], v * 4); nx.set([b[0], b[1], b[2], b[3]], v * 4)
                        sd[v] = side; aa[v] = q[3]; ww[v] = q[4]; rr[v] = lr; v++
                    }
                    if (i < l.length - 1) { const o = v0 + i * 2; ix.set([o, o + 1, o + 2, o + 1, o + 3, o + 2], k); k += 6 }
                }
            }
            const g = new THREE.BufferGeometry()
            g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("aPrev", new THREE.BufferAttribute(pv, 4)); g.setAttribute("aNext", new THREE.BufferAttribute(nx, 4))
            g.setAttribute("aSide", new THREE.BufferAttribute(sd, 1)); g.setAttribute("aA", new THREE.BufferAttribute(aa, 1)); g.setAttribute("aW", new THREE.BufferAttribute(ww, 1)); g.setAttribute("aR", new THREE.BufferAttribute(rr, 1))
            g.setIndex(new THREE.BufferAttribute(ix, 1))
            return { g, maxA }
        }
        // 25c: Einschlag beim Berühren – eigener kurzer Blitz am Berührungspunkt (flackert ~0,3 s, verlischt)
        const U2 = { ...U, uGrow: { value: 1 }, uMaxA: { value: 1 }, uSway: { value: 0 }, uThick: { value: 0.01 }, uCol: { value: new THREE.Color() }, uOp: { value: 0 }, uCore: { value: 1 }, uBoltX: { value: -1 }, uGrLight: { value: 0 } } // 26c: Berührungs-Blitz mit Kern + Impuls
        const mat2 = new THREE.ShaderMaterial({ uniforms: U2, vertexShader: GROW_VS, fragmentShader: GROW_FS, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })
        mat2.blending = THREE.CustomBlending; mat2.blendSrc = mat2.blendSrcAlpha = THREE.OneFactor; mat2.blendDst = mat2.blendDstAlpha = THREE.OneMinusSrcAlphaFactor
        let tmesh = null, tStart = -1e9
        function strike(sd) {
            const tl = genBolt(Math.floor(Math.random() * 1e6), [sd], { out: !P.touchBoltIn, inward: !!P.touchBoltIn, jag: 0.62, br: 0.6, ns: 3, L: 0.25 + 1.5 * Math.pow(P.touchBoltLen ?? 0.5, 1.2) }) // 26d: auch in die Form
            if (tmesh) { group.remove(tmesh); tmesh.geometry.dispose(); tmesh = null }
            const r = makeGeo(tl); if (!r.g) return
            U2.uMaxA.value = r.maxA
            tmesh = new THREE.Mesh(r.g, mat2); tmesh.frustumCulled = false; tmesh.renderOrder = -1; tmesh.visible = false; group.add(tmesh)
            tStart = T
        }
        function tickStrike() {
            if (!tmesh) return 0
            const x = T - tStart, dur = 0.32
            if (x < 0 || x > dur) { tmesh.visible = false; if (x > dur + 1) { group.remove(tmesh); tmesh.geometry.dispose(); tmesh = null } return 0 }
            const fl = x < dur * 0.35 ? 1 : (Math.sin(T * 240) > -0.2 ? 1 : 0.35)
            const c = parseColor(P.touchBoltCol || "#BFE3FF")
            U2.uCol.value.setRGB(c.r, c.g, c.b); U2.uOp.value = fl * (1 - Math.max(0, (x - dur * 0.6) / (dur * 0.4))); U2.uGrow.value = Math.min(1, x / 0.045); U2.uThick.value = (0.004 + 0.05 * Math.pow(0.3, 1.3)) * 0.6; U2.uBoltX.value = (x / dur) * 1.5 // 26c
            return U2.uOp.value
        }
        const dense = () => P.growKind === "vein" || P.growKind === "net" // 26e: Geflecht und Netz verhalten sich gleich
        const dur = () => (6 - 4.8 * (P.growSpeed ?? 0.5)) * (dense() ? 1.6 : 1)
        const ease = (x) => 1 - Math.pow(1 - x, 2.2)
        function value(t) {
            const m = P.growMode || "reveal", D = dur()
            if (m === "static") return 1
            if (m === "loop") { const per = D * 1.7 + 2, x = (((t % per) + per) % per); return x < D ? ease(x / D) : x < D + 1.5 ? 1 : x < D * 1.7 + 1.5 ? 1 - ease((x - D - 1.5) / (D * 0.7)) : 0 }
            return Math.min(1, Math.max(0, ease((t - start) / D)))
        }
        const thick = () => (0.004 + 0.05 * Math.pow(P.growThick ?? 0.35, 1.3)) * (P.growKind === "bolt" ? 0.55 : P.growKind === "vein" ? 0.5 : P.growKind === "net" ? 0.8 : 1) // Blitze und Geflecht feiner, Netz etwas kräftiger
        const colHex = () => P.growColor || P.particleColor || "#EBEAE4"
        function tick(pxH) {
            tickStrike()
            const on = !!P.growOn && (P.growSeeds || []).length > 0, sk = JSON.stringify(P.growSeeds || []) + (on ? "1" : "0")
            if (sk !== skey) { if (skey !== null && on) start = T; skey = sk } // neue Startpunkte bzw. eingeschaltet → wächst neu (beim Laden übernimmt der Auftritt)
            if (!on) { if (mesh) mesh.visible = false; return }
            const bs = isBolt() ? boltState(T) : null
            if (bs) boltK = bs.k
            const k = JSON.stringify([P.growSeeds, P.growLen, P.growBranch, P.growStrands, P.growCurl, P.growKind, bs ? [bs.k, P.growJag, P.growTarget] : 0])
            const vein = dense(), kk = P.growKind === "vein" ? k + JSON.stringify([P.growVDens, P.growVFine, P.growVReach, P.growVSpill, formSig()]) : P.growKind === "net" ? k + JSON.stringify([P.growNDens, P.growNMesh, P.growNWeb, formSig()]) : k
            if (kk !== gkey) {
                if (!vein || !mesh) { gkey = kk; build() }
                else if (pendK !== kk) { pendK = kk; pendAt = performance.now() }
                else if (performance.now() - pendAt > 260) { gkey = kk; pendK = ""; build() }
            }
            if (!mesh) return
            { const im = !!P.growImpOn && dense(); U.uImpOn.value = im ? 1 : 0; U.uImpFreq.value = P.growImpFreq ?? 0.5; U.uImpSpeed.value = P.growImpSpeed ?? 0.5; U.uImpFlick.value = P.growImpFlick ?? 0.3; U.uImpBright.value = P.growImpBright ?? 0.7
              const ic2 = parseColor(P.growImpColor || colHex()); U.uImpCol.value.setRGB(ic2.r, ic2.g, ic2.b); U.uGrLight.value = P.growLight === false || isBolt() ? 0 : 1 } // 26b: Blitze leuchten selbst – kein Schatten
            U.uCore.value = isBolt() ? 1 : 0; U.uBoltX.value = bs && bs.op > 0 && bs.p != null ? bs.p * 1.5 : -1 // 26c
            const c = parseColor(colHex())
            U.uCol.value.setRGB(c.r, c.g, c.b); U.uOp.value = (P.growOpacity ?? 0.9) * (bs ? bs.op : 1); U.uSway.value = bs ? 0 : (P.growSway ?? 0.4) * (dense() ? 0.35 : 1); U.uThick.value = thick()
            // 26a: Auftritt/Zerfallen – solange die Partikel unterwegs sind, ist das Wachstum weg und wächst danach neu heraus
            const ex = uniforms.uExplode.value, inF = ex <= 0.001 ? 1 : ease(Math.min(1, Math.max(0, (1 - ex - 0.2) / 0.8)))
            if (bs) U.uOp.value *= inF
            U.uGrow.value = (bs ? bs.g : value(T)) * inF; U.uMaxA.value = maxA; U.uPxH.value = pxH || 1000
            mesh.visible = (!bs || bs.op > 0) && inF > 0.001
        }
        function show(b) { if (mesh) mesh.visible = !!b && !!P.growOn && (P.growSeeds || []).length > 0 && U.uOp.value > 0.001; if (tmesh) tmesh.visible = !!b && U2.uOp.value > 0.001 && T - tStart <= 0.32 }
        // Export: gleiche Rechnung auf der CPU → Polygone in Pixeln (zur Spitze dünner, an der Wachstumsfront abgeschnitten)
        const v4 = new THREE.Vector4()
        function ribbon(pts, kw) {
            const Lf = [], Rt = []
            for (let i = 0; i < pts.length; i++) {
                const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]
                let dx = b[0] - a[0], dy = b[1] - a[1]; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl
                const hw = pts[i][2] * kw; Lf.push([pts[i][0] - dy * hw, pts[i][1] + dx * hw]); Rt.push([pts[i][0] + dy * hw, pts[i][1] - dx * hw])
            }
            return Lf.concat(Rt.reverse())
        }
        function exportPolys(cam, Wo, Ho, t) {
            if (!P.growOn || !mesh || !lines.length) return null
            group.updateMatrixWorld(); cam.updateMatrixWorld()
            const bs = isBolt() ? boltState(t) : null // Standbild zwischen zwei Schlägen: der letzte Blitz steht voll
            const front = (bs ? (bs.op > 0 ? bs.g : 1) : value(t)) * maxA, sw = bs ? 0 : (P.growSway ?? 0.4) * (dense() ? 0.35 : 1), th = thick(), p11 = cam.projectionMatrix.elements[5], polys = []
            const disp = (q) => { const a = q[3], k = sw * 0.09 * Math.min(a, 1.5); return [q[0] + k * Math.sin(t * 1.1 + a * 3 + q[1] * 2), q[1] + k * Math.sin(t * 0.9 + a * 2.6 + q[2] * 2 + 1.7), q[2] + k * Math.sin(t * 0.8 + a * 2.2 + q[0] * 2 + 3.1)] }
            const proj = (q) => { const d = disp(q); v4.set(d[0], d[1], d[2], 1).applyMatrix4(group.matrixWorld).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix); if (v4.w <= 0.01) return null; return [(v4.x / v4.w * 0.5 + 0.5) * Wo, (0.5 - v4.y / v4.w * 0.5) * Ho, v4.w] }
            const hot = [], impOn = !!P.growImpOn && dense() && !bs, camZ = uniforms.uCamZ.value
            let li = -1
            for (const l of lines) {
                li++
                const pts = [], lr = lineR(li), hp = []
                let wsum = 0
                for (let i = 0; i < l.length; i++) {
                    let q = l[i]
                    if (q[3] > front) { if (!i) break; const a = l[i - 1], f = (front - a[3]) / Math.max(1e-6, q[3] - a[3]); q = a.map((v, j) => v + (q[j] - v) * f); q[3] = front }
                    const s = proj(q); if (!s) { pts.length = 0; break }
                    const tip = Math.min(1, Math.max(0, (front - q[3]) / 0.06)), tp = tip * tip * (3 - 2 * tip)
                    pts.push([s[0], s[1], Math.max(0.5, q[4] * th * p11 / s[2] * Ho / 2 * tp)]); wsum += s[2]
                    if (impOn) hp.push(impAt(q[3], lr, t) * (P.growImpBright ?? 0.7))
                    if (q[3] >= front) break
                }
                if (pts.length < 2) continue
                // 26b: wie auf der Bühne – weiter hinten blasser (vorher im Standbild überall voll → wirkte kräftiger)
                const vF = Math.min(1, Math.max(-1, (camZ - wsum / pts.length) / 1.2)) * 0.5 + 0.5, kd = 0.55 + 0.45 * vF
                if (impOn) { // zusammenhängende helle Stücke als eigene, etwas breitere Pfade
                    let run = []
                    const flush = () => { if (run.length >= 2) { const pp = run.map((j) => pts[j]), am = run.reduce((s2, j) => Math.max(s2, hp[j]), 0); hot.push({ p: ribbon(pp, 1.15), a: Math.min(1, am) }) } run = [] }
                    for (let j = 0; j < pts.length; j++) { if (hp[j] > 0.12) run.push(j); else flush() }
                    flush()
                }
                const Lf = [], Rt = []
                for (let i = 0; i < pts.length; i++) {
                    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]
                    let dx = b[0] - a[0], dy = b[1] - a[1]; const dl = Math.hypot(dx, dy) || 1; dx /= dl; dy /= dl
                    const hw = pts[i][2]
                    Lf.push([pts[i][0] - dy * hw, pts[i][1] + dx * hw]); Rt.push([pts[i][0] + dy * hw, pts[i][1] - dx * hw])
                }
                const pg = Lf.concat(Rt.reverse()); pg.k = kd; polys.push(pg)
            }
            return { polys, col: colHex(), a: (P.growOpacity ?? 0.9) * (bs && bs.op > 0 ? Math.max(0.5, bs.op) : 1), hot: hot.length ? { polys: hot, col: (() => { const c = parseColor(P.growImpColor || colHex()); return "#" + [c.r, c.g, c.b].map((v) => Math.round(Math.min(1, v + (1 - v) * 0.35) * 255).toString(16).padStart(2, "0")).join("") })() } : null }
        }
        return { tick, show, exportPolys, strike, restart() { start = T }, get on() { return !!mesh && mesh.visible }, get stat() { return P.growKind === "net" ? nStat : vStat } }
    })()
    // außen = Schein überall, innen = nur wo es dicht ist (Dichte leuchtet)
    const GLOW_K = "clamp(a * 1.8 * pow(uOut, 1.4) + smoothstep(0.3, 0.95, a) * 1.3 * pow(uIn, 1.3), 0.0, 0.95)" // 11d: vorher linear, max. 1,1 / 0,75
    const compMat = new THREE.ShaderMaterial({
        uniforms: { tGlow: { value: null }, uCol: { value: new THREE.Color() }, uOut: { value: 0.5 }, uIn: { value: 0.3 }, uCurve: { value: 1 }, uLike: { value: 0 }, uVar: { value: 0 }, uHot: { value: new THREE.Color() } }, vertexShader: QUAD_VS,
        fragmentShader: `precision mediump float; uniform sampler2D tGlow; uniform vec3 uCol, uHot; uniform float uOut, uIn, uCurve, uLike, uVar; varying vec2 vUv;
          void main(){ vec4 t4 = texture2D(tGlow, vUv); float a = t4.a;
            // 13b: „wie Partikel“ = Farbe aus dem weichgezeichneten Bild selbst (Verlauf, Glitch-Farben …)
            vec3 gc = uLike > 0.5 ? t4.rgb / max(t4.a, 0.004) : uCol;
            // Kurve: 0 klassisch · 1 gedeckelt (dichte Stellen brennen nicht aus) · 2 Hof (weich und breit)
            a = uCurve < 0.5 ? a : (uCurve < 1.5 ? a / (a + 0.35) * 1.35 : pow(a, 0.55) * 0.72); float k = ${GLOW_K};
            if (uVar < 0.5) { gl_FragColor = vec4(gc * k, k); return; }
            // 14e: Leuchten auf hellem Grund – liegt unter der Form, normal überblendet (wie Tusche auf Papier)
            vec3 hot = uLike > 0.5 ? gc : uHot;
            if (uVar < 1.5) { float c = smoothstep(0.3, 0.85, a); vec3 col = mix(hot, pow(hot, vec3(1.8)) * 0.5, c); float kk = max(k, c * 0.8); gl_FragColor = vec4(col * kk, kk); }
            else if (uVar < 2.5) { float r = smoothstep(0.03, 0.15, a) * (1.0 - smoothstep(0.2, 0.5, a)); vec3 col = mix(vec3(0.20, 0.18, 0.165), hot, r * 0.85); float kk = clamp(k * 0.55 + r * 0.12, 0.0, 0.6); gl_FragColor = vec4(col * kk, kk); }
            else { float ks = smoothstep(0.02, 0.55, a) * (0.14 + 0.3 * uOut); vec3 sm = mix(vec3(0.16, 0.15, 0.14), hot * 0.25, 0.2); float kc = k * 0.6; gl_FragColor = vec4(hot * kc + sm * ks * (1.0 - kc), kc + ks * (1.0 - kc)); } }`,
        transparent: true, depthTest: false, depthWrite: false,
    })
    compMat.blending = THREE.CustomBlending; compMat.blendSrc = THREE.OneFactor; compMat.blendSrcAlpha = THREE.OneFactor
    const compScene = new THREE.Scene(); compScene.add(new THREE.Mesh(quadGeo, compMat))
    let gA = null, gB = null, gC = null
    function glowTargets(w, h) {
        if (gA && gA.width === w && gA.height === h) return
        if (gA) { gA.dispose(); gB.dispose(); gC.dispose() }
        const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false }
        gA = new THREE.WebGLRenderTarget(w, h, o); gB = new THREE.WebGLRenderTarget(w, h, o); gC = new THREE.WebGLRenderTarget(w, h, o)
    }
    // rendert die Szene (Punkte + Fell) in halber Auflösung und zeichnet weich; ppu = Pixel je Welteinheit im Ziel
    function renderGlow(cam, w, h, ppu) {
        glowTargets(w, h)
        const sScale = uniforms.uScale.value, sPass = uniforms.uPass.value, sRes = fur.U.uRes.value.clone(), sDpr = fur.U.uDpr.value, vis = fur.mesh.visible
        uniforms.uScale.value = sScale * 0.5; uniforms.uPass.value = 0; uniforms.uGlowPass.value = 1
        fur.U.uRes.value.set(w, h); fur.U.uDpr.value = sDpr * 0.5; fur.mesh.visible = !!P.furOn && !!P.glowOn
        renderer.setRenderTarget(gA); renderer.setClearColor(0x000000, 0); renderer.clear(); renderer.render(scene, cam)
        uniforms.uScale.value = sScale; uniforms.uPass.value = sPass; uniforms.uGlowPass.value = 0
        fur.U.uRes.value.copy(sRes); fur.U.uDpr.value = sDpr; fur.mesh.visible = vis
        const rpx = (0.02 + 0.43 * Math.pow(P.glowRadius ?? 0.5, 1.5)) * ppu, st = Math.max(0.5, rpx / 5)
        for (const k of [1, 1.9]) {
            blurMat.uniforms.tSrc.value = gA.texture; blurMat.uniforms.uDir.value.set((st * k) / w, 0)
            renderer.setRenderTarget(gB); renderer.render(blurScene, quadCam)
            blurMat.uniforms.tSrc.value = gB.texture; blurMat.uniforms.uDir.value.set(0, (st * k) / h)
            renderer.setRenderTarget(gA); renderer.render(blurScene, quadCam)
        }
        if (P.beamOn && (P.beamAmt || 0) > 0) { // 24f: Strahlen – gA (Schein) → gB fein verschmiert → gC lang verschmiert + Schein
            const d = P.beamDir || [0.7, -0.7], L = (0.04 + 0.6 * Math.pow(P.beamLen ?? 0.5, 1.3)) * Math.min(w, h) / 1.0, s1 = L / 14 / 14, s2 = L / 14
            const bu = beamMat.uniforms; bu.uBoth.value = P.beamBoth ? 1 : 0
            bu.tSrc.value = gA.texture; bu.uFinal.value = 0; bu.uDir.value.set((d[0] * s1) / w, (d[1] * s1) / h)
            renderer.setRenderTarget(gB); renderer.render(beamScene, quadCam)
            bu.tSrc.value = gB.texture; bu.tOrig.value = gA.texture; bu.uFinal.value = 1; bu.uAmt.value = 0.15 + 1.25 * P.beamAmt; bu.uDir.value.set((d[0] * s2) / w, (d[1] * s2) / h)
            renderer.setRenderTarget(gC); renderer.render(beamScene, quadCam)
            return gC
        }
        return gA
    }
    // 15a: Bildschirmwinkel einer Objektachse (gilt für alle Partikel der Ebene – live und im Standbild gleich)
    const AXV = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }, _a0 = new THREE.Vector3(), _a1 = new THREE.Vector3()
    function axisAngle(cam) {
        const v = AXV[P.align]; if (!v) return 0
        points.updateMatrixWorld(true); cam.updateMatrixWorld(true)
        _a0.set(0, 0, 0).applyMatrix4(points.matrixWorld).project(cam); _a1.set(v[0] * 0.4, v[1] * 0.4, v[2] * 0.4).applyMatrix4(points.matrixWorld).project(cam)
        const dx = (_a1.x - _a0.x) * (cam.aspect || 1), dy = _a1.y - _a0.y
        return Math.hypot(dx, dy) < 1e-4 ? 0 : Math.atan2(dy, dx)
    }
    // ---------- 16a: Malvolumen – Pinsel trifft die Oberfläche unter dem Cursor und malt als Kugel in 64³ Voxel ----------
    const PV = 64, PW = 512, pAtlas = new Uint8Array(PW * PW * 4)
    const pTex = new THREE.DataTexture(pAtlas, PW, PW, THREE.RGBAFormat, THREE.UnsignedByteType)
    pTex.minFilter = pTex.magFilter = THREE.LinearFilter; pTex.generateMipmaps = false; pTex.needsUpdate = true
    uniforms.tPaint.value = pTex
    const pAtlas2 = new Uint8Array(PW * PW * 4), pTex2 = new THREE.DataTexture(pAtlas2, PW, PW, THREE.RGBAFormat, THREE.UnsignedByteType)
    pTex2.minFilter = pTex2.magFilter = THREE.LinearFilter; pTex2.generateMipmaps = false; pTex2.needsUpdate = true
    uniforms.tPaint2.value = pTex2
    // 16c: Fell malen – zwei weitere Atlanten
    const mkTex = (A) => { const t = new THREE.DataTexture(A, PW, PW, THREE.RGBAFormat, THREE.UnsignedByteType); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.needsUpdate = true; return t }
    const pAtlas3 = new Uint8Array(PW * PW * 4), pTex3 = mkTex(pAtlas3), pAtlas4 = new Uint8Array(PW * PW * 4), pTex4 = mkTex(pAtlas4)
    uniforms.tPaint3.value = pTex3; uniforms.tPaint4.value = pTex4
    let furPaintUsed = false, furColUsed = false
    // 17b/17c: Relief (raus/rein) und Kämmen (Richtung × Gewicht)
    const pAtlas5 = new Uint8Array(PW * PW * 4), pTex5 = mkTex(pAtlas5), pAtlas6 = new Uint8Array(PW * PW * 4), pTex6 = mkTex(pAtlas6)
    uniforms.tPaint5.value = pTex5; uniforms.tPaint6.value = pTex6
    let reliefUsed = false, combUsed = false
    let paintColUsed = false
    const pIdx = (x, y, z) => (((z >> 3) * PV + y) * PW + (z & 7) * PV + x) * 4
    let brush = { r: 60, str: 0.6, hard: 0.5, mode: "paint", ch: 0, color: "#E8461E", furColor: "#E8461E" }, paintBox = null, paintSelf = "", paintDirty = false, paintUsed = false, paintTok = 0, PSTROKE = null
    const _ph = new THREE.Vector3(), _pw = new THREE.Vector3(), _pr = new THREE.Vector3()
    function setBrush(b) { brush = { ...brush, ...b } }
    function boxNow() {
        if (paintBox) return paintBox
        const hr = uniforms.uHullR.value
        return [Math.max(0.3, hr.x * 1.35), Math.max(0.3, hr.y * 1.35), Math.max(0.3, hr.z * 1.35)]
    }
    // vorderster Partikel unter dem Pinsel (Ruhelage) = getroffene Oberfläche, lokal im Objekt
    function paintHit(cx, cy) {
        const rp = Math.max(6, brush.r * 0.35), st = Math.max(1, Math.floor(N / 40000))
        let best = -1, bz = Infinity
        group.updateMatrixWorld()
        for (let i = 0; i < N; i += st) {
            project(i, pTmp); if (pTmp.z > 1 || pTmp.z < -1) continue
            const dx = pTmp.x - cx, dy = pTmp.y - cy
            if (dx * dx + dy * dy > rp * rp || pTmp.z >= bz) continue
            bz = pTmp.z; best = i
        }
        return best < 0 ? null : _ph.set(aTo[best * 3], aTo[best * 3 + 1], aTo[best * 3 + 2]).clone()
    }
    // Pinselradius: Bildschirmpunkte → lokale Einheiten an der Trefferstelle
    function localRadius(hit) {
        _pw.copy(hit).applyMatrix4(group.matrixWorld); _pr.setFromMatrixColumn(camera.matrixWorld, 0).normalize().multiplyScalar(0.1).add(_pw)
        const a = _pw.clone().project(camera), b = _pr.clone().project(camera), px = Math.hypot((b.x - a.x) * W * 0.5, (b.y - a.y) * H * 0.5) / 0.1
        const sc = new THREE.Vector3().setFromMatrixScale(group.matrixWorld).x || 1
        return px > 1e-6 ? brush.r / px / sc : 0.1
    }
    const NB6 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
    let combDir = null // 17c: Kämmrichtung des laufenden Strichs (Objektraum, normiert)
    function paintDab(c, R, amt) {
        if (!paintBox) paintBox = boxNow()
        const B = paintBox, ch = Math.min(7, Math.max(0, brush.ch | 0)), md = brush.mode, er = md === "erase", hard = Math.min(0.95, Math.max(0, brush.hard))
        const ch16 = ((ch === 5 ? P.paintFurColor || brush.furColor : P.paintColor || brush.color) || "#E8461E").replace("#", ""), CR = parseInt(ch16.slice(0, 2), 16) || 0, CG = parseInt(ch16.slice(2, 4), 16) || 0, CB = parseInt(ch16.slice(4, 6), 16) || 0
        const lo = [], hi = []
        for (let k = 0; k < 3; k++) { const v = c.getComponent(k); lo[k] = Math.max(0, Math.floor(((v - R) / (2 * B[k]) + 0.5) * (PV - 1))); hi[k] = Math.min(PV - 1, Math.ceil(((v + R) / (2 * B[k]) + 0.5) * (PV - 1))) }
        const st = [(2 * B[0]) / (PV - 1), (2 * B[1]) / (PV - 1), (2 * B[2]) / (PV - 1)]
        for (let z = lo[2]; z <= hi[2]; z++) {
            const dz = -B[2] + z * st[2] - c.z
            for (let y = lo[1]; y <= hi[1]; y++) {
                const dy = -B[1] + y * st[1] - c.y
                for (let x = lo[0]; x <= hi[0]; x++) {
                    const dx = -B[0] + x * st[0] - c.x, d = Math.sqrt(dx * dx + dy * dy + dz * dz) / R
                    if (d >= 1) continue
                    let f = d <= hard ? 1 : 1 - (d - hard) / (1 - hard); f = f * f * (3 - 2 * f)
                    const o = pIdx(x, y, z), a = amt * f
                    const up = (k, A = pAtlas) => { const v = A[o + k]; A[o + k] = Math.min(255, Math.ceil(v + (255 - v) * a)) }
                    const dn = (A, k) => { const v = A[o + k]; A[o + k] = Math.max(0, Math.floor(v - v * a - a * 2)) }
                    if (ch === 6) { // 17b: Relief – aufblasen · eindrücken · glätten · zurücksetzen
                        if (md === "paint") { up(0, pAtlas5); dn(pAtlas5, 1) }
                        else if (md === "shrink") { up(1, pAtlas5); dn(pAtlas5, 0) }
                        else if (md === "smooth") { // Mittel der Nachbarn – nimmt Kanten und Beulen weich
                            for (let k = 0; k < 2; k++) {
                                let sm = 0
                                for (const [ox, oy, oz] of NB6) sm += pAtlas5[pIdx(Math.min(PV - 1, Math.max(0, x + ox)), Math.min(PV - 1, Math.max(0, y + oy)), Math.min(PV - 1, Math.max(0, z + oz))) + k]
                                pAtlas5[o + k] = Math.round(pAtlas5[o + k] + (sm / 6 - pAtlas5[o + k]) * Math.min(1, a * 1.6))
                            }
                        } else { dn(pAtlas5, 0); dn(pAtlas5, 1) }
                        reliefUsed = true
                    } else if (ch === 7) { // 17c: Kämmen – Strichrichtung (Objektraum) vormultipliziert, wie Farbe
                        if (er) { dn(pAtlas6, 0); dn(pAtlas6, 1); dn(pAtlas6, 2); dn(pAtlas6, 3) }
                        else if (combDir) {
                            const w = a * 0.85
                            pAtlas6[o + 3] = Math.min(255, Math.round(255 * w + pAtlas6[o + 3] * (1 - w)))
                            for (let k = 0; k < 3; k++) pAtlas6[o + k] = Math.min(255, Math.round((combDir[k] * 0.5 + 0.5) * 255 * w + pAtlas6[o + k] * (1 - w)))
                            combUsed = true
                        }
                    } else if (ch === 3) { // 16c: Fell-Länge – hinmalen · länger · kürzer · wegnehmen
                        if (md === "here") up(0, pAtlas3)
                        else if (md === "paint") { up(1, pAtlas3); dn(pAtlas3, 2) }
                        else if (md === "shrink") { up(2, pAtlas3); dn(pAtlas3, 1) }
                        else { dn(pAtlas3, 0); dn(pAtlas3, 1); dn(pAtlas3, 2) }
                        furPaintUsed = true
                    } else if (ch === 4) { // 16c: Fell-Dicke
                        if (md === "paint") { up(3, pAtlas3); dn(pAtlas2, 3) }
                        else if (md === "shrink") { up(3, pAtlas2); dn(pAtlas3, 3) }
                        else { dn(pAtlas3, 3); dn(pAtlas2, 3) }
                        furPaintUsed = true
                    } else if (ch === 5) { // 16c: Fellfarbe, vormultipliziert wie 16b
                        if (er) { dn(pAtlas4, 0); dn(pAtlas4, 1); dn(pAtlas4, 2); dn(pAtlas4, 3) }
                        else {
                            pAtlas4[o + 3] = Math.min(255, Math.round(255 * a + pAtlas4[o + 3] * (1 - a)))
                            pAtlas4[o] = Math.min(255, Math.round(CR * a + pAtlas4[o] * (1 - a))); pAtlas4[o + 1] = Math.min(255, Math.round(CG * a + pAtlas4[o + 1] * (1 - a))); pAtlas4[o + 2] = Math.min(255, Math.round(CB * a + pAtlas4[o + 2] * (1 - a)))
                            furColUsed = true
                        }
                        furPaintUsed = true
                    } else if (ch === 0) { if (er) dn(pAtlas, 0); else up(0) }
                    else if (ch === 1) { if (md === "paint") { up(1); dn(pAtlas, 2) } else if (md === "shrink") { up(2); dn(pAtlas, 1) } else { dn(pAtlas, 1); dn(pAtlas, 2) } }
                    else if (er) { dn(pAtlas, 3); dn(pAtlas2, 0); dn(pAtlas2, 1); dn(pAtlas2, 2) }
                    else { // „über“-Mischung, vormultipliziert: keine dunklen Säume an weichen Rändern
                        pAtlas[o + 3] = Math.min(255, Math.round(255 * a + pAtlas[o + 3] * (1 - a)))
                        pAtlas2[o] = Math.min(255, Math.round(CR * a + pAtlas2[o] * (1 - a))); pAtlas2[o + 1] = Math.min(255, Math.round(CG * a + pAtlas2[o + 1] * (1 - a))); pAtlas2[o + 2] = Math.min(255, Math.round(CB * a + pAtlas2[o + 2] * (1 - a)))
                        paintColUsed = true
                    }
                }
            }
        }
        paintDirty = true; paintUsed = true
    }
    function paintAtScreen(cx, cy, pr) {
        const hit = paintHit(cx, cy); if (!hit) return false
        paintDab(hit, localRadius(hit), Math.min(1, brush.str * 0.35 * pr))
        return true
    }
    function paintDown(e) {
        const rect = canvas.getBoundingClientRect(), x = e.clientX - rect.left, y = e.clientY - rect.top
        PSTROKE = { x, y, any: false }; combDir = null // 17c: Kämmen malt erst, wenn der Strich eine Richtung hat
        PSTROKE.any = paintAtScreen(x, y, e.pointerType === "pen" ? Math.max(0.1, e.pressure || 0.5) : 1)
        try { canvas.setPointerCapture(e.pointerId) } catch (_) {}
    }
    const _cr = new THREE.Vector3(), _cu = new THREE.Vector3(), _cq = new THREE.Quaternion()
    function paintMove(e) {
        const rect = canvas.getBoundingClientRect(), x = e.clientX - rect.left, y = e.clientY - rect.top
        const d = Math.hypot(x - PSTROKE.x, y - PSTROKE.y), sp = Math.max(2, brush.r * 0.25)
        if (d < sp) return
        if ((brush.ch | 0) === 7) { // 17c: Strichrichtung auf dem Bildschirm → Objektraum
            group.updateMatrixWorld(); _cr.setFromMatrixColumn(camera.matrixWorld, 0).normalize(); _cu.setFromMatrixColumn(camera.matrixWorld, 1).normalize()
            _cr.multiplyScalar(x - PSTROKE.x).addScaledVector(_cu, -(y - PSTROKE.y)); group.getWorldQuaternion(_cq); _cr.applyQuaternion(_cq.invert()).normalize()
            combDir = [_cr.x, _cr.y, _cr.z]
        }
        const n = Math.min(6, Math.floor(d / sp)), pr = e.pointerType === "pen" ? Math.max(0.1, e.pressure || 0.5) : 1
        for (let k = 1; k <= n; k++) { const t = k / n; if (paintAtScreen(PSTROKE.x + (x - PSTROKE.x) * t, PSTROKE.y + (y - PSTROKE.y) * t, pr)) PSTROKE.any = true }
        PSTROKE.x = x; PSTROKE.y = y
    }
    // 17c1: Anteil sichtbarer Partikel nach dem Dichte-Malen (Stichprobe, gleiche Rechnung wie der Shader)
    function paintVisible() {
        if (!paintUsed || !paintBox) return 1
        const B = paintBox, inv = uniforms.uPaintInv.value.x, st = Math.max(1, Math.floor(N / 3000)); let n = 0, v = 0
        for (let i = 0; i < N; i += st) {
            const q = [0, 1, 2].map((k) => Math.round(Math.min(1, Math.max(0, aTo[i * 3 + k] / (2 * B[k]) + 0.5)) * (PV - 1)))
            const dens = Math.abs(inv - pAtlas[pIdx(q[0], q[1], q[2])] / 255)
            n++; if (dens < ((aRand[i * 4 + 3] * 7.31 + aRand[i * 4] * 3.17) % 1) * 0.998 + 0.001) v++
        }
        return n ? v / n : 1
    }
    function paintUp() { const any = PSTROKE && PSTROKE.any; PSTROKE = null; if (any && OPTS.onPaint) OPTS.onPaint("end") }
    // Speichern: Atlas als PNG (RGB; A bleibt frei, damit nichts vormultipliziert wird)
    // Speicherbild: drei Bänder à 512², räumlich geordnet (PNG komprimiert dann gut): 1 = Dichte/Größer/Kleiner · 2 = Deckung/Farbe R/G · 3 = Farbe B
    const PL = pAtlas.length, PIW = PW, PIH = PW * 3, PPLANE = [[pAtlas, 0], [pAtlas, 1], [pAtlas, 2], [pAtlas, 3], [pAtlas2, 0], [pAtlas2, 1], [pAtlas2, 2]]
    // 16c: „p4“ = p3 + Fell (dünner, Fell hier, länger, kürzer, dicker, Fellfarbe R/G/B/Deckung) → 6 Bänder. Ohne Fell bleibt es beim kleineren p3
    const PPLANE4 = PPLANE.concat([[pAtlas2, 3], [pAtlas3, 0], [pAtlas3, 1], [pAtlas3, 2], [pAtlas3, 3], [pAtlas4, 0], [pAtlas4, 1], [pAtlas4, 2], [pAtlas4, 3]]), PIH4 = PW * 6
    // 17b: „p5“ = p4 + Relief (raus, rein) + Kämmen (R, G, B, Gewicht) → 8 Bänder; nur wenn genutzt
    const PPLANE5 = PPLANE4.concat([[pAtlas5, 0], [pAtlas5, 1], [pAtlas6, 0], [pAtlas6, 1], [pAtlas6, 2], [pAtlas6, 3]]), PIH5 = PW * 8
    function paintUsage() { // 26a2: welche Kanäle tragen etwas
        const u = { dens: false, size: false, color: false, fur: !!furPaintUsed, relief: !!reliefUsed, comb: !!combUsed }
        for (let i = 0; i < PL; i += 4) { if (pAtlas[i]) u.dens = true; if (pAtlas[i + 1] | pAtlas[i + 2]) u.size = true; if (pAtlas[i + 3]) u.color = true; if (u.dens && u.size && u.color) break }
        return u
    }
    function paintScan() {
        let a = false, c = false, f = false, fc = false
        for (let i = 0; i < PL; i += 4) { if (pAtlas[i] | pAtlas[i + 1] | pAtlas[i + 2]) a = true; if (pAtlas[i + 3]) { c = true; a = true; break } }
        for (let i = 0; i < PL; i += 4) { if (pAtlas3[i] | pAtlas3[i + 1] | pAtlas3[i + 2] | pAtlas3[i + 3] | pAtlas2[i + 3]) f = true; if (pAtlas4[i + 3]) { fc = true; f = true; break } }
        let rl = false, cb = false
        for (let i = 0; i < PL; i += 4) { if (pAtlas5[i] | pAtlas5[i + 1]) rl = true; if (pAtlas6[i + 3]) cb = true; if (rl && cb) break }
        paintUsed = a || f || rl || cb; paintColUsed = c; furPaintUsed = f; furColUsed = fc; reliefUsed = rl; combUsed = cb; return paintUsed
    }
    function paintSerialize() {
        if (!paintScan()) { paintSelf = ""; return "" }
        const five = reliefUsed || combUsed, four = !five && furPaintUsed, PLN = five ? PPLANE5 : four ? PPLANE4 : PPLANE, ph = five ? PIH5 : four ? PIH4 : PIH
        const cv = document.createElement("canvas"); cv.width = PIW; cv.height = ph
        const c = cv.getContext("2d"), id = c.createImageData(PIW, ph), D = id.data
        const NPX = PW * PW
        for (let i = 0; i < D.length; i += 4) D[i + 3] = 255
        // auf 32 Stufen gerundet: auf der Form nicht sichtbar, aber das PNG wird deutlich kleiner
        PLN.forEach(([A, k], q) => { const band = Math.floor(q / 3), cc = q % 3, off = band * NPX * 4 + cc; for (let i = 0; i < NPX; i++) { const v = A[i * 4 + k]; D[off + i * 4] = v < 4 ? 0 : Math.min(255, (v + 4) & 0xf8) } })
        c.putImageData(id, 0, 0); paintSelf = (five ? "p5:" : four ? "p4:" : "p3:") + cv.toDataURL("image/png")
        return paintSelf
    }
    async function paintLoad(key) {
        const my = ++paintTok
        if (!key) { pAtlas.fill(0); pAtlas2.fill(0); pAtlas3.fill(0); pAtlas4.fill(0); pAtlas5.fill(0); pAtlas6.fill(0); paintUsed = paintColUsed = furPaintUsed = furColUsed = reliefUsed = combUsed = false; paintDirty = true; paintSelf = ""; return }
        try {
            const v5 = key.startsWith("p5:"), v4 = v5 || key.startsWith("p4:"), v2 = v4 || key.startsWith("p3:"), img = await loadImage(v2 ? key.slice(3) : key); if (my !== paintTok) return
            const w = v2 ? PIW : PW, h = v5 ? PIH5 : v4 ? PIH4 : v2 ? PIH : PW
            const cv = document.createElement("canvas"); cv.width = w; cv.height = h
            const c = cv.getContext("2d", { willReadFrequently: true }); c.drawImage(img, 0, 0, w, h)
            const d = c.getImageData(0, 0, w, h).data
            pAtlas3.fill(0); pAtlas4.fill(0); pAtlas5.fill(0); pAtlas6.fill(0)
            if (v2) { const NPX = PW * PW; pAtlas2.fill(0); (v5 ? PPLANE5 : v4 ? PPLANE4 : PPLANE).forEach(([A, k], q) => { const band = Math.floor(q / 3), cc = q % 3, off = band * NPX * 4 + cc; for (let i = 0; i < NPX; i++) A[i * 4 + k] = d[off + i * 4] }) }
            else { pAtlas2.fill(0); for (let i = 0; i < PL; i += 4) { pAtlas[i] = d[i]; pAtlas[i + 1] = d[i + 1]; pAtlas[i + 2] = d[i + 2]; pAtlas[i + 3] = 0 } }
            paintScan(); paintDirty = true; paintSelf = key
        } catch (e) {}
    }
    // Kanal leeren (0 Dichte · 1 Größe · 2 Farbe · 3 Fell-Länge · 4 Fell-Dicke · 5 Fellfarbe) → neuer Speicherstand
    function paintClear(ch) {
        for (let i = 0; i < PL; i += 4) {
            if (ch === 0) pAtlas[i] = 0; else if (ch === 1) { pAtlas[i + 1] = 0; pAtlas[i + 2] = 0 }
            else if (ch === 3) { pAtlas3[i] = pAtlas3[i + 1] = pAtlas3[i + 2] = 0 } else if (ch === 4) { pAtlas3[i + 3] = 0; pAtlas2[i + 3] = 0 }
            else if (ch === 5) { pAtlas4[i] = pAtlas4[i + 1] = pAtlas4[i + 2] = pAtlas4[i + 3] = 0 }
            else if (ch === 6) { pAtlas5[i] = pAtlas5[i + 1] = 0 } else if (ch === 7) { pAtlas6[i] = pAtlas6[i + 1] = pAtlas6[i + 2] = pAtlas6[i + 3] = 0 }
            else { pAtlas[i + 3] = 0; pAtlas2[i] = pAtlas2[i + 1] = pAtlas2[i + 2] = 0 }
        }
        paintDirty = true
        return paintSerialize()
    }
    function paintSync() {
        const key = P.paintD || P.paintV1 || ""
        if (!PSTROKE && key !== paintSelf) paintLoad(key)
        if (P.paintBox) paintBox = P.paintBox.slice(); else if (!key && !PSTROKE && !paintUsed) paintBox = null
        const inv = P.paintInv || [0, 0, 0, 0]; uniforms.uPaintInv.value.set(inv[0] || 0, inv[1] || 0, inv[2] || 0, inv[3] || 0)
        paintFrame() // 16c: „Fell nur wo gemalt“ gilt sofort – auch für einen Export vor dem nächsten Bild
    }
    function paintFrame() {
        if (paintDirty) { pTex.needsUpdate = true; pTex2.needsUpdate = true; pTex3.needsUpdate = true; pTex4.needsUpdate = true; pTex5.needsUpdate = true; pTex6.needsUpdate = true; paintDirty = false }
        uniforms.uRelief.value = reliefUsed ? 1 : 0; uniforms.uComb.value = combUsed ? 1 : 0
        uniforms.uFurOnly.value = P.furOnly && !P.paintOff ? 1 : 0
        const inv = uniforms.uPaintInv.value, on = !P.paintOff && (paintUsed || inv.x > 0 || !!P.furOnly) // 18a: Gemaltes je Ebene aus
        uniforms.uPaintOn.value = on ? 1 : 0
        if (on) { const B = boxNow(); uniforms.uPaintBox.value.set(B[0], B[1], B[2]) }
    }
    // ---------- 15b: Fläche – das SVG als flache, satte Fläche vorn (oder hinter der Wolke), bleibt im SVG-Export Vektor ----------
    const faceScene = new THREE.Scene(), faceGeo = new THREE.PlaneGeometry(1, 1, 32, 32), FACE_H = 1200
    const faceU = { uTime: { value: 0 }, uWave: { value: 0 }, uWindA: { value: 0 } }
    let faceList = [], faceMeshes = [], faceTok = 0, faceSig = ""
    const faceBase = new Map(), _fv = new THREE.Vector3()
    const FACE_VS = `uniform float uTime, uWave, uWindA; varying vec2 vUv;
      void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0);
        float ph = uTime * 1.7 + uv.x * 5.0 + uv.y * 2.3;
        wp.xy += vec2(cos(uWindA), sin(uWindA)) * uWave * 0.035 * sin(ph); wp.z += uWave * 0.05 * sin(ph * 0.8 + 1.3);
        gl_Position = projectionMatrix * viewMatrix * wp; }`
    const FACE_FS = `precision mediump float; uniform sampler2D tMap; uniform float uOp, uDim; varying vec2 vUv; void main(){ vec4 c = texture2D(tMap, vUv); gl_FragColor = vec4(c.rgb * (1.0 - uDim), c.a) * uOp; }`
    // 26f: Schmieren – einseitige Schliere in Bildschirmrichtung, streifig, mit Leuchten (wie „Smear Glow“)
    const SMEAR_VS = `uniform float uTime, uWave, uWindA, uG; varying vec2 vUv;
      void main(){ float e = 1.0 + 2.0 * uG; vUv = (uv - 0.5) * e + 0.5; vec4 wp = modelMatrix * vec4(position.xy * e, position.z, 1.0);
        float ph = uTime * 1.7 + vUv.x * 5.0 + vUv.y * 2.3;
        wp.xy += vec2(cos(uWindA), sin(uWindA)) * uWave * 0.035 * sin(ph); wp.z += uWave * 0.05 * sin(ph * 0.8 + 1.3);
        gl_Position = projectionMatrix * viewMatrix * wp; }`
    const SMEAR_FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
      precision highp float;
      #else
      precision mediump float;
      #endif
      uniform sampler2D tMap; uniform float uOp, uFade, uStreak, uGlow, uWs; uniform vec2 uD, uP; varying vec2 vUv;
      float h1(float i){ return fract(sin(i * 127.1) * 43758.5453); }
      float n1(float x){ float i = floor(x), f = x - i; f = f * f * (3.0 - 2.0 * f); return mix(h1(i), h1(i + 1.0), f); }
      void main(){
        float s = dot(vUv, uP), n = n1(s) * 0.65 + n1(s * 3.7 + 11.0) * 0.35, lm = 1.0 + (0.15 + n - 1.0) * uStreak, fe = 0.4 + uFade * 3.0;
        vec4 acc = vec4(0.0); float jt = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        for (int i = 0; i < 40; i++) { float t = (float(i) + jt) / 40.0; if (t > lm) break;
          vec2 u = vUv - uD * t; if (u.x < 0.0 || u.y < 0.0 || u.x > 1.0 || u.y > 1.0) continue;
          acc += texture2D(tMap, u) * pow(1.0 - t, fe); }
        if (acc.a < 0.0005) discard;
        float gain = 1.1 * (1.0 + (0.5 + n - 1.0) * uStreak * 0.6) / uWs, A = min(0.85, acc.a * gain);
        vec3 col = min(vec3(1.0), acc.rgb / acc.a * (1.0 + uGlow * 1.2));
        gl_FragColor = vec4(col * A, A * (1.0 - uGlow * 0.85)) * uOp; }`
    const smearScene = new THREE.Scene(), _sv = new THREE.Vector3(), _fl = new THREE.Matrix4(), _fw = new THREE.Matrix4()
    // Bildschirmrichtung → Richtung im Flächenraster (uv). Liefert Versatz D, Streifenachse Pv und Rand G
    function smearUV(Mw, cam, W, H, b, sm) {
        const Pp = (x, y) => { _sv.set(x, y, 0).applyMatrix4(Mw).project(cam); return [(_sv.x * W) / 2, (_sv.y * H) / 2, _sv.z] }
        const p0 = Pp(0, 0), px = Pp(0.1, 0), py = Pp(0, 0.1)
        if (Math.abs(p0[2]) > 1) return null
        const a = (px[0] - p0[0]) * 10, c = (px[1] - p0[1]) * 10, bb = (py[0] - p0[0]) * 10, d = (py[1] - p0[1]) * 10, det = a * d - bb * c
        if (Math.abs(det) < 0.004 * (a * a + bb * bb + c * c + d * d) + 1e-9) return null // Fläche steht hochkant zur Kamera
        const ia = d / det, ib = -bb / det, ic = -c / det, id = a / det, Hs = Math.hypot(bb, d) * (640 / (640 + 2 * b.pu))
        const ang = ((sm.angle || 0) * Math.PI) / 180, L = (sm.len ?? 0.5) * 1.3 * Hs, Dx = Math.cos(ang) * L, Dy = Math.sin(ang) * L
        const D = [ia * Dx + ib * Dy, ic * Dx + id * Dy], Px = -Math.sin(ang), Py = Math.cos(ang), pu = [ia * Px + ib * Py, ic * Px + id * Py]
        const q = pu[0] * pu[0] + pu[1] * pu[1] || 1e-9, fr = 70 / Math.max(1, Hs)
        return { D, Pv: [(pu[0] / q) * fr, (pu[1] / q) * fr], G: Math.min(2.5, Math.max(Math.abs(D[0]), Math.abs(D[1]))) }
    }
    const smearWs = (fade) => { const fe = 0.4 + (fade ?? 0.5) * 3; let ws = 0; for (let i = 0; i < 40; i++) ws += Math.pow(1 - (i + 0.5) / 40, fe); return ws }
    // Flächen-Lage mit Tiefenversatz (26f Dicke: Schichten nach innen)
    function faceLoc(m, dz) { const L = m.userData.L; return _fl.set(L.sx, 0, 0, L.x, 0, L.sy, 0, L.y, 0, 0, 1, m.userData.zf - L.sg * dz, 0, 0, 0, 1) }
    function faceSet(m, d) { m.matrix.multiplyMatrices(group.matrixWorld, m.userData.Mform).multiply(faceLoc(m, d * 0.6)); m.updateMatrixWorld(true) }
    const faceOn = () => !!(P.face && P.face.on)
    const faceBlurU = (b) => 28 * Math.pow(Math.max(0, b || 0), 1.4) // Weichzeichnen in 640er-Einheiten des SVG-Rasters
    async function faceRaster(text, key, mode, blur) {
        const k0 = key + "|" + mode + "|" + blur
        if (faceBase.has(k0)) return faceBase.get(k0)
        const { urls, W } = prepSvg(text, false), img = await loadImage(urls[0])
        const bu = faceBlurU(blur), pu = bu * 2.5 + 2, k = Math.min(FACE_H / 640, 4096 / (W + 2 * pu))
        const t = document.createElement("canvas"); t.width = Math.round(W * k); t.height = Math.round(640 * k)
        const tc = t.getContext("2d", { willReadFrequently: mode === "nowhite" }); tc.drawImage(img, 0, 0, t.width, t.height)
        if (mode === "nowhite") { const d = tc.getImageData(0, 0, t.width, t.height), a = d.data; for (let i = 0; i < a.length; i += 4) if (a[i + 3] > 128 && 0.2126 * a[i] + 0.7152 * a[i + 1] + 0.0722 * a[i + 2] > 230) a[i + 3] = 0; tc.putImageData(d, 0, 0) }
        const cv = document.createElement("canvas"); cv.width = Math.round((W + 2 * pu) * k); cv.height = Math.round((640 + 2 * pu) * k)
        const c2 = cv.getContext("2d"); if (bu > 0) c2.filter = `blur(${(bu * k).toFixed(2)}px)`; c2.drawImage(t, pu * k, pu * k); c2.filter = "none"
        const r = { cv, W640: W, pu, k }
        faceBase.set(k0, r); if (faceBase.size > 12) faceBase.delete(faceBase.keys().next().value)
        return r
    }
    // Verlauf über die ganze Fläche: Winkel 0 = links → rechts, 90 = unten → oben. Endpunkte im 640er-Raster (für SVG-Export gleich)
    function faceGradLine(b, ang) {
        const a = (ang || 0) * Math.PI / 180, dx = Math.cos(a), dy = -Math.sin(a), w = b.W640 + 2 * b.pu, h = 640 + 2 * b.pu, cx = b.W640 / 2, cy = 320, e = (Math.abs(dx) * w + Math.abs(dy) * h) / 2
        return [cx - dx * e, cy - dy * e, cx + dx * e, cy + dy * e]
    }
    function faceColor(b, f) {
        if (f.mode !== "color" && f.mode !== "grad") return { cv: b.cv, line: null }
        const cv = document.createElement("canvas"); cv.width = b.cv.width; cv.height = b.cv.height
        const c = cv.getContext("2d"); c.drawImage(b.cv, 0, 0); c.globalCompositeOperation = "source-in"
        let line = null
        if (f.mode === "grad") {
            line = faceGradLine(b, f.angle); const X = (v) => (v + b.pu) * b.k
            const g = c.createLinearGradient(X(line[0]), X(line[1]), X(line[2]), X(line[3])); (f.stops || []).forEach((st) => g.addColorStop(Math.min(1, Math.max(0, st.p)), st.c)); c.fillStyle = g
        } else c.fillStyle = f.color || "#1A1816"
        c.fillRect(0, 0, cv.width, cv.height)
        return { cv, line }
    }
    function formMatrix(F) {
        const R = F.R, sx = F.s * F.kx, sy = F.s * F.ky, sz = F.s * F.kz
        return new THREE.Matrix4().set(R[0] * sx, R[3] * sy, R[6] * sz, F.px, R[1] * sx, R[4] * sy, R[7] * sz, F.py, R[2] * sx, R[5] * sy, R[8] * sz, F.pz, 0, 0, 0, 1)
    }
    const _fc = new THREE.Vector3(), _fo = new THREE.Vector3(), _fm = new THREE.Matrix4()
    // liegt diese Fläche näher an der Kamera als die Mitte ihrer Form? → über der Wolke, sonst dahinter
    function faceOver(m, cam) {
        _fm.multiplyMatrices(group.matrixWorld, m.userData.Mform)
        _fc.set(0, 0, m.userData.zf).applyMatrix4(_fm); _fo.set(0, 0, 0).applyMatrix4(_fm)
        return _fc.distanceTo(cam.position) <= _fo.distanceTo(cam.position)
    }
    function clearFaces() { for (const m of faceMeshes) { faceScene.remove(m); m.material.uniforms.tMap.value.dispose(); m.material.dispose(); if (m.userData.sm) { smearScene.remove(m.userData.sm); m.userData.sm.material.dispose() } } faceMeshes = [] }
    async function syncFace() {
        const f = P.face, my = ++faceTok
        if (!faceOn() || !faceList.length) { clearFaces(); faceSig = ""; return }
        const items = faceList.filter((e) => e.F.type === "svg" && e.F.A && e.f.svgText && e.f.shapeMode !== "invert")
        const sig = JSON.stringify([items.map((e) => e.f.svgKey + "|" + e.f.shapeMode), f.mode, f.color, f.stops, f.angle, f.blur])
        if (sig !== faceSig) {
            const built = []
            for (const e of items) { const b = await faceRaster(e.f.svgText, e.f.svgKey || "logo", e.f.shapeMode || "all", f.blur); if (my !== faceTok) return; built.push({ e, b, col: faceColor(b, f) }) }
            clearFaces(); faceSig = sig
            for (const { e, b, col } of built) for (const side of ["front", "back"]) {
                const tex = new THREE.CanvasTexture(col.cv); tex.premultiplyAlpha = true; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false
                const mat = new THREE.ShaderMaterial({ uniforms: { tMap: { value: tex }, uOp: { value: 1 }, uDim: { value: 0 }, uTime: faceU.uTime, uWave: faceU.uWave, uWindA: faceU.uWindA }, vertexShader: FACE_VS, fragmentShader: FACE_FS, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })
                mat.blending = THREE.CustomBlending
                const m = new THREE.Mesh(faceGeo, mat); m.matrixAutoUpdate = false; m.frustumCulled = false
                const smat = new THREE.ShaderMaterial({ uniforms: { tMap: { value: tex }, uOp: { value: 1 }, uFade: { value: 0.5 }, uStreak: { value: 0.6 }, uGlow: { value: 0.5 }, uWs: { value: 10 }, uD: { value: new THREE.Vector2() }, uP: { value: new THREE.Vector2() }, uG: { value: 0 }, uTime: faceU.uTime, uWave: faceU.uWave, uWindA: faceU.uWindA }, vertexShader: SMEAR_VS, fragmentShader: SMEAR_FS, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide })
                smat.blending = THREE.CustomBlending
                const sm = new THREE.Mesh(faceGeo, smat); sm.matrixAutoUpdate = false; sm.frustumCulled = false; sm.visible = false; smearScene.add(sm)
                m.userData = { e, b, col, side, sm }; faceScene.add(m); faceMeshes.push(m)
            }
        }
        const place = f.place || "front"
        for (const m of faceMeshes) {
            const off = f.offset || 0, { e, b, side } = m.userData, A = e.F.A, zf = (side === "back" ? -1 : 1) * (off >= 0 ? e.F.hd - 0.01 + off * 0.6 : (e.F.hd - 0.01) * (1 + off)) // 26d: Abstand – + nach außen vor die Form, − nach innen bis zur Mitte
            m.userData.on = place === "both" || place === side
            m.userData.zf = zf; m.userData.Mform = formMatrix(e.F)
            m.userData.L = { x: (b.W640 / 2 - A.cx) * A.s, y: -(320 - A.cy) * A.s, sx: (b.W640 + 2 * b.pu) * A.s, sy: (640 + 2 * b.pu) * A.s, sg: side === "back" ? -1 : 1 }
            m.userData.Mloc = new THREE.Matrix4().makeTranslation((b.W640 / 2 - A.cx) * A.s, -(320 - A.cy) * A.s, zf).multiply(new THREE.Matrix4().makeScale((b.W640 + 2 * b.pu) * A.s, (640 + 2 * b.pu) * A.s, 1))
        }
    }
    function drawFace(cam) {
        if (!faceMeshes.length || !faceOn()) return
        const f = P.face, op = Math.min(1, Math.max(0, f.opacity ?? 1)) * (1 - uniforms.uExplode.value)
        if (op < 0.002) return
        faceU.uTime.value = T; faceU.uWave.value = reduceMotion ? 0 : (f.wave || 0) * (0.4 + (P.wind || 0)); faceU.uWindA.value = (P.windDirection * Math.PI) / 180
        group.updateMatrixWorld()
        const over = []
        for (const m of faceMeshes) {
            m.matrix.multiplyMatrices(group.matrixWorld, m.userData.Mform).multiply(m.userData.Mloc); m.updateMatrixWorld(true); m.material.uniforms.uOp.value = op
            m.userData.over = faceOver(m, cam)
        }
        // erst die abgewandten Flächen dahinter (nur wo die Wolke durchsichtig ist), dann die zugewandten darüber
        const dep = Math.max(0, Math.min(1, f.depth || 0)), K = dep > 0.001 ? Math.min(24, Math.max(3, Math.ceil(dep * 24))) : 0
        const smr = f.smear && f.smear.on && (f.smear.len ?? 0.5) > 0.01 ? f.smear : null
        if (smr) { const Wd = renderer.domElement.width || 1, Hd = renderer.domElement.height || 1, ws = smearWs(smr.fade)
            for (const m of faceMeshes) { const sm = m.userData.sm, r = m.userData.on ? smearUV(m.matrix, cam, Wd, Hd, m.userData.b, smr) : null; m.userData.smOk = !!r
                if (!r) continue; const U = sm.material.uniforms; sm.matrix.copy(m.matrix); sm.updateMatrixWorld(true)
                U.uD.value.set(r.D[0], r.D[1]); U.uP.value.set(r.Pv[0], r.Pv[1]); U.uG.value = r.G; U.uOp.value = op; U.uFade.value = smr.fade ?? 0.5; U.uStreak.value = smr.streak ?? 0.6; U.uGlow.value = smr.glow ?? 0.5; U.uWs.value = ws } }
        const smearDraw = (pass) => { let any = false
            for (const m of faceMeshes) { const sm = m.userData.sm; sm.visible = m.visible && !!m.userData.smOk; any = any || sm.visible
                const mt = sm.material; mt.blendEquation = mt.blendEquationAlpha = THREE.AddEquation
                mt.blendSrc = mt.blendSrcAlpha = pass ? THREE.OneFactor : THREE.OneMinusDstAlphaFactor; mt.blendDst = mt.blendDstAlpha = pass ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor }
            if (any) renderer.render(smearScene, cam) }
        for (const pass of [false, true]) {
            let any = false
            for (const m of faceMeshes) {
                m.visible = m.userData.on && m.userData.over === pass; any = any || m.visible
                const mt = m.material; mt.blendEquation = THREE.AddEquation; mt.blendSrc = mt.blendSrcAlpha = pass ? THREE.OneFactor : THREE.OneMinusDstAlphaFactor; mt.blendDst = mt.blendDstAlpha = pass ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor
                if (pass) { const bm = f.blend || "normal" // 26d: Mischmodus der zugewandten Fläche (vormultipliert)
                    if (bm === "multiply") { mt.blendSrc = THREE.DstColorFactor; mt.blendDst = THREE.OneMinusSrcAlphaFactor }
                    else if (bm === "screen") { mt.blendSrc = THREE.OneFactor; mt.blendDst = THREE.OneMinusSrcColorFactor }
                    else if (bm === "add") { mt.blendSrc = THREE.OneFactor; mt.blendDst = THREE.OneFactor }
                    else if (bm === "subtract") { mt.blendEquation = THREE.ReverseSubtractEquation; mt.blendSrc = THREE.OneFactor; mt.blendDst = THREE.OneFactor }
                    mt.blendSrcAlpha = THREE.OneFactor; mt.blendDstAlpha = THREE.OneMinusSrcAlphaFactor; mt.blendEquationAlpha = THREE.AddEquation }
            }
            if (!any) continue
            if (smr && pass) smearDraw(pass) // Schliere liegt unter der Fläche
            if (K) { // 26f Dicke: Schichten von innen nach außen, nach innen dunkler
                for (let j = K; j >= 1; j--) { for (const m of faceMeshes) if (m.visible) { faceSet(m, (j / K) * dep); m.material.uniforms.uDim.value = (0.62 * j) / K } renderer.render(faceScene, cam) }
                for (const m of faceMeshes) if (m.visible) { faceSet(m, 0); m.material.uniforms.uDim.value = 0 } }
            renderer.render(faceScene, cam)
            if (smr && !pass) smearDraw(pass)
        }
    }
    // 26f: dieselbe Schliere auf der CPU – für PNG und SVG (dort als Bild unter der Vektorfläche)
    function smearCanvas(src, D, Pv, sm) {
        const G = Math.min(2.5, Math.max(Math.abs(D[0]), Math.abs(D[1]))), k = Math.min(1, 420 / Math.max(src.width, src.height))
        const sw = Math.max(2, Math.round(src.width * k)), sh = Math.max(2, Math.round(src.height * k))
        const s = document.createElement("canvas"); s.width = sw; s.height = sh; const sc = s.getContext("2d", { willReadFrequently: true }); sc.drawImage(src, 0, 0, sw, sh)
        const sd = sc.getImageData(0, 0, sw, sh).data, ex = 1 + 2 * G
        let ow = Math.round(sw * ex), oh = Math.round(sh * ex); const cap = Math.sqrt(900000 / (ow * oh)); if (cap < 1) { ow = Math.max(2, Math.round(ow * cap)); oh = Math.max(2, Math.round(oh * cap)) }
        const cv = document.createElement("canvas"); cv.width = ow; cv.height = oh; const cc = cv.getContext("2d"), od = cc.createImageData(ow, oh), o = od.data
        const N = 40, fe = 0.4 + (sm.fade ?? 0.5) * 3, st = sm.streak ?? 0.6, gl = sm.glow ?? 0.5, Wt = new Float32Array(N); let ws = 0
        for (let i = 0; i < N; i++) { Wt[i] = Math.pow(1 - (i + 0.5) / N, fe); ws += Wt[i] }
        const frc = (x) => x - Math.floor(x), h1 = (i) => frc(Math.sin(i * 127.1) * 43758.5453), n1 = (x) => { const i = Math.floor(x); let q = x - i; q = q * q * (3 - 2 * q); return h1(i) + (h1(i + 1) - h1(i)) * q }
        for (let y = 0; y < oh; y++) { const v = 1 - (((y + 0.5) / oh) * ex - G)
            for (let x = 0; x < ow; x++) { const u = ((x + 0.5) / ow) * ex - G, s_ = u * Pv[0] + v * Pv[1], n = n1(s_) * 0.65 + n1(s_ * 3.7 + 11) * 0.35, lm = 1 + (0.15 + n - 1) * st
                let r = 0, g = 0, bl = 0, a = 0
                const jt = frc(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453)
                for (let i = 0; i < N; i++) { const t = (i + jt) / N; if (t > lm) break; const su = u - D[0] * t, sv = v - D[1] * t; if (su < 0 || sv < 0 || su > 1 || sv > 1) continue
                    const j = (Math.min(sh - 1, Math.floor((1 - sv) * sh)) * sw + Math.min(sw - 1, Math.floor(su * sw))) * 4, al = (sd[j + 3] / 255) * Wt[i]
                    if (al <= 0) continue; r += sd[j] * al; g += sd[j + 1] * al; bl += sd[j + 2] * al; a += al }
                if (a < 0.0005) continue
                const A = Math.min(0.85, (a * 1.1 * (1 + (0.5 + n - 1) * st * 0.6)) / ws), bo = 1 + gl * 1.2, p = (y * ow + x) * 4
                o[p] = Math.min(255, (r / a) * bo); o[p + 1] = Math.min(255, (g / a) * bo); o[p + 2] = Math.min(255, (bl / a) * bo); o[p + 3] = A * 255 } }
        cc.putImageData(od, 0, 0)
        return { cv, G }
    }
    // Export: je Fläche die Abbildung 640er-Raster → Bildpunkte (affin aus drei projizierten Punkten; bei starker Perspektive angenähert)
    function faceExport(cam, Wo, Ho) {
        if (!faceMeshes.length || !faceOn()) return null
        const f = P.face; group.updateMatrixWorld()
        return faceMeshes.filter((m) => m.userData.on).map((m) => {
            const { e, b, col, zf, Mform } = m.userData, A = e.F.A, M = new THREE.Matrix4().multiplyMatrices(group.matrixWorld, Mform)
            const fit = (z) => { const toS = (x, y) => { _fv.set((x - A.cx) * A.s, -(y - A.cy) * A.s, z).applyMatrix4(M).project(cam); return [((_fv.x + 1) / 2) * Wo, ((1 - _fv.y) / 2) * Ho] }
            // Ausgleichsrechnung über vier Ecken + Mitte: Abweichung durch Perspektive verteilt sich gleichmäßig
            const Q = [[0, 0], [b.W640, 0], [0, 640], [b.W640, 640], [b.W640 / 2, 320]].map(([x, y]) => [x, y, toS(x, y)])
            const sum = (fn) => Q.reduce((acc, q) => acc + fn(q), 0)
            const Mx = [[sum((q) => q[0] * q[0]), sum((q) => q[0] * q[1]), sum((q) => q[0])], [sum((q) => q[0] * q[1]), sum((q) => q[1] * q[1]), sum((q) => q[1])], [sum((q) => q[0]), sum((q) => q[1]), Q.length]]
            const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
            const solve = (r) => { const D = det3(Mx) || 1e-9; return [0, 1, 2].map((c) => det3(Mx.map((row, i) => row.map((v, j) => (j === c ? r[i] : v)))) / D) }
            const sx = solve([sum((q) => q[0] * q[2][0]), sum((q) => q[1] * q[2][0]), sum((q) => q[2][0])]), sy = solve([sum((q) => q[0] * q[2][1]), sum((q) => q[1] * q[2][1]), sum((q) => q[2][1])])
            return [sx[0], sy[0], sx[1], sy[1], sx[2], sy[2]] }
            const dep = Math.max(0, Math.min(1, f.depth || 0)), K = dep > 0.001 ? Math.min(24, Math.max(3, Math.ceil(dep * 24))) : 0, sg = m.userData.L.sg, slices = []
            for (let j = K; j >= 1; j--) slices.push({ M: fit(zf - sg * (j / K) * dep * 0.6), dim: (0.62 * j) / K })
            let smear = null
            if (f.smear && f.smear.on && (f.smear.len ?? 0.5) > 0.01) { _fw.multiplyMatrices(M, faceLoc(m, 0)); const r = smearUV(_fw, cam, Wo, Ho, b, f.smear); if (r) smear = { ...smearCanvas(col.cv, r.D, r.Pv, f.smear), glow: f.smear.glow ?? 0.5 } }
            return { slices, smear, blend: f.blend || "normal", text: e.f.svgText, shapeMode: e.f.shapeMode || "all", mode: f.mode, color: f.color, stops: f.stops, line: col.line, canvas: col.cv, W640: b.W640, pu: b.pu, blurU: faceBlurU(f.blur), opacity: Math.min(1, Math.max(0, f.opacity ?? 1)), place: faceOver(m, cam) ? "front" : "back",
                M: fit(zf) }
        })
    }
    const glowNeeded = () => !!P.glowOn || ((P.spark ?? 0) > 0 && (P.wind ?? 0) > 0)
    // 14e: Variante auf hellem Grund – 0 Auto (Hof) · 1 Glut-Kern · 2 Ruß · 3 Rauch. Auf dunklem Grund immer 0 (Leuchten)
    const glowVar = () => (P.glowMode !== "light" ? ({ glut: 1, russ: 2, rauch: 3 }[P.glowLight] || 0) : 0)
    const glowHot = () => parseColor((P.glowOn ? P.glowHot : P.sparkColor) || "#E8461E")
    // gleiche Rechnung wie der Shader, auf der CPU (Standbild-Export) – liefert [r, g, b, a] ohne Vormultiplikation
    function glowPixFn() {
        const lv = glowVar(), gc = parseColor((P.glowOn ? P.glowColor : P.sparkColor) || "#ECE6DB"), ht = glowHot(), go = P.glowOut ?? 0.5, gi = P.glowIn ?? 0.3
        const cv = { classic: 0, capped: 1, haze: 2 }[P.glowCurve] ?? 1, H = [ht.r, ht.g, ht.b], G = [gc.r, gc.g, gc.b]
        const ss = (e0, e1, x) => { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t) }
        return (a0, like) => {
            const a = cv === 0 ? a0 : cv === 1 ? (a0 / (a0 + 0.35)) * 1.35 : Math.pow(a0, 0.55) * 0.72
            const k = Math.min(0.95, Math.max(0, a * 1.8 * Math.pow(go, 1.4) + ss(0.3, 0.95, a) * 1.3 * Math.pow(gi, 1.3)))
            const g = like || G
            if (!lv) return [g[0], g[1], g[2], k]
            const h = like || H
            if (lv === 1) { const c = ss(0.3, 0.85, a), kk = Math.max(k, c * 0.8); return [0, 1, 2].map((i) => h[i] + (Math.pow(h[i], 1.8) * 0.5 - h[i]) * c).concat(kk) }
            if (lv === 2) { const r = ss(0.03, 0.15, a) * (1 - ss(0.2, 0.5, a)), S0 = [0.20, 0.18, 0.165], kk = Math.min(0.6, k * 0.55 + r * 0.12); return [0, 1, 2].map((i) => S0[i] + (h[i] - S0[i]) * r * 0.85).concat(kk) }
            const ks = ss(0.02, 0.55, a) * (0.14 + 0.3 * go), kc = k * 0.6, S1 = [0.16, 0.15, 0.14].map((v, i) => v + (h[i] * 0.25 - v) * 0.2), A = kc + ks * (1 - kc)
            return A < 1e-4 ? [0, 0, 0, 0] : [0, 1, 2].map((i) => (h[i] * kc + S1[i] * ks * (1 - kc)) / A).concat(A)
        }
    }
    function glowLook() {
        const c = parseColor((P.glowOn ? P.glowColor : P.sparkColor) || "#ECE6DB") // Glow aus → nur Funken leuchten, in ihrer Farbe
        compMat.uniforms.uCol.value.setRGB(c.r, c.g, c.b)
        compMat.uniforms.uOut.value = P.glowOut ?? 0.5; compMat.uniforms.uIn.value = P.glowIn ?? 0.3; compMat.uniforms.uLike.value = (P.glowOn && P.glowLike) || (!P.glowOn && P.sparkGradOn) ? 1 : 0
        // Überblendung: Auto (Leuchten auf Dunkel, Hof auf Hell) · Addieren · Negativ multiplizieren · Normal
        const gb = P.glowBlend || "auto"
        const lv = glowVar(), ht = glowHot()
        compMat.uniforms.uVar.value = lv; compMat.uniforms.uHot.value.setRGB(ht.r, ht.g, ht.b); uniforms.uSoot.value = lv === 2 ? 1 : 0
        // Varianten: dahinter mischen (Ziel bleibt, Glow füllt nur, was noch durchsichtig ist)
        compMat.blendSrc = compMat.blendSrcAlpha = lv ? THREE.OneMinusDstAlphaFactor : THREE.OneFactor
        compMat.blendDst = lv ? THREE.OneFactor : gb === "add" ? THREE.OneFactor : gb === "screen" ? THREE.OneMinusSrcColorFactor : gb === "normal" ? THREE.OneMinusSrcAlphaFactor : P.glowMode === "light" ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor
        compMat.uniforms.uCurve.value = { classic: 0, capped: 1, haze: 2 }[P.glowCurve] ?? 1
        compMat.blendDstAlpha = lv ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor
        compMat.needsUpdate = true
    }

    function sphere(volume) {
        const out = new Float32Array(N * 3), R = 1.05, ga = Math.PI * (3 - Math.sqrt(5))
        for (let i = 0; i < N; i++) {
            const j = perm[i], jy0 = ((seed[i * 3 + 2] * 7919) % 1 - 0.5) * 1.8 / Math.sqrt(N), y = Math.max(-1, Math.min(1, 1 - 2 * (j + 0.5) / N + jy0)), r = Math.sqrt(1 - y * y), th = j * ga + ((seed[i * 3] * 104729) % 1 - 0.5) * 2.2 / Math.sqrt(N) / Math.max(0.05, r) // 24b: Spirale leicht verwackelt – kein Moiré
            const k = volume ? Math.cbrt(seed[i * 3 + 1]) : 1
            coreNext[i] = volume ? 1 - k : -1
            setN(i, Math.cos(th) * r, y, Math.sin(th) * r)
            out[i * 3] = Math.cos(th) * r * R * k; out[i * 3 + 1] = y * R * k; out[i * 3 + 2] = Math.sin(th) * r * R * k
        }
        return out
    }
    function cube(volume) {
        const out = new Float32Array(N * 3), s = 0.82
        for (let i = 0; i < N; i++) {
            const a = seed[i * 3], b = seed[i * 3 + 1], c = seed[i * 3 + 2]
            let x = a * 2 - 1, y = b * 2 - 1, z = c * 2 - 1
            if (!volume) {
                const f = Math.floor(((a * 7919) % 1) * 6), sgn = f % 2 ? 1 : -1
                const u = ((b * 104729) % 1) * 2 - 1, v = ((c * 1299709) % 1) * 2 - 1
                if (f < 2) { x = sgn; y = u; z = v } else if (f < 4) { y = sgn; x = u; z = v } else { z = sgn; x = u; y = v }
            }
            coreNext[i] = volume ? 1 - Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) : -1
            { const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z)
              if (ax >= ay && ax >= az) setN(i, Math.sign(x) || 1, 0, 0); else if (ay >= az) setN(i, 0, Math.sign(y) || 1, 0); else setN(i, 0, 0, Math.sign(z) || 1) }
            out[i * 3] = x * s; out[i * 3 + 1] = y * s; out[i * 3 + 2] = z * s
        }
        return out
    }
    function torus(volume) {
        const out = new Float32Array(N * 3), R = 0.8, r = 0.34, tilt = 1.05, ct = Math.cos(tilt), st = Math.sin(tilt)
        for (let i = 0; i < N; i++) {
            const u = seed[i * 3] * Math.PI * 2
            let v = seed[i * 3 + 1] * Math.PI * 2
            v = v + (r / R) * Math.sin(v) * 0.9
            const rr = volume ? r * Math.sqrt(seed[i * 3 + 2]) : r
            coreNext[i] = volume ? 1 - rr / r : -1
            const x = (R + rr * Math.cos(v)) * Math.cos(u), z = (R + rr * Math.cos(v)) * Math.sin(u), y = rr * Math.sin(v)
            out[i * 3] = x; out[i * 3 + 1] = y * ct - z * st; out[i * 3 + 2] = y * st + z * ct
            { const nx = Math.cos(v) * Math.cos(u), nz = Math.cos(v) * Math.sin(u), ny = Math.sin(v); setN(i, nx, ny * ct - nz * st, ny * st + nz * ct) }
        }
        return out
    }

    // ---------- SVG rastern ----------
    async function loadImage(src) {
        const img = new Image()
        img.src = src
        await img.decode()
        return img
    }
    function prepSvg(svgText, layeredAllowed) {
        const doc = new DOMParser().parseFromString(svgText, "image/svg+xml")
        const svg = doc.documentElement
        if (!svg || svg.nodeName.toLowerCase() !== "svg" || doc.querySelector("parsererror")) throw new Error("Kein lesbares SVG.")
        let vw, vh
        const vb = svg.getAttribute("viewBox")
        if (vb) { const a = vb.trim().split(/[\s,]+/).map(Number); vw = a[2]; vh = a[3] }
        else { vw = parseFloat(svg.getAttribute("width")) || 300; vh = parseFloat(svg.getAttribute("height")) || 300; svg.setAttribute("viewBox", "0 0 " + vw + " " + vh) }
        const H = 640, W = Math.max(8, Math.min(2000, Math.round(H * vw / vh)))
        svg.setAttribute("width", W); svg.setAttribute("height", H)
        const shapes = Array.from(svg.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line,text"))
        const layered = layeredAllowed && shapes.length > 1 && shapes.length <= 24
        const ser = new XMLSerializer()
        const passes = layered ? shapes.length : 1
        const urls = []
        for (let i = 0; i < passes; i++) {
            if (layered) shapes.forEach((s, j) => (j === i ? s.removeAttribute("visibility") : s.setAttribute("visibility", "hidden")))
            urls.push("data:image/svg+xml;charset=utf-8," + encodeURIComponent(ser.serializeToString(svg)))
        }
        return { urls, W, H }
    }
    async function rasterSvg(text, mode, step) {
        const { urls, W, H } = prepSvg(text, mode !== "invert")
        const passes = urls.length
        const cv = document.createElement("canvas"); cv.width = W; cv.height = H
        const ctx = cv.getContext("2d", { willReadFrequently: true })
        const gw = Math.ceil(W / step), gh = Math.ceil(H / step), off = Math.floor(step / 2)
        const out = [], union = new Uint8Array(gw * gh)
        for (let p = 0; p < passes; p++) {
            const img = await loadImage(urls[p])
            ctx.clearRect(0, 0, W, H); ctx.drawImage(img, 0, 0, W, H)
            const data = ctx.getImageData(0, 0, W, H).data
            const mask = new Uint8Array(gw * gh), lumA = new Float32Array(gw * gh)
            // Hat die Datei transparenten Grund, entscheidet die Deckkraft, sonst die Helligkeit (z. B. QR auf Weiß)
            let clear = 0, total = 0
            for (let k = 3; k < data.length; k += 64) { total++; if (data[k] < 13) clear++ }
            const useAlpha = clear / total > 0.05
            for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
                const x = Math.min(W - 1, gx * step + off), y = Math.min(H - 1, gy * step + off), k = (y * W + x) * 4
                const a = data[k + 3] / 255
                const lum = (0.2126 * data[k] + 0.7152 * data[k + 1] + 0.0722 * data[k + 2]) / 255
                const solid = useAlpha ? a > 0.55 : a > 0.55 && lum < 0.9
                let ink = a > 0.55
                if (mode === "nowhite") ink = ink && lum < 0.9
                if (mode === "invert") ink = !solid
                mask[gy * gw + gx] = ink ? 1 : 0
                if (ink) union[gy * gw + gx] = 1
                lumA[gy * gw + gx] = a > 0.05 ? lum : 0
            }
            // Abstand zur Kante (Chamfer 1/√2, zwei Durchgänge) → Kern ↔ Rand
            const D = new Float32Array(gw * gh), S2 = 1.4142
            const at = (x, y) => (x < 0 || y < 0 || x >= gw || y >= gh ? 0 : D[y * gw + x])
            for (let i = 0; i < gw * gh; i++) D[i] = mask[i] ? 1e9 : 0
            for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
                const i = gy * gw + gx; if (!mask[i]) continue
                D[i] = Math.min(D[i], at(gx - 1, gy) + 1, at(gx, gy - 1) + 1, at(gx - 1, gy - 1) + S2, at(gx + 1, gy - 1) + S2)
            }
            for (let gy = gh - 1; gy >= 0; gy--) for (let gx = gw - 1; gx >= 0; gx--) {
                const i = gy * gw + gx; if (!mask[i]) continue
                D[i] = Math.min(D[i], at(gx + 1, gy) + 1, at(gx, gy + 1) + 1, at(gx + 1, gy + 1) + S2, at(gx - 1, gy + 1) + S2)
            }
            for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
                const i = gy * gw + gx
                if (!mask[i]) continue
                const edge = gx === 0 || gy === 0 || gx === gw - 1 || gy === gh - 1 || !mask[i - 1] || !mask[i + 1] || !mask[i - gw] || !mask[i + gw]
                // Richtung nach außen = gegen den Anstieg des Kantenabstands (Bild-y zeigt nach unten → Welt-y umdrehen)
                const ddx = at(gx + 1, gy) - at(gx - 1, gy), ddy = at(gx, gy + 1) - at(gx, gy - 1), dl = Math.hypot(ddx, ddy) || 1
                out.push(gx * step + off, gy * step + off, passes > 1 ? p / (passes - 1) : 0.5, lumA[i], edge ? 1 : 0, D[i], -ddx / dl, ddy / dl)
            }
        }
        return { pts: out, passes, step, field: signedField(union, gw, gh, step, off) }
    }
    // Vorzeichenbehafteter 2D-Abstand (in Rasterzellen): innen negativ, außen positiv – Grundlage fürs Distanzfeld
    function signedField(mask, gw, gh, step, off) {
        const chamfer = (inside) => {
            const D = new Float32Array(gw * gh), S2 = 1.4142
            const at = (x, y) => (x < 0 || y < 0 || x >= gw || y >= gh ? (inside ? 0 : 1e9) : D[y * gw + x])
            for (let i = 0; i < gw * gh; i++) D[i] = (mask[i] ? 1 : 0) === (inside ? 1 : 0) ? 1e9 : 0
            for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) { const i = y * gw + x; if (!D[i]) continue; D[i] = Math.min(D[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + S2, at(x + 1, y - 1) + S2) }
            for (let y = gh - 1; y >= 0; y--) for (let x = gw - 1; x >= 0; x--) { const i = y * gw + x; if (!D[i]) continue; D[i] = Math.min(D[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + S2, at(x - 1, y + 1) + S2) }
            return D
        }
        const Din = chamfer(true), Dout = chamfer(false), sd = new Float32Array(gw * gh)
        for (let i = 0; i < gw * gh; i++) sd[i] = mask[i] ? -(Din[i] - 0.5) : Math.min(Dout[i], 1e4) - 0.5
        return { gw, gh, step, off, sd }
    }
    const PS = 8 // Werte je Rasterpunkt: x, y, Ebene, Helligkeit, Kante, Kantenabstand, Richtung nach außen (x, y)
    async function analyse(text, mode) {
        let r = await rasterSvg(text, mode, 3)
        let c = r.pts.length / PS
        if (c === 0) throw new Error("Keine Form gefunden.")
        const want = Math.max(2, Math.ceil(3 * Math.sqrt(c / (N * 0.45)) - 0.15))
        if (want !== 3) { r = await rasterSvg(text, mode, want); c = r.pts.length / PS }
        const p = r.pts
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, maxD = 1
        const edges = []
        for (let i = 0; i < c; i++) {
            const x = p[i * PS], y = p[i * PS + 1]
            if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y
            if (p[i * PS + 4]) edges.push(i)
            if (p[i * PS + 5] > maxD) maxD = p[i * PS + 5]
        }
        const s = Math.min(2.4 / Math.max(1, maxY - minY), 3.0 / Math.max(1, maxX - minX))
        return { p, c, edges, sp: r.step * s, s, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, maxD, passes: r.passes, field: r.field }
    }
    // Hülle: Anteile Vorderseite · Rückseite · Kante (15a: per „Kontur betonen“ und „Rückseite“ einstellbar; vorher fest 45/20/35)
    const cat = new Uint8Array(N), rank = new Uint32Array(N), catCount = [0, 0, 0]
    let catKey = ""
    function ensureCats(eb, bs, eArea) {
        // 24b: Kantenanteil höchstens wie bisher (Vorderseite bleibt lesbar), aber bei flachen Formen nach echter Fläche weniger
        const E = eArea === undefined ? 0.35 + 0.4 * eb : Math.min(0.35 + 0.4 * eb, Math.max(0.1, eArea)), B = Math.min(bs, Math.max(0, 0.9 - E)), F = 1 - E - B, key = F.toFixed(4) + "|" + B.toFixed(4)
        if (key === catKey) return
        catKey = key; catCount[0] = catCount[1] = catCount[2] = 0
        for (let i = 0; i < N; i++) {
            const cc = seed[i * 3 + 2], k = cc < F ? 0 : cc < F + B ? 1 : 2
            cat[i] = k; rank[i] = catCount[k]++
        }
    }
    ensureCats(0, 0.2)
    function buildSvg(A, volume, depth, relief) {
        const out = new Float32Array(N * 3)
        const { p, c, edges, sp, s, cx, cy, maxD } = A
        const hasEdges = edges.length > 0
        const hd = 0.5 * depth
        const eb = Math.min(1, Math.max(0, P.edgeBoost || 0)), bs = Math.min(0.4, Math.max(0, P.backShare ?? 0.2))
        const faceA = c * sp * sp, flankA = edges.length * sp * Math.max(0, depth)
        ensureCats(eb, bs, hasEdges ? flankA / Math.max(1e-6, flankA + faceA * (1 + bs * 2.5)) : 0)
        const frontLine = eb * 0.65, volEdge = hasEdges ? eb * 0.45 : 0 // Anteil der Kante, der genau auf der Vorderkante sitzt (scharfe Umrisslinie)
        for (let i = 0; i < N; i++) {
            const a = seed[i * 3], b = seed[i * 3 + 1]
            let k, z, jit = 0
            const vEdge = volume && ((a * 7.31) % 1) < volEdge
            if (vEdge) { k = edges[Math.floor(((a * 13.7) % 1) * edges.length)]; z = 0.5 * depth }
            else if (volume) { k = perm[i] % c; z = (b - 0.5) * depth; jit = 1 }
            else if (cat[i] === 0 || (cat[i] === 2 && !hasEdges)) { k = Math.floor(rank[i] * c / Math.max(1, catCount[0])) % c; z = 0.5 * depth }
            else if (cat[i] === 1) { k = Math.floor(rank[i] * c / Math.max(1, catCount[1])) % c; z = -0.5 * depth }
            else { k = edges[Math.floor(a * edges.length)]; z = b < frontLine ? 0.5 * depth : (b - 0.5) * depth }
            // 24b: jeder Punkt streut in seiner Rasterzelle – keine sichtbaren Reihen mehr. Kante: entlang der Wand, kaum nach außen
            const h1 = ((a * 9301 + b * 49297) % 1) - 0.5, h2 = ((b * 4973 + a * 233.3) % 1) - 0.5
            let jx, jy
            if (jit) { jx = h1 * sp * 0.9; jy = h2 * sp * 0.9 }
            else if (vEdge || cat[i] === 2) { const ex = p[k * PS + 6], ey = p[k * PS + 7]; jx = (-ey * h1 * 1.0 + ex * h2 * 0.2) * sp; jy = (ex * h1 * 1.0 + ey * h2 * 0.2) * sp }
            else { jx = h1 * sp; jy = h2 * sp }
            out[i * 3] = (p[k * PS] - cx) * s + jx
            out[i * 3 + 1] = -(p[k * PS + 1] - cy) * s + jy
            out[i * 3 + 2] = (p[k * PS + 2] - 0.5) * 0.6 + z + (p[k * PS + 3] - 0.5) * relief
            let cr = maxD > 1.5 ? Math.max(0, (p[k * PS + 5] - 1) / (maxD - 1)) : 0
            if (volume && hd > 0.05) cr = Math.min(cr, Math.max(0, (hd - Math.abs(z)) / hd))
            coreNext[i] = cr
            // Oberflächen-Richtung: Kante zeigt nach außen, Vorder-/Rückseite nach vorn/hinten
            const ox = p[k * PS + 6], oy = p[k * PS + 7], fl = 1 - Math.min(1, cr * 1.4)
            if (vEdge) setN(i, ox, oy, 0.3)
            else if (volume) setN(i, ox * fl, oy * fl, hd > 0.05 ? z / hd : (b - 0.5))
            else if (cat[i] === 0 || (cat[i] === 2 && !hasEdges)) setN(i, ox * fl * 0.9, oy * fl * 0.9, 1)
            else if (cat[i] === 1) setN(i, ox * fl * 0.9, oy * fl * 0.9, -1)
            else setN(i, ox, oy, hd > 0.05 ? (z / hd) * 0.5 : 0)
        }
        return out
    }

    // =====================================================================
    // Distanzfelder (SDF): jede Form als Feld, kombiniert per Operation + Weichheit.
    // Heute: Formen kombinieren, Umströmen. Später: Blobs/Zellen, Mesh.
    // =====================================================================
    const svgFields = new Map()
    async function getAnalysis(text, mode, key) {
        const k = key + "|" + mode
        if (svgFields.has(k)) return svgFields.get(k)
        const A = await analyse(text, mode); svgFields.set(k, A)
        if (svgFields.size > 8) svgFields.delete(svgFields.keys().next().value)
        return A
    }
    function sampleGrid(G, gx, gy) {
        const cx = Math.min(G.gw - 1, Math.max(0, gx)), cy = Math.min(G.gh - 1, Math.max(0, gy)), extra = Math.hypot(gx - cx, gy - cy)
        const x0 = Math.floor(cx), y0 = Math.floor(cy), x1 = Math.min(G.gw - 1, x0 + 1), y1 = Math.min(G.gh - 1, y0 + 1), fx = cx - x0, fy = cy - y0, w = G.gw
        return (G.sd[y0 * w + x0] * (1 - fx) + G.sd[y0 * w + x1] * fx) * (1 - fy) + (G.sd[y1 * w + x0] * (1 - fx) + G.sd[y1 * w + x1] * fx) * fy + extra
    }
    const TOR = { R: 0.8, r: 0.34, ct: Math.cos(1.05), st: Math.sin(1.05) }
    function localSdf(F, x, y, z) {
        if (F.type === "sphere") return Math.hypot(x, y, z) - 1.05
        if (F.type === "cube") {
            const s = 0.82, qx = Math.abs(x) - s, qy = Math.abs(y) - s, qz = Math.abs(z) - s
            return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0)
        }
        if (F.type === "torus") { const yy = y * TOR.ct + z * TOR.st, zz = -y * TOR.st + z * TOR.ct; return Math.hypot(Math.hypot(x, zz) - TOR.R, yy) - TOR.r }
        // SVG: 2D-Abstand aus dem Raster, in die Tiefe extrudiert
        const A = F.A, G = A.field
        const d2 = sampleGrid(G, (x / A.s + A.cx - G.off) / G.step, (-y / A.s + A.cy - G.off) / G.step) * G.step * A.s
        const wy = Math.abs(z) - F.hd
        return Math.min(Math.max(d2, wy), 0) + Math.hypot(Math.max(d2, 0), Math.max(wy, 0))
    }
    const D2R = Math.PI / 180
    const isIdentity = (t) => !t || (!t.x && !t.y && !t.z && !t.rx && !t.ry && !t.rz && (t.s ?? 1) === 1 && (t.sx ?? 1) === 1 && (t.sy ?? 1) === 1 && (t.sz ?? 1) === 1)
    function prepForm(f, A) {
        if (f.frame && A && f.frame.s > 0) A = { ...A, s: f.frame.s, cx: f.frame.cx, cy: f.frame.cy, sp: (A.sp / A.s) * f.frame.s } // 15d: Rahmen des Gesamt-SVG
        const t = f.t || {}, s = Math.max(0.05, t.s ?? 1)
        // 12a: Strecken je Achse (Kugel → flache Galaxie); wirkt im lokalen Raum der Form, vor der Drehung
        const kx = Math.max(0.05, t.sx ?? 1), ky = Math.max(0.05, t.sy ?? 1), kz = Math.max(0.05, t.sz ?? 1)
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler((t.rx || 0) * D2R, (t.ry || 0) * D2R, (t.rz || 0) * D2R))
        const R = new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q)).elements
        const depth = P.extrude ?? 0.5
        return { type: f.type === "svg" ? "svg" : f.type, A, op: f.op || "union", s, kx, ky, kz, kmin: Math.min(kx, ky, kz), R, px: t.x || 0, py: t.y || 0, pz: t.z || 0,
            depth, relief: P.relief || 0, hd: 0.5 * depth + (A && A.passes > 1 ? 0.3 : 0) + 0.02 }
    }
    function formSdf(F, x, y, z) {
        const dx = x - F.px, dy = y - F.py, dz = z - F.pz, R = F.R, s = F.s
        // gestreckt: Abstand mit der kleinsten Streckung skalieren – unterschätzt eher, bleibt also ein brauchbares Feld
        return localSdf(F, (R[0] * dx + R[1] * dy + R[2] * dz) / (s * F.kx), (R[3] * dx + R[4] * dy + R[5] * dz) / (s * F.ky), (R[6] * dx + R[7] * dy + R[8] * dz) / (s * F.kz)) * s * F.kmin
    }
    let FORMS = [], SMOOTH = 0
    const smin = (a, b, k) => { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25 }
    const smax = (a, b, k) => -smin(-a, -b, k)
    function field(x, y, z) {
        let d = formSdf(FORMS[0], x, y, z)
        for (let i = 1; i < FORMS.length; i++) {
            const F = FORMS[i], e = formSdf(F, x, y, z), k = SMOOTH
            if (F.op === "subtract") d = smax(d, -e, k)
            else if (F.op === "intersect") d = smax(d, e, k)
            else if (F.op === "diff") d = smax(smin(d, e, k), -smax(d, e, k), k)
            else d = smin(d, e, k)
        }
        return d
    }
    function grad(x, y, z, o) {
        const h = 0.004, a = field(x + h, y - h, z - h), b = field(x - h, y - h, z + h), c = field(x - h, y + h, z - h), d = field(x + h, y + h, z + h)
        o[0] = a - b - c + d; o[1] = -a - b + c + d; o[2] = -a + b - c + d
        const l = Math.hypot(o[0], o[1], o[2]) || 1; o[0] /= l; o[1] /= l; o[2] /= l
    }
    function formLocalPoints(F, volume) {
        if (F.type === "svg") return buildSvg(F.A, volume, F.depth, F.relief)
        return F.type === "cube" ? cube(volume) : F.type === "torus" ? torus(volume) : sphere(volume)
    }
    function formArea(F, volume) {
        const ka = (F.kx * F.ky + F.ky * F.kz + F.kx * F.kz) / 3, kv = F.kx * F.ky * F.kz
        const s2 = F.s * F.s * ka, s3 = F.s * F.s * F.s * kv
        if (F.type === "sphere") return volume ? 4.85 * s3 : 13.9 * s2
        if (F.type === "cube") return volume ? 4.41 * s3 : 16.1 * s2
        if (F.type === "torus") return volume ? 1.83 * s3 : 10.7 * s2
        const A = F.A, a2 = A.c * A.sp * A.sp, per = A.edges.length * A.sp
        return volume ? a2 * Math.max(0.05, F.depth) * s3 : (2 * a2 + per * F.depth) * s2
    }
    const formOf = new Uint8Array(N), formOfNext = new Uint8Array(N)
    // Kombinieren: Kandidaten von jeder Form-Oberfläche (bzw. aus jedem Volumen) → auf die kombinierte Oberfläche ziehen →
    // nach Fläche gewichtet N Partikel auswählen. Normalen und Kern kommen aus dem Feld.
    function combineBuild(volume, quick) {
        const cand = [], g = [0, 0, 0], tol = 0.06 + SMOOTH * 0.35
        FORMS.forEach((F, fi) => {
            const loc = formLocalPoints(F, volume), w = formArea(F, volume) / N, R = F.R, s = F.s
            for (let i = 0; i < N; i += quick ? 2 : 1) {
                const lx = loc[i * 3] * s * F.kx, ly = loc[i * 3 + 1] * s * F.ky, lz = loc[i * 3 + 2] * s * F.kz
                let x = R[0] * lx + R[3] * ly + R[6] * lz + F.px, y = R[1] * lx + R[4] * ly + R[7] * lz + F.py, z = R[2] * lx + R[5] * ly + R[8] * lz + F.pz
                let d = field(x, y, z)
                if (volume) { if (d < 0) cand.push(x, y, z, w * (quick ? 2 : 1), fi); continue }
                if (Math.abs(d) > tol) continue // liegt im Inneren einer anderen Form bzw. ist weggeschnitten
                for (let it = 0; it < (quick ? 1 : 3) && Math.abs(d) > 0.003; it++) { grad(x, y, z, g); x -= g[0] * d; y -= g[1] * d; z -= g[2] * d; d = field(x, y, z) }
                if (Math.abs(d) < 0.02) cand.push(x, y, z, w * (quick ? 2 : 1), fi)
            }
        })
        const C = cand.length / 5
        if (!C) return null
        // gemischte Reihenfolge, dann systematisch nach Gewicht ziehen
        const ord = new Uint32Array(C); for (let i = 0; i < C; i++) ord[i] = i
        let rs = 1234567; const rnd = () => ((rs = (rs * 16807) % 2147483647) / 2147483647)
        for (let i = C - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const x = ord[i]; ord[i] = ord[j]; ord[j] = x }
        let tot = 0; for (let i = 0; i < C; i++) tot += cand[i * 5 + 3]
        const stp = tot / N, out = new Float32Array(N * 3)
        let acc = rnd() * stp, n = 0, run = 0
        for (let k = 0; n < N; k = (k + 1) % C) {
            const c = ord[k]; run += cand[c * 5 + 3]
            let dup = 0
            while (run >= acc && n < N) {
                const jt = dup ? 0.012 : 0
                out[n * 3] = cand[c * 5] + (rnd() - 0.5) * jt; out[n * 3 + 1] = cand[c * 5 + 1] + (rnd() - 0.5) * jt; out[n * 3 + 2] = cand[c * 5 + 2] + (rnd() - 0.5) * jt
                formOfNext[n] = cand[c * 5 + 4]; n++; dup++; acc += stp
            }
        }
        let maxIn = 1e-4
        const dep = new Float32Array(N)
        for (let i = 0; i < N; i++) {
            const x = out[i * 3], y = out[i * 3 + 1], z = out[i * 3 + 2]
            grad(x, y, z, g); setN(i, g[0], g[1], g[2])
            dep[i] = -field(x, y, z); if (dep[i] > maxIn) maxIn = dep[i]
        }
        for (let i = 0; i < N; i++) coreNext[i] = volume ? Math.min(1, Math.max(0, dep[i] / maxIn)) : -1
        return out
    }
    // Feld als Textur für den Shader (48³, als 8 × 6 Kacheln): Umströmen gleitet an der echten Oberfläche
    const SG = 48, sdfData = new Uint8Array(SG * 8 * SG * 6 * 4)
    const sdfTex = new THREE.DataTexture(sdfData, SG * 8, SG * 6, THREE.RGBAFormat, THREE.UnsignedByteType)
    sdfTex.minFilter = sdfTex.magFilter = THREE.LinearFilter; sdfTex.generateMipmaps = false
    // 16d: Hülle – das Feld einer anderen Ebene als Kopie (jede Ebene hat ihr eigenes WebGL, Texturen lassen sich nicht teilen)
    let sdfVer = 0, hullSrc = null, hullVer = -1
    const hullData = new Uint8Array(sdfData.length), hullTex = new THREE.DataTexture(hullData, SG * 8, SG * 6, THREE.RGBAFormat, THREE.UnsignedByteType)
    hullTex.minFilter = hullTex.magFilter = THREE.LinearFilter; hullTex.generateMipmaps = false
    function hullState() { return uniforms.uSdfOn.value > 0.5 ? { data: sdfData, ver: sdfVer, min: uniforms.uSdfMin.value, size: uniforms.uSdfSize.value, mw: group.matrixWorld } : null }
    function setHull(st, o) {
        if (!st || !o) { uniforms.uHullOn.value = 0; return }
        if (st.data !== hullSrc || st.ver !== hullVer) { hullData.set(st.data); hullTex.needsUpdate = true; hullSrc = st.data; hullVer = st.ver }
        uniforms.uHull.value = hullTex; uniforms.uHullMin.value.copy(st.min); uniforms.uHullSize.value.copy(st.size)
        uniforms.uHullM.value.copy(st.mw); uniforms.uHullInv.value.copy(st.mw).invert()
        uniforms.uHullOn.value = o.mode === "wall" ? 2 : 1; uniforms.uHullSoft.value = o.soft ?? 0.12; uniforms.uHullGap.value = o.gap ?? 0.02
    }
    function buildSdfTex(pos) {
        sdfVer++
        let x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9
        for (let i = 0; i < N; i++) { const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z }
        const mg = 0.45; x0 -= mg; y0 -= mg; z0 -= mg; x1 += mg; y1 += mg; z1 += mg
        const sx = x1 - x0, sy = y1 - y0, sz = z1 - z0, W8 = SG * 8
        for (let k = 0; k < SG; k++) {
            const z = z0 + (k / (SG - 1)) * sz, tx = (k % 8) * SG, ty = Math.floor(k / 8) * SG
            for (let j = 0; j < SG; j++) {
                const y = y0 + (j / (SG - 1)) * sy
                for (let i = 0; i < SG; i++) {
                    const d = field(x0 + (i / (SG - 1)) * sx, y, z), v = Math.max(0, Math.min(255, Math.round(((d + 0.5) / 1.5) * 255)))
                    const o = ((ty + j) * W8 + tx + i) * 4
                    sdfData[o] = v; sdfData[o + 1] = v; sdfData[o + 2] = v; sdfData[o + 3] = 255
                }
            }
        }
        sdfTex.needsUpdate = true
        uniforms.uSdf.value = sdfTex; uniforms.uSdfMin.value.set(x0, y0, z0); uniforms.uSdfSize.value.set(sx, sy, sz); uniforms.uSdfOn.value = 1
    }

    // ---------- Ziele & Übergänge ----------
    let morphStart = -1e9
    const MORPH_MS = 1700
    const progress = () => (reduceMotion ? 1 : Math.min(1, (T * 1000 - morphStart) / MORPH_MS))
    function setTarget(next, how) {
        if (paused) how = "instant"
        if (how === "instant") { aFrom.set(next); aTo.set(next) }
        else if (how === "live") { aTo.set(next) }
        else {
            const m = progress()
            for (let i = 0; i < N; i++) {
                const ti = easeCPU(Math.min(1, Math.max(0, (m - aRand[i * 4] * 0.4) / 0.6)))
                for (let k = 0; k < 3; k++) { const j = i * 3 + k; aFrom[j] = aFrom[j] + (aTo[j] - aFrom[j]) * ti }
            }
            aTo.set(next)
            morphStart = T * 1000
        }
        geo.attributes.aFrom.needsUpdate = true
        geo.attributes.aTo.needsUpdate = true
        aCore.set(coreNext); geo.attributes.aCore.needsUpdate = true
        aNormal.set(normNext); geo.attributes.aNormal.needsUpdate = true
        formOf.set(formOfNext)
        // Hülle fürs Umströmen: Ausdehnung der Form je Achse (Objektraum)
        let hx = 0.2, hy = 0.2, hz = 0.12
        for (let i = 0; i < N; i++) { hx = Math.max(hx, Math.abs(next[i * 3])); hy = Math.max(hy, Math.abs(next[i * 3 + 1])); hz = Math.max(hz, Math.abs(next[i * 3 + 2])) }
        uniforms.uHullR.value.set(hx * 1.08, hy * 1.08, hz * 1.08 + 0.08)
        if (fur) fur.touch()
    }

    let token = 0, firstBuild = true
    async function rebuild(how) {
        const my = ++token
        try {
            let next
            const volume = P.fill === "volume"
            const list = P.forms && P.forms.length ? P.forms : [{ type: P.source, svgText: P.svgText, svgKey: P.svgKey, shapeMode: P.shapeMode, op: "union", t: null, frame: P.svgFrame || null }]
            const fs = []
            for (const f of list) {
                let A = null
                if (f.type === "svg") { A = await getAnalysis(f.svgText || LOGO, f.shapeMode || "all", f.svgKey || "logo"); if (my !== token) return }
                fs.push(prepForm(f, A))
            }
            FORMS = fs; SMOOTH = (P.smooth ?? 0.15) * 0.8
            faceList = list.map((f, i) => ({ f, F: fs[i] })); faceSig = ""; syncFace() // 15b: Fläche folgt der Form
            const quick = how === "drag"
            if (FORMS.length === 1 && isIdentity(list[0].t)) {
                // eine Form ohne Verschiebung: der bewährte Aufbau wie bisher (sieht exakt gleich aus)
                const F = FORMS[0]
                next = F.type === "svg" ? buildSvg(F.A, volume, P.extrude, P.relief || 0) : F.type === "cube" ? cube(volume) : F.type === "torus" ? torus(volume) : sphere(volume)
                formOfNext.fill(0)
            } else {
                next = combineBuild(volume, quick)
                if (!next) throw new Error("Die Formen ergeben zusammen nichts – Operation oder Lage ändern.")
            }
            if (my !== token || destroyed) return
            if (!quick) buildSdfTex(next)
            setTarget(next, firstBuild ? "instant" : quick ? "live" : how)
            if (OPTS.onBuilt) setTimeout(OPTS.onBuilt, 40)
            if (firstBuild) { firstBuild = false; if (P.intro && !reduceMotion && !OPTS.noIntro) burstStart = T * 1000 - 1150 }
        } catch (e) {
            // Fehlerhafte Datei: Form bleibt, wie sie ist
            console.warn("Phasik:", e)
            if (OPTS.onError) OPTS.onError(e)
        }
    }

    // Zerfallen/Intro
    let burstStart = -1e9
    function explodeValue(now) {
        if (reduceMotion) return 0
        const t = (now - burstStart) / 1000
        if (t < 0) return 0
        if (t < 0.8) return easeCPU(t / 0.8)
        if (t < 1.15) return 1
        const D = P.introStyle && P.introStyle !== "cloud" ? 2.4 : 1.5 // neue Auftritte brauchen etwas mehr Zeit
        if (t < 1.15 + D) return 1 - easeCPU((t - 1.15) / D)
        return 0
    }
    if (P.intro && !reduceMotion) uniforms.uExplode.value = 1 // vor dem ersten Bild nicht die fertige Form zeigen

    // ---------- Größe ----------
    let W = 0, H = 0
    // Arbeitsansicht (Editor): Kamera-Abstand, Zoom, Verschieben – die Export-Kamera bleibt davon unberührt
    let PRv = 1
    let QUAL = 1 // 20c: Auflösungsstufe (1 = voll), wird bei Ruckeln gedrosselt
    let rec = null // 20a: laufende Video-Aufnahme (gesicherter Bildschirmzustand)
    const CAM = { z: 6.2, zoom: 1, panX: 0, panY: 0 }
    function applyCam() {
        if (!W || !H) return
        camera.position.z = CAM.z
        camera.zoom = CAM.zoom
        camera.setViewOffset(W, H, -CAM.panX, -CAM.panY, W, H)
        camera.updateProjectionMatrix()
        uniforms.uCamZ.value = CAM.z
        uniforms.uScale.value = ((H * PRv) / (2 * Math.tan((FOV * Math.PI) / 180 / 2))) * CAM.zoom
    }
    function resize() {
        if (rec) return // 20a: Größe gehört während der Aufnahme dem Video
        const w = host.clientWidth, h = host.clientHeight
        if (!w || !h || (w === W && h === H)) return
        W = w; H = h
        const pr = Math.max(0.6, Math.min(window.devicePixelRatio || 1, PR_CAP) * QUAL)
        renderer.setPixelRatio(pr)
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        PRv = pr
        { const bs = new THREE.Vector2(); renderer.getDrawingBufferSize(bs); fur.U.uRes.value.copy(bs); fur.U.uDpr.value = pr }
        const c = OPTS.onResize && OPTS.onResize(w, h)
        if (c) Object.assign(CAM, c)
        applyCam()
        makeTargets()
        if (OPTS.onLayout) OPTS.onLayout()
        resizeHud(w, h)
    }

    // ---------- Drehung: Körper-Orientierung + Wabern ----------
    const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0)
    const home = new THREE.Quaternion().setFromAxisAngle(X, 0.12)
    const body = home.clone()
    const omega = new THREE.Vector3() // Winkelgeschwindigkeit in Weltachsen (rad/s)
    const qTmp = new THREE.Quaternion(), axis = new THREE.Vector3(), wobble = new THREE.Quaternion(), euler = new THREE.Euler()
    function rotateBody(ax, ay, az, angle) {
        if (!angle) return
        axis.set(ax, ay, az).normalize()
        qTmp.setFromAxisAngle(axis, angle)
        body.premultiply(qTmp)
    }
    let idle = 0, wobbleAmt = 1, viewAnim = -1e9, fps = 60, T = 0, paused = false, downT = 0
    // Übergabe beim Neuaufbau (Ebene anlegen/löschen): Uhr, Lage und Schwung laufen weiter statt bei Bild 0 zu starten
    if (OPTS.state) { const s0 = OPTS.state; T = s0.T || 0; if (s0.body) body.copy(s0.body); if (s0.omega) omega.copy(s0.omega); if (s0.idle !== undefined) idle = s0.idle; if (s0.wobbleAmt !== undefined) wobbleAmt = s0.wobbleAmt }
    function getState() { return { T, body: body.clone(), omega: omega.clone(), idle, wobbleAmt } }
    // Vorschau = Sandkasten: Lage, Ansicht, Standbild und Stempel merken und beim Verlassen zurückspielen
    function saveView() { return { body: body.clone(), home: home.clone(), idle, wobbleAmt, paused, stamps: JSON.parse(JSON.stringify(stamps)) } }
    function restoreView(v) {
        if (!v) return
        cancelDrag(); moving = null; placing = null; selStamp = null; hoverStamp = null
        if (paused !== v.paused) setPaused(v.paused)
        body.copy(v.body); home.copy(v.home); omega.set(0, 0, 0); idle = v.idle; wobbleAmt = v.wobbleAmt; viewAnim = -1e9
        stamps.length = 0; v.stamps.forEach((s) => stamps.push(s))
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0 }
        scan.items = []; scan.active = false; scan.amt = 0; uniforms.uGlitch.value = 0
        syncStamps(); clearTrails()
    }

    // ---------- Scan-Modus: HUD-Ebene, solange der Finger drückt ----------
    const hud = document.createElement("canvas")
    hud.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;"
    host.appendChild(hud)
    const hctx = hud.getContext("2d")
    let hc = hctx, dS = 1
    let hudPR = 1
    function resizeHud(w, h) {
        hudPR = Math.min(window.devicePixelRatio || 1, 2)
        hud.width = Math.round(w * hudPR)
        hud.height = Math.round(h * hudPR)
        scan.cleared = false
    }
    const scan = { active: false, amt: 0, fx: 0, fy: 0, items: [], lastSwap: 0, cleared: true, serial: 1000 + Math.floor(Math.random() * 9000) }
    let holdTimer = 0
    const vTmp = new THREE.Vector3()
    const pTmp = { x: 0, y: 0, z: 0 }
    // 17b: Verformer-Stapel auf der CPU (gleiche Rechnung wie deformAll im Shader)
    const _dq = [0, 0, 0], _df = [0, 0, 0]
    function deformJS(v) {
        const n = uniforms.uDfN.value; if (!n) return v
        const t = uniforms.uTime.value, hr = uniforms.uHullR.value
        _dq[0] = v.x; _dq[1] = v.y; _dq[2] = v.z
        for (let i = 0; i < n; i++) {
            const A = uniforms.uDfA.value[i], ty = A.x, amt = A.y, ax = A.z, fr = A.w, sp = uniforms.uDfB.value[i].x
            if (ty > 4.5) {
                const nq = [_dq[0] * fr + t * sp * 0.35, _dq[1] * fr + t * sp * 0.27, _dq[2] * fr - t * sp * 0.31]
                for (let k = 0; k < 3; k++) { const yz = nq[(k + 1) % 3], zx = nq[(k + 2) % 3]; _dq[k] += (Math.sin(yz * 1.7 + 1.3) * Math.cos(zx * 2.3 - 0.4) + 0.5 * Math.sin(nq[k] * 3.1 + yz * 1.3)) * amt * 0.22 }
                continue
            }
            const sw = ax < 0.5 ? [0, 1, 2] : ax < 1.5 ? [1, 0, 2] : [2, 1, 0]
            for (let k = 0; k < 3; k++) _df[k] = _dq[sw[k]]
            const ext = Math.max(0.05, ax < 0.5 ? hr.x : ax < 1.5 ? hr.y : hr.z), u = _df[0] / ext, osc = sp > 0 ? Math.sin(t * sp) : 1
            if (ty < 1.5) { const an = amt * Math.PI * u * osc, c = Math.cos(an), s = Math.sin(an), y = _df[1], z = _df[2]; _df[1] = c * y - s * z; _df[2] = s * y + c * z }
            else if (ty < 2.5) { const k = (amt * 1.5) / ext * osc; if (Math.abs(k) > 1e-4) { const r = 1 / k, th = _df[0] * k, rr = r - _df[1]; _df[0] = rr * Math.sin(th); _df[1] = r - rr * Math.cos(th) } }
            else if (ty < 3.5) { const sc = Math.max(0.05, 1 + amt * u * osc); _df[1] *= sc; _df[2] *= sc }
            else _df[1] += amt * 0.3 * ext * Math.sin(u * fr * Math.PI + t * sp)
            for (let k = 0; k < 3; k++) _dq[sw[k]] = _df[k]
        }
        return v.set(_dq[0], _dq[1], _dq[2])
    }
    function project(i, out) {
        deformJS(vTmp.set(aTo[i * 3], aTo[i * 3 + 1], aTo[i * 3 + 2])).applyMatrix4(group.matrixWorld).project(camera)
        out.x = (vTmp.x * 0.5 + 0.5) * W
        out.y = (-vTmp.y * 0.5 + 0.5) * H
        out.z = vTmp.z
        return out
    }
    function hudWords() {
        const w = String(P.hudWords || "").split(",").map((s) => s.trim()).filter(Boolean)
        return w.length ? w : ["SIGNAL"]
    }
    function makeLabel() {
        const r = Math.random()
        if (r < 0.45) { const w = hudWords(); return w[Math.floor(Math.random() * w.length)] }
        if (r < 0.75) return "#" + scan.serial++
        return "[" + Math.floor(Math.random() * 900 + 100) + "," + Math.floor(Math.random() * 900 + 100) + "]"
    }
    function pickNear(count, t) {
        const R = Math.min(W, H) * 0.28, found = [], far = []
        for (let n = 0; n < 700 && found.length < count; n++) {
            const i = Math.floor(Math.random() * N)
            project(i, pTmp)
            if (pTmp.z > 1) continue
            if (!(pTmp.x > 8 && pTmp.x < W - 8 && pTmp.y > 8 && pTmp.y < H - 8)) continue
            const d = Math.hypot(pTmp.x - scan.fx, pTmp.y - scan.fy)
            if (d < R) found.push(i); else far.push([d, i])
        }
        // Finger weit weg von der Form: Ziele an den nächstgelegenen Stellen → die Linien spannen sich bis zum Finger
        if (!found.length && far.length) {
            far.sort((a, b) => a[0] - b[0])
            const pool = far.slice(0, count * 3)
            for (let k = pool.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); const x = pool[k]; pool[k] = pool[j]; pool[j] = x }
            pool.slice(0, count).forEach(([, i]) => found.push(i))
        }
        return found.map((i) => ({ i, born: t + Math.random() * 0.12, die: -1, size: 10 + Math.random() * 34, label: makeLabel(), v: Math.random() }))
    }
    function startScan() {
        holdTimer = 0
        scan.active = true
        group.updateMatrixWorld()
        scan.items = scan.items.concat(pickNear(Math.max(2, Math.round(P.hudCount)), clock()))
    }
    function stopScan() {
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0 }
        scan.active = false
    }
    function cross(x, y, r) {
        hc.beginPath()
        hc.moveTo(x - r, y); hc.lineTo(x - r * 0.4, y); hc.moveTo(x + r * 0.4, y); hc.lineTo(x + r, y)
        hc.moveTo(x, y - r); hc.lineTo(x, y - r * 0.4); hc.moveTo(x, y + r * 0.4); hc.lineTo(x, y + r)
        hc.stroke()
    }
    function brackets(x, y, s) {
        const h = s / 2, l = s * 0.28
        hc.beginPath()
        ;[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([dx, dy]) => {
            hc.moveTo(x + dx * h, y + dy * (h - l)); hc.lineTo(x + dx * h, y + dy * h); hc.lineTo(x + dx * (h - l), y + dy * h)
        })
        hc.stroke()
    }
    // Rahmen füllen: Rahmenfarbe mit eigener Deckkraft (0 = nur Kontur)
    function fillFrame(col, a, x, y, s) {
        if (!(P.hudFill > 0)) return
        const ga = hc.globalAlpha, go = hc.globalCompositeOperation
        if (P.hudFillGrad && x !== undefined && hc.createLinearGradient) { // 19a: Verlauf von oben nach unten (zweite Farbe oder durchsichtig)
            const g = hc.createLinearGradient(x, y - s / 2, x, y + s / 2), c2 = P.hudFillCol2 || col.slice(0, 7) + "00"
            g.addColorStop(0, col); g.addColorStop(1, c2); hc.fillStyle = g
        } else hc.fillStyle = col
        if (P.hudFillBlend && P.hudFillBlend !== "normal") hc.globalCompositeOperation = P.hudFillBlend === "plus-lighter" ? "lighter" : P.hudFillBlend
        hc.globalAlpha = a * P.hudFill; hc.fill(); hc.globalAlpha = ga; hc.globalCompositeOperation = go || "source-over"
    }
    function framePath(x, y, s, shape) {
        const h = s / 2
        hc.beginPath()
        if (shape === "circle") hc.arc(x, y, h, 0, Math.PI * 2)
        else if (shape === "hexagon" || shape === "diamond") {
            const n = shape === "hexagon" ? 6 : 4, off = shape === "hexagon" ? Math.PI / 6 : 0
            for (let k = 0; k <= n; k++) {
                const a = off + (k / n) * Math.PI * 2
                k ? hc.lineTo(x + Math.cos(a) * h, y + Math.sin(a) * h) : hc.moveTo(x + Math.cos(a) * h, y + Math.sin(a) * h)
            }
        } else hc.rect(x - h, y - h, s, s)
    }
    function shapeFor(it) {
        if (P.hudFrame !== "mix") return P.hudFrame
        const list = ["square", "circle", "hexagon", "diamond"]
        return list[Math.floor(it.v * 997) % 4]
    }
    function dingbat(x, y, v) {
        // Kleine Zeichen als Formen statt Font → sehen überall gleich aus
        const k = Math.floor(v * 100) % 4, r = 3 * dS
        if (k === 0) hc.fillRect(x - r, y - r, r * 2, r * 2)
        else if (k === 1) { hc.beginPath(); hc.arc(x, y, r, 0, Math.PI * 2); hc.fill() }
        else if (k === 2) { hc.beginPath(); hc.moveTo(x, y - r - 1); hc.lineTo(x + r + 1, y); hc.lineTo(x, y + r + 1); hc.lineTo(x - r - 1, y); hc.closePath(); hc.fill() }
        else { hc.beginPath(); hc.moveTo(x - r, y - r); hc.lineTo(x + r, y + r); hc.moveTo(x + r, y - r); hc.lineTo(x - r, y + r); hc.stroke() }
    }
    // 19a: Zeichen an Ecke/Mitte – Mix (wie bisher) · Punkt · Kreuz · X · Dreieck · Schraffur · eigenes SVG
    let markImg = null, markKey = ""
    function markSvgImg(col) {
        const key = (P.hudMarkSvg || "").length + "|" + (P.hudMarkSvg || "").slice(0, 200) + "|" + col
        if (key === markKey) return markImg && markImg.ready ? markImg.cv : null
        markKey = key; markImg = { ready: false, cv: document.createElement("canvas") }
        const im = new Image(), mi = markImg
        im.onload = () => { const cv = mi.cv; cv.width = cv.height = 96; const c = cv.getContext("2d"), k = Math.min(96 / (im.width || 96), 96 / (im.height || 96)), w = (im.width || 96) * k, h = (im.height || 96) * k; c.drawImage(im, (96 - w) / 2, (96 - h) / 2, w, h); c.globalCompositeOperation = "source-in"; c.fillStyle = col; c.fillRect(0, 0, 96, 96); mi.ready = true }
        im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(P.hudMarkSvg || "")
        return null
    }
    function markOne(x, y, v, col) {
        const m = P.hudMark || "auto", r = 3 * dS * (P.hudMarkSize ?? 1)
        if (m === "auto") { const k0 = r / (3 * dS); if (Math.abs(k0 - 1) < 0.01) return dingbat(x, y, v); }
        const k = m === "auto" ? ["sq", "dot", "dia", "x"][Math.floor(v * 100) % 4] : m
        hc.beginPath()
        if (k === "sq") hc.fillRect(x - r, y - r, r * 2, r * 2)
        else if (k === "dot") { hc.arc(x, y, r, 0, Math.PI * 2); hc.fill() }
        else if (k === "dia") { hc.moveTo(x, y - r - 1); hc.lineTo(x + r + 1, y); hc.lineTo(x, y + r + 1); hc.lineTo(x - r - 1, y); hc.closePath(); hc.fill() }
        else if (k === "x") { hc.moveTo(x - r, y - r); hc.lineTo(x + r, y + r); hc.moveTo(x + r, y - r); hc.lineTo(x - r, y + r); hc.stroke() }
        else if (k === "cross") { const q = r * 1.3; hc.moveTo(x - q, y); hc.lineTo(x + q, y); hc.moveTo(x, y - q); hc.lineTo(x, y + q); hc.stroke() }
        else if (k === "tri") { hc.moveTo(x, y - r * 1.2); hc.lineTo(x + r * 1.1, y + r * 0.8); hc.lineTo(x - r * 1.1, y + r * 0.8); hc.closePath(); hc.fill() }
        else if (k === "hatch") { const q = r * 1.4; hc.rect(x - q, y - q, q * 2, q * 2); hc.moveTo(x - q, y); hc.lineTo(x, y - q); hc.moveTo(x - q, y + q); hc.lineTo(x + q, y - q); hc.moveTo(x, y + q); hc.lineTo(x + q, y); hc.stroke() }
        else if (k === "svg") { const cv = markSvgImg(col); if (cv && hc.drawImage) { const q = r * 2.6; hc.drawImage(cv, x - q / 2, y - q / 2, q, q) } }
    }
    // 19b: Hero-Tracker – die ersten n Ziele werden groß, tragen eigene Labels und ein Bild/Logo
    const heroImgs = new Map()
    function heroImg(k) {
        const src = (P.hudHeroImgs || [])[k]; if (!src) return null
        let e = heroImgs.get(src); if (!e) { const im = new Image(); e = { im, ok: false }; im.onload = () => (e.ok = true); im.src = src; heroImgs.set(src, e) }
        return e.ok ? e.im : null
    }
    const isHero = (it) => !!P.hudHero && it.hero !== undefined && it.hero < (P.hudHeroCount || 0)
    function heroize(list) {
        if (!P.hudHero) return
        const n = P.hudHeroCount || 0, have = new Set(list.filter((it) => it.hero !== undefined && it.hero < n && it.die < 0).map((it) => it.hero))
        for (const it of list) {
            if (have.size >= n) break
            if ((it.hero !== undefined && it.hero < n) || it.die >= 0) continue
            for (let k = 0; k < n; k++) if (!have.has(k)) { it.hero = k; have.add(k); break }
        }
    }
    const labOf = (it) => (isHero(it) ? (P.hudHeroLabels || [])[it.hero] || it.label : it.label)
    const sizeOf = (it) => (isHero(it) ? P.hudHeroSize || 120 : it.size)
    function heroDraw(it, x, y, s) {
        const im = heroImg(it.hero); if (!im || !hc.drawImage) return
        const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height; if (!iw || !ih) return
        const q = s * 0.78, k = Math.min(q / iw, q / ih), w = iw * k, h = ih * k
        hc.drawImage(im, x - w / 2, y - h / 2, w, h)
    }
    // 19c: Drahtgitter um die Form – Würfelrahmen oder Kugelgitter, dreht mit; hintere Linien schwächer
    const wireOn = () => !!P.hudWire && P.hudWire !== "off" && (P.hudWireShow !== "scan" || scan.amt > 0.01)
    function drawWire(ctx, cam, w, h, s, live) {
        if (!P.hudWire || P.hudWire === "off") return
        const fade = P.hudWireShow === "scan" ? (live ? scan.amt : 1) : 1; if (fade < 0.01) return
        group.updateMatrixWorld()
        const hr = uniforms.uHullR.value, pad = 1.06, n = Math.max(1, Math.round(P.hudWireDiv || 4))
        const M = group.matrixWorld, C = new THREE.Vector3(0, 0, 0).applyMatrix4(M).project(cam).z
        const pr = (x, y, z) => { vTmp.set(x, y, z).applyMatrix4(M).project(cam); return [(vTmp.x * 0.5 + 0.5) * w, (-vTmp.y * 0.5 + 0.5) * h, vTmp.z] }
        const segs = [] // [x1, y1, x2, y2, hinten]
        const line = (a, b, steps) => { let p0 = pr(a[0], a[1], a[2]); for (let k = 1; k <= steps; k++) { const t = k / steps, p1 = pr(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t); segs.push([p0[0], p0[1], p1[0], p1[1], (p0[2] + p1[2]) / 2 > C]); p0 = p1 } }
        if (P.hudWire === "box") {
            const X = hr.x * pad, Y = hr.y * pad, Z = hr.z * pad
            for (let i = 0; i <= n; i++) {
                const u = -1 + (2 * i) / n
                for (const sg of [-1, 1]) {
                    line([u * X, -Y, sg * Z], [u * X, Y, sg * Z], 2); line([-X, u * Y, sg * Z], [X, u * Y, sg * Z], 2) // vorn/hinten
                    line([sg * X, -Y, u * Z], [sg * X, Y, u * Z], 2); line([sg * X, u * Y, -Z], [sg * X, u * Y, Z], 2) // Seiten
                    line([-X, sg * Y, u * Z], [X, sg * Y, u * Z], 2); line([u * X, sg * Y, -Z], [u * X, sg * Y, Z], 2) // oben/unten
                }
            }
        } else {
            const r = Math.max(hr.x, hr.y, hr.z) * pad, SEG = 40
            for (let i = 1; i < n * 2; i++) { // Breitenkreise
                const la = -Math.PI / 2 + (i * Math.PI) / (n * 2), y = Math.sin(la) * r, rr = Math.cos(la) * r
                let p0 = pr(rr, y, 0); for (let k = 1; k <= SEG; k++) { const a = (k / SEG) * Math.PI * 2, p1 = pr(Math.cos(a) * rr, y, Math.sin(a) * rr); segs.push([p0[0], p0[1], p1[0], p1[1], (p0[2] + p1[2]) / 2 > C]); p0 = p1 }
            }
            for (let j = 0; j < n * 2; j++) { // Längenkreise
                const lo = (j * Math.PI) / (n * 2)
                let p0 = pr(0, -r, 0); for (let k = 1; k <= SEG; k++) { const a = -Math.PI / 2 + (k / SEG) * Math.PI * 2, p1 = pr(Math.cos(a) * Math.cos(lo) * r, Math.sin(a) * r, Math.cos(a) * Math.sin(lo) * r); segs.push([p0[0], p0[1], p1[0], p1[1], (p0[2] + p1[2]) / 2 > C]); p0 = p1 }
            }
        }
        const A = (P.hudWireA ?? 0.6) * fade, col = P.hudWireCol || P.hudColFrame || P.hudColor
        ctx.strokeStyle = col; ctx.lineWidth = (P.hudWireW ?? 1) * s
        for (const back of [true, false]) {
            ctx.globalAlpha = back ? A * 0.3 : A
            ctx.beginPath(); for (const g of segs) if (g[4] === back) { ctx.moveTo(g[0], g[1]); ctx.lineTo(g[2], g[3]) } ctx.stroke()
        }
        ctx.globalAlpha = 1
    }
    function marksFor(x, y, s, it, col) {
        const m = P.hudMark || "auto"
        if (m === "off" || it.v < 1 - (P.hudMarkShare ?? 0.3)) return
        const w = P.hudMarkWhere || "corner"
        if (w !== "center") markOne(x - s / 2, y - s / 2, it.v, col)
        if (w !== "corner") markOne(x, y, it.v, col)
    }
    function drawHud(t, dt) {
        scan.amt += ((scan.active ? 1 : 0) - scan.amt) * (1 - Math.exp(-dt * (scan.active ? 9 : 5)))
        const K = Math.max(2, Math.round(P.hudCount))
        if (scan.active) {
            const alive = scan.items.filter((it) => it.die < 0)
            if (alive.length < K) scan.items.push(...pickNear(K - alive.length, t))
            if (t - scan.lastSwap > 0.28 && alive.length) {
                // ältestes Ziel abgeben, neues am Finger aufnehmen → der Scan folgt dem Finger
                scan.lastSwap = t
                ;(alive.find((x) => !isHero(x)) || alive[0]).die = t // 19b: Hero-Ziele bleiben stehen
                scan.items.push(...pickNear(1, t))
            }
        } else {
            scan.items.forEach((it) => { if (it.die < 0) it.die = t + Math.random() * 0.25 })
        }
        scan.items = scan.items.filter((it) => it.die < 0 || t - it.die < 0.45)
        heroize(scan.items)
        hc.setTransform(hudPR, 0, 0, hudPR, 0, 0)
        if (!scan.items.length && scan.amt < 0.01 && !hasHudStamps() && !(handlesOn() && stamps.length) && !wireOn()) {
            if (!scan.cleared) { hc.clearRect(0, 0, W, H); scan.cleared = true }
            return
        }
        scan.cleared = false
        hc.clearRect(0, 0, W, H)
        drawWire(hc, camera, W, H, 1, true) // 19c
        // HUD-Farben je Elementtyp: Rahmen (Kästen/Kreise), Linien, Schrift, Zeichen (Fadenkreuz, Dingbats)
        const cFr = P.hudColFrame || P.hudColor, cLn = P.hudColLine || P.hudColor, cTx = P.hudColText || P.hudAccent, cMk = P.hudColMark || P.hudAccent, fs = P.hudTextSize
        hc.lineWidth = P.hudStroke
        hc.font = fs + "px " + P.hudFont
        hc.textBaseline = "alphabetic"
        group.updateMatrixWorld()
        const pts = []
        for (const it of scan.items) {
            if (t < it.born) continue
            project(it.i, pTmp)
            let a = Math.min(1, (t - it.born) / 0.18), k = 1
            if (a < 1 && Math.random() < 0.45) continue // Flackern beim Erscheinen
            if (it.die >= 0 && t > it.die) {
                k = 1 - Math.min(1, (t - it.die) / 0.4)
                if (Math.random() < 0.35) continue // Flackern beim Auflösen
                a *= k
            }
            pts.push({ x: pTmp.x, y: pTmp.y, a, k, it })
        }
        hc.strokeStyle = cLn; hc.lineWidth = P.hudLineW ?? P.hudStroke
        hc.globalAlpha = 0.45 * scan.amt
        hc.beginPath()
        pts.forEach((p, n) => (n ? hc.lineTo(p.x, p.y) : hc.moveTo(p.x, p.y)))
        hc.stroke()
        if (scan.amt > 0.02) {
            hc.globalAlpha = 0.3 * scan.amt
            hc.beginPath()
            pts.slice(-3).forEach((p) => { hc.moveTo(scan.fx, scan.fy); hc.lineTo(p.x, p.y) })
            hc.stroke()
        }
        hc.lineWidth = P.hudStroke
        for (const p of pts) {
            const it = p.it, s = sizeOf(it) * (0.6 + 0.4 * p.k), x = p.x, y = p.y
            hc.globalAlpha = p.a
            hc.strokeStyle = cFr
            const shape = shapeFor(it)
            if (P.hudStyle === "minimal") cross(x, y, 5)
            else if (P.hudStyle === "brackets") {
                if (shape === "square") brackets(x, y, s)
                else { hc.setLineDash([s * 0.22, s * 0.32]); framePath(x, y, s, shape); hc.stroke(); hc.setLineDash([]) }
            } else { framePath(x, y, s, shape); fillFrame(cFr, p.a, x, y, s); hc.stroke() }
            if (isHero(it)) heroDraw(it, x, y, s)
            if (P.hudStyle !== "minimal" || it.v < 0.35 || isHero(it)) {
                hc.fillStyle = cTx
                hc.fillText(labOf(it), x + s / 2 + 4, y - s / 2 + fs)
                if (P.hudStyle === "tech" && it.v > 0.5) {
                    hc.fillStyle = cTx
                    hc.globalAlpha = p.a * 0.6
                    hc.fillText((x / W).toFixed(3) + " / " + (y / H).toFixed(3), x + s / 2 + 4, y - s / 2 + fs * 2.2)
                }
            }
            hc.globalAlpha = p.a; hc.fillStyle = cMk; hc.strokeStyle = cMk
            marksFor(x, y, s, it, cMk)
        }
        if (scan.amt > 0.02) {
            const r = 16 + 10 * (1 - scan.amt)
            hc.globalAlpha = scan.amt
            hc.strokeStyle = cMk
            hc.beginPath(); hc.arc(scan.fx, scan.fy, r, 0, Math.PI * 2); hc.stroke()
            cross(scan.fx, scan.fy, r + 8)
            hc.fillStyle = cTx
            hc.fillText("SCAN " + Math.floor(scan.amt * 100) + "%", scan.fx + r + 10, scan.fy - r)
        }
        drawStamps(hc, camera, W, H, 1)
        hc.globalAlpha = 1
        drawHandles()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    // ---------- Interaktion ----------
    const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), inv = new THREE.Matrix4(), hit = new THREE.Vector3()
    function glitch(cx, cy, amp) {
        const rect = canvas.getBoundingClientRect()
        ndc.set(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1)
        raycaster.setFromCamera(ndc, camera)
        group.updateMatrixWorld()
        inv.copy(group.matrixWorld).invert()
        const ray = raycaster.ray.clone().applyMatrix4(inv)
        if (ray.intersectPlane(plane, hit)) uniforms.uTouch.value.set(hit.x, hit.y)
        uniforms.uGlitch.value = Math.max(uniforms.uGlitch.value, amp)
    }
    let dragging = false, lastX = 0, lastY = 0, lastT = 0, wX = 0, wY = 0, downX = 0, downY = 0
    function localXY(e) {
        const rect = canvas.getBoundingClientRect()
        scan.fx = e.clientX - rect.left
        scan.fy = e.clientY - rect.top
    }
    // ---------- Formen: Griff & Pinch, elastisch; im Standbild bleibt die Verformung stehen ----------
    const SH = { tool: "rotate", radius: 0.7, hard: 0.4, grab: null, pinch: null, dents: [], k: 0, kv: 0, kT: 0, frozen: false }
    // Beulen: jede Berührung bekommt einen eigenen Platz (max. 6) → mehrere Beulen addieren sich; die schwächste macht Platz
    const MAX_DENTS = 6
    const newDent = (c) => ({ c, D: new THREE.Vector3(), V: new THREE.Vector3(), T: new THREE.Vector3(), frozen: false })
    const qInv = new THREE.Quaternion(), v3a = new THREE.Vector3(), v3b = new THREE.Vector3()
    function toObjVec(w) { qInv.copy(group.quaternion).invert(); return w.applyQuaternion(qInv) }
    // Greifen: unter dem Finger die vorderste Stelle der Form (nicht die Rückseite)
    function grabAt(fx, fy, maxPx) {
        group.updateMatrixWorld()
        const cand = []
        let minD = 1e9
        for (let n = 0; n < 3000; n++) {
            const i = Math.floor(Math.random() * N); project(i, pTmp)
            if (pTmp.z > 1) continue
            const d = Math.hypot(pTmp.x - fx, pTmp.y - fy)
            if (d > maxPx) continue
            cand.push([d, pTmp.z, i]); if (d < minD) minD = d
        }
        if (!cand.length) return null
        let best = null
        for (const c of cand) if (c[0] < minD + 16 && (!best || c[1] < best[1])) best = c
        const i = best[2]
        return new THREE.Vector3(aTo[i * 3], aTo[i * 3 + 1], aTo[i * 3 + 2])
    }
    // 25a: Startpunkt für Wachstum – vorderstes Partikel unter dem Finger, Lage + Oberflächen-Richtung im Objektraum
    let seedPick = null
    // 25c: Glut-Punkte (max. 8): Berühren heizt auf, Halten heizt nach, Loslassen kühlt ab; Ziehen malt eine Glutspur
    const EMB = []
    let embHeld = null, lastBolt = 0, embT = 0
    function emberTouch(cx, cy) {
        const rect = canvas.getBoundingClientRect(), sd = seedAt(cx - rect.left, cy - rect.top)
        if (!sd) return
        const R = uniforms.uEmbR.value
        const near = EMB.find((e) => Math.hypot(e.x - sd[0], e.y - sd[1], e.z - sd[2]) < R * 0.35)
        if (near) { embHeld = near; near.w = Math.max(near.w, 0.7); return }
        if (EMB.length >= 8) { let mi = 0; EMB.forEach((e, i) => { if (e.w < EMB[mi].w) mi = i }); EMB.splice(mi, 1) }
        const e = { x: sd[0], y: sd[1], z: sd[2], w: 0.75 }; EMB.push(e); embHeld = e
    }
    // 26c: Gewitter auf Berührung – Lichtwelle breitet sich vom Berührungspunkt durch Geflecht/Netz aus (max. 4 gleichzeitig)
    const WAVES = []; let lastWave = 0
    function stormTouch(cx, cy) {
        const rect = canvas.getBoundingClientRect(), sd = seedAt(cx - rect.left, cy - rect.top)
        if (!sd) return
        WAVES.push([sd[0], sd[1], sd[2], T]); while (WAVES.length > 4) WAVES.shift(); lastWave = performance.now()
        const a = uniforms.uWave.value; for (let i = 0; i < 4; i++) { const w = WAVES[i]; if (w) a[i].set(w[0], w[1], w[2], w[3]); else a[i].set(0, 0, 0, -1000) }
    }
    function boltTouch(cx, cy) {
        const rect = canvas.getBoundingClientRect(), sd = seedAt(cx - rect.left, cy - rect.top)
        if (!sd) return
        growth.strike(sd); lastBolt = performance.now()
    }
    function tickEmber() {
        const now = performance.now(), dt = Math.min(0.1, (now - (embT || now)) / 1000); embT = now
        const tau = 0.4 + 4.6 * (P.touchEmberHold ?? 0.5)
        uniforms.uEmbR.value = 0.1 + 0.6 * (P.touchEmberR ?? 0.5)
        if (P.touchEmberCol) { const ec = parseColor(P.touchEmberCol); uniforms.uEmbCol.value.setRGB(ec.r, ec.g, ec.b); uniforms.uEmbTint.value = 1 } else uniforms.uEmbTint.value = 0 // 26a3
        for (let i = EMB.length - 1; i >= 0; i--) { const e = EMB[i]; if (e === embHeld) e.w = Math.min(1.3, e.w + dt * 1.4); else e.w *= Math.exp(-dt / tau); if (e.w < 0.01) { EMB.splice(i, 1); if (e === embHeld) embHeld = null } }
        const a = uniforms.uEmb.value
        for (let k = 0; k < 8; k++) { const e = EMB[k]; if (e) a[k].set(e.x, e.y, e.z, e.w); else a[k].set(0, 0, 0, 0) }
        return EMB.length > 0
    }
    const r3 = (v) => Math.round(v * 1000) / 1000
    function seedAt(fx, fy) {
        group.updateMatrixWorld()
        let best = null
        for (let n = 0; n < 4000; n++) {
            const i = Math.floor(Math.random() * N); project(i, pTmp)
            if (pTmp.z > 1) continue
            const d = Math.hypot(pTmp.x - fx, pTmp.y - fy)
            if (d > 40) continue
            if (!best || d + pTmp.z * 60 < best[0]) best = [d + pTmp.z * 60, i]
        }
        if (!best) return null
        const i = best[1]
        return [aTo[i * 3], aTo[i * 3 + 1], aTo[i * 3 + 2], aNormal[i * 3], aNormal[i * 3 + 1], aNormal[i * 3 + 2]].map(r3)
    }
    function randomSeeds(k) {
        const out = []
        for (let n = 0; n < k; n++) { const i = Math.floor(Math.random() * N); out.push([aTo[i * 3], aTo[i * 3 + 1], aTo[i * 3 + 2], aNormal[i * 3], aNormal[i * 3 + 1], aNormal[i * 3 + 2]].map(r3)) }
        return out
    }
    function shapeDown(fx, fy) {
        const c = grabAt(fx, fy, 70)
        if (!c) return false
        group.updateMatrixWorld()
        const w0 = c.clone().applyMatrix4(group.matrixWorld), n0 = w0.clone().project(camera)
        if (SH.dents.length >= MAX_DENTS) { let w = 0; SH.dents.forEach((d, i) => { if (d.D.lengthSq() < SH.dents[w].D.lengthSq()) w = i }); SH.dents.splice(w, 1) }
        const dent = newDent(c); SH.dents.push(dent)
        SH.grab = { c, w0, n0, fx, fy, dent }
        return true
    }
    function shapeMove(fx, fy) {
        const g = SH.grab; if (!g) return
        v3a.set(g.n0.x + ((fx - g.fx) * 2) / W, g.n0.y - ((fy - g.fy) * 2) / H, g.n0.z).unproject(camera)
        v3b.copy(v3a).sub(g.w0)
        toObjVec(v3b)
        if (v3b.length() > 1.6) v3b.setLength(1.6)
        g.dent.T.copy(v3b)
    }
    function shapeUp() { if (SH.grab) { if (paused || SH.keep >= 0.99) SH.grab.dent.frozen = true; SH.grab = null } }
    // Pinch (zwei Finger): Achse = Fingerlinie → dehnt/staucht entlang der Achse; Trackpad-Pinch ohne Achse → gleichmäßig
    function pinchStart(x1, y1, x2, y2) {
        const one = x2 === undefined, rect = canvas.getBoundingClientRect()
        const mx = (one ? x1 : (x1 + x2) / 2) - rect.left, my = (one ? y1 : (y1 + y2) / 2) - rect.top
        const c = grabAt(mx, my, 120); if (!c) return false
        group.updateMatrixWorld()
        // Achse: Fingerlinie; Trackpad (keine Finger) → von der Formmitte nach außen = Ausbeulen/Eindellen
        const ax = one ? (c.lengthSq() > 1e-4 ? c.clone().normalize() : new THREE.Vector3(0, 0, 1)) : toObjVec(new THREE.Vector3(x2 - x1, -(y2 - y1), 0).normalize())
        SH.pinch = { d0: x2 === undefined ? 1 : Math.hypot(x2 - x1, y2 - y1) }
        uniforms.uPinchC.value.copy(c); uniforms.uPinchA.value.copy(ax)
        SH.k = 0; SH.kv = 0; SH.kT = 0; SH.frozen = false
        return true
    }
    function pinchMove(x1, y1, x2, y2) { if (SH.pinch) SH.kT = Math.max(-0.7, Math.min(1.6, Math.hypot(x2 - x1, y2 - y1) / Math.max(20, SH.pinch.d0) - 1)) }
    function pinchWheel(cx, cy, delta) {
        if (!SH.pinch && !pinchStart(cx, cy)) return
        SH.kT = Math.max(-0.7, Math.min(1.6, SH.kT - delta * 0.01))
        clearTimeout(SH.wt); SH.wt = setTimeout(pinchEnd, 260)
    }
    function pinchEnd() { if (SH.pinch) { SH.pinch = null; if (paused || SH.keep >= 0.99) SH.frozen = true } }
    function tickShape(dt) {
        // Rückfedern: 0 = elastisch, 1 = bleibt stehen; dazwischen federt es langsamer und gedämpfter zurück
        const kp = Math.pow(1 - Math.min(0.99, SH.keep || 0), 2.2), k = (30 + 260 * SH.hard) * kp, c = 2 * Math.sqrt(k) * (0.12 + 0.55 * SH.hard) * (1 + (SH.keep || 0) * 1.5)
        const act = SH.grab && SH.grab.dent
        for (const d of SH.dents) {
            if (d === act) { d.D.lerp(d.T, 1 - Math.exp(-dt * 22)); d.V.set(0, 0, 0) }
            else if (!d.frozen) {
                d.V.x += (-d.D.x * k - d.V.x * c) * dt; d.V.y += (-d.D.y * k - d.V.y * c) * dt; d.V.z += (-d.D.z * k - d.V.z * c) * dt
                d.D.addScaledVector(d.V, dt)
            }
        }
        SH.dents = SH.dents.filter((d) => d === act || d.frozen || d.D.lengthSq() > 1e-8 || d.V.lengthSq() > 1e-8)
        for (let i = 0; i < MAX_DENTS; i++) { const d = SH.dents[i]; if (d) { uniforms.uDefC.value[i].copy(d.c); uniforms.uDefD.value[i].copy(d.D) } else uniforms.uDefD.value[i].set(0, 0, 0) }
        if (SH.pinch) { SH.k += (SH.kT - SH.k) * (1 - Math.exp(-dt * 22)); SH.kv = 0 }
        else if (!SH.frozen) { SH.kv += (-SH.k * k - SH.kv * c) * dt; SH.k += SH.kv * dt; SH.kT = 0 }
        uniforms.uPinchK.value = SH.k; uniforms.uDefR.value = SH.radius
        uniforms.uDefOn.value = SH.dents.length || Math.abs(SH.k) > 1e-4 || SH.grab || SH.pinch ? 1 : 0
    }

    // ---------- Anordnen: Form antippen = auswählen, ziehen = verschieben, ⇧ + ziehen = drehen ----------
    let AR = null
    function arrangeDown(fx, fy, shift) {
        const n = nearestIdx(fx, fy), fi = n.d < 60 ? formOf[n.i] : -1
        if (OPTS.onArrange) OPTS.onArrange("pick", fi)
        if (fi < 0) return false
        group.updateMatrixWorld()
        const w0 = new THREE.Vector3(aTo[n.i * 3], aTo[n.i * 3 + 1], aTo[n.i * 3 + 2]).applyMatrix4(group.matrixWorld)
        AR = { fi, fx, fy, w0, n0: w0.clone().project(camera), rot: shift }
        return true
    }
    function arrangeMove(fx, fy) {
        if (!AR) return
        if (AR.rot) { if (OPTS.onArrange) OPTS.onArrange("rotate", AR.fi, (fx - AR.fx) * 0.6); return }
        v3a.set(AR.n0.x + ((fx - AR.fx) * 2) / W, AR.n0.y - ((fy - AR.fy) * 2) / H, AR.n0.z).unproject(camera)
        v3b.copy(v3a).sub(AR.w0); toObjVec(v3b)
        if (OPTS.onArrange) OPTS.onArrange("move", AR.fi, { x: v3b.x, y: v3b.y, z: v3b.z })
    }
    // Bildschirm-Rahmen einer Form (für die Auswahl-Anzeige)
    function formBox(fi) {
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, n = 0
        group.updateMatrixWorld()
        for (let i = 0; i < N; i += 7) {
            if (formOf[i] !== fi) continue
            project(i, pTmp); if (pTmp.z > 1) continue
            n++; if (pTmp.x < x0) x0 = pTmp.x; if (pTmp.x > x1) x1 = pTmp.x; if (pTmp.y < y0) y0 = pTmp.y; if (pTmp.y > y1) y1 = pTmp.y
        }
        return n > 3 ? { x0, y0, x1, y1 } : null
    }

    // 11a: Bildschirm-Rahmen des ganzen Objekts (Ruhelage, ohne Wind/Fell-Ausreißer) – für den Bodenschatten
    const obX = [], obY = []
    function objBox() {
        if (!N) return null
        group.updateMatrixWorld(); obX.length = 0; obY.length = 0
        const st = Math.max(1, Math.floor(N / 700))
        for (let i = 0; i < N; i += st) { project(i, pTmp); if (pTmp.z > 1 || !isFinite(pTmp.x)) continue; obX.push(pTmp.x); obY.push(pTmp.y) }
        if (obX.length < 12) return null
        obX.sort((a, b) => a - b); obY.sort((a, b) => a - b)
        const q = (A, t) => A[Math.min(A.length - 1, Math.max(0, Math.round(t * (A.length - 1))))]
        return { x0: q(obX, 0.03), x1: q(obX, 0.97), y0: q(obY, 0.03), y1: q(obY, 0.985) }
    }
    const onDown = (e) => {
        if (seedPick && !e.altKey && (e.button === 0 || e.button === undefined)) { const rect = canvas.getBoundingClientRect(), sd = seedAt(e.clientX - rect.left, e.clientY - rect.top); if (sd) seedPick(sd); return } // 25a
        if (SH.tool === "paint" && !e.altKey && e.button === 0) { paintDown(e); return } // 16a
        if (SH.tool === "arrange" && !e.altKey) {
            const rect = canvas.getBoundingClientRect()
            if (arrangeDown(e.clientX - rect.left, e.clientY - rect.top, e.shiftKey)) { try { canvas.setPointerCapture(e.pointerId) } catch (_) {} }
            return
        }
        if (SH.tool === "shape" && !e.altKey) {
            const rect = canvas.getBoundingClientRect()
            if (shapeDown(e.clientX - rect.left, e.clientY - rect.top)) { try { canvas.setPointerCapture(e.pointerId) } catch (_) {} }
            return
        }
        if (paused && !e.altKey && !focus) {
            const rect = canvas.getBoundingClientRect()
            const del = hitDel(e.clientX - rect.left, e.clientY - rect.top)
            if (del) { removeStamp(del); return }
            const hit = stampAt(e.clientX - rect.left, e.clientY - rect.top)
            if (hit) {
                moving = { st: hit, item: hitItem, x0: e.clientX, y0: e.clientY, moved: false }
                // lang drücken (Handy) = auswählen → ✕ erscheint
                clearTimeout(holdSel); holdSel = setTimeout(() => { if (moving && !moving.moved) { selStamp = moving.st; if (OPTS.onStamp) OPTS.onStamp(stamps.length, "select") } }, 450)
                try { canvas.setPointerCapture(e.pointerId) } catch (_) {}
                return
            }
        }
        if (paused && e.altKey && !focus) {
            const rect = canvas.getBoundingClientRect()
            placing = startTracker(e.clientX - rect.left, e.clientY - rect.top)
            if (placing) { try { canvas.setPointerCapture(e.pointerId) } catch (_) {} }
            return
        }
        if (!P.interactive) return
        dragging = true; idle = 0
        try { canvas.setPointerCapture(e.pointerId) } catch (_) {}
        lastX = downX = e.clientX; lastY = downY = e.clientY; lastT = performance.now(); wX = wY = 0
        omega.set(0, 0, 0)
        localXY(e)
        downT = performance.now()
        // Standbild: ein Tipp darf ein paar Pixel wackeln, ohne dass gedreht wird – erst danach wird es ein Ziehen
        tapLive = paused && !focus; tapTol = e.pointerType === "mouse" ? 8 : 14
        if (P.furOn) glitch(e.clientX, e.clientY, 0) // Fell: Berührungspunkt für die Bürste
        if (paused || focus) return
        if (P.touchEffect === "both" || P.touchEffect === "glitch") glitch(e.clientX, e.clientY, 1)
        if (P.touchEmber) emberTouch(e.clientX, e.clientY) // 25c
        if (P.touchBolt) boltTouch(e.clientX, e.clientY)
        if (P.touchStorm) stormTouch(e.clientX, e.clientY) // 26c
        if (P.touchEffect === "both" || P.touchEffect === "scan") {
            // Maus: sofort. Finger: erst nach kurzem Halten, damit Wischen die Seite scrollen darf
            if (e.pointerType === "mouse") startScan()
            else holdTimer = setTimeout(startScan, 150)
        }
    }
    const onMove = (e) => {
        if (PSTROKE) { paintMove(e); return }
        if (AR) { const rect = canvas.getBoundingClientRect(); arrangeMove(e.clientX - rect.left, e.clientY - rect.top); return }
        if (SH.grab) { const rect = canvas.getBoundingClientRect(); shapeMove(e.clientX - rect.left, e.clientY - rect.top); return }
        if (moving) { if (moving.moved || Math.hypot(e.clientX - moving.x0, e.clientY - moving.y0) > 4) { moving.moved = true; moveStampTo(moving.st, e.clientX, e.clientY, false, moving) } return }
        if (placing) {
            const rect = canvas.getBoundingClientRect()
            placing.hud.anchor = freePoint(e.clientX - rect.left, e.clientY - rect.top)
            return
        }
        if (paused && !dragging && !focus && e.pointerType === "mouse" && e.type !== "feed") {
            const rect = canvas.getBoundingClientRect(), fx = e.clientX - rect.left, fy = e.clientY - rect.top
            if (hitDel(fx, fy)) canvas.style.cursor = "pointer" // über dem ✕ bleibt der Stempel „unter der Maus“
            else { const h = stampAt(fx, fy); hoverStamp = h; canvas.style.cursor = h ? (hitItem ? "grab" : "move") : "" }
        } else if (!paused && canvas.style.cursor) canvas.style.cursor = ""
        if (!dragging) return
        if (tapLive) {
            if (Math.hypot(e.clientX - downX, e.clientY - downY) < tapTol) return
            tapLive = false; lastX = e.clientX; lastY = e.clientY; lastT = performance.now()
        }
        localXY(e)
        if (holdTimer && Math.hypot(e.clientX - downX, e.clientY - downY) > 10) { clearTimeout(holdTimer); holdTimer = 0 }
        const now = performance.now()
        const dx = e.clientX - lastX, dy = e.clientY - lastY, dt = Math.max(8, now - lastT) / 1000
        rotateBody(0, 1, 0, dx * 0.007)
        rotateBody(1, 0, 0, dy * 0.007)
        wY = wY * 0.5 + (dx * 0.007 / dt) * 0.5
        wX = wX * 0.5 + (dy * 0.007 / dt) * 0.5
        if (P.furOn) glitch(e.clientX, e.clientY, 0)
        if (!paused && !focus && (P.touchEffect === "both" || P.touchEffect === "glitch")) glitch(e.clientX, e.clientY, Math.min(1, (Math.hypot(dx, dy) / (dt * 1000)) * 0.7))
        if (!paused && !focus) { if (P.touchEmber) emberTouch(e.clientX, e.clientY); if (P.touchBolt && now - lastBolt > 150) boltTouch(e.clientX, e.clientY); if (P.touchStorm && now - lastWave > 320) stormTouch(e.clientX, e.clientY) } // 25c · 26c
        lastX = e.clientX; lastY = e.clientY; lastT = now
    }
    const onUp = (e) => {
        embHeld = null // 25c: Glut kühlt ab
        if (PSTROKE) { paintUp(); return }
        if (AR) { AR = null; if (OPTS.onArrange) OPTS.onArrange("end"); return }
        if (SH.grab) { shapeUp(); return }
        if (moving) {
            const m = moving; moving = null; clearTimeout(holdSel)
            if (m.moved && e && e.type === "pointerup") { moveStampTo(m.st, e.clientX, e.clientY, true, m); if (OPTS.onStamp) OPTS.onStamp(stamps.length, "moved") }
            else if (!m.moved && e && e.type === "pointerup") { selStamp = m.st; if (OPTS.onStamp) OPTS.onStamp(stamps.length, "select") } // Tipp auf einen Stempel = auswählen
            return
        }
        if (placing) {
            const rect = canvas.getBoundingClientRect(), fx = e.clientX - rect.left, fy = e.clientY - rect.top
            // kaum bewegt → wie ein Klick: Anker auf der Form, sonst bleibt er frei im Raum
            placing.hud.anchor = Math.hypot(fx - placing.x0, fy - placing.y0) < 6 ? anchorAt(fx, fy) : freePoint(fx, fy)
            placing = null; syncStamps()
            return
        }
        stopScan()
        if (paused && !focus && dragging && e && e.type === "pointerup" && tapLive && performance.now() - downT < 700) addStamp(e.clientX, e.clientY)
        tapLive = false
        if (!dragging) return
        dragging = false; idle = 0
        if (performance.now() - lastT > 180) { wX = wY = 0 }
        omega.set(wX, wY, 0) // Schwung mitnehmen, läuft danach aus
    }
    canvas.addEventListener("pointerdown", onDown)
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerup", onUp)
    canvas.addEventListener("pointercancel", onUp)

    // ---------- Sichtbarkeit: nur rendern, wenn im Bild ----------
    let visible = true, raf = 0, sleeping = false, sleptAt = 0
    const io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting
        if (visible && !sleeping && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame) }
    })
    io.observe(host)

    // ---------- Loop ----------
    let prev = performance.now()
    const t0 = prev
    function clock() { return T }
    // ein Bild weiterrechnen und zeichnen (Live-Schleife und Video-Export teilen sich das)
    function tick(dt) {
        if (!paused) T += dt
        const t = T
        uniforms.uTime.value = t
        uniforms.uMorph.value = progress()
        uniforms.uExplode.value = explodeValue(T * 1000)
        if (!paused) uniforms.uGlitch.value *= Math.exp(-dt * 2.0)
        { const on = uniforms.uGlitch.value > 0.02 || uniforms.uStamps.value.some((v) => v.z > 0); copies.forEach((c) => (c.visible = on)) }

        if (!dragging) {
            idle += dt
            // 1) Auslaufen: Schwung klingt in „Auslaufen“ Sekunden auf ~5 % ab
            const w = omega.length()
            if (w > 1e-4) {
                axis.copy(omega).normalize()
                qTmp.setFromAxisAngle(axis, w * dt)
                body.premultiply(qTmp)
                omega.multiplyScalar(Math.exp((-dt * 3) / Math.max(0.3, P.settle)))
            }
            // Dauerdrehung (optional)
            if (P.spin > 0 && !reduceMotion && !paused && SH.tool !== "arrange") rotateBody(0, 1, 0, P.spin * 1.2 * dt * (P.spinDir || 1))
            // 3) Heimkehren: nach der Wartezeit langsam zurück in die Frontansicht
            if (performance.now() - viewAnim < 1400) body.slerp(home, 1 - Math.exp(-dt * 5))
            else if (!paused && P.returnHome && P.spin <= 0 && idle > P.homeDelay && SH.tool !== "arrange") body.slerp(home, 1 - Math.exp(-dt * 0.8))
        }
        // 2) Wabern: sanftes Pendeln, beim Anfassen ausgeblendet
        wobbleAmt += ((dragging || SH.tool === "arrange" ? 0 : 1) - wobbleAmt) * (1 - Math.exp(-dt * 1.5))
        const d = (reduceMotion ? 0 : P.drift) * wobbleAmt
        euler.set(
            Math.sin(t * 0.29 + 2) * 0.1 * d,
            (Math.sin(t * 0.37) * 0.3 + Math.sin(t * 0.23 + 1) * 0.12) * d,
            Math.sin(t * 0.19) * 0.04 * d
        )
        wobble.setFromEuler(euler)
        group.quaternion.multiplyQuaternions(body, wobble)
        group.position.y = Math.sin(t * 0.5) * 0.05 * d
        group.updateMatrixWorld()
        uniforms.uInvModel.value.copy(group.matrixWorld).invert()
        if (P.furOn) fur.tickLag(dt, P, dragging || !!SH.grab)
        tickShape(dt)
        paintFrame()
        if (AXV[P.align]) uniforms.uAxisAng.value = axisAngle(camera) // 15a: Achse folgt der Drehung

        // Rendern: Trails nur für abfliegende Partikel, Form scharf darüber
        const d60 = 0.6 + 0.39 * Math.pow(Math.max(0, P.trails ?? 0.55), 0.5)
        renderer.setRenderTarget(rtA)
        uniforms.uPass.value = 2
        fur.mesh.visible = false // Fell nur im scharfen Durchgang, nicht in den Schlieren
        growth.tick(renderer.getDrawingBufferSize(_gv2).y); growth.show(false) // 25a
        points.visible = !P.growHidePts // 25d: nur Geflecht
        if (tickEmber() || EMB.length) idle = 0 // 25c: solange es glüht, schläft die Bühne nicht
        if (paused) {
            renderer.setClearColor(0x000000, 0); renderer.clear()
            const K = trailFrames(d60)
            for (let k = K; k >= 1; k--) { uniforms.uTime.value = T - k / 60; uniforms.uFade.value = Math.pow(d60, k); renderer.render(scene, camera) }
            uniforms.uTime.value = T; uniforms.uFade.value = 1
            renderer.render(scene, camera)
        } else {
            fadeMat.uniforms.uDecay.value = Math.pow(d60, dt * 60)
            fadeMat.uniforms.tPrev.value = rtB.texture
            renderer.render(fadeScene, quadCam)
            renderer.render(scene, camera)
        }
        renderer.setRenderTarget(null)
        renderer.setClearColor(0x000000, 0)
        renderer.clear()
        const drawGlow = () => {
            const gw = Math.max(2, Math.round((W * PRv) / 2)), gh = Math.max(2, Math.round((H * PRv) / 2))
            const tex = renderGlow(camera, gw, gh, (gh / (2 * Math.tan((FOV * Math.PI) / 360) * CAM.z)) * CAM.zoom)
            renderer.setRenderTarget(null)
            compMat.uniforms.tGlow.value = tex.texture
            renderer.render(compScene, quadCam)
        }
        showMat.uniforms.tCur.value = rtA.texture
        renderer.render(showScene, quadCam)
        uniforms.uPass.value = 1
        fur.mesh.visible = !!P.furOn
        growth.show(true) // 25a
        renderer.render(scene, camera)
        drawFace(camera) // 15b: Fläche vorn über der Wolke bzw. dahinter
        drawGlint(camera); if (glowNeeded()) drawGlow() // 14e: Glut/Ruß/Rauch werden „dahinter“ gemischt (wie im Export: unter der Form)
        const tmp = rtA; rtA = rtB; rtB = tmp
        drawHud(t, dt)
        if (mirror) { if (mirror.width !== canvas.width || mirror.height !== canvas.height) { mirror.width = canvas.width; mirror.height = canvas.height } const mx = mirror.getContext("2d"); mx.clearRect(0, 0, mirror.width, mirror.height); mx.drawImage(canvas, 0, 0) }
        if (OPTS.onFrame) OPTS.onFrame(t)
    }
    let mirror = null // 26a
    function frame(now) {
        raf = 0
        if (destroyed || rec) return // 20a: während der Video-Aufnahme steuert der Export die Bilder
        // 21d: höchstens 60 Bilder/s (120-Hz-Displays rechnen sonst doppelt), Fenster im Hintergrund 30
        const minDt = 1000 / (window.__phIdle ? 30 : 60) - 2
        if (now - prev < minDt) { if (visible && !sleeping && !document.hidden) raf = requestAnimationFrame(frame); return }
        const dt = Math.min(0.05, (now - prev) / 1000)
        prev = now
        fps += (1 / Math.max(0.004, dt) - fps) * 0.05
        tick(dt)

        if (visible && !sleeping && !document.hidden) raf = requestAnimationFrame(frame)
    }
    const onVis = () => { if (!document.hidden && visible && !sleeping && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame) } }
    document.addEventListener("visibilitychange", onVis)
    // Schlafen: ausgeblendete oder leere Ebene rechnet nicht mit. Beim Aufwachen springt die Uhr um die verschlafene Zeit vor (kein Versatz zu den anderen Ebenen)
    function setSleep(b) {
        b = !!b; if (b === sleeping) return
        sleeping = b
        if (b) { sleptAt = performance.now(); if (raf) { cancelAnimationFrame(raf); raf = 0 } }
        else { if (!paused) T += (performance.now() - sleptAt) / 1000; prev = performance.now(); if (visible && !document.hidden && !raf && !destroyed) raf = requestAnimationFrame(frame) }
    }

    // ---------- 13b: Verlauf als Textur (256 × 1) – Stopps werden hier zu Farben ----------
    let gradKey = "", sparkKey = ""
    function syncGrad() {
        uniforms.uGradOn.value = P.gradOn ? 1 : 0
        uniforms.uGradMode.value = { object: 0, space: 1, core: 2, flank: 3 }[P.gradMode] ?? 0
        const ga = ((P.gradAngle ?? 0) * Math.PI) / 180; uniforms.uGradDir.value.set(Math.sin(ga), Math.cos(ga), 0)
        // 13d: Funken-Verlauf (eigene Textur)
        uniforms.uSparkGradOn.value = P.sparkGradOn ? 1 : 0
        const sst = Array.isArray(P.sparkStops) && P.sparkStops.length >= 2 ? P.sparkStops : null, skey = sst ? JSON.stringify(sst) : ""
        if (sst && skey !== sparkKey) { sparkKey = skey; const d = sparkTex.image.data; for (let i = 0; i < 256; i++) { const c = hx2(stopsAt(sst, i / 255)); d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255 } sparkTex.needsUpdate = true }
        const st = Array.isArray(P.gradStops) && P.gradStops.length >= 2 ? P.gradStops : null, key = st ? JSON.stringify(st) : ""
        if (!st || key === gradKey) return
        gradKey = key
        const d = gradTex.image.data
        for (let i = 0; i < 256; i++) { const c = hx2(stopsAt(st, i / 255)); d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = 255 }
        gradTex.needsUpdate = true
    }
    // ---------- Props übernehmen ----------
    function applyLook() {
        syncGrad()
        const ink = parseColor(P.particleColor), a = parseColor(P.glitchColorA), b = parseColor(P.glitchColorB), bg = parseColor(P.background)
        uniforms.uInk.value.setRGB(ink.r, ink.g, ink.b)
        uniforms.uGlA.value.setRGB(a.r, a.g, a.b)
        uniforms.uGlB.value.setRGB(b.r, b.g, b.b)
        showMat.uniforms.uBg.value.set(bg.r, bg.g, bg.b, bg.a)
        uniforms.uSize.value = P.particleSize
        uniforms.uWind.value = reduceMotion ? 0 : P.wind
        uniforms.uGust.value = P.gust ?? 0.4
        uniforms.uTurb.value = reduceMotion ? 0 : (P.turb ?? 0)
        uniforms.uTurbSize.value = P.turbSize ?? 0.5
        uniforms.uCue.value = P.depthCue ?? 0.7
        uniforms.uCore.value = P.core ?? 0
        uniforms.uFog.value = P.fog ?? 0
        const fc = parseColor(P.fogColor || "#E6E1D8"); uniforms.uFogCol.value.setRGB(fc.r, fc.g, fc.b)
        uniforms.uFlow.value = P.flow ?? 0
        uniforms.uWindShow.value = P.windShow === false ? 0 : 1
        uniforms.uDust.value = P.dust || 0 // 24d
        uniforms.uDustR.value = P.dustR ?? 0.5; uniforms.uGlit.value = P.glitter ?? 0.5 // 24e
        uniforms.uGlintOn.value = P.glintOn && P.glowOn ? 1 : 0; uniforms.uGlintN.value = P.glintN ?? 0.5; uniforms.uGlintLen.value = P.glintLen ?? 0.5 // 24i
        { // 24a: Licht
            uniforms.uLiOn.value = P.lightOn ? 1 : 0; uniforms.uLiHard.value = P.lightHard ?? 0.35; uniforms.uLiDepth.value = P.lightDepth ?? 0.7; uniforms.uLiDark.value = P.lightDark ? 1 : 0
            const d = P.lightDir || [-0.72, 0.42, 0.55]; uniforms.uLiDir.value.set(d[0], d[1], d[2]).normalize()
            const lc = P.lightColor && P.lightColor !== "auto" ? parseColor(P.lightColor) : null; uniforms.uLiTint.value = lc ? 0.55 : 0; if (lc) uniforms.uLiCol.value.setRGB(lc.r, lc.g, lc.b)
        }
        glowLook()
        const SHP = SHAPES[P.shape] || SHAPES.dot
        uniforms.uShape.value = SHP.id; uniforms.uSizeMul.value = SHP.size
        uniforms.uSpin.value = P.shapeSpin ?? 0.35; uniforms.uFollow.value = AXV[P.align] ? 2 : P.follow ? 1 : 0
        if (P.shape === "custom") setCustomShape(P.shapeSvg || "", P.shapeKey || "")
        uniforms.uFurGrad.value = P.glowFurGrad ?? 0; uniforms.uPulse.value = reduceMotion ? 0 : (P.pulse ?? 0); uniforms.uPulseReach.value = P.pulseReach ?? 1
        uniforms.uPulseSpd.value = P.pulseSpeed ?? 0.45; uniforms.uPulseW.value = 22 - 18 * (P.pulseLength ?? 0.5); uniforms.uPulseN.value = P.pulseCount ?? 1; uniforms.uPulseRnd.value = P.pulseRandom ?? 1
        const pc = parseColor(P.glowColor || "#E8461E"); uniforms.uPulseCol.value.setRGB(pc.r, pc.g, pc.b)
        const lc = parseColor(P.litColor || "#E8461E"); uniforms.uLitCol.value.setRGB(lc.r, lc.g, lc.b)
        uniforms.uSpark.value = reduceMotion ? 0 : (P.spark ?? 0); uniforms.uSparkLife.value = P.sparkLife ?? 0.5; uniforms.uSparkCool.value = P.sparkCool ?? 0.4; uniforms.uGlowBase.value = P.glowOn ? 1 : 0
        const skc = parseColor(P.sparkColor || "#E8461E"); uniforms.uSparkCol.value.setRGB(skc.r, skc.g, skc.b)
        const VV = P.vortices || []
        for (let k = 0; k < 6; k++) { const v = VV[k]; if (v) {
            const a = Array.isArray(v.a) && v.a.length === 3 ? v.a : [0, 0, 1], al = Math.hypot(a[0], a[1], a[2]) || 1
            uniforms.uVort.value[k].set(v.x, v.y, v.z || 0, v.s || 0); uniforms.uVortA.value[k].set(a[0] / al, a[1] / al, a[2] / al, Math.max(0.1, v.r))
            uniforms.uVortT.value[k] = v.type === "push" ? 1 : v.type === "flow" ? 2 : 0
            uniforms.uVortL.value[k] = v.len > 0 && v.len < 4 ? v.len : 0 // 4 = Anschlag des Reglers = unbegrenzt (so verhalten sich auch alte Presets)
        } else uniforms.uVort.value[k].set(0, 0, 0, 0) }
        uniforms.uPoints.value = P.points === false ? 0 : 1
        uniforms.uIntroStyle.value = { grow: 1, swirl: 2, scan: 3 }[P.introStyle] || 0
        const F = fur.U
        F.uMode.value = P.furMode === "grass" ? 1 : P.furMode === "hair" ? 2 : 0
        F.uLen.value = P.furLen ?? 0.45; F.uVar.value = P.furVar ?? 0.6; F.uDens.value = P.furShare ?? 0.5
        F.uCatch.value = P.furCatch ?? 0; { const fl = P.furLit; F.uFurLitOn.value = fl ? 1 : 0; if (fl) { const c = parseColor(fl); F.uFurLit.value.setRGB(c.r, c.g, c.b) } }
        F.uWave.value = P.furWave ?? 0.4; F.uWaber.value = reduceMotion ? 0 : (P.furWaber ?? 0.4); F.uThick.value = P.furThick ?? 1.2
        F.uTaper.value = P.furTaper ?? 0.85; F.uGrow.value = P.furGrow ?? 1; F.uOutl.value = P.furOutl ?? 0; F.uTufts.value = P.furTufts ?? 0
        uniforms.uWindAngle.value = (P.windDirection * Math.PI) / 180
        uniforms.uWindTilt.value = ((P.windTilt || 0) * Math.PI) / 180
        // Glitch-Varianten: Riss · Kanal · Block
        const GL = { riss: [1.7, 1.2, 0.35, 16], kanal: [0.55, 3.6, 0.2, 16], block: [0.9, 1.0, 1, 6] }[P.glitchLook] || [1, 1, 0.4, 16]
        uniforms.uGlK.value.set(GL[0], GL[1], GL[2]); uniforms.uGlQ.value = GL[3]
        uniforms.uGlStr.value = P.glitchStrength ?? 1; uniforms.uRadius.value = 0.6 * (P.glitchRadius ?? 1)
        const gd = P.glitchDir || "h"; uniforms.uGlDir.value.set(gd === "v" ? 0 : 1, gd === "h" ? 0 : 1)
        if (gd === "wind") { const a = ((P.windDirection || 0) * Math.PI) / 180; uniforms.uGlDir.value.set(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) } // 19d: Risse folgen dem Wind
        uniforms.uGlScan.value = P.glitchScan || 0; uniforms.uGlNoise.value = P.glitchNoise || 0; uniforms.uGlShape.value = { circle: 1, tri: 2 }[P.glitchShape] || 0
        // 17a: Verformer-Stapel (nur eingeschaltete, in Reihenfolge)
        const DT = { twist: 1, bend: 2, taper: 3, wave: 4, noise: 5 }, AX = { x: 0, y: 1, z: 2 }
        const dl = (P.deform || []).filter((d) => d && d.on !== false && DT[d.type] && Math.abs(+d.amt || 0) > 0.001).slice(0, 6)
        dl.forEach((d, i) => { uniforms.uDfA.value[i].set(DT[d.type], +d.amt || 0, AX[d.axis] ?? 1, +d.freq || 2); uniforms.uDfB.value[i].set(reduceMotion ? 0 : +d.speed || 0, 0, 0, 0) })
        uniforms.uDfN.value = dl.length
    }
    function update(next) {
        const prevP = P
        P = { ...next }
        applyLook()
        if (prevP.glitchOn !== P.glitchOn || prevP.scanOn !== P.scanOn) stampUniforms()
        if (JSON.stringify(prevP.face || null) !== JSON.stringify(P.face || null)) syncFace() // 15b
        paintSync() // 16a
        if (prevP.hudCount !== P.hudCount) resizeHudStamps() // 11a: Zahl der Ziele gilt auch für gesetzte Tracker im Standbild
        const fk = (q) => JSON.stringify(q.forms || []) + "|" + q.smooth
        if (prevP.source !== P.source || prevP.svgKey !== P.svgKey || prevP.shapeMode !== P.shapeMode || prevP.fill !== P.fill) rebuild("morph")
        else if (fk(prevP) !== fk(P)) rebuild(P.formsDragging ? "drag" : "live")
        else if (prevP.formsDragging && !P.formsDragging) rebuild("live")
        else if ((prevP.extrude !== P.extrude || prevP.relief !== P.relief || prevP.edgeBoost !== P.edgeBoost || prevP.backShare !== P.backShare) && (P.source === "svg" || (P.forms || []).some((f) => f.type === "svg"))) rebuild("live")
    }

    applyLook()
    rebuild("instant").then(() => { if (!raf && !destroyed) raf = requestAnimationFrame(frame) })

    function destroy() {
        destroyed = true
        if (raf) cancelAnimationFrame(raf)
        ro.disconnect(); io.disconnect()
        document.removeEventListener("visibilitychange", onVis)
        canvas.removeEventListener("pointerdown", onDown)
        canvas.removeEventListener("pointermove", onMove)
        canvas.removeEventListener("pointerup", onUp)
        canvas.removeEventListener("pointercancel", onUp)
        clearFaces(); faceGeo.dispose(); hullTex.dispose(); pTex.dispose(); pTex2.dispose(); pTex3.dispose(); pTex4.dispose(); pTex5.dispose(); pTex6.dispose(); geo.dispose(); material.dispose(); fadeMat.dispose(); showMat.dispose(); quadGeo.dispose(); fur.dispose(); atlas.dispose(); blurMat.dispose(); compMat.dispose(); if (gA) { gA.dispose(); gB.dispose() }
        if (rtA) { rtA.dispose(); rtB.dispose() }
        renderer.dispose()
        try { renderer.forceContextLoss() } catch (e) {} // 20c: Kontext sofort freigeben, nicht erst beim Aufräumen des Browsers
        canvas.remove()
        hud.remove()
        if (holdTimer) clearTimeout(holdTimer)
    }
    // ---------- Editor-Schnittstelle ----------
    function clearTrails() {
        if (!rtA) return
        renderer.setClearColor(0x000000, 0)
        ;[rtA, rtB].forEach((rt) => { renderer.setRenderTarget(rt); renderer.clear() })
        renderer.setRenderTarget(null)
    }
    function setCamera(c) { Object.assign(CAM, c); applyCam(); clearTrails() }
    function metrics() {
        const ppu = (H / (2 * Math.tan((FOV * Math.PI) / 360) * CAM.z)) * CAM.zoom
        return { W, H, cx: W / 2 + CAM.panX, cy: H / 2 + CAM.panY, ppu, cam: { ...CAM } }
    }
    const VIEWS = { front: [0.12, 0], back: [0.12, Math.PI], side: [0.12, -Math.PI / 2], left: [0.12, Math.PI / 2], top: [Math.PI / 2 - 0.06, 0], bottom: [-Math.PI / 2 + 0.06, 0] }
    function setView(name) {
        const v = VIEWS[name] || VIEWS.front
        const qx = new THREE.Quaternion().setFromAxisAngle(X, v[0]), qy = new THREE.Quaternion().setFromAxisAngle(Y, v[1])
        home.copy(qx).multiply(qy)
        omega.set(0, 0, 0); idle = 0
        viewAnim = performance.now()
    }
    function intro() { if (!reduceMotion && !paused) burstStart = T * 1000 - 1150; growth.restart() }
    function cancelDrag() { if (dragging) { dragging = false; omega.set(0, 0, 0) } if (SH.grab) SH.grab = null; stopScan() }
    // Miniatur: nur diese Ebene, gezeigt im Ausgabe-Rahmen (Export-Kamera, ohne Zoom/Ausschnitt der Arbeitsansicht)
    function snapshot(ctx, w, h, color, aspect) {
        ctx.clearRect(0, 0, w, h)
        const v = new THREE.Vector3(), step = Math.max(1, Math.floor(N / 2400))
        if (!N) return
        const a = aspect || w / h, ez = Math.max(6.2, 5.6 / a), tn = Math.tan((FOV * Math.PI) / 360)
        // Rahmen so groß wie möglich in die Miniatur einpassen (mit etwas Luft)
        let fw = w - 8, fh = fw / a
        if (fh > h - 8) { fh = h - 8; fw = fh * a }
        const fx = (w - fw) / 2, fy = (h - fh) / 2, k = fh / 2 / tn
        ctx.save()
        ctx.globalAlpha = 0.22; ctx.strokeStyle = color; ctx.lineWidth = 1
        ctx.setLineDash([2, 2]); ctx.strokeRect(fx + 0.5, fy + 0.5, fw - 1, fh - 1); ctx.setLineDash([])
        ctx.beginPath(); ctx.rect(fx, fy, fw, fh); ctx.clip()
        ctx.fillStyle = color
        const ps = Math.max(1, Math.min(2, fh / 70))
        for (let i = 0; i < N; i += step) {
            v.set(aTo[i * 3], aTo[i * 3 + 1], aTo[i * 3 + 2]).applyQuaternion(home)
            const d = ez - v.z; if (d < 0.2) continue
            ctx.globalAlpha = 0.3 + 0.6 * Math.min(1, Math.max(0, (v.z + 1.2) / 2.4))
            ctx.fillRect(fx + fw / 2 + (v.x / d) * k, fy + fh / 2 - (v.y / d) * k, ps, ps)
        }
        ctx.restore()
    }
    // ---------- Stillstand, Einzelbild, Stempel ----------
    const trailFrames = (d) => Math.min(40, Math.max(1, Math.ceil(Math.log(0.04) / Math.log(Math.max(0.05, Math.min(0.995, d))))))
    const d60now = () => 0.6 + 0.39 * Math.pow(Math.max(0, P.trails ?? 0.55), 0.5)
    const stamps = []
    // Modul aus → seine Stempel ruhen (bleiben erhalten, kommen beim Einschalten zurück)
    const glitchShown = () => P.glitchOn !== false, scanShown = () => P.scanOn !== false
    // 11a: Stempel gehören zum Standbild – in Bewegung ruhen sie (bleiben erhalten, kommen beim nächsten Anhalten zurück)
    function hasHudStamps() { return paused && scanShown() && stamps.some((st) => st.hud) }
    function stampUniforms() {
        const gOn = glitchShown() && paused, lOn = paused
        const arr = uniforms.uStamps.value, gl = stamps.filter((s) => s.glitch).slice(-8)
        const sz = uniforms.uStampZ.value
        for (let k = 0; k < 8; k++) { const s = gl[k]; if (s && gOn) { arr[k].set(s.glitch.x, s.glitch.y, s.glitch.amp, s.glitch.obj ? 2 : s.glitch.world ? 1 : 0); sz[k] = s.glitch.obj ? s.glitch.z || 0 : 0 } else { arr[k].set(0, 0, 0, 0); sz[k] = 0 } }
        const la = uniforms.uLights.value, li = stamps.filter((s) => s.light).slice(-6)
        for (let k = 0; k < 6; k++) { const s = li[k]; if (s && lOn) la[k].set(s.light.x, s.light.y, s.light.z, s.light.amp); else la[k].set(0, 0, 0, 0) }
    }
    function syncStamps() {
        stampUniforms()
        if (OPTS.onStamp) OPTS.onStamp(stamps.length)
    }
    // Was ein Tipp im Standbild setzt: glitch (Bildebene) · scan (am Objekt) · light (am Objekt)
    let stampMode = "glitch", focus = false, glAnchor = "image" // 23a: Glitch-Stempel an der Bildebene oder am Objekt
    // Punkt auf der Bildebene (Welt, z = 0): bleibt beim Drehen stehen
    function worldHit(cx, cy) {
        const rect = canvas.getBoundingClientRect()
        ndc.set(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1)
        raycaster.setFromCamera(ndc, camera)
        const r = raycaster.ray, k = -r.origin.z / Math.min(-1e-3, r.direction.z)
        return { x: r.origin.x + r.direction.x * k, y: r.origin.y + r.direction.y * k }
    }
    // Bildschirm-Position eines Stempels (zum Wiederfinden und Verschieben)
    function stampScreen(st) {
        group.updateMatrixWorld()
        if (st.glitch && glitchShown()) {
            const g = st.glitch
            vTmp.set(g.x, g.y, g.obj ? g.z || 0 : 0); if (!g.world) vTmp.applyMatrix4(group.matrixWorld)
            vTmp.project(camera); return { x: (vTmp.x * 0.5 + 0.5) * W, y: (-vTmp.y * 0.5 + 0.5) * H }
        }
        if (st.light) { vTmp.set(st.light.x, st.light.y, st.light.z).applyMatrix4(group.matrixWorld).project(camera); return { x: (vTmp.x * 0.5 + 0.5) * W, y: (-vTmp.y * 0.5 + 0.5) * H } }
        if (st.hud && scanShown()) return anchorTo(st.hud.anchor, camera, W, H)
        return null
    }
    // Treffer: Stempel-Mitte (Fadenkreuz, Glitch, Leuchten) oder ein einzelnes Ziel eines Trackers (hitItem)
    let hitItem = null
    // Auswahl + Griffe im Standbild: Ring je Glitch/Leuchten, ✕ am gewählten bzw. überfahrenen Stempel (nie im Export)
    let selStamp = null, hoverStamp = null, holdSel = 0, handles = true, tapLive = false, tapTol = 8
    const MAX_GLITCH = 8, MAX_LIGHT = 6
    const handlesOn = () => paused && handles && !focus
    function delPos(st, q) { const o = st.hud ? 27 : 17; return { x: q.x - o, y: q.y - o } }
    function hitDel(fx, fy) {
        if (!handlesOn()) return null
        for (const st of [selStamp, hoverStamp]) {
            if (!st || stamps.indexOf(st) < 0) continue
            const q = stampScreen(st); if (!q) continue
            const d = delPos(st, q); if (Math.hypot(d.x - fx, d.y - fy) < 13) return st
        }
        return null
    }
    function removeStamp(st) {
        const k = stamps.indexOf(st); if (k < 0) return false
        stamps.splice(k, 1); if (selStamp === st) selStamp = null; if (hoverStamp === st) hoverStamp = null
        stampUniforms(); if (OPTS.onStamp) OPTS.onStamp(stamps.length, "removed")
        return true
    }
    function drawHandles() {
        if (!handlesOn()) return
        const sig = OPTS.signal || "#E8461E"
        hc.save(); hc.setLineDash([]); hc.globalAlpha = 1
        for (const st of stamps) {
            const q = stampScreen(st); if (!q) continue
            const on = st === selStamp || st === hoverStamp
            if (!st.hud) {
                // Ring in Signalfarbe, hell unterlegt – lesbar auf hellem wie dunklem Grund; gewählt = kräftiger
                hc.lineWidth = on ? 5 : 4; hc.strokeStyle = "rgba(255,255,255,.8)"; hc.beginPath(); hc.arc(q.x, q.y, 9, 0, Math.PI * 2); hc.stroke()
                hc.lineWidth = on ? 2.4 : 1.4; hc.strokeStyle = sig; hc.beginPath(); hc.arc(q.x, q.y, 9, 0, Math.PI * 2); hc.stroke()
                hc.fillStyle = sig
                if (st.light) { hc.beginPath(); hc.arc(q.x, q.y, 2.2, 0, Math.PI * 2); hc.fill() } // Leuchten: Punkt
                else { hc.fillRect(q.x - 5, q.y - 2.5, 7, 1.5); hc.fillRect(q.x - 2, q.y + 1, 7, 1.5) } // Glitch: versetzte Striche
            } else if (st === selStamp) {
                hc.lineWidth = 1.5; hc.strokeStyle = sig; hc.setLineDash([3, 3]); hc.beginPath(); hc.arc(q.x, q.y, 21, 0, Math.PI * 2); hc.stroke(); hc.setLineDash([])
            }
            if (on) {
                const d = delPos(st, q)
                hc.fillStyle = sig; hc.beginPath(); hc.arc(d.x, d.y, 9, 0, Math.PI * 2); hc.fill()
                hc.strokeStyle = "#fff"; hc.lineWidth = 1.6; hc.beginPath(); hc.moveTo(d.x - 3.2, d.y - 3.2); hc.lineTo(d.x + 3.2, d.y + 3.2); hc.moveTo(d.x + 3.2, d.y - 3.2); hc.lineTo(d.x - 3.2, d.y + 3.2); hc.stroke()
            }
        }
        hc.restore()
    }
    function stampAt(fx, fy) {
        let best = null, bd = 22; hitItem = null
        for (let k = stamps.length - 1; k >= 0; k--) {
            const st = stamps[k], q = stampScreen(st)
            if (q) { const d = Math.hypot(q.x - fx, q.y - fy); if (d < bd) { bd = d; best = st; hitItem = null } }
            if (st.hud && scanShown()) for (const it of st.hud.items) {
                const p = anchorTo(it, camera, W, H); if (p.z > 1) continue
                const d = Math.max(0, Math.hypot(p.x - fx, p.y - fy) - (it.size || 12) * 0.4)
                if (d < Math.min(bd, 16)) { bd = d; best = st; hitItem = it }
            }
        }
        return best
    }
    let moving = null
    function moveStampTo(st, cx, cy, final, m) {
        const rect = canvas.getBoundingClientRect(), fx = cx - rect.left, fy = cy - rect.top
        if (st.glitch && st.glitch.obj) { const c = grabAt(fx, fy, 90); if (c) { st.glitch.x = c.x; st.glitch.y = c.y; st.glitch.z = c.z } }
        else if (st.glitch) { if (!st.glitch.world) st.glitch.world = true; const w = worldHit(cx, cy); st.glitch.x = w.x; st.glitch.y = w.y }
        else if (st.light) { const c = grabAt(fx, fy, 90); if (c) { st.light.x = c.x; st.light.y = c.y; st.light.z = c.z } }
        else if (st.hud && m && m.item) {
            // einzelnes Ziel: klebt immer an der Form – rastet auf dem nächsten Partikel ein, nie frei im Raum
            const it = m.item, n = nearestIdx(fx, fy, final)
            it.i = n.i; delete it.p
        }
        else if (st.hud) {
            // Fadenkreuz allein: frei im Raum (dreht mit dem Objekt mit), die Ziele bleiben, wo sie sind
            st.hud.anchor = freePoint(fx, fy)
        }
        syncStamps()
    }
    function localHit(cx, cy) {
        const rect = canvas.getBoundingClientRect()
        ndc.set(((cx - rect.left) / rect.width) * 2 - 1, -((cy - rect.top) / rect.height) * 2 + 1)
        raycaster.setFromCamera(ndc, camera)
        group.updateMatrixWorld()
        inv.copy(group.matrixWorld).invert()
        const ray = raycaster.ray.clone().applyMatrix4(inv)
        return ray.intersectPlane(plane, hit) ? { x: hit.x, y: hit.y } : null
    }
    function nearestIdx(fx, fy, full) {
        let best = 0, bd = 1e9
        group.updateMatrixWorld()
        const stepN = full ? 1 : Math.max(1, Math.floor(N / 6000))
        for (let i = 0; i < N; i += stepN) {
            project(i, pTmp)
            if (pTmp.z > 1) continue
            const d = Math.hypot(pTmp.x - fx, pTmp.y - fy)
            if (d < bd) { bd = d; best = i }
        }
        return { i: best, d: bd }
    }
    // Freier Punkt im Raum: Bildschirmposition → Ebene durch die Bildmitte → in Objekt-Koordinaten (dreht danach mit)
    const wTmp = new THREE.Vector3()
    function freePoint(fx, fy) {
        ndc.set((fx / W) * 2 - 1, -(fy / H) * 2 + 1)
        raycaster.setFromCamera(ndc, camera)
        const r = raycaster.ray, k = -r.origin.z / Math.min(-1e-3, r.direction.z)
        wTmp.copy(r.direction).multiplyScalar(k).add(r.origin)
        group.updateMatrixWorld()
        inv.copy(group.matrixWorld).invert()
        wTmp.applyMatrix4(inv)
        return { p: [wTmp.x, wTmp.y, wTmp.z] }
    }
    // Anker eines Trackers: auf der Form → am Partikel, daneben → frei im Raum (kein Springen aufs Objekt)
    function anchorAt(fx, fy) {
        const n = nearestIdx(fx, fy)
        return n.d < 28 ? { i: n.i } : freePoint(fx, fy)
    }
    function anchorTo(an, cam, w, h) {
        if (!an.p) return projTo(an.i, cam, w, h, {})
        vTmp.set(an.p[0], an.p[1], an.p[2]).applyMatrix4(group.matrixWorld).project(cam)
        return { x: (vTmp.x * 0.5 + 0.5) * w, y: (-vTmp.y * 0.5 + 0.5) * h, z: vTmp.z }
    }
    function resizeHudStamps() {
        const K = Math.max(2, Math.round(P.hudCount))
        group.updateMatrixWorld()
        for (const st of stamps) {
            if (!st.hud) continue
            const it = st.hud.items
            if (it.length > K) it.length = K
            else if (it.length < K) {
                const a = anchorTo(st.hud.anchor, camera, W, H); scan.fx = a.x; scan.fy = a.y
                const have = new Set(it.map((x) => x.i))
                pickNear(K - it.length + 4, T).filter((x) => !have.has(x.i)).slice(0, K - it.length).forEach((x) => it.push({ ...x, born: -1e9, die: -1 }))
            }
            heroize(it)
        }
    }
    // ⌥ + Ziehen im Standbild: Ziele dort, wo man ansetzt – das Fadenkreuz wandert frei mit
    let placing = null
    function startTracker(fx, fy) {
        scan.fx = fx; scan.fy = fy; group.updateMatrixWorld()
        const items = pickNear(Math.max(2, Math.round(P.hudCount)), T).map((it) => ({ ...it, born: -1e9, die: -1 }))
        if (!items.length) return null
        heroize(items)
        const st = { glitch: null, hud: { anchor: freePoint(fx, fy), items }, x0: fx, y0: fy }
        stamps.push(st); syncStamps()
        return st
    }
    function addStamp(cx, cy) {
        const eff = stampMode
        const rect = canvas.getBoundingClientRect(), fx = cx - rect.left, fy = cy - rect.top
        if (stampAt(fx, fy)) return // auf einem bestehenden Stempel: nicht doppelt setzen (ziehen verschiebt ihn)
        selStamp = null
        // Grenzen offen sagen statt still den ältesten zu verdrängen
        if (eff === "glitch" && stamps.filter((s) => s.glitch).length >= MAX_GLITCH) { if (OPTS.onStamp) OPTS.onStamp(stamps.length, "full-glitch"); return }
        if (eff === "light" && stamps.filter((s) => s.light).length >= MAX_LIGHT) { if (OPTS.onStamp) OPTS.onStamp(stamps.length, "full-light"); return }
        const st = { glitch: null, hud: null, light: null }
        if (eff === "glitch") {
            if (glAnchor === "object") { const c = grabAt(fx, fy, 60); if (c) st.glitch = { x: c.x, y: c.y, z: c.z, amp: 1, world: false, obj: true } }
            else { const w = worldHit(cx, cy); st.glitch = { x: w.x, y: w.y, amp: 1, world: true } }
        }
        if (eff === "light") { const c = grabAt(fx, fy, 60); if (c) st.light = { x: c.x, y: c.y, z: c.z, amp: 1 } }
        if (eff === "scan") {
            scan.fx = fx; scan.fy = fy; group.updateMatrixWorld()
            const items = pickNear(Math.max(2, Math.round(P.hudCount)), T).map((it) => ({ ...it, born: -1e9, die: -1 }))
            if (items.length) st.hud = { anchor: anchorAt(fx, fy), items }
        }
        if (st.glitch || st.hud || st.light) { stamps.push(st); syncStamps() }
        else if (OPTS.onStamp) OPTS.onStamp(stamps.length, "miss")
    }
    function freezeLive() {
        const st = { glitch: null, hud: null }
        if (uniforms.uGlitch.value > 0.08 && stamps.filter((s) => s.glitch).length < MAX_GLITCH) {
            // eingefroren landet der Glitch auf der Bildebene – wie ein gesetzter Stempel
            group.updateMatrixWorld(); vTmp.set(uniforms.uTouch.value.x, uniforms.uTouch.value.y, 0).applyMatrix4(group.matrixWorld)
            st.glitch = { x: vTmp.x, y: vTmp.y, amp: Math.min(1, uniforms.uGlitch.value), world: true }
            uniforms.uGlitch.value = 0
        }
        const alive = scan.items.filter((it) => it.die < 0)
        if (alive.length && scan.amt > 0.2) st.hud = { anchor: anchorAt(scan.fx, scan.fy), items: alive.map((it) => ({ ...it, born: -1e9 })) }
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = 0 }
        scan.items = []; scan.active = false; scan.amt = 0
        if (st.glitch || st.hud) { stamps.push(st); syncStamps() }
    }
    function setPaused(b) {
        b = !!b; if (b === paused) return
        if (b) freezeLive()
        paused = b; prev = performance.now(); clearTrails(); stampUniforms()
        if (!b) { selStamp = null; hoverStamp = null }
        if (!b) { SH.frozen = false; SH.dents.forEach((d) => (d.frozen = false)) } // weiterlaufen → Verformung federt zurück
        if (OPTS.onPause) OPTS.onPause(b)
    }
    function step(n) { if (!paused) setPaused(true); T = Math.max(0, T + n / 60) }
    // 20a: Video – Bild für Bild in Ausgabegröße mit der Export-Kamera; der Bildschirm wird danach wiederhergestellt
    function videoBegin(o) {
        const aspect = o.aspect, Wo = Math.max(16, Math.round(o.width)), Ho = Math.max(16, Math.round(Wo / aspect)), ez = Math.max(6.2, 5.6 / aspect)
        if (raf) { cancelAnimationFrame(raf); raf = 0 }
        rec = { W, H, PRv, cam: { ...CAM }, paused, T, pr: renderer.getPixelRatio() }
        W = Wo; H = Ho; PRv = 1
        renderer.setPixelRatio(1); renderer.setSize(Wo, Ho, false); camera.aspect = aspect
        Object.assign(CAM, { z: ez, zoom: o.zoom || 1, panX: (o.ox || 0) * Ho, panY: (o.oy || 0) * Ho }); applyCam()
        { const bs = new THREE.Vector2(); renderer.getDrawingBufferSize(bs); fur.U.uRes.value.copy(bs); fur.U.uDpr.value = 1 }
        makeTargets(); hudPR = 1; hud.width = Wo; hud.height = Ho; scan.cleared = false
        paused = false; stampUniforms(); clearTrails()
        return { width: Wo, height: Ho }
    }
    function videoFrame(dt) { if (rec) tick(dt) }
    function videoEnd() {
        if (!rec) return
        W = rec.W; H = rec.H; PRv = rec.PRv
        renderer.setPixelRatio(rec.pr); renderer.setSize(W, H, false); camera.aspect = W / H
        Object.assign(CAM, rec.cam); applyCam()
        { const bs = new THREE.Vector2(); renderer.getDrawingBufferSize(bs); fur.U.uRes.value.copy(bs); fur.U.uDpr.value = PRv }
        makeTargets(); resizeHud(W, H)
        paused = rec.paused; T = rec.T; stampUniforms(); clearTrails()
        rec = null; prev = performance.now()
        { const w = host.clientWidth, h = host.clientHeight; if (w && h && (w !== W || h !== H)) resize() } // Fenster während der Aufnahme verändert
        if (!raf && !destroyed) raf = requestAnimationFrame(frame)
    }
    function projTo(i, cam, w, h, out) {
        vTmp.set(aTo[i * 3], aTo[i * 3 + 1], aTo[i * 3 + 2]).applyMatrix4(group.matrixWorld).project(cam)
        out.x = (vTmp.x * 0.5 + 0.5) * w; out.y = (-vTmp.y * 0.5 + 0.5) * h; out.z = vTmp.z
        return out
    }
    function drawStamps(ctx, cam, w, h, s) {
        if (!hasHudStamps()) return
        const keep = hc; hc = ctx; dS = s
        const cFr = P.hudColFrame || P.hudColor, cLn = P.hudColLine || P.hudColor, cTx = P.hudColText || P.hudAccent, cMk = P.hudColMark || P.hudAccent, fs = P.hudTextSize * s
        hc.lineWidth = P.hudStroke * s; hc.font = fs + "px " + P.hudFont; hc.textBaseline = "alphabetic"
        group.updateMatrixWorld()
        for (const st of stamps) {
            if (!st.hud) continue
            const pts = []
            for (const it of st.hud.items) { const q = anchorTo(it, cam, w, h); if (q.z <= 1) pts.push({ x: q.x, y: q.y, it }) }
            const a = anchorTo(st.hud.anchor, cam, w, h)
            hc.strokeStyle = cLn; hc.globalAlpha = 0.45; hc.lineWidth = (P.hudLineW ?? P.hudStroke) * s
            hc.beginPath(); pts.forEach((p, n) => (n ? hc.lineTo(p.x, p.y) : hc.moveTo(p.x, p.y))); hc.stroke()
            hc.globalAlpha = 0.3
            hc.beginPath(); pts.slice(-3).forEach((p) => { hc.moveTo(a.x, a.y); hc.lineTo(p.x, p.y) }); hc.stroke()
            hc.lineWidth = P.hudStroke * s
            for (const p of pts) {
                const it = p.it, sz = sizeOf(it) * s, x = p.x, y = p.y
                hc.globalAlpha = 1; hc.strokeStyle = cFr
                const shape = shapeFor(it)
                if (P.hudStyle === "minimal") cross(x, y, 5 * s)
                else if (P.hudStyle === "brackets") {
                    if (shape === "square") brackets(x, y, sz)
                    else { hc.setLineDash([sz * 0.22, sz * 0.32]); framePath(x, y, sz, shape); hc.stroke(); hc.setLineDash([]) }
                } else { framePath(x, y, sz, shape); fillFrame(cFr, 1, x, y, sz); hc.stroke() }
                if (isHero(it)) heroDraw(it, x, y, sz)
                if (P.hudStyle !== "minimal" || it.v < 0.35 || isHero(it)) {
                    hc.fillStyle = cTx; hc.fillText(labOf(it), x + sz / 2 + 4 * s, y - sz / 2 + fs)
                    if (P.hudStyle === "tech" && it.v > 0.5) {
                        hc.fillStyle = cTx; hc.globalAlpha = 0.6
                        hc.fillText((x / w).toFixed(3) + " / " + (y / h).toFixed(3), x + sz / 2 + 4 * s, y - sz / 2 + fs * 2.2)
                    }
                }
                hc.globalAlpha = 1; hc.fillStyle = cMk; hc.strokeStyle = cMk; marksFor(x, y, sz, it, cMk)
            }
            const r = 16 * s
            hc.globalAlpha = 1; hc.strokeStyle = cMk
            hc.beginPath(); hc.arc(a.x, a.y, r, 0, Math.PI * 2); hc.stroke()
            cross(a.x, a.y, r + 8 * s)
            hc.fillStyle = cTx; hc.fillText("SCAN 100%", a.x + r + 10 * s, a.y - r)
        }
        hc.globalAlpha = 1; hc = keep; dS = 1
    }

    // ---------- Export-Auslesung: GPU rechnet, wir lesen jede Partikelposition zurück ----------
    const TW = 256, TH = Math.ceil(N / TW)
    let rb = null
    function ensureRB() {
        if (rb) return rb
        if (!renderer.capabilities.isWebGL2 || !renderer.extensions.get("EXT_color_buffer_float")) throw new Error("Standbild-Export braucht WebGL2 mit Float-Puffern")
        const idx = new Float32Array(N); for (let i = 0; i < N; i++) idx[i] = i
        geo.setAttribute("aIdx", new THREE.BufferAttribute(idx, 1))
        const END = "  gl_Position = projectionMatrix * mv;\n  gl_PointSize = alpha < 0.002 ? 0.0 : max(1.0, uPt * uSize * uSizeMul * uScale / -mv.z * sizeK * (1.0 + g * 0.6));"
        if (VERT.indexOf(END) < 0) throw new Error("Shader passt nicht")
        const vs = "attribute float aIdx;\nuniform float uOut, uTexW, uTexH;\nuniform float uShape;\nvarying vec4 vOut;\n" + VERT.replace(END,
            "  vec4 clip = projectionMatrix * mv;\n" +
            "  float ps = max(1.0, uPt * uSize * uSizeMul * uScale / -mv.z * sizeK * (1.0 + g * 0.6));\n" +
            GLINT_VS + "  vOut = uOut > 3.5 ? vec4(gS, gPx, gJ, 0.0) : uOut < 0.5 ? vec4(clip.xy / clip.w, ps, clip.w) : (uOut < 1.5 ? vec4(g, chv + clamp(lit, 0.0, 1.0) * 0.9, loose, alpha * vBright) : (uOut < 2.5 ? vec4(gradT, uLiOn > 0.5 ? smoothstep(0.5 - mix(0.48, 0.03, uLiHard), 0.5 + mix(0.48, 0.03, uLiHard), dot(nW, uLiDir) * 0.5 + 0.5) : 1.0, atan(normalize(mat3(viewMatrix) * nW).y, normalize(mat3(viewMatrix) * nW).x + 1e-5), abs(normalize(mat3(viewMatrix) * nW).z)) : pCol));\n" +
            "  float px = mod(aIdx, uTexW), py = floor(aIdx / uTexW);\n" +
            "  gl_Position = vec4((px + 0.5) / uTexW * 2.0 - 1.0, (py + 0.5) / uTexH * 2.0 - 1.0, 0.0, 1.0);\n" +
            "  gl_PointSize = 1.0;")
        const mat = new THREE.ShaderMaterial({
            uniforms: { ...uniforms, uOut: { value: 0 }, uTexW: { value: TW }, uTexH: { value: TH }, uCopy: { value: 0 }, uSplit: { value: 0 } },
            vertexShader: vs, fragmentShader: "precision highp float; varying vec4 vOut; void main(){ gl_FragColor = vOut; }",
            depthTest: false, depthWrite: false, blending: THREE.NoBlending,
        })
        const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.matrixAutoUpdate = false
        const sc = new THREE.Scene(); sc.add(pts)
        const rt = new THREE.WebGLRenderTarget(TW, TH, { type: THREE.FloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, stencilBuffer: false })
        rb = { mat, pts, sc, rt }
        return rb
    }
    function readPass(o, cam) {
        rb.mat.uniforms.uOut.value = o
        renderer.setRenderTarget(rb.rt); renderer.setClearColor(0x000000, 0); renderer.clear()
        renderer.render(rb.sc, cam)
        const buf = new Float32Array(TW * TH * 4)
        renderer.readRenderTargetPixels(rb.rt, 0, 0, TW, TH, buf)
        renderer.setRenderTarget(null)
        return buf
    }
    function exportScene(opt) {
        const aspect = opt.aspect, Wo = opt.width, Ho = Math.round(Wo / aspect)
        const ez = Math.max(6.2, 5.6 / aspect)
        const ecam = new THREE.PerspectiveCamera(FOV, aspect, 0.1, 100)
        ecam.position.z = ez; ecam.zoom = opt.zoom || 1
        if (opt.ox || opt.oy) ecam.setViewOffset(Wo, Ho, -(opt.ox || 0) * Ho, -(opt.oy || 0) * Ho, Wo, Ho)
        ecam.updateMatrixWorld(); ecam.updateProjectionMatrix()
        ensureRB()
        group.updateMatrixWorld()
        rb.pts.matrix.copy(group.matrixWorld); rb.pts.matrixWorldNeedsUpdate = true
        const sv = { scale: uniforms.uScale.value, camz: uniforms.uCamZ.value, time: uniforms.uTime.value, pass: uniforms.uPass.value, fade: uniforms.uFade.value, gl: uniforms.uGlitch.value, st: uniforms.uStamps.value.map((v) => v.clone()) }
        uniforms.uScale.value = (Ho / (2 * Math.tan((FOV * Math.PI) / 360))) * (opt.zoom || 1); uniforms.uCamZ.value = ez; uniforms.uPass.value = 0; uniforms.uFade.value = 1
        if (!opt.glitch) { uniforms.uGlitch.value = 0; uniforms.uStamps.value.forEach((v) => v.set(0, 0, 0, 0)) }
        const read = (time) => { uniforms.uTime.value = time; return { A: readPass(0, ecam), B: readPass(1, ecam) } }
        const readC = () => (P.gradOn || P.lightOn || P.shape === "plate" ? readPass(2, ecam) : null) // 24a/d: Pass 2 trägt Schattierung + Plättchen-Lage
        let cur, trails = [], furData = null, glowData = null, copies = null
        const sres = fur.U.uRes.value.clone(), sdpr = fur.U.uDpr.value
        try {
            rb.mat.uniforms.uSplit.value = 1; rb.mat.uniforms.uCopy.value = 0 // Grundbild bleibt Tinte, Farben kommen als Kopien (wie live)
            cur = read(T); cur.C = readC(); cur.D = paintColUsed ? readPass(3, ecam) : null // 16b: gemalte Farbe
            cur.G = P.glintOn && P.glowOn && opt.glow ? readPass(4, ecam) : null // 24i: Funkeln
            if (opt.glitch) {
                let hit = false
                for (let i = 0; i < N && !hit; i++) hit = cur.B[i * 4] > 0.03 && cur.B[i * 4 + 3] > 0.004
                if (hit) copies = [1, 2].map((k) => { rb.mat.uniforms.uCopy.value = k; uniforms.uTime.value = T; return { k, A: readPass(0, ecam), B: readPass(1, ecam) } })
                rb.mat.uniforms.uCopy.value = 0
            }
            if (opt.trails) { const d = d60now(), K = trailFrames(d); for (let k = 1; k <= K; k++) trails.push({ k, fade: Math.pow(d, k), ...read(T - k / 60) }) }
            if (opt.fur && P.furOn) {
                // Fell: gleiche Rechnung wie auf dem Bildschirm, Strichstärke relativ zur Rahmenhöhe
                uniforms.uTime.value = T
                fur.U.uRes.value.set(Wo, Ho); fur.U.uDpr.value = opt.lineScale || 1
                const fr = fur.ensureRB()
                fr.pts.matrix.copy(group.matrixWorld); fr.pts.matrixWorldNeedsUpdate = true
                const rd = (o) => {
                    fr.m2.uniforms.uOut.value = o
                    renderer.setRenderTarget(fr.rt); renderer.setClearColor(0x000000, 0); renderer.clear()
                    renderer.render(fr.sc, ecam)
                    const buf = new Float32Array(fr.TWf * fr.THf * 4)
                    renderer.readRenderTargetPixels(fr.rt, 0, 0, fr.TWf, fr.THf, buf)
                    return buf
                }
                furData = { A: rd(0), B: rd(1), C: furColUsed ? rd(2) : null, SN: fr.SN } // 16c: C = gemalte Fellfarbe
            }
            if (opt.glow && glowNeeded()) {
                // Glow als Bild: gleiche Rechnung wie live, Farbe/Stärke auf der CPU → PNG (eingebettet im SVG)
                uniforms.uTime.value = T
                const gw = Math.round(Wo / 2), gh = Math.round(Ho / 2)
                fur.U.uRes.value.set(Wo, Ho); fur.U.uDpr.value = opt.lineScale || 1
                const tex = renderGlow(ecam, gw, gh, (gh / (2 * Math.tan((FOV * Math.PI) / 360) * ez)) * (opt.zoom || 1))
                const px = new Uint8Array(gw * gh * 4)
                renderer.readRenderTargetPixels(tex, 0, 0, gw, gh, px)
                const cv = document.createElement("canvas"); cv.width = gw; cv.height = gh
                const cx2 = cv.getContext("2d"), id = cx2.createImageData(gw, gh), gpx = glowPixFn()
                const like = !!((P.glowOn && P.glowLike) || (!P.glowOn && P.sparkGradOn))
                for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
                    const q = ((gh - 1 - y) * gw + x) * 4, a = px[q + 3] / 255, o = (y * gw + x) * 4
                    const v = gpx(a, like && a > 0.004 ? [Math.min(1, px[q] / 255 / a), Math.min(1, px[q + 1] / 255 / a), Math.min(1, px[q + 2] / 255 / a)] : null)
                    id.data[o] = Math.min(255, v[0] * 255); id.data[o + 1] = Math.min(255, v[1] * 255); id.data[o + 2] = Math.min(255, v[2] * 255); id.data[o + 3] = v[3] * 255
                }
                cx2.putImageData(id, 0, 0)
                glowData = { url: cv.toDataURL("image/png"), canvas: cv, mode: P.glowMode }
            }
        } finally {
            fur.U.uRes.value.copy(sres); fur.U.uDpr.value = sdpr
            uniforms.uScale.value = sv.scale; uniforms.uCamZ.value = sv.camz; uniforms.uTime.value = sv.time; uniforms.uPass.value = sv.pass; uniforms.uFade.value = sv.fade; uniforms.uGlitch.value = sv.gl
            uniforms.uStamps.value.forEach((v, k) => v.copy(sv.st[k]))
            renderer.setRenderTarget(null)
        }
        return { W: Wo, H: Ho, N, ez, cur, copies, trails, fur: furData, glow: glowData, hidePts: !!P.growHidePts, glint: cur.G ? glintLook() : null, grow: growth.exportPolys(ecam, Wo, Ho, T), rand: aRand, axAng: axisAngle(ecam), face: faceExport(ecam, Wo, Ho), frame: Math.round(T * 60), hud: (ctx, s) => { if (opt.hud) { drawWire(ctx, ecam, Wo, Ho, s, false); drawStamps(ctx, ecam, Wo, Ho, s) } } }
    }

    function setTool(t) { SH.tool = t === "shape" || t === "arrange" || t === "paint" ? t : "rotate"; if (SH.tool !== "rotate") cancelDrag(); if (SH.tool !== "paint" && PSTROKE) paintUp() }
    function setShape(o) { if (o.radius !== undefined) SH.radius = o.radius; if (o.hard !== undefined) SH.hard = o.hard; if (o.keep !== undefined) SH.keep = o.keep }
    function relaxShape() { SH.frozen = false; SH.dents.forEach((d) => (d.frozen = false)) }
    return { setSleep, get sleeping() { return sleeping }, update, destroy, setCamera, metrics, setView, intro, cancelDrag, snapshot, setPaused, step, exportScene, getState, saveView, restoreView,
        setTool, setShape, relaxShape, setBrush, hullState, setHull, paintVisible, videoBegin, videoFrame, videoEnd, setSeedPick(fn) { seedPick = fn || null }, get seedPicking() { return !!seedPick }, randomSeeds, growReplay() { growth.restart() }, paintUsage, get growStat() { return growth.stat }, setMirror(on) { mirror = on ? mirror || document.createElement("canvas") : null }, get mirror() { return mirror }, hudCanvas: hud, paintSerialize, paintClear, paintBoxGet: () => (paintBox ? paintBox.slice() : null), formBox, objBox, feed: { down: onDown, move: onMove, up: onUp }, canvas, hud, pinchStart, pinchMove, pinchEnd, pinchWheel, get tool() { return SH.tool }, get shaped() { return SH.frozen || SH.dents.some((d) => d.frozen) },
        popStamp() { const st = stamps.pop(); if (st === selStamp) selStamp = null; if (st === hoverStamp) hoverStamp = null; syncStamps() }, clearStamps() { stamps.length = 0; selStamp = hoverStamp = null; syncStamps() },
        deleteSelected() { return selStamp ? removeStamp(selStamp) : false }, setHandles(b) { handles = !!b; if (!handles) selStamp = hoverStamp = null },
        get glitchCount() { return stamps.filter((s) => s.glitch).length }, get lightCount() { return stamps.filter((s) => s.light).length },
        setFocus(b) { focus = !!b; if (focus) stopScan() }, setStampMode(m) { stampMode = m === "scan" || m === "light" ? m : "glitch" }, get stampMode() { return stampMode }, setGlitchAnchor(a) { glAnchor = a === "object" ? "object" : "image" },
        get stampCount() { return stamps.length }, get paused() { return paused }, get frame() { return Math.round(T * 60) },
        get fps() { return fps }, get count() { return N },
        setQuality(q) { q = Math.max(0.5, Math.min(1, q)); if (Math.abs(q - QUAL) < 0.01) return; QUAL = q; if (rec) return; W = 0; resize() }, get quality() { return QUAL },
        get dragging() { return dragging || !!PSTROKE } }
}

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
  meta: { name: "Unbenannt", created: today, app: APP },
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
         wire: { shape: "off", show: "always", div: 4, color: "auto", opacity: 0.6, stroke: 1 }, // 19c: Drahtgitter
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
      link: typeof l.link === "string" && l.link ? l.link : "",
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
const BLEND_NAMES = { normal: "Normal", add: "Addieren", screen: "Negativ multipl.", multiply: "Multiplizieren", overlay: "Ineinanderkop.", soft: "Weiches Licht", difference: "Differenz", exclusion: "Ausschluss" }
const BLEND_INFO = [
  ["normal", "Normal", "Deckt einfach ab – nur die Deckkraft wirkt."],
  ["", "AUFHELLEN"],
  ["add", "Addieren", "Licht summiert sich: Überlappungen glühen. Am stärksten auf dunklem Grund."],
  ["screen", "Negativ multiplizieren", "Hellt auf wie Addieren, nur weicher – brennt nicht aus."],
  ["", "ABDUNKELN"],
  ["multiply", "Multiplizieren", "Dunkelt ab, Weiß verschwindet – wie Tusche übereinander. Gut auf hellem Grund."],
  ["", "KONTRAST"],
  ["overlay", "Ineinanderkopieren", "Mehr Kontrast: Helles wird heller, Dunkles dunkler."],
  ["soft", "Weiches Licht", "Wie Ineinanderkopieren, nur sanft – färbt eher, als dass es deckt."],
  ["", "UMKEHREN"],
  ["difference", "Differenz", "Kehrt die Farben um, wo sich Ebenen treffen – grafisch, hart."],
  ["exclusion", "Ausschluss", "Wie Differenz, nur flauer und grauer."],
]
// 11d: Ebenenfarben – Kartenrand, Rahmen und Griffe auf der Bühne; neue Ebenen nehmen die erste freie
const LCOLS = { signal: ["var(--signal)", "Signal"], blau: ["#3D7FE0", "Blau"], gruen: ["#3E9B5C", "Grün"], violett: ["#8E5BD6", "Violett"], gelb: ["#D9A11A", "Gelb"], tuerkis: ["#1E9E99", "Türkis"], rosa: ["#D9508A", "Rosa"], grau: ["var(--tinte2)", "Grau"] }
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
function fmtKB(n) { return (n / 1024).toFixed(n < 10240 ? 1 : 0).replace(".", ",") + " KB" }
const ASPECTS = { "16:9": 16 / 9, "4:3": 4 / 3, "1:1": 1, "9:16": 9 / 16 }
// Ausgabe-Formate: Palette nach Einsatz (Pixelmaße; Print bei 300 dpi) + benutzerdefiniert
const FORMATS = [
  ["Web", [["web-hd", "Desktop", 1920, 1080], ["web-1610", "Hero 16:10", 1440, 900], ["web-43", "4:3", 1600, 1200], ["web-21", "Breit 21:9", 2560, 1080]]],
  ["Social", [["soc-post", "Post 4:5", 1080, 1350], ["soc-sq", "Quadrat", 1080, 1080], ["soc-story", "Story 9:16", 1080, 1920], ["soc-link", "LinkedIn", 1200, 627]]],
  ["Film", [["film-hd", "Full HD", 1920, 1080], ["film-4k", "4K UHD", 3840, 2160], ["film-scope", "Scope 2.39", 2560, 1071], ["film-vert", "Vertikal", 1080, 1920]]],
  ["Print", [["a4-p", "A4 hoch", 2480, 3508], ["a4-l", "A4 quer", 3508, 2480], ["a3-p", "A3 hoch", 3508, 4961], ["a3-l", "A3 quer", 4961, 3508]]],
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
const hx2 = (h) => { h = String(h || "#000").replace("#", ""); if (h.length === 3) h = h.split("").map((c) => c + c).join(""); const n = parseInt(h.slice(0, 6), 16) || 0; return [n >> 16 & 255, n >> 8 & 255, n & 255] }
// 13a: Verlauf = Liste von Farbstopps {p 0…1, c}. Ohne Liste gelten Farbe 1 → Farbe 2 (ältere Presets, Looks)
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
const stopsCss = (st) => st.map((s) => `${s.c} ${(s.p * 100).toFixed(1)}%`).join(", ")
function bgTone(b) {
  if (!b || b.type === "color" || !b.type) return b ? b.color : "#000000"
  const st = bgStops(b), n = 9, acc = [0, 0, 0]
  for (let i = 0; i < n; i++) hx2(stopsAt(st, i / (n - 1))).forEach((v, k) => (acc[k] += v / n))
  return toHex(acc).toLowerCase()
}
function bgCss(b) {
  if (b.type === "linear") return `linear-gradient(${b.angle ?? 180}deg, ${stopsCss(bgStops(b))})`
  if (b.type === "radial") { const r = Math.round((b.spread ?? 1) * 100); return `radial-gradient(ellipse ${r}% ${r}% at ${Math.round((b.cx ?? 0.5) * 100)}% ${Math.round((b.cy ?? 0.5) * 100)}%, ${stopsCss(bgStops(b))})` }
  return b.color
}
function bgName(b) { return !b.enabled ? "transparent" : b.type === "linear" ? "Verlauf linear" : b.type === "radial" ? "Verlauf radial" : b.color }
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
  const g = bgGeo(b, W, H), st = bgStops(b).map((x) => `<stop offset="${+x.p.toFixed(4)}" stop-color="${x.c}"/>`).join("")
  const def = b.type === "linear"
    ? `<linearGradient id="phBg" gradientUnits="userSpaceOnUse" x1="${g.x1.toFixed(1)}" y1="${g.y1.toFixed(1)}" x2="${g.x2.toFixed(1)}" y2="${g.y2.toFixed(1)}">${st}</linearGradient>`
    : `<radialGradient id="phBg" gradientUnits="userSpaceOnUse" cx="${g.cx.toFixed(1)}" cy="${g.cy.toFixed(1)}" r="${g.r.toFixed(1)}" gradientTransform="translate(${g.cx.toFixed(1)} ${g.cy.toFixed(1)}) scale(1 ${g.k.toFixed(4)}) translate(${(-g.cx).toFixed(1)} ${(-g.cy).toFixed(1)})">${st}</radialGradient>`
  return `<defs>${def}</defs><rect width="${W}" height="${H}" fill="url(#phBg)"/>`
}
function bgPaint(ctx, b, W, H) {
  if (b.type === "linear") { const g = bgGeo(b, W, H), gr = ctx.createLinearGradient(g.x1, g.y1, g.x2, g.y2); bgStops(b).forEach((x) => gr.addColorStop(x.p, x.c)); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); return }
  if (b.type === "radial") {
    const g = bgGeo(b, W, H); ctx.save(); ctx.translate(g.cx, g.cy); ctx.scale(1, g.k)
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, g.r); bgStops(b).forEach((x) => gr.addColorStop(x.p, x.c))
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
  }).catch((e) => { console.error("Phasik-Schrift", id, e); phCache[k] = "err" }).then(phAfterLoad)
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
  if (ph) { const st = phStyle(ph, src), font = phLoad(src.font, st.key); if (font) { try { const s = phTextSvg(src, font, st.fakeItalic); if (s) return s } catch (e) { console.error("Text → Pfad", e) } } }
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
  if (s.type === "flat") return FLAT_NAMES[s.shape] || "FLÄCHE"
  return s.type === "svg" ? (s.name || "SVG").replace(/\.svg$/i, "").toUpperCase() : NAMES[s.shape] || "FORM"
}
// ---------- 15c: flache Formen – als erzeugtes SVG, damit Kontur, Fläche, Anordnen, Kombinieren und Export einfach mitlaufen ----------
const FLAT_DEF = { type: "flat", shape: "circle", sides: 6, round: 0, ratio: 1 }
const FLAT_NAMES = { circle: "KREIS", rect: "RECHTECK", poly: "N-ECK", diamond: "RAUTE" }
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
    hudWire: (!(p.fx && p.fx.wire === false) && p.hud.wire && (p.hud.wire.show !== "scan" || ["scan", "both"].includes(p.interaction.touch)) && p.hud.wire.shape) || "off", /* 27b: eigener Schalter, „nur beim Scan“ braucht Scan · 27b-Fix: //-Kommentar hatte hudWireShow/hudWireDiv stillgelegt */ hudWireShow: (p.hud.wire && p.hud.wire.show) || "always", hudWireDiv: p.hud.wire ? p.hud.wire.div : 4,
    hudWireCol: p.hud.wire && p.hud.wire.color && p.hud.wire.color !== "auto" ? (p.hud.wire.color === "signal" ? "#E8461E" : p.hud.wire.color) : "", hudWireA: p.hud.wire ? p.hud.wire.opacity : 0.6, hudWireW: p.hud.wire ? p.hud.wire.stroke : 1,
    hudHero: !!(p.hud.hero && p.hud.hero.on), hudHeroCount: p.hud.hero ? p.hud.hero.count : 0, hudHeroSize: p.hud.hero ? p.hud.hero.size : 120,
    hudHeroLabels: ((p.hud.hero && p.hud.hero.items) || []).map((x) => String(x.label || "").toUpperCase()), hudHeroImgs: ((p.hud.hero && p.hud.hero.items) || []).map((x) => x.img || ""),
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
  onError: (e) => toast(e && /Formen ergeben/.test(e.message) ? e.message : "SVG konnte nicht gelesen werden – Form bleibt"),
  onPause: (b) => syncTransport(),
  onArrange: (kind, fi, v) => arrangeEvent(kind, fi, v),
  onPaint: (kind) => {
    if (kind !== "end" || !engine) return; savePaint(engine.paintSerialize())
    // 17c1: Form komplett ausgedünnt (oft unbemerkt, weil Dichte der Start-Kanal ist) → sagen, wie es zurückgeht
    if (engine.paintVisible && engine.paintVisible() < 0.04) toast((S.paint.inv && S.paint.inv.dens ? "„Maske umkehren“ ist an – nur Gemaltes bleibt sichtbar. " : "Die Form ist fast ganz <b>ausgedünnt</b>. ") + "Zurück: <b>Rückgängig</b> oder Malen → Dichte → zurücksetzen.")
  },
  onStamp: (n, why) => {
    if (why === "miss") toast("<b>Leuchten</b> und <b>Scan</b> sitzen auf der Form – direkt aufs Objekt tippen")
    if (why === "full-glitch") toast("<b>8/8 Glitch</b> gesetzt – erst einen löschen (antippen → ✕)")
    if (why === "full-light") toast("<b>6/6 Leuchten</b> gesetzt – erst eines löschen (antippen → ✕)")
    if (why === "removed") { tick(8); toast("Effekt entfernt") }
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
// Budget: Desktop 24.000 / Handy 12.000 gesamt, verteilt nach Größe der Ebene (Maßstab, Zahl der Formen)
function shares() {
  const w = S.layers.map((L, i) => {
    const p = layerPreset(i), sc = Math.min(2, Math.max(0.4, p.form.t.s || 1))
    return L.empty ? 0.03 : sc * sc * (1 + 0.3 * p.forms.length) * (L.visible ? 1 : 0.35)
  })
  const sum = w.reduce((a, b) => a + b, 0) || 1
  return w.map((v) => +(v / sum).toFixed(3))
}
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
  const budget = curBudget()
  eng = createEngine(wrap, flatFor(i), { ...ENGINE_OPTS, onBuilt, share, budget, state, noIntro: !firstEngines })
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
const shareOk = (have, want) => Math.abs(have - want) <= Math.max(0.02, 0.2 * want)
let rebalT = 0, rebalBusy = false
function scheduleRebalance(d) { if (rebalBusy) return; clearTimeout(rebalT); rebalT = setTimeout(rebalanceStep, d || 0) }
function rebalanceStep() {
  rebalT = 0
  if (!LE.length) return
  // nicht mitten in einer Geste, Video-Aufnahme oder im Hintergrund umbauen
  if (VIDRUN || document.hidden || LE.some((x) => x.eng.dragging)) return scheduleRebalance(400)
  const sh = shares()
  let best = -1, dev = 0
  const bud = curBudget()
  LE.forEach((x, i) => { const w = sh[i]; if (w == null || !S.layers[i] || S.layers[i].id !== x.id || (shareOk(x.share, w) && x.budget === bud)) return; const d = x.budget !== bud ? 99 : Math.abs(x.share - w) / Math.max(w, 0.03); if (d > dev) { dev = d; best = i } }) // 24c: andere Dichte → Ebene neu bauen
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
    else x = spawnEngine(i, sh ? sh[i] : 1, state, null, paused)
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
const hullChip = (L, id) => { const nm = hullName(L); return `<button class="bchip sh${nm ? " set" : ""}"${id ? ` id="${id}"` : ""} title="Begrenzen durch eine andere Ebene (Hülle)">${(L.hull && L.hull.mode === "wall" ? ICN.hull.wall : ICN.hull.mask)}${nm ? escX(nm) : "Keine"}</button>` }
const LINK_IC = '<svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M6 8.2a2.4 2.4 0 003.4 0l2-2a2.4 2.4 0 00-3.4-3.4l-.8.8"/><path d="M8 5.8a2.4 2.4 0 00-3.4 0l-2 2a2.4 2.4 0 003.4 3.4l.8-.8"/></svg>'
function linkChip(i) {
  const a = S.layer, L = S.layers[i], m = linkMates(i).length
  if (i === a) return m ? `<button class="bchip lkc sh set" title="Aus der Kette lösen">${LINK_IC}mit ${m} verknüpft</button><button class="bchip lkc sh" data-a="align" title="Verknüpfte Ebenen exakt auf diese ausrichten">ausrichten</button>` : `<button class="bchip lkc sh" disabled title="Bei einer anderen Ebene antippen, um sie mit dieser zu verknüpfen">${LINK_IC}keine</button>`
  const on = !!L.link && L.link === S.layers[a].link
  return `<button class="bchip lkc sh${on ? " set" : ""}" title="${on ? "Kette lösen" : "Mit der aktiven Ebene verknüpfen"}">${LINK_IC}${on ? "verknüpft" : "verknüpfen"}</button>`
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
  if (L.empty) return "LEER"
  const s = layerPreset(i).source
  return srcName(s)
}
// neue Ebene: Standard = leer (kein Objekt springt ins Bild); "dup" = Kopie der aktiven, leicht versetzt
function addLayer(mode) {
  if (S.layers.length >= MAX_LAYERS) return toast(`Maximal <b>${MAX_LAYERS} Ebenen</b> – das Partikelbudget wird geteilt`)
  stashActive()
  const src = S.layers[S.layer], dup = mode === "dup"
  let d
  if (dup) {
    d = clone(src.data || layerData(S)); const t = d.form.t
    t.x = +Math.min(2.5, (t.x || 0) + 0.35).toFixed(3); t.y = +Math.min(2.5, (t.y || 0) + 0.2).toFixed(3)
  } else { d = layerData(normalize({})); d.wind.enabled = false } // 24e: neue Ebene startet ohne Wind
  const at = S.layer + 1
  S.layers.splice(at, 0, { id: "L" + Date.now().toString(36), name: dup && src.name ? src.name.slice(0, 34) + " Kopie" : "", visible: true, locked: false,
    opacity: dup ? src.opacity : 1, motion: dup ? src.motion : 1, blend: dup ? src.blend : "normal", color: freeColor(S.layers), empty: !dup, data: d })
  loadLayer(at)
  selForm = 0
  reconcileEngines(); sceneSig = ""
  apply(); layout(); refreshCustomShape(); renderPanel(); renderStack(true); renderMixer(); commitHistory()
  if (dup) toast(`Kopie angelegt · Budget je Ebene ≈ <b>${Math.round(engine.count / 100) * 100}</b> Partikel`)
  else toast("Leere Ebene · <b>Grundform</b> oder <b>SVG</b> wählen")
}
const isEmptyL = (i) => !!(S.layers[i] && S.layers[i].empty)
// leere Ebene bekommt ihr erstes Objekt → normale Ebene, Partikelbudget neu verteilen
function fillActive() {
  const L = S.layers[S.layer]; if (!L || !L.empty) return
  L.empty = false
  reconcileEngines(true); sceneSig = ""
}
function deleteLayer(i) {
  if (S.layers.length < 2) return toast("Die letzte Ebene bleibt")
  if (S.layers[i].locked) return toast("Ebene ist <b>gesperrt</b> – erst das Schloss lösen")
  if (i === S.layer) { S.layers.splice(i, 1); S.layer = -1; loadLayer(Math.max(0, i - 1)) }
  else { S.layers.splice(i, 1); if (i < S.layer) S.layer-- }
  selForm = 0
  reconcileEngines(); sceneSig = ""
  apply(); layout(); refreshCustomShape(); renderPanel(); renderStack(true); renderMixer(); commitHistory()
  toast("Ebene gelöscht", () => undo(-1))
}
function moveLayer(i, d) {
  const j = i + d; if (j < 0 || j >= S.layers.length) return
  if (S.layers[i].locked || S.layers[j].locked) return toast("Gesperrte Ebenen bleiben an ihrem Platz")
  const L = S.layers; [L[i], L[j]] = [L[j], L[i]]
  if (S.layer === i) S.layer = j; else if (S.layer === j) S.layer = i
  reconcileEngines(); apply(); renderStack(); renderMixer(); commitHistory(); tick(6)
}

// Ausschnitt setzen: px-Versatz → Anteil der Rahmenhöhe, landet im Preset (live, Undo nach dem Loslassen)
function frameHpx() { return innerHeight * frameFit }
function setCrop(v, commit) {
  const fh = frameHpx()
  if (!frameOn && !sessionStorageGet("crop-hint")) { sessionStorageSet("crop-hint", 1); toast("Ausschnitt · Rahmen mit <b>F</b> einblenden") }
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
  fr.querySelector(".flabel").textContent = `${fmtName(S.output)} · ${S.output.aspect} · Export-Kamera`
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
  return `${flt}<g id="Hintergrund-Element" data-name="${escX(e.name || "Element")}"${bm}${(e.opacity ?? 1) < 0.999 ? ` opacity="${f(e.opacity)}"` : ""}${tint ? ` filter="url(#phElTint)"` : ""} transform="translate(${f(g.cx)} ${f(g.cy)}) rotate(${f(e.rot || 0)}) scale(${f(g.sc)}) translate(${f(-vx - vw / 2)} ${f(-vy - vh / 2)})">${info.inner}</g>`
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
  if (file.size > 400 * 1024) return toast("Das SVG ist größer als <b>400 KB</b> – für den Hintergrund bitte vereinfachen")
  file.text().then((t) => {
    if (!/<svg[\s>]/i.test(t)) return toast("Das ist kein SVG")
    edit((p) => { p.bgEl.svg = t; p.bgEl.name = file.name.replace(/\.svg$/i, ""); p.bgEl.on = true })
    renderPanel(); toast(`<b>${escX(file.name)}</b> liegt jetzt im Hintergrund`)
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
  ["off", MKI('<circle cx="8" cy="8" r="5" opacity=".35"/><path d="M4.5 11.5l7-7"/>'), "Keine Zeichen"],
  ["auto", MKI('<rect x="2.5" y="2.5" width="4" height="4" fill="currentColor" stroke="none"/><circle cx="11.5" cy="4.5" r="2" fill="currentColor" stroke="none"/><path d="M3 10l3 3M6 10l-3 3"/><path d="M11.5 9.5l2 2-2 2-2-2z" fill="currentColor" stroke="none"/>'), "Mix (wie bisher)"],
  ["dot", MKI('<circle cx="8" cy="8" r="3" fill="currentColor" stroke="none"/>'), "Punkt"],
  ["cross", MKI('<path d="M8 3.5v9M3.5 8h9"/>'), "Kreuz"],
  ["x", MKI('<path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/>'), "X"],
  ["tri", MKI('<path d="M8 4l4.5 7.5h-9z" fill="currentColor" stroke="none"/>'), "Dreieck"],
  ["hatch", MKI('<rect x="3.5" y="3.5" width="9" height="9"/><path d="M3.5 9.5l6-6M6.5 12.5l6-6"/>'), "Schraffur"],
  ["svg", MKI('<path d="M3 12.5V3.5h6l4 4v5z"/><path d="M5.5 10h5" opacity=".6"/>'), "Eigenes SVG"],
]
const WIRE_IC = { off: MKI('<circle cx="8" cy="8" r="5" opacity=".35"/><path d="M4.5 11.5l7-7"/>'), box: MKI('<path d="M3 5.5l5-2.5 5 2.5v5.5l-5 2.5-5-2.5z"/><path d="M3 5.5l5 2.5 5-2.5M8 8v5.5"/>'), sphere: MKI('<circle cx="8" cy="8" r="5.5"/><ellipse cx="8" cy="8" rx="2.4" ry="5.5"/><path d="M2.5 8h11"/>') }
const MARK_NAMES = Object.fromEntries(MARKS.map(([k, , t]) => [k, t.replace(" (wie bisher)", "")]))
const MARK_WHERE = { corner: MKI('<rect x="3" y="3" width="10" height="10" opacity=".45"/><circle cx="3" cy="3" r="1.8" fill="currentColor" stroke="none"/>'), center: MKI('<rect x="3" y="3" width="10" height="10" opacity=".45"/><circle cx="8" cy="8" r="1.8" fill="currentColor" stroke="none"/>'), both: MKI('<rect x="3" y="3" width="10" height="10" opacity=".45"/><circle cx="3" cy="3" r="1.8" fill="currentColor" stroke="none"/><circle cx="8" cy="8" r="1.8" fill="currentColor" stroke="none"/>') }
const hudMarkNow = () => (S.hud.dingbats === false && (S.hud.mark || "auto") === "auto" ? "off" : S.hud.mark || "auto")
function pickHeroImg(k) {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*,.svg"
  inp.onchange = () => {
    const f = inp.files && inp.files[0]; if (!f) return
    if (f.size > 8 * 1024 * 1024) return toast("Das Bild ist größer als <b>8 MB</b>")
    const url = URL.createObjectURL(f), im = new Image()
    im.onload = () => {
      const k0 = Math.min(1, 480 / Math.max(im.naturalWidth || 480, im.naturalHeight || 480)), w = Math.max(1, Math.round((im.naturalWidth || 480) * k0)), h = Math.max(1, Math.round((im.naturalHeight || 480) * k0))
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h; cv.getContext("2d").drawImage(im, 0, 0, w, h); URL.revokeObjectURL(url)
      const data = cv.toDataURL("image/png")
      edit((p) => { p.hud.hero.items[k].img = data; p.hud.hero.items[k].name = f.name.replace(/\.[a-z0-9]+$/i, "") }); renderPanel(); toast(`Bild für <b>Hero ${k + 1}</b> gesetzt`)
    }
    im.onerror = () => { URL.revokeObjectURL(url); toast("Das Bild ließ sich nicht lesen") }
    im.src = url
  }
  inp.click()
}
function pickMarkSvg() {
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".svg,image/svg+xml"
  inp.onchange = () => { const f = inp.files && inp.files[0]; if (!f) return; if (f.size > 200 * 1024) return toast("Das SVG ist größer als <b>200 KB</b> – für ein Zeichen bitte vereinfachen")
    f.text().then((t) => { if (!/<svg[\s>]/i.test(t)) return toast("Das ist kein SVG"); t = t.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/\son\w+="[^"]*"/gi, "")
      edit((p) => { p.hud.markSvg = t; p.hud.markName = f.name.replace(/\.svg$/i, ""); p.hud.mark = "svg"; p.hud.dingbats = true }); renderPanel(); toast(`<b>${escX(f.name)}</b> ist jetzt das Zeichen`) }) }
  inp.click()
}
function blendChipCtl(label, path, previewEl) {
  const el = document.createElement("div"); el.className = "mblend"; el.style.margin = "0 0 16px"
  const draw = () => { const v = getP(path); el.innerHTML = `<div class="label">${label}</div><button class="bchip sh${v !== "normal" ? " set" : ""}">${ICN.lblend[v] || ""}${BLEND_NAMES[v] || "Normal"}</button>`; $(".bchip", el).addEventListener("click", (ev) => { ev.stopPropagation(); openBlendFor(ev.currentTarget, path, previewEl) }) }
  draw(); el._sync = draw; return el
}
// ---------- 14a: unendlicher Raum ----------
// Verlauf wird in Rahmen-Koordinaten gebaut (wie im Export) und auf die ganze Bühne gemalt – Canvas-Verläufe laufen an den Enden in ihrer Farbe weiter
function bgPaintExt(ctx, b, fx, fy, fw, fh, SW, SH) {
  ctx.save(); ctx.translate(fx, fy)
  if (b.type === "linear") { const g = bgGeo(b, fw, fh), gr = ctx.createLinearGradient(g.x1, g.y1, g.x2, g.y2); bgStops(b).forEach((x) => gr.addColorStop(x.p, x.c)); ctx.fillStyle = gr; ctx.fillRect(-fx, -fy, SW, SH) }
  else if (b.type === "radial") {
    const g = bgGeo(b, fw, fh); ctx.translate(g.cx, g.cy); ctx.scale(1, g.k)
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, g.r); bgStops(b).forEach((x) => gr.addColorStop(x.p, x.c))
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
  const dg = ((S.wind.direction % 360) + 360) % 360, depthW = dg > 55 && dg < 125 ? " · nach hinten" : dg > 235 && dg < 305 ? " · nach vorn" : ""
  h.querySelector("span").textContent = (S.wind.enabled ? `Wind ${Math.round((S.wind.strength ?? 0.5) * 100)} %` : "Wind aus") + depthW + (S.wind.tilt ? `\nNeigung ${S.wind.tilt > 0 ? "+" : ""}${S.wind.tilt}°` : "")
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
  toast("Moment gefällt? <b>Zweiten Finger kurz antippen</b> = Standbild")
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
  tick(10); toast(`${mates.length} verknüpfte Ebene${mates.length > 1 ? "n" : ""} <b>exakt ausgerichtet</b>`)
}
function linkToggle(i) {
  const a = S.layer, A = S.layers[a], L = S.layers[i]; tick(8)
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
  if (isLocked()) return toast("Ebene ist <b>gesperrt</b>")
  edit((p) => {
    for (const k of ["glow", "wind", "fur", "deform", "grow"]) p[k] = clone(DEFAULT[k])
    p.paint = clone(DEFAULT.paint); p.fx = {}
    if (p.form && p.form.face) p.form.face = { ...clone(DEFAULT.form.face) }
  })
  try { syncDockOn() } catch (e) {}
  if (mod) renderPanel(); renderStack()
  toast("Alle Effekte der Ebene zurückgesetzt", () => undo(-1))
}
function undo(dir) {
  const j = hist.i + dir; if (j < 0 || j >= hist.stack.length) return
  hist.i = j; S = JSON.parse(hist.stack[j]); reconcileEngines(); sceneSig = ""; apply(); layout(); refreshCustomShape().then(() => renderPanel()); renderStack(); renderMixer(); save()
  toast(dir < 0 ? "Rückgängig" : "Wiederholt")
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
  const down = () => { held = true; el.classList.remove("crystal"); el.classList.add("is-pressed"); tick(6) }
  const up = (fire) => { if (!held) return; held = false; el.classList.remove("is-pressed"); crystal(el); tick(10); if (fire) { if (el.hasAttribute("data-bubble")) bubble(el); onRelease && onRelease() } }
  el.addEventListener("pointerdown", down)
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
  const f = fmt || ((v) => (unit === "%" ? Math.round(((v - min) / (max - min)) * 100) : Number.isInteger(step) ? v : v.toFixed(step < 0.1 ? 2 : 1).replace(".", ",")))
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
    va.classList.add("editable"); va.title = "Klicken für Zahleneingabe"
    va.addEventListener("click", (e) => {
      e.stopPropagation(); if (va.querySelector("input")) return
      const cur = numOf(f(getP(path))), inp = document.createElement("input")
      inp.className = "numin"; inp.inputMode = "decimal"; inp.value = String(cur).replace(".", ","); inp.setAttribute("aria-label", label + " eingeben")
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
          apply(n); inp.value = String(numOf(f(getP(path)))).replace(".", ","); inp.select()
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
  el.innerHTML = `<div class="label">Richtung &amp; Länge <span class="lval"></span></div><div class="spadA" tabindex="0" role="slider" aria-label="Schmierrichtung"><svg viewBox="-50 -50 100 100"><circle r="46" class="r1"/><circle r="23" class="r2"/><path d="M-46 0H46M0 -46V46" class="ax"/><line class="ln" x1="0" y1="0" x2="0" y2="0"/><circle class="c0" r="2.5"/><circle class="hd" r="5.5"/></svg></div>`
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
  const MODE = { original: "Originalfarben", color: "Farbe", grad: "Verlauf" }
  const items = !svgForm ? [note("Die Fläche entsteht aus SVG- und Text-Quellen. Bei Kugel, Würfel und Torus gibt es keine Fläche.")] : [
    toggle("Fläche zeigen", "form.face.on", () => renderPanel()),
    ...(!F.on ? [note("Das SVG als satte, gestochen scharfe Fläche – die Partikel werden zur Atmosphäre drumherum. Im SVG-Export bleibt die Fläche Vektor.")] : [
      segCtl("Farbe", "form.face.mode", [["original", ICN.face.original, "Originalfarben aus dem SVG"], ["color", ICN.face.color, "Eine Farbe"], ["grad", ICN.face.grad, "Verlauf"]], true),
      ...(F.mode === "color" ? [colorCtl("Flächenfarbe", "form.face.color", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#F2C230"] })] : []),
      ...(F.mode === "grad" ? [
        gradCtl("Verlauf", { get: () => (F.stops && F.stops.length >= 2 ? F.stops : toFlat(S).face.stops), set: (st, live) => edit((p) => (p.form.face.stops = st.map((x) => ({ p: x.p, c: x.c }))), { live }), colors: ["#1A1816", "#ECE6DB", "#E8461E", "#F2C230", "#2F7BD8", "#5FD4FF", "#8FA6FF", "#3A1A0E"] }),
        slider({ label: "Richtung", path: "form.face.angle", min: 0, max: 360, step: 5, unit: "°" })] : []),
      slider({ label: "Deckkraft", path: "form.face.opacity", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: "Weichzeichnen", path: "form.face.blur", min: 0, max: 1, step: 0.05, unit: "%" }),
      segCtl("Lage", "form.face.place", [["front", ICN.face.front, "Vorn – auf der Vorderseite"], ["back", ICN.face.back, "Hinten – auf der Rückseite, die Wolke liegt davor"], ["both", ICN.face.both, "Beide – Vorder- und Rückseite"]], true),
      slider({ label: "Abstand", path: "form.face.offset", min: -1, max: 1, step: 0.05, unit: "%", fmt: (v) => (v > 0.001 ? "+" : "") + Math.round(v * 100) }), // 26d: − nach innen, + nach außen · 26f: 0 in der Mitte
      slider({ label: "Dicke", path: "form.face.depth", min: 0, max: 1, step: 0.05, unit: "%" }), // 26f: Schichten nach innen
      segCtl("Mischmodus", "form.face.blend", [["normal", ICN.lblend.normal, "Normal"], ["multiply", ICN.lblend.multiply, "Multiplizieren – dunkelt ab, Weiß verschwindet"], ["screen", ICN.lblend.screen, "Negativ multiplizieren – hellt auf, Schwarz verschwindet"], ["add", ICN.lblend.add, "Addieren – leuchtet"], ["subtract", ICN.lblend.difference, "Abziehen – stanzt aus dem Darunter"]], true, { get: () => S.form.face.blend || "normal", pick: (v) => setP("form.face.blend", v) }),
      slider({ label: "Mitwehen", path: "form.face.wave", min: 0, max: 1, step: 0.05, unit: "%" }),
      toggle("Schmieren", "form.face.smear.on", () => renderPanel()), // 26f
      ...(F.smear && F.smear.on ? [smearPad(),
        slider({ label: "Abklingen", path: "form.face.smear.fade", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Streifen", path: "form.face.smear.streak", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Leuchten", path: "form.face.smear.glow", min: 0, max: 1, step: 0.05, unit: "%" }),
        note("Im Feld in die Richtung ziehen, in die die Fläche verschmieren soll – weiter nach außen = längere Schliere. Die Richtung gilt auf dem Bildschirm, auch wenn sich die Form dreht. Doppeltipp setzt zurück.")] : []),
      note("Die Seite, die gerade zur Kamera zeigt, liegt über der Wolke, die abgewandte dahinter. Mitwehen bewegt die Fläche leicht im Wind – nur in Bewegung, das Standbild zeigt sie ruhig. Bei starker Drehung ist die Fläche im SVG-Export angenähert, im PNG exakt."),
    ])]
  return fold("flaeche", "FLÄCHE", ["form.face"], () => (!svgForm ? "nur bei SVG/Text" : F.on ? `${MODE[F.mode] || ""} · ${pc(F.opacity ?? 1)}${F.place === "back" ? " · hinten" : ""}` : "aus"), items)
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
  const MODES = [["object", '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="3" width="10" height="10" transform="rotate(-18 8 8)"/><path d="M5 12L11 4" stroke-dasharray="1.5 1.5"/></svg>', "Achse objektfest – dreht mit der Form"],
    ["space", '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="3" width="10" height="10" transform="rotate(-18 8 8)"/><path d="M8 1.5v13" stroke-dasharray="1.5 1.5"/></svg>', "Achse raumfest – Form dreht durch den Verlauf"],
    ["core", '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="8" r="6"/><circle cx="8" cy="8" r="2.2" fill="currentColor" stroke="none"/></svg>', "Kern ↔ Rand – innen die erste Farbe, außen die letzte"]]
  MODES.push(["flank", '<svg class="fic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M3 5l5-2.5L13 5v6l-5 2.5L3 11z" opacity=".55"/><path d="M3 5l5 2.5V13.5L3 11z" fill="currentColor" stroke="none"/></svg>', "Front ↔ Flanke – Vorderseite die erste Farbe, Seitenwände die letzte"])
  const out = [
    gradCtl("Verlauf", { get: () => partStops(S.form, resolved(S).particle), set: (st, live) => edit((p) => (p.form.grad.stops = st.map((x) => ({ p: x.p, c: x.c }))), { live }), colors: ["#1A1816", "#ECE6DB", "#E8461E", "#2F7BD8", "#F2C230", "#5FD4FF", "#8FA6FF", "#3E9B5C"] }),
    segCtl("Verlauf liegt", "form.grad.mode", MODES, true, { get: () => S.form.grad.mode, pick: (v) => { edit((p) => (p.form.grad.mode = v)); renderPanel() } }),
  ]
  if (axis) out.push(fold("gdir", "RICHTUNG", ["form.grad.angle"], () => `${Math.round(S.form.grad.angle)}° · ${S.form.grad.mode === "object" ? "dreht mit" : "bleibt stehen"}`, [
    xyCtl("Richtung", { mode: "angle", get: () => S.form.grad.angle ?? 0, set: (a, live) => edit((p) => (p.form.grad.angle = a), { live }), reset: () => edit((p) => (p.form.grad.angle = 0)) }),
    note("0° = von unten (erste Farbe) nach oben (letzte Farbe). Objektfest: Der Verlauf klebt an der Form. Raumfest: Die Form dreht durch einen stehenden Verlauf."),
  ]))
  else if (G.mode === "flank") out.push(note("Front und Rückseite die erste Farbe, Seitenwände die letzte – stimmt auch beim Drehen. Am deutlichsten mit Extrusion und Füllung „Hülle“."))
  else out.push(note(S.form.fill === "volume" || S.source.type === "svg" || S.source.type === "text" ? "Innen die erste Farbe, außen die letzte." : "Kern ↔ Rand wirkt am deutlichsten mit Füllung „Volumen“ (Quelle)."))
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
  if (bgOn) { if (S.background.type === "color") add("Hintergrund", S.background.color); else bgStops(S.background).forEach((x, k) => add(`Hintergrund ${k + 1}`, x.c)) }
  S.layers.forEach((L, i) => {
    const p = layerPreset(i), c = resolved(p), tag = S.layers.length > 1 ? ` · Ebene ${i + 1}` : ""
    if (p.form.grad && p.form.grad.on) partStops(p.form, c.particle).forEach((x, k) => add(`Partikel ${k + 1}${tag}`, x.c)); else add(`Partikel${tag}`, c.particle)
    if (p.glow.enabled && !p.glow.like) add(`Glow${tag}`, c.glow)
    if ((p.wind.spark || 0) > 0) add(`Funken${tag}`, c.spark || p.wind.sparkColor)
  })
  const c = resolved(S)
  add("Glitch 1", S.interaction.glitch.colorA); add("Glitch 3", S.interaction.glitch.colorB)
  add("HUD Rahmen", c.hudFrame); add("HUD Linien", c.hudLine); add("HUD Schrift", c.hudText); add("HUD Zeichen", c.hudMark)
  return list
}
function exportAse() {
  const cols = sceneColors()
  if (!cols.length) return toast("Keine Farben in der Szene")
  const nm = (S.meta.name || "Phasik").replace(/[^\w\- äöüÄÖÜß]/g, "").trim() || "Phasik"
  download(`${nm} – Farben.ase`, new Blob([aseEncode(`Phasik · ${nm}`, cols)], { type: "application/octet-stream" }))
  toast(`<b>${cols.length} Farben</b> als ASE gesichert – in Illustrator: Farbfelder → Farbfeldbibliothek öffnen → Andere Bibliothek`)
}
function importAse(file) {
  file.arrayBuffer().then((buf) => {
    const cols = aseDecode(buf)
    if (!cols.length) return toast("In der Datei sind keine RGB-, CMYK-, Grau- oder Lab-Farben")
    const pal = UIST.palette || [], seen = new Set(pal.map((x) => x.hex))
    let n = 0; cols.forEach((c) => { if (!seen.has(c.hex) && pal.length < 48) { pal.push(c); seen.add(c.hex); n++ } })
    UIST.palette = pal; saveUI(); renderPal()
    toast(`<b>${n} Farben</b> aus „${escX(file.name)}“ in deiner Palette${n < cols.length ? ` (${cols.length - n} schon da oder voll)` : ""}`)
  }).catch((e) => toast("ASE konnte nicht gelesen werden: " + escX(e.message || String(e))))
}
let palPick = null
function renderPal() {
  const box = $("#palBox"); if (!box) return
  const pal = UIST.palette || []
  box.innerHTML = `<div class="palHead"><b>MEINE PALETTE</b><span>${pal.length ? pal.length + " Farben · bleibt in diesem Browser" : "noch leer"}</span></div>
    <div class="palGrid">${pal.map((c, i) => `<button class="swatch sh" data-i="${i}" style="--c:${c.hex}" title="${escX(c.name || c.hex)} · ${c.hex}${palPick ? "" : ""}"></button>`).join("")}</div>
    ${pal.length ? "" : '<div class="note" style="margin:0 0 12px">ASE aus Illustrator, InDesign oder Photoshop laden – oder Szenenfarben hinzufügen.</div>'}
    <div class="palBtns"><button data-a="load">ASE laden …</button><button data-a="scene">Szenenfarben hinzufügen</button><button data-a="save">Szenenfarben als ASE sichern</button>${pal.length ? '<button data-a="savepal">Palette als ASE sichern</button><button data-a="clear" class="danger">Palette leeren</button>' : ""}</div>`
  $$(".palGrid .swatch", box).forEach((b) => b.addEventListener("click", () => { const c = pal[+b.dataset.i]; tick(8); if (palPick) palPick(c.hex); pushRecent(c.hex); closePal() }))
  $$(".palBtns button", box).forEach((b) => b.addEventListener("click", () => {
    const a = b.dataset.a; tick(6)
    if (a === "load") $("#aseIn").click()
    else if (a === "save") exportAse()
    else if (a === "savepal") download("Meine Palette.ase", new Blob([aseEncode("Phasik · Meine Palette", pal)], { type: "application/octet-stream" }))
    else if (a === "scene") { const seen = new Set(pal.map((x) => x.hex)); let n = 0; sceneColors().forEach((c) => { if (!seen.has(c.hex) && pal.length < 48) { pal.push(c); n++ } }); UIST.palette = pal; saveUI(); renderPal(); toast(`<b>${n} Farben</b> aus der Szene übernommen`) }
    else if (a === "clear") { const old = pal.slice(); UIST.palette = []; saveUI(); renderPal(); toast("Palette geleert", () => { UIST.palette = old; saveUI(); renderPal() }) }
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
const palBtn = (pick) => { const b = document.createElement("button"); b.className = "swatch sh pal"; b.title = "Meine Palette · ASE laden/sichern"; b.innerHTML = PAL_ICON; b.addEventListener("click", (e) => { e.stopPropagation(); openPal(b, pick) }); return b }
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
  list.forEach((v) => mk(v, v === "auto" ? "auto" : "", v === "auto" ? "Auto" : v === "signal" ? "Signal" : v))
  const pk = document.createElement("label"); pk.className = "swatch sh pick"; pk.title = "Eigene Farbe"
  const inp = document.createElement("input"); inp.type = "color"; pk.appendChild(inp); box.appendChild(pk)
  inp.addEventListener("input", () => pick(inp.value.toUpperCase(), false))
  inp.addEventListener("change", () => { pushRecent(inp.value); pick(inp.value.toUpperCase(), true) })
  if (canPipette) { const pp = document.createElement("button"); pp.className = "swatch sh pip"; pp.title = "Pipette – Farbe vom Bildschirm"; pp.innerHTML = PIP_ICON; pp.addEventListener("click", () => pipette((c) => { pushRecent(c); pick(c, true) })); box.appendChild(pp) }
  box.appendChild(palBtn((c) => pick(c, true)))
  if (recent.length) { const sp = document.createElement("span"); sp.className = "swsep"; sp.title = "Zuletzt benutzt"; box.appendChild(sp); recent.forEach((c) => mk(c, "rec", "Zuletzt benutzt · " + c)) }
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
  el.innerHTML = `${label ? `<div class="label">${label}<span class="lval"></span></div>` : ""}<div class="gbar"><div class="gstrip sh"></div><div class="gstops"></div></div><div class="gsel"></div><div class="ghint">Streifen antippen = Stopp setzen · wegziehen = löschen</div>`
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
      b.title = `Stopp ${i + 1} · ${Math.round(s.p * 100)} % · ziehen = verschieben, wegziehen = löschen`; b.setAttribute("aria-label", `Farbstopp ${i + 1}`); b.innerHTML = "<i></i>"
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
    if (lv) lv.textContent = cur.length + " Farben"
  }
  function drawSel() {
    const s = cur[sel]; if (!s) return
    selBox.innerHTML = `<div class="gsh2"><span>Stopp ${sel + 1}</span><b>${Math.round(s.p * 100)} %</b>${cur.length > 2 ? '<button class="gdel" title="Stopp löschen (Entf)">Löschen</button>' : ""}</div>`
    const row = swatchRow(o.colors || [], s.c, (v, done) => { s.c = v; strip.style.setProperty("--gcss", `linear-gradient(90deg, ${stopsCss(cur)})`); $$(".gstop", stopsBox)[sel]?.style.setProperty("--c", v); commit(cur, !done); if (done) row._sync(v) })
    selBox.appendChild(row)
    const d = $(".gdel", selBox); if (d) d.addEventListener("click", () => { cur = cur.filter((x) => x !== s); sel = Math.max(0, sel - 1); tick(8); commit(cur, false); drawStops(); drawSel() })
  }
  strip.addEventListener("pointerdown", (e) => {
    if (cur.length >= 8) return toast("Höchstens <b>8 Farbstopps</b>")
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
  el.innerHTML = `<div class="label">${label}<span class="lval"></span></div><div class="xy sh" title="${o.mode === "angle" ? "Ziehen = Richtung · ⇧ = 15°-Schritte" : "Ziehen = Lage"} · Doppelklick = zurück"><svg class="xyl"></svg><i></i></div>`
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
  el.innerHTML = '<div class="label">Richtung <span class="lval"></span></div><div class="lbw"><canvas width="240" height="240"></canvas><i></i></div>'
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
    lv.textContent = (L.back ? "Gegenlicht · " : "") + (m < 0.25 ? "frontal" : m > 0.85 ? "Streiflicht" : "schräg")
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
  wrap.addEventListener("dblclick", () => { tick(10); edit((p) => (p.light.back = !p.light.back)); toast(S.light.back ? "<b>Gegenlicht</b> – Licht von hinten" : "Licht <b>von vorn</b>") })
  el._sync = draw; draw(); return el
}
function colorCtl(label, path, opts) {
  const el = document.createElement("div")
  el.innerHTML = (label ? `<div class="label">${label}</div>` : "") + `<div class="swatches"></div>`
  const box = $(".swatches", el)
  const list = (opts.auto ? [["auto", "Auto"]] : []).concat(opts.colors.map((c) => [c, c === "signal" ? "Signal" : c]))
  list.forEach(([v, t]) => {
    const b = document.createElement("button"); b.className = "swatch sh" + (v === "auto" ? " auto" : ""); b.style.setProperty("--c", v === "signal" ? "var(--signal)" : v); b.title = t; b.dataset.v = v
    b.addEventListener("click", () => { tick(8); edit((p) => set(p, path, v)) }); box.appendChild(b)
  })
  const pk = document.createElement("label"); pk.className = "swatch sh pick"; pk.title = "Eigene Farbe"
  const inp = document.createElement("input"); inp.type = "color"; pk.appendChild(inp); box.appendChild(pk)
  let gr = null
  if (opts.gradient) {
    gr = document.createElement("button"); gr.className = "swatch sh grad"; gr.title = "Verlauf – Farbstopps, Achse oder Kern ↔ Rand"
    gr.addEventListener("click", () => opts.gradient.toggle()); box.appendChild(gr)
    // feste Farbe antippen = Verlauf aus
    box.addEventListener("click", (e) => { const b = e.target.closest(".swatch[data-v],.swatch.pip"); if (b && opts.gradient.on()) opts.gradient.off(), setTimeout(renderPanel, 0) })
  }
  inp.addEventListener("input", () => edit((p) => set(p, path, inp.value.toUpperCase()), { live: true }))
  inp.addEventListener("change", () => { pushRecent(inp.value); commitHistory() })
  // 13a: Pipette (wo der Browser sie kann) und zuletzt benutzte eigene Farben
  if (canPipette) { const pp = document.createElement("button"); pp.className = "swatch sh pip"; pp.title = "Pipette – Farbe vom Bildschirm"; pp.innerHTML = PIP_ICON; pp.addEventListener("click", () => pipette((c) => { pushRecent(c); edit((p) => set(p, path, c)) })); box.insertBefore(pp, pk.nextSibling) }
  // 13c: Meine Palette – Farbe aus der Palette schaltet einen Partikel-Verlauf ab (wie jede feste Farbe)
  { const pb = palBtn((c) => { edit((p) => set(p, path, c)); if (opts.gradient && opts.gradient.on()) opts.gradient.off(); if (opts.gradient) renderPanel() }); const after = $(".swatch.pip", box) || pk; box.insertBefore(pb, after.nextSibling) }
  const rec = (UIST.recent || []).filter((c) => !list.some(([v]) => String(v).toUpperCase() === c)).slice(0, 4)
  if (rec.length) { const sp = document.createElement("span"); sp.className = "swsep"; sp.title = "Zuletzt benutzt"; box.appendChild(sp)
    rec.forEach((c) => { const b = document.createElement("button"); b.className = "swatch sh rec"; b.style.setProperty("--c", c); b.title = "Zuletzt benutzt · " + c; b.dataset.v = c; b.addEventListener("click", () => { tick(8); edit((p) => set(p, path, c)) }); box.appendChild(b) }) }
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
  const V = S.wind.vortices, out = [sectionHead("WIRBELPUNKTE")]
  if (selVort >= V.length) selVort = V.length - 1
  requestAnimationFrame(drawVortices) // Auswahl hat sich evtl. geändert → Achsen-/Tiefen-Griff am gewählten Punkt zeigen
  const row = document.createElement("div"); row.className = "vbtns vb3"
  row.appendChild(button("+ Wirbel", () => addVortex("swirl")))
  row.appendChild(button("+ Kraft", () => addVortex("push")))
  row.appendChild(button("+ Strömung", () => addVortex("flow")))
  if (V.length >= 6) row.querySelectorAll("button").forEach((b) => (b.disabled = true))
  out.push(row)
  if (V.length > 1) {
    const all = button(`Alle ${V.length} entfernen`, () => {
      const n = S.wind.vortices.length; edit((p) => (p.wind.vortices = [])); selVort = -1; renderPanel(); tick(10)
      toast(`${n} Punkte entfernt`, () => undo(-1))
    })
    all.style.marginTop = "-6px"; out.push(all)
  }
  if (selVort >= 0) {
    const i = selVort, v = V[i], sw = v.type !== "push" && v.type !== "flow", fl = v.type === "flow"
    vfix(v)
    out.push(
      segCtl(`<span class="vdot" style="--vc:${vcol(i)}"></span>Punkt ${i + 1}`, null, [["swirl", ICN.vort.swirl, "Wirbel"], ["push", ICN.vort.push, "Kraftpunkt"], ["flow", ICN.vort.flow, "Strömung"]], false, { get: () => S.wind.vortices[i].type, pick: (t) => { edit((p) => (p.wind.vortices[i].type = t)); renderPanel() } }),
      slider({ label: sw ? "Drehung" : fl ? "Strömung" : "Kraft", path: `wind.vortices.${i}.s`, min: -1, max: 1, step: 0.05,
        fmt: (x) => (Math.abs(x) < 0.001 ? "0" : (sw ? (x > 0 ? "Links " : "Rechts ") : fl ? (x > 0 ? "Vor " : "Zurück ") : x > 0 ? "Drückt " : "Zieht ") + Math.round(Math.abs(x) * 100)) }),
      slider({ label: "Größe", path: `wind.vortices.${i}.r`, min: 0.2, max: 2.5, step: 0.05 }),
      slider({ label: "Länge", path: `wind.vortices.${i}.len`, min: 0.3, max: 4, step: 0.1, fmt: (x) => (x >= 4 ? "∞" : x.toFixed(1).replace(".", ",")) }),
      slider({ label: "Tiefe", path: `wind.vortices.${i}.z`, min: -2, max: 2, step: 0.05, fmt: (x) => (Math.abs(x) < 0.001 ? "Mitte" : (x > 0 ? "Vorn " : "Hinten ") + Math.abs(x).toFixed(2).replace(".", ",")) }),
      ...(vAxisName(v) === "zum Betrachter" ? [] : [button("Achse zurück zum Betrachter", () => { edit((p) => (p.wind.vortices[i].a = [0, 0, 1])); renderPanel() })]),
      button("Punkt entfernen", () => { edit((p) => p.wind.vortices.splice(i, 1)); selVort = -1; renderPanel(); toast("Punkt entfernt", () => undo(-1)) }),
    )
  }
  out.push(note(V.length ? "Raute = verschieben · Ring = Größe · Punkt am Pfeil = Achse kippen (Doppelklick kehrt um) · z = Tiefe (Doppelklick = Mitte). Wirkt auf Partikel, die der Wind ablöst." : "Wirbel drehen abgelöste Partikel um ihre Achse, Kraftpunkte drücken oder ziehen, Strömungen schieben entlang der Achse. Raumfest: Die Form dreht sich durch sie hindurch."))
  return out
}
function addVortex(type) {
  const n = S.wind.vortices.length; if (n >= 6) return
  edit((p) => p.wind.vortices.push({ type, x: +(1.5 + 0.25 * n).toFixed(2), y: +(0.6 - 0.45 * n).toFixed(2), z: 0, r: 0.7, s: 0.6, a: type === "flow" ? [0, 1, 0] : [0, 0, 1], len: 1.5 }))
  if (!S.wind.enabled) toast("Wirbelpunkte wirken nur bei eingeschaltetem <b>Wind</b>")
  selVort = n; renderPanel(); tick(8)
}
const vpool = []
// Kraftfelder im Raum: fehlende Felder alter Presets nachziehen (z = Mitte, Achse zum Betrachter, Länge unbegrenzt = wie bisher)
function vfix(v) { if (v.z === undefined) v.z = 0; if (!Array.isArray(v.a) || v.a.length !== 3) v.a = [0, 0, 1]; if (!(v.len > 0)) v.len = 4; return v }
function vAxisName(v) { const a = v.a || [0, 0, 1], m = Math.hypot(a[0], a[1]); return m < 0.03 ? (a[2] >= 0 ? "zum Betrachter" : "vom Betrachter weg") : "gekippt" }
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
    h.c.querySelector("span").textContent = `${i + 1} · ${v.type === "push" ? "Kraft" : v.type === "flow" ? "Strömung" : "Wirbel"}` + (Math.abs(zz) > 0.001 ? ` · z ${zz > 0 ? "+" : "−"}${Math.abs(zz).toFixed(2).replace(".", ",")}` : "")
    ;[h.c, h.r, h.a, h.z].forEach((el) => el.style.setProperty("--vc", vcol(i)))
  })
  for (let i = V.length; i < vpool.length; i++) if (vpool[i]) [vpool[i].c, vpool[i].r, vpool[i].a, vpool[i].z].forEach((el) => (el.style.display = "none"))
  svg.innerHTML = html
}
function makeVortexHandles(i, lay) {
  const c = document.createElement("div"); c.className = "vh c"; c.innerHTML = "<i></i><span></span>"; c.setAttribute("aria-label", `Wirbelpunkt ${i + 1} verschieben`)
  const r = document.createElement("div"); r.className = "vh r"; r.innerHTML = "<i></i>"; r.setAttribute("aria-label", `Wirbelpunkt ${i + 1} Größe`)
  const a = document.createElement("div"); a.className = "vh a"; a.innerHTML = "<i></i>"; a.title = "Achse kippen · Doppelklick kehrt um"; a.setAttribute("aria-label", `Wirbelpunkt ${i + 1} Achse`)
  const z = document.createElement("div"); z.className = "vh z"; z.innerHTML = "<i></i>"; z.title = "Tiefe: hoch = nach vorn, runter = nach hinten · Doppelklick = Mitte"; z.setAttribute("aria-label", `Wirbelpunkt ${i + 1} Tiefe`)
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
  a.addEventListener("dblclick", (e) => { e.stopPropagation(); edit((p) => { const v = p.wind.vortices[i]; if (!v) return; vfix(v); v.a = v.a.map((x) => -x || 0) }); tick(10); toast("Achse umgekehrt") })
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
    const b = document.createElement("button"); b.className = "shp sh"; b.dataset.v = k; b.title = SHAPES[k].label; b.setAttribute("aria-label", SHAPES[k].label)
    const sz = k === "dot" ? 0.36 : 1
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
  twist: ["Verdrehen", "Twist – dreht die Form um die Achse, oben gegen unten"],
  bend: ["Biegen", "Bend – biegt die Form entlang der Achse zum Bogen"],
  taper: ["Verjüngen", "Taper – ein Ende wird schmal, das andere breit"],
  wave: ["Welle", "Wave – Wellen laufen entlang der Achse"],
  noise: ["Rauschen", "Noise – weiche, unregelmäßige Beulen überall"],
}
const DEF_MAX = 6
function deformCtl() {
  const list = S.deform || [], out = []
  const add = document.createElement("div"); add.className = "dfadd"
  add.innerHTML = `<div class="label">Verformer hinzufügen${list.length ? ` <i>${list.length}/${DEF_MAX}</i>` : ""}</div><div class="dfbtns">${Object.entries(DEF_T).map(([k, [n, t]]) => `<button class="sh fr" data-t="${k}" title="${t}"${list.length >= DEF_MAX || isLocked() ? " disabled" : ""}>${ICN.def[k]}<span>${n}</span></button>`).join("")}</div>`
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
      slider({ label: "Stärke", path: P0 + "amt", min: d.type === "wave" || d.type === "noise" ? 0 : -1, max: 1, step: 0.01, unit: "%" }),
      d.type !== "noise" ? segCtl("Achse", P0 + "axis", [["x", "X", "entlang X"], ["y", "Y", "entlang Y"], ["z", "Z", "entlang Z (Tiefe)"]], true) : null,
      d.type === "wave" || d.type === "noise" ? slider({ label: d.type === "wave" ? "Wellen" : "Körnung", path: P0 + "freq", min: 0.5, max: 6, step: 0.1 }) : null,
      slider({ label: d.type === "wave" || d.type === "noise" ? "Tempo" : "Pendeln", path: P0 + "speed", min: 0, max: 3, step: 0.05, fmt: (v) => (v < 0.01 ? "Steht" : v.toFixed(2).replace(".", ",")) }),
    ]
    const sum = () => { const x = S.deform[k]; return x ? `${x.on === false ? "aus · " : ""}${Math.round(Math.abs(x.amt) * 100)} %${x.type !== "noise" ? " · " + x.axis.toUpperCase() : ""}${x.speed > 0.01 ? " · bewegt" : ""}` : "" }
    const f = fold("df" + d.id, n.toUpperCase(), [], sum, items, { changed: () => false, reset: () => edit((p) => { const x = p.deform[k]; if (x) { x.amt = 0.4; x.speed = 0; x.freq = 2 } }) })
    if (d.on === false) f.classList.add("dfoff")
    // Kopf-Knöpfe: an/aus · hoch · runter · entfernen
    const tools = document.createElement("span"); tools.className = "dftools"
    tools.innerHTML = `<button class="sh" data-a="on" title="${d.on === false ? "Einschalten" : "Ausschalten"}">${d.on === false ? EYE_OFF : EYE_ON}</button><button class="sh" data-a="up" title="Früher anwenden"${k === 0 ? " disabled" : ""}>↑</button><button class="sh" data-a="dn" title="Später anwenden"${k === list.length - 1 ? " disabled" : ""}>↓</button><button class="sh" data-a="del" title="Entfernen">×</button>`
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
  if (list.length) out.push(note("Die Verformer wirken der Reihe nach, von oben nach unten. Farben, Gemaltes und Stempel bleiben an der Form kleben. Fläche und Hülle verformen sich (noch) nicht mit."))
  return out
}
function fold(id, title, paths, sum, items, opt = {}) {
  const key = (mod || "x") + "." + id
  const el = document.createElement("div"); el.className = "fold"
  el.innerHTML = `<button class="fhead" aria-expanded="false" title="Antippen = auf/zu · lang drücken = Abschnitt zurücksetzen"><span class="ft">${title}</span><span class="fsum"></span><i class="fdot"></i><span class="chev"></span></button><div class="fbody"></div>`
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
    renderPanel(); toast(`<b>${title.charAt(0) + title.slice(1).toLowerCase()}</b> zurückgesetzt`, () => undo(-1))
  }, 650) })
  ;["pointerup", "pointerleave", "pointercancel"].forEach((t) => head.addEventListener(t, () => clearTimeout(lp)))
  head.addEventListener("click", () => { if (longDone) { longDone = false; return } tick(6); setOpen(!el.classList.contains("open"), true) })
  el._sync = () => { list.forEach((c) => c._sync && c._sync()); $(".fsum", el).textContent = sum ? sum() : ""; el.classList.toggle("chg", isChg()) }
  el._sync()
  return el
}
function sectionHead(t) { const el = document.createElement("div"); el.className = "shead px"; el.textContent = t; return el }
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
const frameIcon = (k) => `<svg class="fic" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-label="${{ square: "Quadrat", circle: "Kreis", hexagon: "Sechseck", diamond: "Raute" }[k]}">${FRAME_IC[k]}</svg>`
const NAMES = { sphere: "KUGEL", cube: "WÜRFEL", torus: "TORUS" }
// 25a: Wachstum – Startpunkte setzen (Tippen auf die Form), zufällig verteilen
// 26b: Neuronen-Gewitter + Licht – gemeinsamer Abschnitt für Geflecht und Netz
function growImpFold() {
  const G = S.grow, I = G.imp || {}
  return fold("gimp", "IMPULSE", ["grow.imp", "grow.light"], () => (I.on ? `Gewitter · ${pc(I.freq ?? 0.5)}` : "aus") + (G.light === false ? " · ohne Licht" : ""), [
    toggle("Neuronen-Gewitter", "grow.imp.on", () => renderPanel()),
    ...(I.on ? [
      slider({ label: "Häufigkeit", path: "grow.imp.freq", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: "Tempo", path: "grow.imp.speed", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: "Helligkeit", path: "grow.imp.bright", min: 0.1, max: 1.5, step: 0.05, unit: "%" }),
      slider({ label: "Aufglimmen", path: "grow.imp.flick", min: 0, max: 1, step: 0.05, unit: "%" }),
      colorCtl("Farbe", "grow.imp.color", { auto: true, colors: ["#ECE6DB", "signal", "#5FD4FF", "#3E9B5C", "#F2C230"] }),
    ] : []),
    toggle("Licht auf den Strängen", "grow.light"),
    note("Lichtwellen laufen von den Startpunkten durch die Stränge, nicht jeder Ast feuert jede Welle. Aufglimmen = einzelne Verbindungen leuchten zufällig kurz auf. Im Video läuft es, im Standbild steht der Moment. Licht: die Stränge bekommen eine Schattenseite, wenn das Licht-Modul an ist."),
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
    if (S.grow.seeds.length >= 12) return toast("Höchstens 12 Startpunkte")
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
  quelle: { title: "QUELLE", sub: "Woraus die Wolke entsteht", keys: ["source", "form.fill", "form.extrusion", "form.relief", "form.edge", "form.back"],
    build: () => {
      const isText = S.source.type === "text", isFlat = S.source.type === "flat", isSvg = S.source.type === "svg" || isText || isFlat
      const out = [segCtl("", null, [["sphere", SHAPE_ICONS.sphere, "Kugel"], ["cube", SHAPE_ICONS.cube, "Würfel"], ["torus", SHAPE_ICONS.torus, "Torus"], ["flat", SHAPE_ICONS.flat, "Flache Form"], ["text", SHAPE_ICONS.text, "Text"], ["svg", SHAPE_ICONS.svg, "SVG"]], true, { get: srcVal, pick: pickSource })]
      if (isFlat) out.push(...flatSourceCtls(), note("Flache Form: weich und farbig über Darstellung → Fläche, frei verschieben mit Anordnen. Extrusion macht daraus ein Prisma."))
      else if (isText) out.push(...textSourceCtls())
      else if (!isFlat) out.push(button(isSvg ? "SVG tauschen" : "SVG laden", () => $("#fileIn").click(), "primary", true))
      out.push(segCtl("Füllung", "form.fill", [["shell", ICN.fill.shell, "Hülle"], ["volume", ICN.fill.volume, "Volumen"]]))
      const deep = []
      if (isSvg && !isText && !isFlat) deep.push(segCtl("Form ist", "source.mode", [["all", ICN.formIs.all, "Alles"], ["nowhite", ICN.formIs.nowhite, "Ohne Weiß"], ["invert", ICN.formIs.invert, "Umkehren"]], true))
      if (isSvg) deep.push(slider({ label: "Extrusion", path: "form.extrusion", min: 0, max: 1.5, step: 0.05 }), slider({ label: "Hell → Tiefe", path: "form.relief", min: 0, max: 1.5, step: 0.05 }))
      else deep.push(note("Extrusion und Hell → Tiefe wirken bei SVG- und Text-Quellen."))
      out.push(fold("tiefe", "TIEFE", ["form.extrusion", "form.relief"], () => (isSvg ? `Extrusion ${pc(S.form.extrusion)} · Hell→Tiefe ${pc(S.form.relief)}` : "nur bei SVG/Text"), deep))
      // 15a: Lesbarkeit eigener SVGs/Texte – Kontur schärfen, weniger von hinten durchscheinen lassen
      const svgForm = isSvg || (S.forms || []).some((f) => f.source && ["svg", "text", "flat"].includes(f.source.type))
      out.push(fold("lesbar", "LESBARKEIT", ["form.edge", "form.back"], () => (svgForm ? `Kontur ${pc(S.form.edge ?? 0)} · Rückseite ${pc(S.form.back ?? 0.2)}` : "nur bei SVG/Text"), svgForm ? [
        slider({ label: "Kontur betonen", path: "form.edge", min: 0, max: 1, step: 0.05, unit: "%" }),
        ...(S.form.fill === "volume" ? [] : [slider({ label: "Rückseite", path: "form.back", min: 0, max: 0.4, step: 0.02, unit: "%" })]),
        note(S.form.fill === "volume" ? "Kontur betonen zieht Partikel aus dem Inneren auf eine scharfe Umrisslinie vorn." : "Kontur betonen legt mehr Partikel auf die Kante, ein Teil sitzt genau auf der Vorderkante. Weniger Rückseite = die Front liest sich klarer."),
      ] : [note("Wirkt bei SVG- und Text-Quellen.")]))
      return out
    } },
  darst: { title: "DARSTELLUNG", sub: "Wie die Punkte aussehen", keys: ["form.color", "form.pointSize", "form.depth", "form.core", "form.fog", "form.particle", "form.face", "form.dust", "form.dustR"],
    build: () => [
      colorCtl("Partikelfarbe", "form.color", { auto: true, gradient: { on: () => S.form.grad.on, toggle: toggleGrad, off: () => edit((p) => (p.form.grad.on = false)) }, colors: ["#1A1816", "#ECE6DB", "#E8461E", "#2F7BD8"] }),
      ...(S.form.grad.on ? gradPartCtls() : []),
      slider({ label: "Partikelgröße", path: "form.pointSize", min: 0.4, max: 2.5, step: 0.05 }),
      fold("dichteRef", "DICHTE", ["budget"], () => ({ normal: "Normal", fein: "Fein", max: "Sehr fein" }[S.budget] || "Normal") + " · auf der Bühne", [ // 27a: Dichte gilt für alle Ebenen → Bühne
        note("Die Dichte teilt ein Partikelbudget auf alle Ebenen auf – darum steht sie auf der <b>Bühne</b>."),
        button("Zur Bühne", () => { mod = "hgrund"; renderPanel(true) }),
      ]),
      shapePicker(),
      ...(["kugel", "plate"].includes(S.form.particle.shape) ? [note(S.form.particle.shape === "kugel" ? "Kugel wirkt ab mittlerer Partikelgröße – jeder Punkt hat Licht- und Schattenseite." : "Plättchen liegen flach auf der Oberfläche und sind leicht verkippt: beim Drehen funkeln immer andere auf – mehr Glitzer = mehr Verkippung, härteres Aufblitzen.")] : []),
      ...(S.form.particle.shape === "plate" ? [slider({ label: "Glitzer", path: "form.particle.glitter", min: 0, max: 1, step: 0.05, unit: "%" })] : []),
      slider({ label: "Staubhof", path: "form.dust", min: 0, max: 1, step: 0.05, unit: "%" }),
      ...((S.form.dust || 0) > 0 ? [slider({ label: "Weite", path: "form.dustR", min: 0, max: 1, step: 0.05, unit: "%" })] : []),
      ...(S.form.particle.shape === "custom" ? [button(S.form.particle.svg ? "Andere Form laden" : "Eigene Form laden (SVG)", () => $("#shapeIn").click(), "ghost"), note(S.form.particle.svg ? `Form: <b>${escX(S.form.particle.name || "eigene")}</b>` + (customPrep && customPrep.nodes > 400 ? " – sehr detailreich, das SVG wird groß" : "") : "Ein einfaches SVG (Icon, Zeichen) – wird zur Partikelform.")] : []),
      fold("pform", "PARTIKELFORM", ["form.particle.spin", "form.particle.follow", "form.particle.align"], () => `${{ random: "Zufall", wind: "Wind", x: "Achse X", y: "Achse Y", z: "Achse Z" }[pAlign(S.form.particle)]} · Streuung ${pc(S.form.particle.spin)}`, [
        segCtl("Ausrichtung", null, [["random", ICN.align.random, "Zufall – jede Form anders gedreht"], ["wind", ICN.align.wind, "Wind – folgt der Bewegung"], ["x", ICN.align.x, "Achse X – liegt quer am Objekt, dreht mit"], ["y", ICN.align.y, "Achse Y – steht hoch am Objekt, dreht mit"], ["z", ICN.align.z, "Achse Z – zeigt in die Tiefe, wirkt erst, wenn das Objekt gedreht ist"]], true,
          { get: () => pAlign(S.form.particle), pick: (v) => { edit((p) => { p.form.particle.align = v; p.form.particle.follow = v === "wind" }); renderPanel() } }),
        slider({ label: pAlign(S.form.particle) === "random" ? "Drehung gleich ↔ zufällig" : "Streuung", path: "form.particle.spin", min: 0, max: 1, step: 0.05, unit: "%" }),
        ...(pAlign(S.form.particle) === "z" ? [note("Z zeigt in die Tiefe: von vorn gesehen kurz, beim Drehen streckt es sich.")] : []),
      ]),
      faceFold(),
      wireFold(), // 27b
      fold("vol", "VOLUMEN", ["form.depth", "form.core", "form.fog"], () => `Tiefe ${pc(S.form.depth)} · ${Math.abs(S.form.core) < 0.001 ? "Kern/Rand 0" : (S.form.core > 0 ? "Kern " : "Rand ") + pc(Math.abs(S.form.core))} · Nebel ${pc(S.form.fog)}`, [
        slider({ label: "Tiefe", path: "form.depth", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Kern ↔ Rand", path: "form.core", min: -1, max: 1, step: 0.05, parse: (n) => Math.round(n / 5) * 0.05, fmt: (v) => (Math.abs(v) < 0.001 ? "0" : (v > 0 ? "Kern " : "Rand ") + Math.round(Math.abs(v) * 100)) }),
        slider({ label: "Tiefennebel", path: "form.fog", min: 0, max: 1, step: 0.05, unit: "%" }),
        note("Tiefe: hinten kleiner und blasser. Kern ↔ Rand: rechts leuchtet das Innere, links der Rand – wirkt bei SVG immer, bei Grundformen mit Füllung „Volumen“. Nebel zieht hinten zur Grundfarbe."),
      ]),
      note("Auto-Farbe folgt Hell/Dunkel bzw. dem gesetzten Hintergrund."),
    ] },
  wuchs: { title: "WACHSTUM", sub: "Tentakel, Geflecht, Blitze aus Startpunkten", keys: ["grow"],
    build: () => {
      const G = S.grow, n = G.seeds.length, out = []
      if (!G.on) out.push(note("Wachstum ist aus – Schalter oben rechts. Beim Einschalten ohne Startpunkte werden fünf zufällig gesetzt."))
      const row = document.createElement("div"); row.className = "growBtns"
      row.append(button(growPick ? "Fertig" : "+ Punkte", () => setGrowPick(!growPick), growPick ? "primary" : "ghost"), button("Zufällig", () => growRandom(Math.max(3, n || 5)), "ghost"), button("Löschen", () => { edit((p) => (p.grow.seeds = [])); setGrowPick(true); renderPanel(); toast("Startpunkte gelöscht – tippe auf die Form für neue") }, "ghost"))
      out.push(row)
      out.push(note(growPick ? "Tippe auf die Form – jeder Tipp setzt einen Startpunkt (höchstens 12). Drehen geht erst wieder nach „Fertig“." : `${n ? n + " Startpunkt" + (n > 1 ? "e" : "") : "Noch keine Startpunkte"} · ${G.kind === "bolt" ? "Von hier schlagen die Blitze aus." : G.kind === "vein" ? "Von hier wächst das Geflecht durch die Form." : "Die Äste wachsen von der Oberfläche in alle Richtungen."}`))
      const bolt = G.kind === "bolt"
      out.splice(0, 0, segCtl("Art", null, [...(G.kind === "tentacle" ? [["tentacle", GROW_ICN().tentacle, "Tentakel (alt) – wird nach der Beta neu gebaut"]] : []), ["vein", GROW_ICN().vein, "Geflecht – füllt die Form (wie Growing Letters)"], ["net", GROW_ICN().net, "Netz – geschlossene Maschen, Knoten wie Neuronen"], ["bolt", GROW_ICN().bolt, "Blitz – zackig, flackert"]], true, /* 26a3: Tentakel bis nach der Beta ausgeblendet */ { get: () => G.kind || "tentacle", pick: (v) => edit((p) => { p.grow.kind = v; if (v === "bolt" && p.grow.mode === "reveal") p.grow.mode = "loop"; if (v === "vein" && p.grow.mode === "loop") p.grow.mode = "reveal" }) }))
      if (G.kind === "net") { // 26e
        out.push(segCtl("Ablauf", "grow.mode", [["reveal", GROW_ICN().reveal, "Wächst einmal"], ["loop", GROW_ICN().loop, "Wächst und zieht sich zurück"], ["static", GROW_ICN().static, "Steht ausgewachsen"]], true))
        out.push(slider({ label: "Dichte", path: "grow.nDens", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Maschen", path: "grow.nMesh", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Knoten", path: "grow.nWeb", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Dicke", path: "grow.thick", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(toggle("Nur Netz (Partikel aus)", "grow.hidePts"))
        out.push(growImpFold()) // 26b
        out.push(fold("gform", "FARBE & BEWEGUNG", ["grow.sway", "grow.speed", "grow.color", "grow.opacity"], () => `Tempo ${pc(G.speed)} · Wabern ${pc(G.sway)}`, [
          slider({ label: "Tempo", path: "grow.speed", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Wabern", path: "grow.sway", min: 0, max: 1, step: 0.05, unit: "%" }),
          colorCtl("Farbe", "grow.color", { auto: true, colors: ["signal", "#ECE6DB", "#1A1816", "#2F7BD8", "#F2C230"] }),
          slider({ label: "Deckkraft", path: "grow.opacity", min: 0.1, max: 1, step: 0.05, unit: "%" }),
        ]))
        out.push(note("Knoten verteilen sich gleichmäßig in der Form und verbinden sich zu Maschen. Dichte = wie viele Knoten, Maschen = luftig ↔ dicht vernetzt, Knoten = wie stark die Stränge an den Knoten zusammenwachsen. Von den Startpunkten aus wächst das Netz."))
        out.push(button("▶ Wachsen abspielen", () => ALL.growReplay(), "ghost"))
        return out
      }
      if (G.kind === "vein") {
        out.push(segCtl("Ablauf", "grow.mode", [["reveal", GROW_ICN().reveal, "Wächst einmal"], ["loop", GROW_ICN().loop, "Wächst und zieht sich zurück"], ["static", GROW_ICN().static, "Steht ausgewachsen"]], true))
        out.push(slider({ label: "Dichte", path: "grow.vDens", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Feinheit", path: "grow.vFine", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Reichweite", path: "grow.vReach", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Überstand", path: "grow.vSpill", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Dicke", path: "grow.thick", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(toggle("Nur Geflecht (Partikel aus)", "grow.hidePts"))
        out.push(growImpFold()) // 26b
        { const st = engine && engine.growStat; if (st && st.capped) out.push(note("Rechengrenze erreicht – mehr Dichte oder Feinheit ändert gerade kaum etwas. Feinheit oder Dichte etwas runter, dann reagieren die Regler wieder.")) } // 26a2
        out.push(fold("gform", "FARBE & BEWEGUNG", ["grow.sway", "grow.speed", "grow.color", "grow.opacity"], () => `Tempo ${pc(G.speed)} · Wabern ${pc(G.sway)}`, [
          slider({ label: "Tempo", path: "grow.speed", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Wabern", path: "grow.sway", min: 0, max: 1, step: 0.05, unit: "%" }),
          colorCtl("Farbe", "grow.color", { auto: true, colors: ["signal", "#ECE6DB", "#1A1816", "#2F7BD8", "#F2C230"] }),
          slider({ label: "Deckkraft", path: "grow.opacity", min: 0.1, max: 1, step: 0.05, unit: "%" }),
        ]))
        out.push(note("Startpunkte sind die Wurzeln – 1 bis 3 wirken am schönsten, gern unten an der Form. Das Geflecht wächst durch die ganze Form; Reichweite groß = lange, gerade Adern, klein = kleinteilig. Überstand lässt es über den Rand ausfransen."))
        out.push(button("▶ Wachsen abspielen", () => ALL.growReplay(), "ghost"))
        return out
      }
      if (bolt) {
        out.push(segCtl("Ablauf", null, [["loop", GROW_ICN().storm, "Gewitter – schlägt immer wieder neu ein"], ["static", GROW_ICN().static, "Steht – ein Blitz, eingefroren"]], true, { get: () => (G.mode === "static" ? "static" : "loop"), pick: (v) => edit((p) => (p.grow.mode = v)) }))
        out.push(segCtl("Ziel", "grow.target", [["out", ic('<circle cx="8" cy="8" r="2.2"/><path d="M8 5.8V1.5M10 6.5l3-3M10.2 8h4.3M6 6.5l-3-3"/>'), "Nach außen – vom Punkt in den Raum"], ["inside", ic('<circle cx="8" cy="8" r="6"/><path d="M4.5 6.5l2 1.2-1 1.8 2.4.6 1-2 2.6 1.4"/>'), "In die Form – kriecht über die Form wie in einer Plasmakugel"], ["link", ic('<circle cx="3.5" cy="11.5" r="1.6"/><circle cx="12.5" cy="4.5" r="1.6"/><path d="M5 10.2l2-2.4 1.6 1.2 2.6-3.6"/>'), "Punkt zu Punkt – von Startpunkt zu Startpunkt (ab 2 Punkten)"]] /* 26d: Icons statt Wörter (passten nicht) */, true))
        out.push(slider({ label: "Länge", path: "grow.length", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Zacken", path: "grow.jag", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Verzweigung", path: "grow.branch", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(slider({ label: "Blitze je Punkt", path: "grow.strands", min: 1, max: 8, step: 1, fmt: (v) => String(Math.round(v)) }))
        out.push(slider({ label: "Dicke", path: "grow.thick", min: 0, max: 1, step: 0.05, unit: "%" }))
        if (G.mode === "static") out.push(button("Neuer Blitz", () => edit((p) => (p.grow.boltSeed = (p.grow.boltSeed || 0) + 1)), "ghost"))
        else out.push(slider({ label: "Häufigkeit", path: "grow.freq", min: 0, max: 1, step: 0.05, unit: "%" }))
        out.push(colorCtl("Farbe", "grow.color", { auto: true, colors: ["signal", "#ECE6DB", "#BFE3FF", "#2F7BD8", "#F2C230"] }))
        out.push(note("Am stärksten mit Glow an. Jeder Schlag hat eine neue Form; im Standbild steht der letzte Blitz."))
        return out
      }
      out.push(segCtl("Ablauf", "grow.mode", [["reveal", GROW_ICN().reveal, "Wächst einmal"], ["loop", GROW_ICN().loop, "Wächst und zieht sich zurück"], ["static", GROW_ICN().static, "Steht ausgewachsen"]], true))
      out.push(slider({ label: "Länge", path: "grow.length", min: 0, max: 1, step: 0.05, unit: "%" }))
      out.push(slider({ label: "Verzweigung", path: "grow.branch", min: 0, max: 1, step: 0.05, unit: "%" }))
      out.push(slider({ label: "Stränge je Punkt", path: "grow.strands", min: 1, max: 8, step: 1, fmt: (v) => String(Math.round(v)) }))
      out.push(slider({ label: "Dicke", path: "grow.thick", min: 0, max: 1, step: 0.05, unit: "%" }))
      out.push(fold("gform", "FORM & BEWEGUNG", ["grow.curl", "grow.sway", "grow.speed", "grow.color", "grow.opacity"], () => `Krümmung ${pc(G.curl)} · Wabern ${pc(G.sway)}`, [
        slider({ label: "Krümmung", path: "grow.curl", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Wabern", path: "grow.sway", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Tempo", path: "grow.speed", min: 0, max: 1, step: 0.05, unit: "%" }),
        colorCtl("Farbe", "grow.color", { auto: true, colors: ["signal", "#ECE6DB", "#1A1816", "#2F7BD8", "#F2C230"] }),
        slider({ label: "Deckkraft", path: "grow.opacity", min: 0.1, max: 1, step: 0.05, unit: "%" }),
        note("Auto = Farbe der Partikel. Mit Glow an leuchten die Äste mit."),
      ]))
      out.push(button("▶ Wachsen abspielen", () => ALL.growReplay(), "ghost"))
      return out
    } },
  licht: { title: "LICHT", sub: "Raumfest · gilt für alle Ebenen", keys: ["light"],
    build: () => {
      const out = []
      
      out.push(lightBall())
      out.push(slider({ label: "Schatten", path: "light.depth", min: 0, max: 1, step: 0.05, unit: "%" }))
      out.push(slider({ label: "Härte", path: "light.hard", min: 0, max: 1, step: 0.05, unit: "%" }))
      const lfx = [
        colorCtl("Lichtfarbe", "light.color", { auto: true, colors: ["#FFE2B0", "#9FD2FF", "#E8461E", "signal"] }),
        toggle("Gegenlicht", "light.back"),
        note("Auto = keine Tönung, nur hell und dunkel. Mit Farbe färbt sich die Lichtseite. Gegenlicht kommt von hinten – vorne bleibt wenig, die Kanten leuchten."),
      ]
      if (mod === "licht") out.push(fold("lfarbe", "FARBE & RICHTUNG", ["light.color", "light.back"], () => (S.light.color === "auto" ? "neutral" : "getönt") + (S.light.back ? " · Gegenlicht" : ""), lfx)); else out.push(...lfx) // 27a: in der Bühne keine Klappe in der Klappe
      out.push(note(toFlat(S).glowMode === "light" ? "Dunkler Grund → die Schattenseite versinkt im Dunkel." : "Heller Grund → wie mit Bleistift schattiert: die Schattenseite bleibt satt, die Lichtseite hellt sich zum Papier auf."))
      out.push(note("Das Licht steht im Raum: Drehst du das Objekt, wandert die Schattenseite über die Form."))
      return out
    } },
  glow: { title: "GLOW", sub: "Leuchten auf Dunkel · Hof auf Hell", keys: ["glow"],
    build: () => {
      const out = []
      if (!S.glow.enabled) out.push(note("Glow ist aus – Schalter oben rechts. Auf dunklem Grund leuchtet er, auf hellem wird er ein weicher Hof."))
      // 14e: Leuchten auf hellem Grund – vier Varianten (gilt auch für den Funkenhof)
      const lightCtl = () => {
        const dark = toFlat(S).glowMode === "light"
        const el = segCtl("Auf hellem Grund", "glow.light", [["auto", ICN.gblend.auto, "Auto – weicher Hof in der Glow-Farbe"], ["glut", ICN.glight.glut, "Glut-Kern – dunkler, satter Kern mit farbigem Hof"], ["russ", ICN.glight.russ, "Ruß – dunkle Funken und Schein, farbiger Rand"], ["rauch", ICN.glight.rauch, "Rauch – der Grund dunkelt hinter Glow und Funken ab"]], true)
        if (dark) el.style.opacity = ".45"
        return [el, ...(dark ? [note("Gilt nur auf hellem Grund – hier auf Dunkel leuchtet der Glow.")] : S.glow.light && S.glow.light !== "auto" ? [note("Liegt unter der Form und ersetzt die Überblendung. Auto-Farbe nimmt hier die Signalfarbe.")] : [])]
      }
      if (!S.glow.enabled && S.wind.enabled && (S.wind.spark || 0) > 0) out.push(...lightCtl())
      if (S.glow.enabled) out.push(
        slider({ label: "Außen", path: "glow.outer", min: 0, max: 1, step: 0.05, unit: "%" }),
        toggle("Farbe wie Partikel", "glow.like", () => renderPanel()),
        ...(S.glow.like ? [note("Der Glow nimmt die Farben der Partikel – mit Verlauf leuchtet jede Stelle in ihrer eigenen Farbe.")] : [colorCtl("Farbe", "glow.color", { auto: true, colors: ["signal", "#ECE6DB", "#1A1816", "#2F7BD8", "#F2C230"] })]),
        slider({ label: "Radius", path: "glow.radius", min: 0, max: 1, step: 0.05, unit: "%" }),
        ...lightCtl(),
        fold("beam", "STRAHLEN", ["glow.beam"], () => (S.glow.beam && S.glow.beam.on ? `${beamKind() === "glint" ? "Funkeln" : S.glow.beam.both ? "Streifen" : "Strahl"} · ${beamKind() === "glint" ? "Größe" : "Länge"} ${pc(S.glow.beam.length)}` : "aus"), [
          toggle("Lichtstrahlen", "glow.beam.on", () => renderPanel()),
          ...(S.glow.beam && S.glow.beam.on ? [
            segCtl("Art", null, [["one", "Strahl", "Strahl – zieht in eine Richtung"], ["both", "Streifen", "Streifen – nach beiden Seiten, wie eine anamorphe Linse"], ["glint", "Funkeln", "Funkeln – kurze, harte Sterne auf einzelnen Partikeln, die gerade aufblitzen (Discokugel)"]], true, { get: beamKind, pick: (v) => edit((p) => { p.glow.beam.kind = v; p.glow.beam.both = v === "both" }), })
            , ...(beamKind() === "glint" ? [
              slider({ label: "Größe", path: "glow.beam.length", min: 0, max: 1, step: 0.05, unit: "%" }),
              slider({ label: "Stärke", path: "glow.beam.amount", min: 0, max: 1, step: 0.05, unit: "%" }),
              slider({ label: "Menge", path: "glow.beam.glints", min: 0, max: 1, step: 0.05, unit: "%" }),
              segCtl("Zacken", "glow.beam.arms", [[4, "4"], [6, "6"], [8, "8"]], true),
              // 26c: Farbe der Sterne – Glow · Partikel · eigene; der Kern bleibt hell
              segCtl("Farbe", null, [["glow", "Glow"], ["particle", "Partikel"], ["own", "Eigene"]], true, { get: () => { const m = (S.glow.beam && S.glow.beam.gcol) || "glow"; return ["glow", "particle"].includes(m) ? m : "own" }, pick: (v) => { setP("glow.beam.gcol", v === "own" ? "#5FD4FF" : v); renderPanel() } }),
              ...(!["glow", "particle", undefined].includes(S.glow.beam && S.glow.beam.gcol) ? [colorCtl("", "glow.beam.gcol", { colors: ["signal", "#5FD4FF", "#F2C230", "#3E9B5C", "#8E5BD6", "#ECE6DB"] })] : []),
              slider({ label: "Drehung", path: "glow.beam.rot", min: 0, max: 90, step: 5, unit: "°" }),
              note(["plate", "kugel"].includes(S.form.particle.shape) ? (S.light.enabled ? "Es funkeln genau die Partikel, die gerade im Licht aufblitzen – Objekt drehen oder Licht-Kugel verschieben." : "Mit Licht an funkeln genau die Partikel, die gerade aufblitzen.") : "Am schönsten mit Plättchen oder Kugel und Licht. Bei anderen Formen glimmen einzelne Partikel zufällig auf."),
            ] : [
            slider({ label: "Länge", path: "glow.beam.length", min: 0, max: 1, step: 0.05, unit: "%" }),
            slider({ label: "Stärke", path: "glow.beam.amount", min: 0, max: 1, step: 0.05, unit: "%" }),
            toggle("Folgt dem Licht", "glow.beam.follow", () => renderPanel()),
            ...(S.glow.beam.follow !== false && S.light.enabled ? [note("Die Strahlen laufen von der Lichtquelle weg – Licht-Kugel verschieben, Strahlen drehen mit. Bei frontalem Licht gilt die Richtung unten.")] : []),
            ...(S.glow.beam.follow === false || !S.light.enabled ? [slider({ label: "Richtung", path: "glow.beam.angle", min: 0, max: 360, step: 5, unit: "°" })] : [])]),
          ] : [note("Der Schein wird in eine Richtung gezogen – wie Lichtstrahlen durch Dunst. Wirkt im Glow, also auch in PNG und Video.")]),
        ]),
        fold("fein", "FEINHEITEN", ["glow.inner", "glow.curve", "glow.blend"], () => `Innen ${pc(S.glow.inner)} · ${{ classic: "klassisch", capped: "gedeckelt", haze: "Hof" }[S.glow.curve] || ""} · ${{ auto: "Auto", add: "Additiv", screen: "Screen", normal: "Normal" }[S.glow.blend] || ""}`, [
          slider({ label: "Innen (Dichte leuchtet)", path: "glow.inner", min: 0, max: 1, step: 0.05, unit: "%" }),
          segCtl("Kurve", "glow.curve", [["classic", ICN.curve.classic, "Klassisch"], ["capped", ICN.curve.capped, "Gedeckelt"], ["haze", ICN.curve.haze, "Hof"]], true),
          segCtl("Überblendung", "glow.blend", [["auto", ICN.gblend.auto, "Auto"], ["add", ICN.gblend.add, "Additiv"], ["screen", ICN.gblend.screen, "Screen"], ["normal", ICN.gblend.normal, "Normal"]], true),
        ]),
      )
      if (S.glow.enabled && S.fur.enabled) out.push(note("Lichtpuls und Lichtfarbe des Fells findest du jetzt im <b>Fell-Panel</b> → Fell-Licht."))
      if (S.glow.enabled) out.push(note((toFlat(S).glowMode === "light" ? "Dunkler Grund → der Glow leuchtet." : "Heller Grund → der Glow wird ein weicher Hof in der Farbe, wie verlaufene Tusche.") + (S.fur.enabled ? "" : " Fell-Licht (Puls, Lichtfarbe) steht im Fell-Panel.")))
      return out
    } },
  fell: { title: "FELL", sub: "Haare wachsen aus den Partikeln", keys: ["fur"],
    build: () => {
      const on = S.fur.enabled, out = []
      if (!on) { out.push(note("Fell, Gras oder Haar wachsen aus den Partikeln. Beim Drehen federn sie nach, Wischen bürstet sie, starker Wind reißt einzelne ab.")); return out }
      if (S.paint && S.paint.furOnly) out.push(note("Das Fell wächst nur dort, wo du es hinmalst – <b>Malen → Fell → Länge</b>. Dort lässt sich „Fell nur wo gemalt“ auch wieder ausschalten."))
      const gl = (v) => (Math.abs(v) < 0.001 ? "beidseitig" : v > 0.999 ? "nach außen" : v < -0.999 ? "nach innen" : (v > 0 ? "außen " : "innen ") + Math.round(((Math.abs(v) + 1) / 2) * 100) + " %")
      out.push(
        segCtl("Wuchs", "fur.mode", [["fur", ICN.grow.fur, "Fell"], ["grass", ICN.grow.grass, "Gras"], ["hair", ICN.grow.hair, "Haar"]], false, { get: () => S.fur.mode, pick: (v) => { setP("fur.mode", v); renderPanel() } }),
        slider({ label: "Länge", path: "fur.length", min: 0.05, max: 2, step: 0.05 }),
        slider({ label: "Anteil mit Haar", path: "fur.share", min: 0, max: 1, step: 0.05, unit: "%" }),
        fold("wuchs", "WUCHS", ["fur.grow", "fur.stiffness", "fur.points"], () => (S.fur.mode === "fur" ? gl(S.fur.grow) + " · " : "") + `steif ${pc(S.fur.stiffness)}${S.fur.points ? "" : " · ohne Punkte"}`, [
          ...(S.fur.mode === "fur" ? [slider({ label: "Wuchsrichtung", path: "fur.grow", min: -1, max: 1, step: 0.05, typed: false, fmt: gl })] : []),
          slider({ label: "Steifigkeit", path: "fur.stiffness", min: 0, max: 1, step: 0.05, unit: "%" }),
          toggle("Punkte zeigen", "fur.points"),
        ]),
        fold("laengen", "LÄNGEN", ["fur.variance", "fur.outliers", "fur.tufts"], () => `Varianz ${pc(S.fur.variance)} · Büschel ${pc(S.fur.tufts)}`, [
          slider({ label: "Varianz", path: "fur.variance", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Ausreißer", path: "fur.outliers", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Büschel", path: "fur.tufts", min: 0, max: 1, step: 0.05, unit: "%" }),
        ]),
        fold("strich", "STRICH & BEWEGUNG", ["fur.wave", "fur.waber", "fur.thickness", "fur.taper"], () => `Dicke ${(+S.fur.thickness).toFixed(1).replace(".", ",")} · Wabern ${pc(S.fur.waber)}`, [
          slider({ label: "Welligkeit", path: "fur.wave", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Wabern", path: "fur.waber", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Dicke", path: "fur.thickness", min: 0.2, max: 6, step: 0.1 }),
          slider({ label: "Verjüngung gleich ↔ spitz", path: "fur.taper", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Windfang", path: "fur.catch", min: 0, max: 1, step: 0.05, unit: "%" }),
        ]),
        // 17c: Fell-Licht wohnt jetzt hier (Puls + eigene Lichtfarbe); Glow selbst bleibt global
        fold("furlight", "FELL-LICHT", ["fur.light", "glow.furGrad", "glow.pulse", "glow.reach", "glow.pulseSpeed", "glow.pulseLength", "glow.pulseCount", "glow.pulseRandom"], () => (S.glow.pulse > 0 ? `Puls ${pc(S.glow.pulse)}` : "kein Puls") + (S.fur.light && S.fur.light !== "auto" ? " · eigene Farbe" : ""), [
          colorCtl("Lichtfarbe", "fur.light", { auto: true, colors: ["signal", "#ECE6DB", "#2F7BD8", "#F2C230", "#3E9B5C", "#8E5BD6", "#E85FA0"] }),
          slider({ label: "Lichtpuls", path: "glow.pulse", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Puls-Reichweite", path: "glow.reach", min: 0.1, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Tempo", path: "glow.pulseSpeed", min: 0.05, max: 2, step: 0.05 }),
          slider({ label: "Länge", path: "glow.pulseLength", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Wellen je Haar", path: "glow.pulseCount", min: 1, max: 5, step: 1 }),
          slider({ label: "Zufall", path: "glow.pulseRandom", min: 0, max: 1, step: 0.05, unit: "%" }),
          ...(S.glow.enabled ? [slider({ label: "Schein Spitze ↔ Wurzel", path: "glow.furGrad", min: -1, max: 1, step: 0.05, parse: (n) => Math.round(n / 5) * 0.05, fmt: (v) => (Math.abs(v) < 0.001 ? "Gleich" : (v > 0 ? "Wurzel " : "Spitze ") + Math.round(Math.abs(v) * 100)) })] : []),
          note("Lichtfarbe Auto = Farbe des Glows. Der Puls läuft die Haare entlang bis zur Reichweite (Zufall 0 = alle im Takt, 100 % = jedes Haar für sich). Den Schein des Fells färbt die Lichtfarbe, wenn im Glow „Farbe wie Partikel“ an ist – sonst leuchtet er in der Glow-Farbe."),
        ]),
        note("Drehen lässt die Spitzen nachfedern, Wischen bürstet, Malen → Fell → Kämmen legt die Haare in eine Richtung. Wind biegt das ganze Fell, Windfang lässt es flattern."),
      )
      return out
    } },
  // 12b: „Bewegung“ heißt jetzt „Animation“ – oben das Tempo der Ebene und was man ständig anfasst, Auftritt und Verhalten zum Aufklappen
  pendel: { title: "ANIMATION", sub: "Tempo, Eigendrehung, Auftritt", keys: ["motion"],
    build: () => {
      const I = { cloud: "Wolke", grow: "Wachsen", swirl: "Einwirbeln", scan: "Scanlinie" }
      const tempo = slider({ label: "Tempo dieser Ebene", path: `layers.${S.layer}.motion`, min: 0.05, max: 2, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) })
      tempo.title = "Wirkt auf Wind, Böen, Turbulenz, Drift, Drehen und Fell-Wabern dieser Ebene (5–200 %). Auch im Fächern."
      return [
        tempo,
        slider({ label: "Wabern", path: "motion.drift", min: 0, max: 1, step: 0.05, unit: "%" }),
        fold("eigen", "EIGENDREHUNG", ["motion.spin", "motion.settle", "motion.returnHome", "motion.homeDelay", "motion.direction"], () => `${S.motion.spin > 0 ? "Dauer " + pc(S.motion.spin) + " %" : "keine Dauerdrehung"} · Auslaufen ${String(S.motion.settle).replace(".", ",")} s · ${S.motion.returnHome ? "Heimkehr " + String(S.motion.homeDelay).replace(".", ",") + " s" : "keine Heimkehr"} · ${+S.motion.direction < 0 ? "links" : "rechts"}`, [
          slider({ label: "Dauerdrehung", path: "motion.spin", min: 0, max: 1, step: 0.05, unit: "%" }),
          segCtl("Drehrichtung", "motion.direction", [["-1", ICN.dir.left, "Links"], ["1", ICN.dir.right, "Rechts"]]),
          slider({ label: "Auslaufen", path: "motion.settle", min: 1, max: 10, step: 0.5, unit: "s" }),
          toggle("Heimkehren", "motion.returnHome"),
          slider({ label: "Heimkehr nach", path: "motion.homeDelay", min: 1, max: 15, step: 0.5, unit: "s" }),
          note("Die Form dreht sich selbst – auch im Export. Angestoßen (z. B. auf der Website) läuft sie aus und kehrt auf Wunsch in ihre <b>Lage</b> zurück. Nicht zu verwechseln mit <b>Ansicht drehen</b> (nur Editor)."),
        ]),
        fold("auftritt", "AUFTRITT", ["motion.introStyle", "motion.intro"], () => `${I[S.motion.introStyle || "cloud"]} · ${S.motion.intro ? "beim Laden" : "nur per Knopf"}`, [
          segCtl("", "motion.introStyle", [["cloud", INTRO_ICN.cloud, "Wolke – fliegt zusammen"], ["grow", INTRO_ICN.grow, "Wachsen – aus dem Boden"], ["swirl", INTRO_ICN.swirl, "Einwirbeln – Spirale"], ["scan", INTRO_ICN.scan, "Scanlinie – Zeile für Zeile"]], true,
            { get: () => S.motion.introStyle || "cloud", pick: (v) => { edit((p) => (p.motion.introStyle = v)); setTimeout(() => ALL.intro(), 40) } }),
          toggle("Beim Laden abspielen", "motion.intro"),
          button("▶ Auftritt abspielen", () => ALL.intro(), "ghost"),
          note("Wer am System „Bewegung reduzieren“ eingestellt hat, sieht die Form sofort."),
        ]),
      ]
    } },
  wind: { title: "WIND", sub: "Richtung auf der Bühne", keys: ["wind"],
    build: () => [
      slider({ label: "Stärke", path: "wind.strength", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: "Böen", path: "wind.gust", min: 0, max: 1, step: 0.05, unit: "%" }),
      toggle("Wind sichtbar", "wind.show", () => { renderPanel(); toast(S.wind.show ? "Wind <b>sichtbar</b> – Partikel lösen sich ab" : "Wind <b>unsichtbar</b> – wirkt nur noch auf Haare & Fell") }),
      ...(S.wind.show !== false ? [slider({ label: "Trails", path: "wind.trails", min: 0, max: 1, step: 0.05, unit: "%" })] : [note("Unsichtbar: nichts löst sich ab, der Wind und die Kraftfelder biegen nur noch Haare und Fell. Funkenflug ruht.")]),
      guideRow(),
      fold("stroem", "STRÖMUNG", ["wind.turbulence", "wind.swirl", "wind.flow", "wind.tilt"], () => `Turbulenz ${pc(S.wind.turbulence)} · Umströmen ${pc(S.wind.flow)}${S.wind.tilt ? ` · ${S.wind.tilt > 0 ? "+" : ""}${S.wind.tilt}°` : ""}`, [
        slider({ label: "Turbulenz", path: "wind.turbulence", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Wirbelgröße", path: "wind.swirl", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Umströmen", path: "wind.flow", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Neigung", path: "wind.tilt", min: -80, max: 80, step: 5, unit: "°", fmt: (v) => (v === 0 ? "0" : (v > 0 ? "+" : "") + v) }),
        note("Turbulenz = Wirbel im Raum. Umströmen: Partikel lösen sich an der Windseite und gleiten um die Form. Neigung kippt den Wind aus der Bildebene nach vorn oder hinten."),
      ]),
      fold("wirbel", "WIRBELPUNKTE", ["wind.vortices"], () => { const n = (S.wind.vortices || []).length; return n ? `${n} gesetzt` : "keine" }, vortexCtls().slice(1)),
      fold("funken", "FUNKENFLUG", ["wind.sparkColor", "wind.spark", "wind.sparkLife", "wind.sparkCool", "wind.sparkGrad"], () => (S.wind.spark > 0 ? `Glühen ${pc(S.wind.spark)} · Dauer ${pc(S.wind.sparkLife)}${S.wind.sparkGrad.on ? " · Verlauf" : ""}` : "aus"), [
        colorCtl("Funkenfarbe", "wind.sparkColor", { auto: true, colors: ["signal", "#F2C230", "#ECE6DB", "#5FD4FF"], gradient: { on: () => !!S.wind.sparkGrad.on, toggle: () => { tick(8); edit((p) => (p.wind.sparkGrad.on = !p.wind.sparkGrad.on)); renderPanel() }, off: () => edit((p) => (p.wind.sparkGrad.on = false)) } }),
        ...(S.wind.sparkGrad.on ? [gradCtl("Glut-Verlauf", { get: () => sparkStops(S.wind), set: (st, live) => edit((p) => (p.wind.sparkGrad.stops = st.map((x) => ({ p: x.p, c: x.c }))), { live }), colors: ["#FFF4D6", "#F2C230", "#E8461E", "#3A1A0E", "#5FD4FF", "#8FA6FF", "#ECE6DB", "#1A1816"] }),
          note("Links = gerade abgelöst, rechts = am Ende der Flugbahn. Ist Glow aus, leuchtet der Funkenhof in diesen Farben.")] : []),
        slider({ label: "Glühen", path: "wind.spark", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Glühdauer", path: "wind.sparkLife", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Abkühlen", path: "wind.sparkCool", min: 0, max: 1, step: 0.05, unit: "%" }),
        note("Abgelöste Partikel glühen auf und verglimmen beim Wegfliegen. Mit Glow an bekommen sie zusätzlich den Hof; ist Glow aus, leuchten nur die Funken. Auto = Leuchtfarbe."),
      ]),
      note("Auf der Bühne: Griff rundum = Richtung, nach innen/außen = Stärke. Böen = Stöße in der Zeit. Kraftfelder kämmen auch Haare und Fell."),
    ] },
  // 27b: Berührung als eigene Kachel – Auslöser an einer Stelle (gleicher Zustand wie Glitch-/Scan-Kachel und Vorschau-Chips)
  touch: { title: "BERÜHRUNG", sub: "Was beim Antippen und Ziehen passiert", keys: ["interaction.touch", "interaction.bolt", "interaction.ember", "interaction.storm"],
    build: () => {
      const look = document.createElement("div"); look.className = "vbtns"
      look.append(button("Glitch-Aussehen", () => { mod = "glitch"; renderPanel(true) }), button("Scan-Aussehen", () => { mod = "scan"; renderPanel(true) }))
      return [
      note("Was beim Antippen und Ziehen auf der Form passiert – im Editor und später auf der Website."),
      toggle("Glühen", "interaction.ember.on", () => renderPanel()),
      ...(S.interaction.ember.on ? [
        slider({ label: "Größe", path: "interaction.ember.radius", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Nachglühen", path: "interaction.ember.hold", min: 0, max: 1, step: 0.05, unit: "%" }),
        // 26a3: Farbe des Glühens
        segCtl("Farbe", null, [["auto", "Glut"], ["grow", "Wachstum"], ["glow", "Glow"], ["own", "Eigene"]], true, { get: () => { const m = S.interaction.ember.color || "auto"; return ["auto", "grow", "glow"].includes(m) ? m : "own" }, pick: (v) => { setP("interaction.ember.color", v === "own" ? "#5FD4FF" : v); renderPanel() } }),
        ...(!["auto", "grow", "glow", undefined].includes(S.interaction.ember.color) ? [colorCtl("", "interaction.ember.color", { colors: ["signal", "#5FD4FF", "#3E9B5C", "#8E5BD6", "#F2C230", "#ECE6DB"] })] : []),
        note("Berühren heizt die Stelle auf, Halten macht sie weißglühend, Ziehen malt eine Glutspur. Mit Glow an strahlt sie."),
      ] : []),
      toggle("Blitz schlägt ein", "interaction.bolt.on", () => renderPanel()),
      ...(S.interaction.bolt.on ? [
        segCtl("Richtung", "interaction.bolt.dir", [["out", "außen"], ["in", "in Form"]], true, { get: () => S.interaction.bolt.dir || "out", pick: (v) => setP("interaction.bolt.dir", v) }), // 26d
        slider({ label: "Länge", path: "interaction.bolt.length", min: 0, max: 1, step: 0.05, unit: "%" }),
        colorCtl("Farbe", "interaction.bolt.color", { colors: ["#BFE3FF", "signal", "#ECE6DB", "#2F7BD8", "#F2C230"] }),
      ] : []),
      toggle("Gewitter", "interaction.storm.on", () => renderPanel()), // 26c
      ...(S.interaction.storm && S.interaction.storm.on ? [note(S.grow.on && ["vein", "net"].includes(S.grow.kind) ? "Berühren schickt eine Lichtwelle durch Geflecht bzw. Netz – Halten und Ziehen lösen immer neue aus. Farbe wie die Impulse im Wachstum." : "Wirkt auf Geflecht und Netz (Wachstum). Erst Wachstum → Geflecht oder Netz einschalten.")] : []),
      toggleFn("Glitch", () => touchHas("glitch"), (v) => setTouch("glitch", v)),
      toggleFn("Scan (HUD)", () => touchHas("scan"), (v) => setTouch("scan", v)),
        look,
        note("Hier schaltest du, <b>was</b> beim Berühren passiert – gilt überall, auch in der Vorschau. <b>Wie</b> Glitch und Scan aussehen, stellst du in ihren Kacheln ein."),
      ]
    } },
  glitch: { title: "GLITCH", sub: "Aussehen · an/aus unter Berührung", keys: ["interaction.glitch"],
    build: () => [
      segCtl("Variante", "interaction.glitch.look", [["riss", ICN.glitch.riss, "Riss"], ["kanal", ICN.glitch.kanal, "Kanal"], ["block", ICN.glitch.block, "Block"]], true),
      slider({ label: "Stärke", path: "interaction.glitch.strength", min: 0.2, max: 1.6, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
      slider({ label: "Reichweite", path: "interaction.glitch.radius", min: 0.4, max: 2.5, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
      // 19d: Zusätze, kombinierbar mit jeder Variante
      fold("zus", "ZUSÄTZE", ["interaction.glitch.scan", "interaction.glitch.noise", "interaction.glitch.shape"], () => [S.interaction.glitch.scan > 0 ? "Scanlines" : "", S.interaction.glitch.noise > 0 ? "Rauschen" : "", S.interaction.glitch.shape !== "rect" ? ({ circle: "Kreis", tri: "Dreieck" }[S.interaction.glitch.shape]) : ""].filter(Boolean).join(" · ") || "keine", [
        slider({ label: "Scanlines", path: "interaction.glitch.scan", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Rauschen", path: "interaction.glitch.noise", min: 0, max: 1, step: 0.05, unit: "%" }),
        segCtl("Block-Form", "interaction.glitch.shape", [["rect", GL_SHP.rect, "Rechteck"], ["circle", GL_SHP.circle, "Kreis"], ["tri", GL_SHP.tri, "Dreieck"]], true),
        note("Scanlines und Rauschen liegen über jeder Variante – z. B. Kanal + Scanlines. Die Block-Form bestimmt, welche Stellen springen (am deutlichsten bei Block)."),
      ]),
      fold("rf", "RICHTUNG & FARBEN", ["interaction.glitch.dir", "interaction.glitch.colorA", "interaction.glitch.colorB"], () => `${{ h: "waagerecht", v: "senkrecht", both: "beide", wind: "mit dem Wind" }[S.interaction.glitch.dir] || ""} · Farbebenen`, [
        segCtl("Richtung", "interaction.glitch.dir", [["h", GL_DIR.h, "Waagerecht"], ["v", GL_DIR.v, "Senkrecht"], ["both", GL_DIR.both, "Beide"], ["wind", GL_DIR.wind, "Folgt dem Wind"]], true),
        colorCtl("Ebene 1", "interaction.glitch.colorA", { colors: ["#FF4A5C", "#E8461E", "#1A1816"] }),
        colorCtl("Ebene 3", "interaction.glitch.colorB", { colors: ["#5FD4FF", "#ECE6DB", "#1A1816"] }),
        note("Die mittlere Ebene ist die Partikelfarbe."),
      ]),
      note("Riss = Zeilen reißen aus · Kanal = drei Farbebenen laufen auseinander · Block = grobe Pixelblöcke. An/aus: Schalter oben – oder in der Vorschau unter „Antippen löst aus“."),
      // 9b: Canvas-Glitch – unabhängig vom Anfassen, läuft über die ganze Ausgabe
      fold("cgl", "ÜBER ALLES", ["cglitch"], () => (S.cglitch.on ? `Bursts alle ${fmtS(S.cglitch.min)}–${fmtS(Math.max(S.cglitch.max, S.cglitch.min + 0.5))} s` : "aus"), [
        toggle("Bursts", "cglitch.on", () => cglWatch()),
        slider({ label: "Frühestens nach", path: "cglitch.min", min: 1.5, max: 20, step: 0.5, unit: " s", fmt: (v) => fmtS(v) }),
        slider({ label: "Spätestens nach", path: "cglitch.max", min: 2, max: 30, step: 0.5, unit: " s", fmt: (v) => fmtS(v) }),
        segCtl("Richtung", "cglitch.dir", [["h", GL_DIR.h, "Waagerecht"], ["v", GL_DIR.v, "Senkrecht"], ["both", GL_DIR.both, "Beide"], ["wind", GL_DIR.wind, "Folgt dem Wind"]], true),
        slider({ label: "Stärke", path: "cglitch.strength", min: 0.1, max: 1.5, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
        slider({ label: "Menge", path: "cglitch.amount", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Balkenbreite", path: "cglitch.barW", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Feinheit", path: "cglitch.fine", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Nähe zur Form", path: "cglitch.near", min: 0, max: 1, step: 0.05, unit: "%" }),
        colorCtl("Farbe 1", "cglitch.colorA", { colors: ["#FF4A5C", "#E8461E", "#ECE6DB"] }),
        colorCtl("Farbe 2", "cglitch.colorB", { colors: ["#3D8BFF", "#5FD4FF", "#1A1816"] }),
        button("Jetzt auslösen", () => cglFire()),
        note("Erfasst Form, Schlieren und HUD – der Hintergrund bleibt ruhig. Menge = wie viel passiert · Balkenbreite = Haarlinie bis Fläche · Feinheit = wie fein die Streifen geschnitten sind · Nähe zur Form = um die Form oder über die ganze Fläche. Läuft im Video mit (nie auf der Loop-Naht). Standbild: anhalten, „Jetzt auslösen“ – Balken kommen als Vektor ins SVG, der Streifenversatz nur ins PNG. Mit „Bewegung reduzieren“ im System gibt es keine Bursts."),
      ]),
    ] },
  scan: { title: "SCAN", sub: "HUD-Aussehen · an/aus unter Berührung", keys: ["hud.style", "hud.frame", "hud.count", "hud.colors", "hud.hero"],
    build: () => [
      segCtl("Stil", "hud.style", [["tech", ICN.scan.tech, "Tech"], ["brackets", ICN.scan.brackets, "Klammern"], ["minimal", ICN.scan.minimal, "Minimal"]], true),
      segCtl("Rahmen", "hud.frame", [["square", frameIcon("square")], ["circle", frameIcon("circle")], ["hexagon", frameIcon("hexagon")], ["diamond", frameIcon("diamond")], ["mix", "Mix"]], true),
      slider({ label: "Ziele", path: "hud.count", min: 3, max: 24, step: 1 }),
      fold("farben", "FARBEN", ["hud.colors"], () => (changed(["hud.colors"]) ? "eigene Farben" : "Standard"), [
        segCtl("", null, [["frame", HUD_ICONS.frame, "Rahmen"], ["line", HUD_ICONS.line, "Linien"], ["text", HUD_ICONS.text, "Schrift"], ["mark", HUD_ICONS.mark, "Zeichen (Fadenkreuz, Dingbats)"]], true, { get: () => hudEl, pick: (v) => { hudEl = v; renderPanel() } }),
        colorCtl("", "hud.colors." + hudEl, { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#3E9B5C"] }),
      ]),
      fold("strich", "STRICH & FLÄCHE", ["hud.stroke", "hud.lineWidth", "hud.fill", "hud.fillGrad", "hud.fillColor2", "hud.fillBlend"], () => `Rahmen ${String(S.hud.stroke).replace(".", ",")} · Füllung ${pc(S.hud.fill)}${S.hud.fillGrad ? " · Verlauf" : ""}${S.hud.fillBlend && S.hud.fillBlend !== "normal" ? " · " + BLEND_NAMES[S.hud.fillBlend] : ""}`, [
        slider({ label: "Rahmen", path: "hud.stroke", min: 0.25, max: 4, step: 0.25 }),
        slider({ label: "Linien", path: "hud.lineWidth", min: 0.25, max: 4, step: 0.25 }),
        slider({ label: "Füllung", path: "hud.fill", min: 0, max: 1, step: 0.05, unit: "%" }),
        ...(S.hud.fill > 0 ? [
          toggle("Füllung als Verlauf", "hud.fillGrad", () => renderPanel()),
          ...(S.hud.fillGrad ? [colorCtl("Verlauf nach", "hud.fillColor2", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#F2C230", "#8E5BD6"] })] : []),
          blendChipCtl("Mischmodus", "hud.fillBlend"),
        ] : []),
        note("Füllung färbt die Rahmen in ihrer Farbe – 0 % = nur Kontur. Gilt für Tech-Rahmen. Verlauf Auto = nach unten durchsichtig."),
      ]),
      // 19b: Hero-Tracker – große Ziele mit eigenem Bild und Label (z. B. für den Website-Hero)
      fold("hero", "HERO-TRACKER", ["hud.hero"], () => (S.hud.hero.on ? `${S.hud.hero.count} × ${S.hud.hero.items.slice(0, S.hud.hero.count).map((x) => x.label || "–").join(" · ")}` : "aus"), [
        toggle("Hero-Tracker", "hud.hero.on", () => renderPanel()),
        ...(S.hud.hero.on ? [
          slider({ label: "Anzahl", path: "hud.hero.count", min: 1, max: 3, step: 1 }),
          slider({ label: "Größe", path: "hud.hero.size", min: 50, max: 260, step: 5, unit: " px", fmt: (v) => Math.round(v) }),
          ...S.hud.hero.items.slice(0, S.hud.hero.count).flatMap((x, k) => [
            textCtl(`Label ${k + 1}`, `hud.hero.items.${k}.label`, (v) => v.replace(/[\n<>]/g, "").slice(0, 32).toUpperCase(), (v) => v || ""),
            button(x.img ? `Bild ${k + 1} tauschen (${escX(x.name || "Bild")})` : `Bild ${k + 1} laden`, () => pickHeroImg(k)),
            ...(x.img ? [button(`Bild ${k + 1} entfernen`, () => { edit((p) => { p.hud.hero.items[k].img = ""; p.hud.hero.items[k].name = "" }); renderPanel() })] : []),
          ]),
          note("Die ersten Ziele eines Scans werden groß, bleiben stehen und zeigen Label + Bild (Logo, Foto, SVG). Die übrigen Ziele laufen wie gewohnt. Bilder werden auf 480 px verkleinert und im Preset gespeichert."),
        ] : []),
      ]),
      // 19a: Zeichen statt nur Dingbats
      fold("zeichen", "ZEICHEN", ["hud.mark", "hud.markWhere", "hud.markShare", "hud.markSize", "hud.markSvg", "hud.dingbats"], () => (hudMarkNow() === "off" ? "aus" : `${MARK_NAMES[hudMarkNow()]} · ${{ corner: "Ecke", center: "Mitte", both: "Ecke + Mitte" }[S.hud.markWhere || "corner"]}`), [
        segCtl("Zeichen", null, MARKS.map(([k, ic, t]) => [k, ic, t]), true, { get: hudMarkNow, pick: (v) => { if (v === "svg" && !S.hud.markSvg) return pickMarkSvg(); edit((p) => { p.hud.mark = v; p.hud.dingbats = v !== "off" }); renderPanel() } }),
        ...(hudMarkNow() !== "off" ? [
          segCtl("Wo", "hud.markWhere", [["corner", MARK_WHERE.corner, "Ecke oben links"], ["center", MARK_WHERE.center, "Mitte"], ["both", MARK_WHERE.both, "Ecke + Mitte"]], true),
          slider({ label: "Anteil der Ziele", path: "hud.markShare", min: 0.05, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Größe", path: "hud.markSize", min: 0.5, max: 4, step: 0.1 }),
        ] : []),
        ...(hudMarkNow() === "svg" ? [button(S.hud.markName ? `SVG tauschen (${escX(S.hud.markName)})` : "SVG laden", pickMarkSvg)] : []),
        note("Farbe der Zeichen: Farben → Zeichen. Eigenes SVG wird in dieser Farbe eingefärbt."),
      ]),
      fold("schrift", "SCHRIFT", ["hud.font", "hud.fontName", "hud.size", "hud.words"], () => `${{ mono: "Mono", pixel: "Pixel", grotesk: "Grotesk", custom: S.hud.fontName || "Eigene" }[S.hud.font] || ""} · ${S.hud.size} px`, [
        segCtl("", "hud.font", [["mono", "Mono"], ["pixel", "<span style=\"font-family:Silkscreen\">Pixel</span>"], ["grotesk", "<span style=\"font-family:'Helvetica Neue',Arial,sans-serif\">Grotesk</span>"], ["custom", "Eigene"]], true, { get: () => S.hud.font, pick: (v) => { setP("hud.font", v); renderPanel() } }),
        ...(S.hud.font === "custom" ? [textCtl("Schriftname", "hud.fontName", (v) => v.replace(/[\n;"{}<>]/g, "").slice(0, 60), (v) => v || ""), note("Name wie im Schriftmenü, z. B. <b>Space Grotesk</b>. Die Schrift muss auf deinem Rechner installiert bzw. auf der Website geladen sein – im SVG steht der Name, Illustrator nimmt die installierte.")] : []),
        slider({ label: "Größe", path: "hud.size", min: 6, max: 28, step: 1, unit: "px" }),
        textCtl("Wörter", "hud.words", (v) => v.split(",").map((s) => s.trim().toUpperCase()).filter(Boolean).slice(0, 40), (a) => a.join(", ")),
      ]),
      note("Zum Testen: Maus auf der Form gedrückt halten."),
    ] },
  hgrund: { title: "BÜHNE", sub: "Gilt für alle Ebenen · geht in den Export", keys: ["background", "floor", "room", "light", "budget"],
    build: () => {
      const b = S.background, grad = b.type === "linear" || b.type === "radial"
      // Farbe wählen schaltet den Hintergrund ein – wer eine Farbe antippt, will sie sehen
      const on = (c) => { c.addEventListener("click", (e) => { if (e.target.closest(".swatch,button[data-v]") && !S.background.enabled) setP("background.enabled", true) }, true); return c }
      const COLS = ["#0B0C0F", "#1A1816", "#3A2E26", "#ECE6DB", "#FFFFFF", "#E8461E", "#2F7BD8", "#14899B"]
      const out = [
        fmtFold(), // 27a: Format (Abkürzung bleibt in der Leiste)
        sectionHead("HINTERGRUND"),
        toggle("Hintergrund exportieren", "background.enabled", () => renderPanel()),
        on(segCtl("Art", null, [["color", BG_ICN.color, "Farbe"], ["linear", BG_ICN.linear, "Verlauf linear"], ["radial", BG_ICN.radial, "Verlauf radial"]], true, { get: () => S.background.type || "color", pick: (v) => { edit((p) => { p.background.type = v; p.background.enabled = true }); renderPanel() } })),
        ...(grad ? [] : [on(colorCtl("Farbe", "background.color", { colors: COLS }))]),
      ]
      if (grad) {
        // 13a: Verlauf mit bis zu 8 Farbstopps; Farbe 1/2 bleiben als erste/letzte Farbe mitgeführt (ältere Exporte, Looks)
        const setSt = (st, live) => edit((p) => { p.background.stops = st.map((x) => ({ p: x.p, c: x.c })); p.background.color = st[0].c; p.background.color2 = st[st.length - 1].c; p.background.enabled = true }, { live })
        out.push(gradCtl("Verlauf", { get: () => bgStops(S.background), set: setSt, colors: COLS }))
        out.push(button("Umkehren", () => { setSt(bgStops(S.background).map((x) => ({ p: +(1 - x.p).toFixed(3), c: x.c })).sort((a, c) => a.p - c.p), false); commitHistory(); renderPanel() }))
        if (b.type === "linear") out.push(fold("verlauf", "RICHTUNG", ["background.angle"], () => `linear · ${Math.round(S.background.angle)}°`, [
          xyCtl("Richtung", { mode: "angle", get: () => S.background.angle ?? 180, set: (a, live) => edit((p) => (p.background.angle = a), { live }), reset: () => edit((p) => (p.background.angle = 180)) }),
          slider({ label: "Winkel", path: "background.angle", min: 0, max: 360, step: 5, unit: "°", fmt: (v) => Math.round(v) })]))
        else out.push(fold("verlauf", "MITTE & GRÖSSE", ["background.cx", "background.cy", "background.spread"], () => `Mitte ${pc(S.background.cx)}/${pc(S.background.cy)} · ${pc(S.background.spread)} %`, [
          xyCtl("Mitte", { mode: "point", get: () => [S.background.cx ?? 0.5, S.background.cy ?? 0.5], set: (x, y, live) => edit((p) => { p.background.cx = x; p.background.cy = y }, { live }), reset: () => edit((p) => { p.background.cx = 0.5; p.background.cy = 0.5 }) }),
          slider({ label: "Größe", path: "background.spread", min: 0.3, max: 2, step: 0.05, fmt: (v) => Math.round(v * 100), unit: "%" })]))
      }
      // Bodenschatten: unabhängig vom Hintergrund-Schalter, darum nie gedimmt
      const sh = fold("schatten", "BODENSCHATTEN", ["floor"], () => (S.floor.shadow > 0 ? `${pc(S.floor.shadow)} % · weich ${pc(S.floor.soft)}` : "aus"), [
        colorCtl("Farbe", "floor.color", { auto: true, colors: ["signal", "#1A1816", "#3A2E26", "#2F7BD8", "#5FD4FF", "#ECE6DB"] }), // 27a3
        slider({ label: "Deckkraft", path: "floor.shadow", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Größe", path: "floor.size", min: 0.4, max: 2, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
        slider({ label: "Weichheit", path: "floor.soft", min: 0, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Abstand zum Objekt", path: "floor.gap", min: 0, max: 1.5, step: 0.05, fmt: (v) => Math.round(v * 100), parse: (n) => n / 100, unit: "%" }),
        note("Der Schatten folgt Größe und Lage des Objekts – auch im Export (PNG, SVG, Video; dort abschaltbar). Auto = neutral dunkel; mit Farbe z. B. ein farbiger Schein auf hellem Grund."),
      ])
      sh.classList.add("keepOn")
      const RS = { raster: "Raster", lineal: "Lineal", koord: "Koordinaten" }
      const rm = fold("raum", "RAUM", ["room"], () => (S.room.on ? `${RS[S.room.style]} · Tiefe ${pc(S.room.depth)}` : "aus"), [
        toggle("Raum zeigen", "room.on", () => renderPanel()),
        ...(S.room.on ? [
          segCtl("Stil", "room.style", [["raster", ROOM_ICN.raster, "Raster – Gitter auf Boden, Wänden, Rückwand"], ["lineal", ROOM_ICN.lineal, "Lineal – Maßstriche mit Zahlen"], ["koord", ROOM_ICN.koord, "Koordinaten – Kreuze und Beschriftung"]], true),
          slider({ label: "Tiefe (Rückwand)", path: "room.depth", min: 0.15, max: 0.85, step: 0.05, unit: "%", fmt: (v) => Math.round((1 - v) * 100), parse: (n) => 1 - n / 100 }),
          slider({ label: "Horizont", path: "room.horizon", min: 0.25, max: 0.75, step: 0.01, unit: "%", fmt: (v) => Math.round((1 - v) * 100), parse: (n) => 1 - n / 100 }),
          slider({ label: "Teilung", path: "room.cells", min: 4, max: 16, step: 2 }),
          toggle("Decke", "room.ceiling"),
          colorCtl("Farbe", "room.color", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#5FD4FF"] }),
          slider({ label: "Deckkraft", path: "room.opacity", min: 0.05, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Nach hinten ausblenden", path: "room.fade", min: 0, max: 1, step: 0.05, unit: "%" }),
          slider({ label: "Strich", path: "room.stroke", min: 0.5, max: 3, step: 0.25 }),
          blendChipCtl("Mischmodus", "room.blend", "#roomCv"),
          note("Feste Kulisse: dreht nicht mit, liegt über dem Hintergrund und unter den Ebenen. Im SVG als eigene Gruppe „Raum“."),
        ] : []),
      ])
      rm.classList.add("keepOn")
      const E = S.bgEl, has = !!E.svg
      const elf = fold("element", "ELEMENT", ["bgEl"], () => (has ? `${E.name || "SVG"}${E.on ? "" : " · aus"}${E.blend !== "normal" ? " · " + BLEND_NAMES[E.blend] : ""}` : "eigenes SVG"), has ? [
        toggle("Element zeigen", "bgEl.on"),
        note(`<b>${escX(E.name || "SVG")}</b>`),
        xyCtl("Lage", { mode: "point", get: () => [S.bgEl.x ?? 0.5, S.bgEl.y ?? 0.5], set: (x, y, live) => edit((p) => { p.bgEl.x = x; p.bgEl.y = y }, { live }), reset: () => edit((p) => { p.bgEl.x = 0.5; p.bgEl.y = 0.5 }) }),
        slider({ label: "Größe", path: "bgEl.size", min: 0.05, max: 2.5, step: 0.01, unit: "%", fmt: (v) => Math.round(v * 100), parse: (n) => n / 100 }),
        slider({ label: "Drehung", path: "bgEl.rot", min: -180, max: 180, step: 1, unit: "°", fmt: (v) => Math.round(v) }),
        slider({ label: "Deckkraft", path: "bgEl.opacity", min: 0, max: 1, step: 0.05, unit: "%" }),
        blendChipCtl("Mischmodus", "bgEl.blend", "#bgElCv"),
        colorCtl("Einfärben", "bgEl.tint", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#5FD4FF"] }),
        note("Auto = Originalfarben des SVG. Liegt über Hintergrund und Raum, unter den Ebenen; im SVG-Export als Gruppe „Hintergrund-Element“."),
        button("SVG tauschen", () => $("#bgElIn").click()),
        button("Element entfernen", () => { edit((p) => { p.bgEl.svg = ""; p.bgEl.name = ""; p.bgEl.on = false }); renderPanel() }),
      ] : [note("Eigenes SVG in den Hintergrund legen – z. B. Logo, Muster, Typo, Rahmen. Mit Mischmodus verrechnet es sich mit Hintergrund und Raum."), button("SVG laden", () => $("#bgElIn").click(), "primary", true)])
      elf.classList.add("keepOn")
      // 27a: Licht und Dichte gelten für alle Ebenen → auf die Bühne
      const lf = fold("licht", "LICHT", ["light"], () => (S.light.enabled ? `an · Schatten ${pc(S.light.depth)}${S.light.back ? " · Gegenlicht" : ""}` : "aus"), [toggle("Licht", "light.enabled", () => renderPanel()), ...(S.light.enabled ? MODULES.licht.build() : [note("Licht aus: alle Partikel gleich hell.")])])
      lf.classList.add("keepOn")
      const BN = { normal: "Normal", fein: "Fein", max: "Sehr fein" }
      const df = fold("dichte", "DICHTE", ["budget"], () => `${BN[S.budget] || "Normal"} · ${curBudget().toLocaleString("de-DE")} Partikel`, [
        segCtl("", null, [["normal", "Normal"], ["fein", "Fein"], ["max", "Sehr fein"]], true, { get: () => S.budget, pick: (v) => { if (v === S.budget) return; edit((p) => (p.budget = v)); scheduleRebalance(60); const n = curBudget(); toast(`Dichte <b>${BN[v]}</b> · ${n.toLocaleString("de-DE")} Partikel gesamt – Ebenen werden neu aufgebaut`); renderPanel() } }),
        note(`${curBudget().toLocaleString("de-DE")} Partikel für alle Ebenen, geteilt nach Größe.` + (S.budget !== "normal" ? ` Am schönsten mit Form <b>Korn</b> und kleiner Partikelgröße. Kostet Rechenleistung – Fell bleibt bei ${(smallDev() ? 12000 : 24000).toLocaleString("de-DE")} Haaren.` : "")),
      ])
      df.classList.add("keepOn")
      out.push(elf, rm, lf, sh, df, note("Bühne = alles, was für alle Ebenen gilt und mit exportiert wird. Hintergrund aus heißt: Export transparent."))
      return out
    } },
  anord: { title: "FORM", sub: "Anordnen & kombinieren", keys: [],
    build: () => {
      const i = Math.min(selForm, formCount() - 1), tp = i === 0 ? "form.t" : `forms.${i - 1}.t`, out = [sectionHead(`${i + 1} · ${formLabel(i)}`)]
      if (i > 0) {
        out.push(segCtl("Operation", `forms.${i - 1}.op`, [["union", OP_ICONS.union, "Vereinen"], ["subtract", OP_ICONS.subtract, "Abziehen"], ["intersect", OP_ICONS.intersect, "Schneiden"], ["diff", OP_ICONS.diff, "Differenz (ohne Überlappung)"]], true))
        if (S.forms[i - 1].source.type === "text") out.push(sectionHead("TEXT"), ...textSourceCtls(`forms.${i - 1}.source`, null), sectionHead("LAGE"))
        if (S.forms[i - 1].source.type === "flat") out.push(sectionHead("FLACHE FORM"), ...flatSourceCtls(`forms.${i - 1}.source`), sectionHead("LAGE"))
        if (S.forms[i - 1].source.type === "primitive") out.push(segCtl("Form", `forms.${i - 1}.source.shape`, [["sphere", SHAPE_ICONS.sphere, "Kugel"], ["cube", SHAPE_ICONS.cube, "Würfel"], ["torus", SHAPE_ICONS.torus, "Torus"]], true))
      } else out.push(note("Die erste Form ist die Basis – weitere Formen werden mit ihr kombiniert. Ihre Quelle änderst du unter „Quelle“."))
      out.push(
        slider({ label: "Links ↔ rechts", path: tp + ".x", min: -2.5, max: 2.5, step: 0.02 }),
        slider({ label: "Unten ↔ oben", path: tp + ".y", min: -2.5, max: 2.5, step: 0.02 }),
        slider({ label: "Hinten ↔ vorn", path: tp + ".z", min: -2.5, max: 2.5, step: 0.02 }),
        slider({ label: "Größe", path: tp + ".s", min: 0.2, max: 2.5, step: 0.02 }),
      )
      // Lage-Werte vergleichen sich mit der Standard-Lage (auch bei weiteren Formen), Zurücksetzen ebenso
      const T = () => getT(S, i), tChg = (ks) => () => ks.some((k) => (T()[k] ?? DEFAULT.form.t[k]) !== DEFAULT.form.t[k]), tReset = (ks) => () => edit((p) => { const t = getT(p, i); ks.forEach((k) => (t[k] = DEFAULT.form.t[k])) })
      out.push(
        fold("strecken", "STRECKEN", [], () => `${pc(T().sx ?? 1)} · ${pc(T().sy ?? 1)} · ${pc(T().sz ?? 1)}`, [
          slider({ label: "Breite (X)", path: tp + ".sx", min: 0.1, max: 4, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) }),
          slider({ label: "Höhe (Y)", path: tp + ".sy", min: 0.1, max: 4, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) }),
          slider({ label: "Tiefe (Z)", path: tp + ".sz", min: 0.1, max: 4, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) }),
        ], { changed: tChg(["sx", "sy", "sz"]), reset: tReset(["sx", "sy", "sz"]) }),
        fold("drehen", "LAGE", [], () => `${Math.round(T().rx || 0)}° · ${Math.round(T().ry || 0)}° · ${Math.round(T().rz || 0)}°`, [
          slider({ label: "Drehung X", path: tp + ".rx", min: -180, max: 180, step: 1, unit: "°", fmt: (v) => Math.round(v) }),
          slider({ label: "Drehung Y", path: tp + ".ry", min: -180, max: 180, step: 1, unit: "°", fmt: (v) => Math.round(v) }),
          slider({ label: "Drehung Z", path: tp + ".rz", min: -180, max: 180, step: 1, unit: "°", fmt: (v) => Math.round(v) }),
          note("Die feste Lage der Form – wird exportiert. Dauernd drehen: Animation → Eigendrehung."),
        ], { changed: tChg(["rx", "ry", "rz"]), reset: tReset(["rx", "ry", "rz"]) }),
      )
      const row = document.createElement("div"); row.className = "vbtns"
      row.appendChild(button("Lage zurücksetzen", () => { edit((p) => Object.assign(getT(p, i), clone(DEFAULT.form.t))); renderPanel(); renderFormRows() }))
      row.appendChild(button("Proportional", () => { edit((p) => { const t = getT(p, i); t.sx = 1; t.sy = 1; t.sz = 1 }); renderPanel() }))
      if (i > 0) row.appendChild(button("Form entfernen", () => { edit((p) => p.forms.splice(i - 1, 1)); selForm = 0; renderPanel(); renderFormRows() }))
      out.push(row)
      if (formCount() > 1) out.push(fold("komb", "KOMBINIEREN", ["form.smooth"], () => `Weichheit ${pc(S.form.smooth)}`, [slider({ label: "Weichheit", path: "form.smooth", min: 0, max: 1, step: 0.05, unit: "%" }), note("0 = harte Kanten. Höher = die Formen fließen ineinander (Blobs).")]))
      out.push(note("Auf der Bühne: Form antippen = auswählen, ziehen = verschieben. Ecken = Größe, Kanten = strecken (Breite/Höhe), oberer Knopf ◯ dreht in der Bildebene, unterer Knopf ◉ kippt nach vorn/hinten und zur Seite. <b>⇧</b> rastet in 15°. Trackpad-Pinch = Größe. <b>A</b> = Anordnen."))
      return out
    } },
  xfer: { title: "EFFEKTE ÜBERNEHMEN", sub: "Von einer anderen Ebene auf diese", keys: [],
    build: () => {
      const i = S.layer, others = S.layers.map((l, j) => ({ l, j })).filter((o) => o.j !== i && !o.l.empty)
      if (!others.length) return [note("Dafür braucht es eine zweite Ebene. Dann lassen sich Glow, Fell, Wind, Farben, Verformer und Animation von ihr auf diese Ebene übertragen.")]
      UIST.xfer = UIST.xfer || {}
      if (!others.some((o) => o.l.id === UIST.xferFrom)) UIST.xferFrom = others[0].l.id
      const box = document.createElement("div"); box.innerHTML = '<div class="label">Von Ebene</div>'
      const list = document.createElement("div"); list.className = "hlist"; box.appendChild(list)
      others.forEach(({ l, j }) => {
        const b = document.createElement("button"); b.className = "sh fr" + (UIST.xferFrom === l.id ? " on" : "")
        b.innerHTML = `<i style="background:${lcolOf(l)}"></i><span>${escX(layerLabel(j))}</span>`
        b.addEventListener("click", () => { UIST.xferFrom = l.id; saveUI(); tick(6); renderPanel() }); list.appendChild(b)
      })
      const out = [box, ...XFER.map(([k, name]) => { if (UIST.xfer[k] === undefined) UIST.xfer[k] = true; return toggle(name, "ui.xfer." + k) })]
      out.push(button(`Auf „${escX(layerLabel(i))}“ übernehmen`, doXfer, "primary"))
      out.push(note("Überschreibt die angehakten Einstellungen dieser Ebene – Rückgängig geht. Gemaltes und Hülle bleiben, weil sie an der Form hängen. Form, Lage und Größe bleiben ebenfalls."))
      return out
    } },
  huelle: { title: "BEGRENZEN", sub: "Form einer anderen Ebene als Hülle", keys: [],
    build: () => {
      const i = S.layer, L = S.layers[i], h = L.hull || null, out = []
      const others = S.layers.map((l, j) => ({ l, j })).filter((o) => o.j !== i && !o.l.empty)
      if (!others.length) return [note("Dafür braucht es eine zweite Ebene mit Form, SVG oder Text. Deren Form begrenzt dann die Partikel dieser Ebene – z. B. eine Kugel mit Wind, die nur innerhalb eines Schriftzugs weht.")]
      const box = document.createElement("div"); box.innerHTML = '<div class="label">Hülle</div>'
      const list = document.createElement("div"); list.className = "hlist"; box.appendChild(list)
      const mk = (id, label, color) => {
        const b = document.createElement("button"); b.className = "sh fr" + ((h ? h.id : "") === id ? " on" : "")
        b.innerHTML = (color ? `<i style="background:${color}"></i>` : '<i class="none"></i>') + `<span>${escX(label)}</span>`
        b.addEventListener("click", () => {
          tick(6); edit((p) => { const c = p.layers[p.layer]; c.hull = id ? { mode: "mask", soft: 0.12, gap: 0.02, ...(c.hull || {}), id } : null })
          syncLayerDom(); renderPanel(); renderStack(); renderMixer(); if (id) toast(`Begrenzt durch <b>${escX(label)}</b>`)
        })
        return b
      }
      list.appendChild(mk("", "Keine", null))
      others.forEach(({ l, j }) => list.appendChild(mk(l.id, layerLabel(j), lcolOf(l))))
      out.push(box)
      if (h) {
        const j = S.layers.findIndex((l) => l.id === h.id)
        if (j < 0) { out.push(note("Die Hüllen-Ebene gibt es nicht mehr – bitte neu wählen.")); return out }
        out.push(segCtl("Wirkung", `layers.${i}.hull.mode`, [["mask", ICN.hull.mask, "Maske – außerhalb unsichtbar"], ["wall", ICN.hull.wall, "Grenze – Partikel bleiben drin, stauen sich an der Wand"]], true,
          { get: () => h.mode, pick: (v) => { setP(`layers.${i}.hull.mode`, v); renderPanel(); renderStack() } }))
        out.push(h.mode === "wall" ? slider({ label: "Abstand zur Wand", path: `layers.${i}.hull.gap`, min: 0, max: 0.2, step: 0.01 }) : slider({ label: "Weicher Rand", path: `layers.${i}.hull.soft`, min: 0, max: 0.5, step: 0.01 }))
        out.push(toggle("Hülle selbst sichtbar", `layers.${j}.visible`, () => { syncLayerDom(); renderStack(); renderMixer() }))
        out.push(note(h.mode === "wall"
          ? "Was nach draußen will – Wind, Wabern, die eigene Form –, wird an die Innenwand der Hülle gelegt und gleitet dort entlang. So staut sich Wind wie Rauch im Glas, und die Partikel bilden die Hülle nach."
          : "Außerhalb der Hülle verschwinden die Partikel, der weiche Rand blendet sie aus. Die Hülle dreht und bewegt sich mit ihrer Ebene."))
      }
      return out
    } },
  malen: { title: "MALEN", sub: "Auf die Form malen", keys: ["paint"],
    build: () => {
      const B = UIST.brush, ch = B.chan || "dens", isFur = ch.startsWith("fur") || ch === "comb"
      const painted = !!(S.paint && (S.paint.v1 || S.paint.d))
      const NAMES = { dens: "Dichte", size: "Größe", color: "Farbe", relief: "Relief", furLen: "Fell-Länge", furThick: "Fell-Dicke", furCol: "Fellfarbe", comb: "Kämmen" }
      const pickChan = (v) => { B.chan = v; if (v.startsWith("fur") || v === "comb") B.furLast = v; B.mode = PCH_MODES[v][0][0]; syncBrush(); saveUI(); renderPanel() }
      const furOff = isFur && !S.fur.enabled
      const pw = painted ? paintWhat(S.layer) : "" // 26a2
      const head = pw ? [note(`Auf dieser Ebene gemalt: <b>${pw}</b>${S.fx && S.fx.paint === false ? " (gerade ausgeblendet)" : ""}`), button("Alles Gemalte löschen", () => { savePaint(""); setP("paint.inv.dens", false); renderPanel(); renderStack(); toast("Alles Gemalte gelöscht", () => undo(-1)) })] : []
      return [...head,
        segCtl("Kanal", null, [["dens", ICN.paint.dens, "Dichte – ausdünnen und zurückholen"], ["size", ICN.paint.size, "Größe – Partikel größer oder kleiner malen"], ["color", ICN.paint.color, "Farbe – auf die Form malen"], ["relief", ICN.paint.relief, "Relief – Form aufblasen, eindrücken, glätten"], ["fur", ICN.paint.fur, "Fell – Länge, Dicke und Farbe malen"]], true,
          { get: () => (isFur ? "fur" : ch), pick: (v) => pickChan(v === "fur" ? B.furLast || "furLen" : v) }),
        // 16c: Fell – Eigenschaft wählen, dann Pinsel
        ...(isFur ? [segCtl("Fell", null, [["furLen", ICN.paint.longer, "Länge"], ["furThick", ICN.paint.thick, "Dicke"], ["furCol", ICN.paint.color, "Farbe"], ["comb", ICN.paint.comb, "Kämmen"]], true, { get: () => ch, pick: pickChan })] : []),
        ...(furOff ? [note("Das Fell ist aus. Einschalten, dann siehst du beim Malen, was passiert."), button("Fell einschalten", () => { setP("fur.enabled", true); renderPanel() })] : []),
        ...(ch === "furLen" ? [toggle("Fell nur wo gemalt", "paint.furOnly", () => { if (S.paint.furOnly) { B.mode = "here"; if (!S.fur.enabled) setP("fur.enabled", true) } else if (B.mode === "here") B.mode = "paint"; syncBrush(); saveUI(); renderPanel() })] : []),
        segCtl("Pinsel", null, PCH_MODES[ch].map(([v, ic, t]) => [v, ICN.paint[ic], t + " (X wechselt)"]), true, { get: () => B.mode, pick: (v) => { B.mode = v; syncBrush(); saveUI(); renderPanel() } }),
        ...(ch === "color" ? [colorCtl("Pinselfarbe", "paint.color", { colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#F2C230", "#3E9B5C", "#8E5BD6"] })] : []),
        ...(ch === "furCol" ? [colorCtl("Fellfarbe", "paint.furColor", { colors: ["#1A1816", "signal", "#ECE6DB", "#2F7BD8", "#F2C230", "#3E9B5C", "#8E5BD6"] })] : []),
        slider({ label: "Größe", path: "ui.brush.r", min: 8, max: 240, step: 1, unit: " px", fmt: (v) => Math.round(v) }),
        slider({ label: "Stärke", path: "ui.brush.str", min: 0.05, max: 1, step: 0.05, unit: "%" }),
        slider({ label: "Härte", path: "ui.brush.hard", min: 0, max: 0.95, step: 0.05, unit: "%" }),
        ...(ch === "dens" ? [toggle("Maske umkehren", "paint.inv.dens")] : []),
        ...(painted ? [button(`${NAMES[ch]} zurücksetzen`, () => { if (!engine) return; savePaint(engine.paintClear(PCH[ch])); if (ch === "dens") setP("paint.inv.dens", false); renderPanel(); toast(`${NAMES[ch]} zurückgesetzt`, () => undo(-1)) })] : []),
        note(ch === "dens" ? "Der Pinsel trifft die Oberfläche unter dem Zeiger und malt räumlich – beim Drehen bleibt alles auf der Form. Umgekehrt: nur wo gemalt ist, bleiben Partikel. Am Tablet zählt der Stiftdruck."
          : ch === "size" ? "Größer bis zum Dreifachen, kleiner bis auf 15 %. Zurücksetzen nimmt beides weg – der Rest bleibt."
          : ch === "relief" ? "Aufblasen hebt die Oberfläche an, Eindrücken drückt sie hinein – bis etwa ein Drittel der Formgröße. Glätten nimmt Beulen und Kanten weich. Die Verformer wirken danach obendrauf."
          : ch === "furLen" ? (S.paint.furOnly ? "Das Fell wächst nur dort, wo du es hinmalst – zum Rand hin kürzer. Länger bis zum Dreifachen, Kürzer bis kahl, Wegnehmen löscht. Wie dicht es steht, regelt „Anteil mit Haar“ im Fell-Panel." : "Länger bis zum Dreifachen, Kürzer bis ganz kahl. Mit „Fell nur wo gemalt“ wächst es nur dort, wo du malst.")
          : ch === "comb" ? "In die Richtung streichen, in die das Fell liegen soll – die Haare legen sich flach in Strichrichtung. Mehrmals streichen = fester gekämmt. Zurücksetzen lässt sie wieder normal wachsen."
          : ch === "furThick" ? "Dicker bis zum Dreifachen, dünner bis auf 15 % – zusätzlich zur Dicke im Fell-Panel."
          : ch === "furCol" ? "Die Fellfarbe gilt nur für die Haare, die Partikel behalten ihre Farbe. So gehen z. B. dunkle Haare auf heller Form oder einzelne farbige Strähnen."
          : "Die gemalte Farbe ersetzt die Partikelfarbe (auch einen Verlauf). Glitch, Nebel und Leuchten liegen weiter darüber. Wegnehmen bringt die Grundfarbe zurück."),
      ]
    } },
  formen: { title: "VERFORMEN", sub: "Verformer-Stapel · Ziehen auf der Form", keys: ["deform"],
    build: () => [
      ...deformCtl(),
      button("Mit dem Pinsel modellieren", () => { UIST.brush.chan = "relief"; UIST.brush.mode = "paint"; saveUI(); setTool("paint"); syncBrush(); mod = "malen"; renderPanel(true) }),
      fold("griff", "ZIEHEN AUF DER FORM", [], () => `Radius ${(+UIST.shapeRadius || 0.7).toFixed(2).replace(".", ",")}`, [
      slider({ label: "Radius", path: "ui.shapeRadius", min: 0.3, max: 1.6, step: 0.05 }),
      slider({ label: "Härte", path: "ui.shapeHard", min: 0, max: 1, step: 0.05, unit: "%" }),
      slider({ label: "Rückfedern", path: "ui.shapeKeep", min: 0, max: 1, step: 0.05, fmt: (v) => (v < 0.01 ? "Elastisch" : v > 0.99 ? "Bleibt" : Math.round(v * 100)), parse: (n) => n / 100 }),
      note("Rückfedern: links federt die Beule zurück, rechts bleibt sie stehen – dazwischen kriecht sie langsam zurück. Mehrere Beulen addieren sich."),
      note("Form greifen und ziehen – sie federt zurück. Zwei Finger bzw. Trackpad-Pinch staucht und dehnt. Im Standbild bleibt die Verformung stehen und geht mit in den Export. <b>D</b> = Ansicht drehen, <b>V</b> = Verformen."),
      ], { changed: () => false }),
    ] },
  plus: { action: () => toggleMixer() },
  // 12b: Looks + Zufall als eigenes Panel (statt Platzhaltern auf der Ebenen-Karte)
  wuerfel: { title: "LOOKS", sub: "Startpunkte & Zufall · nur die aktive Ebene", keys: [],
    build: () => {
      const d = document.createElement("div")
      d.innerHTML = `<div class="dice"></div>`
      const dice = $(".dice", d)
      diceCfg()
      DICE_CATS.forEach(([k, t]) => {
        const c = document.createElement("button"); c.className = "dchip sh" + (UIST.dice[k] ? " on" : ""); c.textContent = t; c.title = `${t} mitwürfeln`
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
      const showCur = () => { const L = LOOKS.find((x) => x.id === curLook); tip.innerHTML = L ? `<b>${L.name}</b> · ${L.tip}` : "Antippen setzt den Look – Zeiger drauf zeigt, was er kann." }
      showCur()
      g._sync = () => { $$("button", g).forEach((b) => b.classList.toggle("cur", b.dataset.id === curLook)); showCur() }
      return [button("Zufall würfeln", () => randomize(), "primary", true), ...diceHistCtl(), sectionHead("WAS MITGEWÜRFELT WIRD"), d, sectionHead("LOOKS"), g, tip,
        note("Ein Look setzt die aktive Ebene und den Hintergrund auf einen fertigen Startpunkt – von dort weiterdrehen. <b>⌘Z</b> holt den vorigen Zustand zurück."),
        note("Würfeln und Looks lassen dein <b>Objekt</b> stehen (Quelle, Text, Lage) – sie inszenieren es nur neu. Gewürfelt wird nur, was oben angehakt ist. Kräftiger Kontrast, eine Farbwelt, höchstens zwei Effekte; ist ein Look gesetzt, kommen <b>Varianten</b> davon. Hintergrund und Raum gelten für alle Ebenen; der Schalter „Hintergrund exportieren“ bleibt unberührt.")]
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
const FI = 'fill="currentColor" stroke="none"'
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
  const out = [segCtl("Form", null, [["circle", FLAT_ICN.circle, "Kreis"], ["rect", FLAT_ICN.rect, "Rechteck"], ["poly", FLAT_ICN.poly, "n-Eck"], ["diamond", FLAT_ICN.diamond, "Raute"]], true,
    { get: () => cur().shape || "circle", pick: (v) => { edit((p) => (get(p, sp).shape = v)); keep(); renderPanel(); renderFormRows() } })]
  if (sh === "poly") out.push(slider({ label: "Ecken", path: sp + ".sides", min: 3, max: 12, step: 1, live: false }))
  if (sh !== "circle") out.push(slider({ label: "Rundung", path: sp + ".round", min: 0, max: 1, step: 0.05, unit: "%", live: false }))
  out.push(slider({ label: "Breite ↔ Höhe", path: sp + ".ratio", min: 0.25, max: 4, step: 0.05, live: false, fmt: (v) => (v >= 1 ? (+v).toFixed(2).replace(".", ",") + " : 1" : "1 : " + (1 / v).toFixed(2).replace(".", ",")) }))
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
const ORDER = ["quelle", "darst", "|Effekte", "glow", "fell", "wuchs", "wind", "glitch", "scan", "|Bewegung", "pendel", "touch", "|plus", "plus"]
const TITLES = { quelle: "Quelle", darst: "Darstellung", licht: "Licht", fell: "Fell", wuchs: "Wachstum", glow: "Glow", pendel: "Animation", touch: "Berührung", wind: "Wind", glitch: "Glitch", scan: "Scan", plus: "Ebenen (Fächern)", wuerfel: "Looks & Zufall" }
let mod = innerWidth < 900 ? null : "wind", ctrls = []
const dock = $("#dock")
$$("#toolSeg svg").forEach((s) => s.setAttribute("stroke-width", "1.35")) // 27a4: 18er-Raster auf 20 px → 1,5 px wie die Effekt-Icons
{ const v = $("#vrot svg"); if (v) v.setAttribute("stroke-width", "1.35"); const r = $("#vreset svg"); if (r) r.setAttribute("stroke-width", "1.5") }
{ const ts = $("#toolSeg"), s = document.createElement("span"); s.className = "dsep"; s.title = "Werkzeuge"; dock.append(ts, s) } // 27a2: eine Leiste – Werkzeuge vorn
ORDER.forEach((k) => {
  if (k[0] === "|") { const s = document.createElement("span"); s.className = "dsep" + (k === "|plus" ? " dplus" : ""); s.setAttribute("role", "separator"); s.title = k.slice(1) === "plus" ? "" : k.slice(1); dock.appendChild(s); return }
  const b = document.createElement("button"); b.className = "tile sh melt"; b.dataset.m = k; b.title = TITLES[k]; b.setAttribute("aria-label", TITLES[k])
  b.innerHTML = svgIcon(k) + '<span class="dot"></span>'
  let lpT = 0, lpDone = false
  b.addEventListener("pointerdown", () => { lpDone = false; clearTimeout(lpT); if (!MOD_ON[k] || focusOn) return; lpT = setTimeout(() => { lpDone = true; const d = MOD_ON[k], v = !d.get(); d.set(v); tick(14); syncDockOn(); if (mod === k) renderPanel(); toast(`<b>${TITLES[k]}</b> ${v ? "an" : "aus"}`) }, 520) })
  ;["pointerup", "pointerleave", "pointercancel"].forEach((t) => b.addEventListener(t, () => clearTimeout(lpT)))
  b.title = TITLES[k] + (MOD_ON[k] ? " · lang drücken = an/aus" : "")
  press(b, () => { if (lpDone) { lpDone = false; return } const M = MODULES[k]; if (M.action) return M.action(); if (mod === k && innerWidth < 900 && sheetPeek) { setPeek(false); return } if (mod === k && innerWidth < 900) { mod = null } else mod = k; renderPanel(true) })
  dock.appendChild(b)
})
function wireFold() { // 27b: Drahtgitter gehört zur Darstellung – eigener Schalter, „nur beim Scan“ als Option
  const on = S.hud.wire.shape !== "off"
  return fold("wire", "DRAHTGITTER", ["hud.wire"], () => (!on ? "aus" : `${S.hud.wire.shape === "box" ? "Würfel" : "Kugel"} · ${S.hud.wire.show === "scan" ? "nur beim Scan" + (touchHas("scan") ? "" : " – Scan aus") : "immer"}`), [
    toggleFn("Drahtgitter", () => S.hud.wire.shape !== "off", (v) => edit((p) => { const w = p.hud.wire; if (v) w.shape = w.last || "sphere"; else { if (w.shape !== "off") w.last = w.shape; w.shape = "off" } })),
    ...(on ? [
      segCtl("Form", null, [["sphere", WIRE_IC.sphere, "Kugelgitter"], ["box", WIRE_IC.box, "Würfelrahmen"]], true, { get: () => S.hud.wire.shape, pick: (v) => { setP("hud.wire.shape", v); renderPanel() } }),
      toggleFn("Nur beim Scan", () => S.hud.wire.show === "scan", (v) => setP("hud.wire.show", v ? "scan" : "always")),
      ...(S.hud.wire.show === "scan" && !touchHas("scan") ? [note("Scan ist unter <b>Berührung</b> aus – so bleibt das Gitter unsichtbar.")] : []),
      slider({ label: "Teilung", path: "hud.wire.div", min: 1, max: 8, step: 1 }),
      colorCtl("Farbe", "hud.wire.color", { auto: true, colors: ["signal", "#1A1816", "#ECE6DB", "#2F7BD8", "#3E9B5C"] }),
      slider({ label: "Deckkraft", path: "hud.wire.opacity", min: 0.05, max: 1, step: 0.05, unit: "%" }),
      slider({ label: "Strich", path: "hud.wire.stroke", min: 0.25, max: 4, step: 0.25 }),
      note("Liegt um die ganze Form und dreht mit ihr, hintere Linien schwächer. Auto-Farbe = Rahmenfarbe des HUD. Geht als Vektor mit ins SVG. Je Ebene an/aus über das Gitter-Symbol auf der Ebenen-Karte."),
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
const SYS_FONTS = [["grotesk", "Grotesk", "700 16px 'Helvetica Neue',Arial,sans-serif"], ["heavy", "Fett", "900 16px 'Arial Black',Arial,sans-serif"], ["serif", "Serif", "700 16px Georgia,serif"], ["mono", "Mono", "700 15px Menlo,monospace"]]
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
  const groups = [["sys", "System", SYS_FONTS.map((s) => s[0])], ...PH_FONTS.groups.map(([g, n]) => [g, n, PH_FONTS.fonts.filter((f) => f.g === g).map((f) => f.id)])]
  const order = groups.flatMap((g) => g[2])
  el.innerHTML = `<div class="label">Schrift <span class="fpn">${order.length}</span></div>` +
    `<button class="fpCur" aria-expanded="${fpOpen}" title="Schriften zeigen"><span style="font:${fpCss(id)}">${fpName(id)}</span><i>${fpOpen ? "▴" : "▾"}</i></button>` +
    `<div class="fpList" tabindex="0"${fpOpen ? "" : " hidden"}>` + groups.map(([g, n, ids]) => `<div class="fpG">${n.toUpperCase()}</div>` +
      ids.map((k) => `<button class="fpRow${k === id ? " on" : ""}" data-f="${k}" tabindex="-1" title="${fpName(k)}"><span style="font:${fpCss(k)}">${fpName(k)}</span>${k === "witch" ? "<small>Witch of Thebes</small>" : ""}</button>`).join("")).join("") + `</div>`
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
  el.innerHTML = `<div class="label">Text · bis 4 Zeilen</div><textarea class="text sh fr" rows="2" spellcheck="false" maxlength="100"></textarea>`
  const t = $("textarea", el); let tm = 0
  const commit = () => { clearTimeout(tm); const v = t.value.slice(0, 100); if (v === cur().text) return; edit((p) => (get(p, sp).text = v)); keep() }
  t.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(commit, 450) })
  t.addEventListener("change", commit)
  t.addEventListener("keydown", (e) => e.stopPropagation())
  el._sync = () => { if (document.activeElement !== t) t.value = cur().text || "" }
  el._sync()
  const pick = (k) => (v) => { edit((p) => (get(p, sp)[k] = v)); keep(); renderPanel() }
  const fonts = fontPicker(() => cur().font || "grotesk", pick("font"))
  const cut = segCtl("Schnitt", null, [["regular", '<span style="font-weight:400">Regular</span>'], ["bold", '<span style="font-weight:700">Bold</span>'], ["italic", '<i style="font-weight:700">Kursiv</i>']], true,
    { get: () => (cur().italic ? "italic" : cur().weight === "regular" ? "regular" : "bold"), pick: (v) => { edit((p) => { const q = get(p, sp); if (v === "italic") q.italic = !q.italic; else { q.weight = v; q.italic = false } }); keep(); renderPanel() } })
  const out = [el, fonts, cut]
  { const ph = PH_BY_ID[cur().font]
    if (ph) { const s = ph.s, n = [s.b ? "" : "kein Bold", s.i ? "" : "Kursiv wird schräg gestellt"].filter(Boolean).join(" · "); if (n) out.push(note(n))
      const m = phMissing[cur().font]; if (m) out.push(note(`<span style="color:var(--signal)">Fehlt in dieser Schrift: ${m.replace(/[<>&]/g, "")}</span> – wird ausgelassen.`)) } }
  if (tp) out.push(slider({ label: "Schriftgröße", path: tp + ".s", min: 0.2, max: 2.5, step: 0.02, fmt: (v) => Math.round(v * 100), unit: "%" }))
  out.push(
    slider({ label: "Laufweite", path: sp + ".tracking", min: -0.1, max: 0.5, step: 0.01, live: false, fmt: (v) => (Math.abs(v) < 0.001 ? "0" : (v > 0 ? "+" : "−") + Math.round(Math.abs(v) * 100)) }),
    slider({ label: "Zeilenabstand", path: sp + ".leading", min: 0.7, max: 1.6, step: 0.05, live: false }),
    slider({ label: "Breite", path: sp + ".width", min: 0.6, max: 1.6, step: 0.02, live: false, fmt: (v) => Math.round((v || 1) * 100), unit: "%" }),
  )
  if (!cur().fit) out.push(segCtl("Ausrichtung", null, [["left", AL_ICN.left, "Links"], ["center", AL_ICN.center, "Mittig"], ["right", AL_ICN.right, "Rechts"]], false, { get: () => cur().align || "center", pick: pick("align") }))
  out.push(
    toggle("Gleiche Breite (Plakat)", sp + ".fit", () => renderPanel()),
    toggle("Versalien", sp + ".caps"),
    toggle("Kerning", sp + ".kern"),
    note("Gleiche Breite: jede Zeile wird so groß, dass alle bündig stehen. Die Phasik-Schriften stecken in der Datei und werden zu Pfaden – nichts wird nachgeladen, im Export landet nur die Form."))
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
    edit((p) => (p.source = last ? clone(last) : { type: "svg", builtin: "as-logo", name: "AS-Logo", mode: "all" }))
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
  if (!quiet) toast(focusOn ? `<b>Fokus</b> · nur ${MODULES[mod].title.toLowerCase()} – Pin lösen zum Wechseln` : "Fokus gelöst")
}
const focusBlock = (e) => {
  if (!focusOn) return
  e.stopPropagation(); e.preventDefault(); tick(6)
  toast(`<b>Fokus</b> ist an`, () => setFocus(false), "Lösen")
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
  $$(".tile", dock).forEach((t) => t.classList.toggle("on", t.dataset.m === mod))
  document.body.classList.toggle("wind-on", mod === "wind" && !document.body.classList.contains("visitor"))
  if (!mod && focusOn) setFocus(false, true)
  if (!mod) { pw.style.display = "none"; sheetPeek = false; pw.classList.remove("peek"); syncSheet(); return }
  pw.style.display = ""
  const M = MODULES[mod]
  const keepY = !anim && P.dataset.m === mod ? P.scrollTop : 0; P.dataset.m = mod // 26a: gleiches Panel neu aufgebaut → Scrollposition bleibt
  P.innerHTML = `<div class="lockNote">Ebene gesperrt – Schloss auf der Karte lösen, um zu bearbeiten.</div><button class="grip" aria-label="Panel ein-/ausklappen"></button>${MOD_ON[mod] ? `<button class="sw sh fr ptog${MOD_ON[mod].get() ? " on" : ""}" role="switch" aria-checked="${MOD_ON[mod].get()}" aria-label="${M.title} an/aus" title="${M.title} an/aus"></button>` : ""}<button class="ppin sh${focusOn ? " on" : ""}" aria-label="Fokus" aria-pressed="${focusOn}" title="Fokus: nur dieses Werkzeug – Bühne löst nichts anderes aus, Werkzeuge springen nicht um"><svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M5 1.5h4l-.6 4 2.6 2.4H3l2.6-2.4z"/><path d="M7 8v4.5"/></svg></button><button class="pclose sh" aria-label="Panel schließen" title="Schließen (Esc)"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg></button><h2>${M.title}</h2><div class="sub">${M.sub}</div><div class="focusTag">FOKUS · ${M.title}</div>`; P.appendChild(P.querySelector(".focusTag")); P.appendChild(P.querySelector(".lockNote"))
  { const h = $("h2", P); if (h) requestAnimationFrame(() => { let fs = 22; h.style.fontSize = ""; while (h.scrollWidth > h.clientWidth + 1 && fs > 13) h.style.fontSize = --fs + "px" }) }
  foldPhoneOpen = false
  ctrls = M.build()
  if (MOD_ON[mod] && !MOD_ON[mod].get()) { const k = mod, b = button(`${TITLES[k] || M.title} einschalten`, () => { MOD_ON[k].set(true); syncDockOn(); renderPanel(); syncUI() }, "primary", true); b.classList.add("onBtn", "keepOn"); ctrls.unshift(b) } // 27a2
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
  $$(".tile", dock).forEach((t) => { const M = MODULES[t.dataset.m]; t.classList.toggle("changed", !MOD_ON[t.dataset.m] && !!(M.keys && changed(M.keys))) }) // 27a2: bei Effekten zeigt der Punkt „an“
  // Ebene / Dock-Label
  const s = S.source
  const name = srcName(s)
  const emp = isEmptyL(S.layer)
  $("#layerCard").classList.toggle("empty", emp)
  document.body.classList.toggle("lempty", emp)
  $("#emptyHintT").textContent = S.layers.length > 1 ? `EBENE ${S.layer + 1} IST LEER` : "LEERE EBENE"
  if ($("#layerName").contentEditable !== "true") $("#layerName").textContent = S.layers[S.layer].name ? S.layers[S.layer].name.toUpperCase() : emp ? "LEER" : name
  let meta = s.type === "text" ? "Text" : "Grundform"
  if (s.type === "svg") meta = s.builtin ? "SVG · eingebaut" : s.inline ? `SVG · ${fmtKB(s.inline.length)} · eingebettet` : `SVG · ${fmtKB(s.link ? s.link.size : 0)} · verknüpft`
  if (missingLink) meta = "Verknüpfung fehlt"
  if (emp) meta = "Noch kein Objekt"
  $("#layerMeta").textContent = meta
  $("#layerCard").classList.toggle("missing", !!missingLink)
  if (!formsDragging) renderFormRows()
  mixCtls.forEach((c) => c._sync && c._sync())
  const stSig = S.layer + "|" + S.layers.map((l, i) => l.id + l.blend + l.color + l.visible + l.locked + !!l.empty + l.name + (i === S.layer ? "" : layerLabel(i))).join(",")
  if (stSig !== lastStSig) { lastStSig = stSig; renderStack() }
  // Ausgabe-Leiste
  const narrow = innerWidth < 900 // 11a: am Handy kurze Beschriftung, damit die Leiste ohne Scrollen passt
  $("#aspectBtn").textContent = narrow ? (FMT_BY_ID[S.output.format] ? FMT_BY_ID[S.output.format][1] : `${S.output.w}×${S.output.h}`) : "Ausgabe " + fmtName(S.output) // 11d: am Handy nur der Name
  $("#bgMeta").textContent = stageMeta()
  const bp = $("#bgPrev"); bp.style.background = bgCss(S.background); bp.classList.toggle("off", !S.background.enabled)
  $("#bgEye").innerHTML = S.background.enabled ? EYE_ON : EYE_OFF; $("#bgCard").classList.toggle("on", mod === "hgrund")
  const cz = Math.round(S.camera.zoom * 100), moved = S.camera.x || S.camera.y
  $("#cropBtn").textContent = narrow ? `${cz} %${moved ? " ·⇄" : ""}` : `Ausschnitt ${cz} %${moved ? " · versetzt" : ""}`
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
  if (document.activeElement !== $("#projName")) $("#projName").textContent = S.meta.name
  drawWind()
  syncVReset()
}

// ---------- Rahmen F: jederzeit an/aus, Deckkraft frei – unabhängig von Hintergrund und Ausschnitt ----------
let frameOn = !!UIST.frame
function updateFrame() {
  const on = frameOn
  $("#frame").classList.toggle("on", on); $("#frameBtn").classList.toggle("on", on); $("#frame").classList.toggle("lines", UIST.frameMode === "lines")
  $("#frame").style.setProperty("--fop", UIST.frameOpacity)
  { const fl = $("#frameLbl"); if (fl) fl.textContent = on ? (UIST.frameMode === "lines" ? "Rahmen: Linien" : "Rahmen: Umfeld") : "Rahmen aus" } // 27a3
  const ob = $("#frameOpBtn"); ob.title = "Rahmen-Optionen · " + (on ? (UIST.frameMode === "lines" ? "Rahmen: Linien" : "Rahmen: Umfeld") : "Rahmen aus") + (UIST.guides === false ? " · ohne Griffe" : ""); ob.classList.toggle("dimmed", !on && UIST.guides !== false)
  const vf = $("#visFrame"); if (vf) vf.textContent = on ? "Rahmen aus" : "Rahmen an"
}
// 23a: Griffe & Hilfslinien – sichtbarer Schalter (statt nur Taste G im Ansicht-Menü)
function syncGuideBtn() {
  const b = $("#guideBtn"); if (!b) return
  const on = UIST.guides !== false
  b.classList.toggle("off", !on); b.setAttribute("aria-pressed", String(!on))
  b.innerHTML = (on ? EYE_ON : EYE_OFF) + `<span class="gl">${on ? "Griffe" : "Griffe aus"}</span><kbd>G</kbd>`
}
function toggleGuides() { UIST.guides = UIST.guides === false; uiChanged(); tick(8); toast(UIST.guides ? "Griffe & Hilfslinien <b>an</b> · G" : "Griffe & Hilfslinien <b>aus</b> – nur zum Arbeiten, Export bleibt gleich · G") }
function guideRow() {
  const el = document.createElement("div"); el.className = "row"
  el.innerHTML = `<span class="grow">Griffe zeigen <span class="gtag">G</span></span><button class="sw sh fr" role="switch" aria-label="Griffe auf der Bühne"></button>`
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
  if (!frameOn) { UIST.frameMode = "dim"; setFrame(true); toast("Rahmen · <b>Umfeld zurückgenommen</b> – F = nur Linien") }
  else if (UIST.frameMode !== "lines") { UIST.frameMode = "lines"; saveUI(); updateFrame(); frameCtls.forEach((c) => c._sync && c._sync()); toast("Rahmen · <b>nur Linien</b> – F = aus") }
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
    sectionHead("ANSICHT"),
    toggle("Rahmen zeigen", "ui.frame"),
    segCtl("Rahmen", "ui.frameMode", [["dim", "Umfeld zurück", "Außerhalb des Rahmens abgedunkelt (dunkel) bzw. aufgehellt (hell)"], ["lines", "Nur Linien", "Nur Linien und Ecken"]], true),
    slider({ label: "Deckkraft", path: "ui.frameOpacity", min: 0.2, max: 1, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) }),
    toggle("Hintergrund über den Rahmen hinaus", "ui.infinite"),
    toggle("Griffe & Hilfslinien", "ui.guides"),
    note("Nur was du beim Arbeiten siehst – ändert weder Szene noch Export. <b>F</b> schaltet durch: Umfeld zurück → nur Linien → aus. <b>G</b> = Griffe. Effekte an/aus: Schalter im Panel oder Dock-Kachel lang drücken."),
  ]
  frameCtls.forEach((c) => box.appendChild(c))
})()
document.body.classList.toggle("noguides", UIST.guides === false)
$("#visFrame").addEventListener("click", (e) => { e.stopPropagation(); setFrame(!frameOn); tick(8) })
$("#frameOpBtn").addEventListener("click", (e) => { e.stopPropagation(); $("#bgPop").classList.remove("open"); $("#framePop").classList.toggle("open") })

// ---------- Ausgabe & Hintergrund ----------
$("#cropBtn").addEventListener("click", () => { if (S.camera.zoom !== 1 || S.camera.x || S.camera.y) { resetView(); toast("Ausschnitt zurückgesetzt") } })
function setFormat(id, w, h) {
  tick(8)
  edit((p) => { Object.assign(p.output, { format: id, w, h, aspect: ratioLabel(w, h) }) })
  ALL.setCamera(fitCam(innerWidth, innerHeight)); layout(); setFrame(true); renderFmt()
}
function fmtFold() { // 27a: Format als Abschnitt der Bühne – gleiche Chips wie im Format-Popup
  const w = document.createElement("div"); w.className = "fmtIn"
  const draw = () => { const box = $("#fmtBox"), keep = box.innerHTML; renderFmt(); w.innerHTML = ""; while (box.firstChild) w.appendChild(box.firstChild); box.innerHTML = keep }
  draw(); w.addEventListener("click", (e) => { if (e.target.closest(".fchip")) setTimeout(() => { if (mod === "hgrund") renderPanel() }, 0) })
  const f = fold("format", "FORMAT", ["output"], () => fmtName(S.output), [w]); f.classList.add("keepOn"); return f
}
function renderFmt() {
  const box = $("#fmtBox"), o = S.output
  const ico = (w, h) => { const k = 14 / Math.max(w, h); return `<i style="width:${Math.max(4, Math.round(w * k))}px;height:${Math.max(4, Math.round(h * k))}px"></i>` }
  box.innerHTML = FORMATS.map(([g, list]) => `<div class="fgrp"><div class="label">${g.toUpperCase()}</div><div class="fchips">${list.map(([id, n, w, h]) =>
    `<button class="fchip sh${o.format === id ? " on" : ""}" data-id="${id}" title="${n} · ${w} × ${h} px">${ico(w, h)}<span>${n}<small>${w}×${h}</small></span></button>`).join("")}</div></div>`).join("") +
    `<div class="fgrp"><div class="label">BENUTZERDEFINIERT</div><div class="fcustom"><input id="fmtW" inputmode="numeric" aria-label="Breite in Pixel" value="${o.w}"><span>×</span><input id="fmtH" inputmode="numeric" aria-label="Höhe in Pixel" value="${o.h}"><span class="sub">px</span></div>` +
    `<div class="note" style="margin:0 0 8px">Enter übernimmt. Print-Formate bei 300 dpi. Der Standbild-Export rechnet in Formatbreite (max. 4096 px, PNG 2×/4× darüber).</div></div>`
  $$(".fchip", box).forEach((b) => b.addEventListener("click", () => { const f = FMT_BY_ID[b.dataset.id]; setFormat(f[0], f[2], f[3]) }))
  $$(".fcustom input", box).forEach((inp) => inp.addEventListener("keydown", (e) => {
    e.stopPropagation()
    if (e.key !== "Enter") return
    const fc = inp.closest(".fcustom"), w = Math.round(+$("input", fc).value), h = Math.round(+$$("input", fc)[1].value)
    if (w >= 16 && h >= 16 && w <= 8000 && h <= 8000) setFormat("custom", w, h); else toast("Breite und Höhe zwischen <b>16</b> und <b>8000</b> px")
  }))
}
$("#aspectBtn").addEventListener("click", (e) => { e.stopPropagation(); $("#bgPop").classList.remove("open"); $("#framePop").classList.remove("open"); renderFmt(); $("#fmtPop").classList.toggle("open") })
;["#1A1816", "#0B0C0F", "#ECE6DB", "#FFFFFF", "#E8461E", "#2F7BD8"].forEach((c) => {
  const b = document.createElement("button"); b.className = "swatch sh"; b.style.setProperty("--c", c); b.dataset.v = c; b.title = c
  b.addEventListener("click", () => { tick(8); edit((p) => { p.background.enabled = true; p.background.color = c }) })
  $("#bgSwatches").appendChild(b)
})
function stageMeta() { return [FMT_BY_ID[S.output.format] ? FMT_BY_ID[S.output.format][1] : `${S.output.w}×${S.output.h}`, S.background.enabled ? bgName(S.background) : "transparent", S.room.on && "Raum", S.light.enabled && "Licht"].filter(Boolean).join(" · ") } // 27a
function openBg() { tick(8); $("#framePop").classList.remove("open"); $("#fmtPop").classList.remove("open"); if (mod === "hgrund" && !sheetPeek) closePanel(); else { mod = "hgrund"; renderPanel(true) } syncUI() }
$("#bgCard").addEventListener("click", (e) => { if (e.target.closest("#bgEye")) { e.stopPropagation(); tick(8); edit((p) => (p.background.enabled = !p.background.enabled)); toast(S.background.enabled ? "Hintergrund <b>an</b> – wird exportiert" : "Hintergrund <b>aus</b> – Export transparent"); if (mod === "hgrund") renderPanel(); return } openBg() })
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
$("#projName").addEventListener("blur", (e) => { const n = e.target.textContent.trim() || "Unbenannt"; edit((p) => (p.meta.name = n.slice(0, 40))) })

// ---------- Formen der Ebene: Auswahl, Anordnen, Kombinieren ----------
let selForm = 0, arrT0 = null, arrWheelT = 0
const OPS = { union: ["∪", "Vereinen"], subtract: ["−", "Abziehen"], intersect: ["∩", "Schneiden"], diff: ["⊕", "Differenz"] }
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
    h += `<div class="frow sh${on ? " on" : ""}${hid ? " hid" : ""}" data-i="${i}" role="button" tabindex="0" title="${i === 0 ? "Basis" : OPS[S.forms[i - 1].op][1]}"><span class="op">${op || "●"}</span><span class="fn">${escX(formLabel(i))}</span><span class="ft">${i === 0 ? "Basis" : OPS[S.forms[i - 1].op][1]}</span>` +
      (one ? "" : `<span class="fx"><button class="feye" aria-label="${hid ? "Einblenden" : "Ausblenden"}" title="${hid ? "Einblenden" : "Ausblenden"}">${(hid ? EYE_OFF : EYE_ON).replace(/width="16" height="16"/, 'width="13" height="13"')}</button><button class="fdel" aria-label="Form entfernen" title="Form entfernen"><svg width="9" height="9" viewBox="0 0 10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 2l6 6M8 2L2 8"/></svg></button></span>`) + `</div>`
  }
  if (formCount() < 6) h += `<button class="frow add" id="addForm"><span class="op">+</span><span class="fn">Form hinzufügen</span></button><div class="fmenu" id="formMenu">${[["sphere", "Kugel"], ["cube", "Würfel"], ["torus", "Torus"], ["flat", "Flache Form"], ["text", "Text"], ["svg", "SVG laden …"]].map(([k, n]) => `<button class="sh" data-k="${k}" title="${n}" aria-label="${n}">${SHAPE_ICONS[k]}</button>`).join("")}</div>`
  box.innerHTML = one && tool !== "arrange" ? h.replace(/<div class="frow sh[^"]*" data-i="0"[\s\S]*?<\/div>/, "") : h
  $$(".frow[data-i]", box).forEach((b) => {
    const i = +b.dataset.i
    b.addEventListener("click", (e) => {
      if (e.target.closest(".feye")) { e.stopPropagation(); return toggleFormVis(i) }
      if (e.target.closest(".fdel")) { e.stopPropagation(); return removeForm(i) }
      tick(6); selForm = i; if (tool !== "arrange") setTool("arrange"); else { autoPanel("anord", true); renderFormRows() }
    })
  })
  const add = $("#addForm", box); if (add) add.addEventListener("click", () => { tick(6); $("#formMenu").classList.toggle("open") })
  $$("#formMenu button", box).forEach((b) => b.addEventListener("click", () => addForm(b.dataset.k)))
}
const formHidden = (i) => (i === 0 ? !!S.form.hidden : !!S.forms[i - 1].hidden)
function toggleFormVis(i) {
  const visible = formCount() - [...Array(formCount()).keys()].filter(formHidden).length
  if (!formHidden(i) && visible <= 1) return toast("Eine Form bleibt sichtbar – sonst wäre die Ebene leer")
  tick(8); edit((p) => { if (i === 0) p.form.hidden = !p.form.hidden; else p.forms[i - 1].hidden = !p.forms[i - 1].hidden })
  renderFormRows(); renderPanel(); renderMixer()
}
function removeForm(i) {
  if (formCount() < 2) return toast("Die einzige Form löschst du mit der Ebene")
  tick(10)
  const name = formLabel(i)
  edit((p) => {
    if (i === 0) { const f = p.forms.shift(); p.source = f.source; p.form.t = f.t; p.form.hidden = !!f.hidden } // nächste Form wird Basis
    else p.forms.splice(i - 1, 1)
    if (p.form.hidden && p.forms.every((f) => f.hidden)) p.form.hidden = false // eine Form bleibt immer sichtbar
  })
  selForm = 0; refreshCustomShape(); renderFormRows(); renderPanel(); renderMixer(); syncUI()
  toast(`<b>${escX(name)}</b> entfernt` + (i === 0 ? " – nächste Form ist jetzt Basis" : ""), () => undo(-1))
}
function addForm(k) {
  if (k === "svg") { pendingFormSvg = Date.now(); $("#fileIn").click(); return }
  const n = S.forms.length, txt = k === "text", flat = k === "flat"
  edit((p) => p.forms.push({ source: txt ? clone(lastText || TEXT_DEF) : flat ? clone(lastFlat || FLAT_DEF) : { type: "primitive", shape: k }, op: "union", t: { ...clone(DEFAULT.form.t), x: 0.9 - n * 0.3, y: 0.35 - n * 0.25, s: 0.6 } }))
  selForm = n + 1; setTool("arrange"); toast(`<b>${txt ? "Text" : flat ? "Flache Form" : NAMES[k]}</b> hinzugefügt – ziehen zum Verschieben, unter „Form“ die Operation wählen`)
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
    if (isLocked()) return toast("Ebene ist <b>gesperrt</b>")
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
        edit((p) => { getT(p, i)[kind] = v }, { live: true }); info.textContent = (kind === "sx" ? "Breite " : "Höhe ") + Math.round(v * 100) + " %"; syncUI(); return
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
      if (kind === "scale") info.textContent = "Größe " + Math.round(getT(S, i).s * 100) + " %"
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
    const ei = engIdx(Math.min(selForm, formCount() - 1)), b = ei < 0 ? null : engine.formBox(ei), r = stage.getBoundingClientRect()
    if (b) { fb.style.left = b.x0 - 8 + "px"; fb.style.top = b.y0 - 8 + "px"; fb.style.width = b.x1 - b.x0 + 16 + "px"; fb.style.height = b.y1 - b.y0 + 16 + "px"; fb.querySelector("span").textContent = `${Math.min(selForm, formCount() - 1) + 1} · ${formLabel(Math.min(selForm, formCount() - 1))}`; fb.classList.add("on") }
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
  get furLen() { return S.paint && S.paint.furOnly ? [["here", "here", "Fell hinmalen"], ["paint", "longer", "Länger"], ["shrink", "shorter", "Kürzer"], ["erase", "rub", "Wegnehmen"]] : [["paint", "longer", "Länger"], ["shrink", "shorter", "Kürzer (bis kahl)"], ["erase", "reset", "Zurücksetzen"]] },
  relief: [["paint", "inflate", "Aufblasen"], ["shrink", "dent", "Eindrücken"], ["smooth", "smooth", "Glätten"], ["erase", "reset", "Zurücksetzen"]],
  furThick: [["paint", "grow", "Dicker"], ["shrink", "shrink", "Dünner"], ["erase", "reset", "Zurücksetzen"]],
  furCol: [["paint", "color", "Fellfarbe auftragen"], ["erase", "rub", "Fellfarbe wegnehmen"]],
  comb: [["paint", "comb", "Kämmen – Haare folgen dem Strich"], ["erase", "reset", "Zurücksetzen – Haare wachsen wieder normal"]],
  dens: [["paint", "thin", "Ausdünnen"], ["erase", "back", "Zurückholen"]],
  size: [["paint", "grow", "Größer"], ["shrink", "shrink", "Kleiner"], ["erase", "reset", "Zurücksetzen"]],
  color: [["paint", "color", "Farbe auftragen"], ["erase", "rub", "Farbe wegnehmen"]],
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
const HINTS = { paint: "Malen auf der Form · [ ] Pinselgröße · X Ausdünnen/Zurückholen · Alt+Ziehen dreht", rotate: "Ziehen dreht die Ansicht · Mausrad zoomt · Leertaste verschiebt · K Standbild", shape: "Ziehen verformt · Pinch staucht/dehnt · Mausrad zoomt · D = Ansicht", arrange: "Form antippen · ziehen verschiebt · Ecken skalieren · Kanten strecken · ◯ dreht · ◉ kippt (⇧ = 15°) · D = Ansicht" }
// Hinweis bricht zwischen den Teilen um (nie mitten im Teil); Platz = bis kurz vor den Werkzeug-Schalter
function setHint(t) { $("#hint").innerHTML = t.split(" · ").map((x) => `<span>${x}</span>`).join(" · ") + ' · <button id="keysBtn" title="Navigation & Tastenkürzel (?)">? Kürzel</button>'; placeTool() }
// Übersicht Navigation & Tastenkürzel (später Teil der How-to-Seite) + Notausgang fürs Scrollrad
function toggleKeys(on) { const k = $("#keys"); if (on === undefined) on = !k.classList.contains("open"); k.classList.toggle("open", on); if (on) requestAnimationFrame(() => $("#wheelSeg")._place && $("#wheelSeg")._place()) }
$("#hint").addEventListener("click", (e) => { if (e.target.closest("#keysBtn")) { tick(8); toggleKeys(true) } })
$("#keys").addEventListener("click", (e) => { if (e.target.id === "keys" || e.target.closest("#keysClose")) toggleKeys(false) })
seg($("#wheelSeg"), UIST.wheel, (v) => { UIST.wheel = v; wheelKind = null; saveUI(); tick(8) })
let toolPrevMod = null // 12a: Panel, das vor Anordnen/Verformen offen war
function setTool(t, quiet) {
  if (mod !== "formen" && mod !== "anord" && mod !== "malen") toolPrevMod = mod
  tool = t === "shape" || t === "arrange" || t === "paint" ? t : "rotate"
  if (tool !== "rotate" && isLocked()) { toast("Ebene ist <b>gesperrt</b> – nur drehen"); tool = "rotate" }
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
    else if (!sessionStorageGet("tool-hint")) { sessionStorageSet("tool-hint", 1); toast("Nochmal antippen öffnet die <b>Einstellungen</b> des Werkzeugs") }
  }))
})()
function placeTool() {
  const d = $("#dockW").getBoundingClientRect(), t = $("#toolW")
  if (innerWidth < 900) {
    t.style.left = "auto"; t.style.right = "16px"; t.style.bottom = innerHeight - d.top + 10 + "px"
    $("#camW").style.bottom = innerHeight - d.top + 10 + "px"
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
    cam.style.bottom = (h.style.display === "none" ? 36 : 36 + h.offsetHeight + 14) + "px"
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
function setCamFree() { if (camFree) return; camFree = true; $("#vname").textContent = "Frei"; $("#vname").classList.add("free"); $$("#vcube .vf").forEach((f) => f.classList.remove("on")); syncVReset() }
// Reset-Knopf nur kräftig, wenn es etwas zurückzusetzen gibt
function syncVReset() { const b = $("#vreset"); if (b) b.classList.toggle("idle", !camFree && camView === "front" && S.camera.zoom === 1 && !S.camera.x && !S.camera.y) }
function resetHome() { setCrop({ zoom: 1, panX: 0, panY: 0 }, true); pickView ? pickView("front") : ALL.setView("front"); syncVReset() }
// Ansichtswürfel
const VNAMES = { front: "Vorn", back: "Hinten", side: "Rechts", left: "Links", top: "Oben", bottom: "Unten" }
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
    g.setAttribute("aria-label", `Ebene ${i + 1} nach vorn holen`)
    g.innerHTML = `<span class="sh fr"><b>${escX(layerLabel(i))}</b><em style="font-style:normal">${i + 1}/${n}${L.blend !== "normal" ? " · " + BLEND_NAMES[L.blend] : ""}</em></span>`
    g.addEventListener("click", () => { stackDir = 1; switchLayer(i) })
    box.appendChild(g)
  }
  // ganz hinten: Geisterkarte zum Anlegen (solange Platz ist)
  const canAdd = n < MAX_LAYERS
  if (canAdd) {
    $$(".lghost", box).forEach((g) => (g.style.top = parseFloat(g.style.top) + ADD_P + "px"))
    const a = document.createElement("button"); a.className = "lghost addg sh fr"; a.style.top = "0px"; a.style.setProperty("--s", 1 - (back + 1) * 0.045); a.style.zIndex = 0
    a.setAttribute("aria-label", "Neue leere Ebene"); a.title = "Neue leere Ebene – Grundform, Text oder SVG wählen (Kopie: Menü der Ebene)"
    a.innerHTML = `<span class="sh fr"><b>+</b><em style="font-style:normal">Neue Ebene</em></span>`
    a.addEventListener("click", (e) => { e.stopPropagation(); tick(8); addLayer() })
    box.insertBefore(a, box.firstChild)
  }
  $("#lstack").style.paddingTop = back * GHOST_P + (canAdd ? ADD_P : 0) + "px"
  const L = S.layers[S.layer]
  syncCard()
  $("#lyrTag").innerHTML = n > 1 ? `<span>Ebene ${S.layer + 1}/${n}<button class="lcdot" id="cCol" style="--dc:${lcolOf(L)}" title="Ebenenfarbe" aria-label="Ebenenfarbe"></button></span>` +
    `<button class="bchip sh${L.blend !== "normal" ? " set" : ""}" id="cBlend" title="Mischmodus – wie diese Ebene mit den Ebenen dahinter verrechnet wird">${ICN.lblend[L.blend] || ""}${BLEND_NAMES[L.blend]}</button>` +
    (L.hull && hullName(L) ? hullChip(L, "cHull") : "") +
    (linkMates(S.layer).length ? `<button class="bchip sh set lkc" id="cLink" title="Verknüpft – Verschieben, Drehen und Skalieren wirken auf alle">${LINK_IC}${linkMates(S.layer).length + 1}</button>` : "") +
    (L.visible ? "" : "<span>ausgeblendet</span>") : ""
  if ($("#cHull")) $("#cHull").addEventListener("click", (e) => { e.stopPropagation(); openHull(S.layer) })
  if ($("#cLink")) $("#cLink").addEventListener("click", (e) => { e.stopPropagation(); toggleMixer(true) })
  if (n > 1) { $("#cBlend").addEventListener("click", (e) => { e.stopPropagation(); openBlend(e.currentTarget, S.layer) }); $("#cCol").addEventListener("click", (e) => { e.stopPropagation(); openCol(e.currentTarget, S.layer) }) }
  if (anim && !reduce) { card.classList.remove("swapin", "swapback"); void card.offsetWidth; card.classList.add(stackDir < 0 ? "swapback" : "swapin") }
  stackDir = 1
}
let stackDir = 1, stackT = 0
const LOCK_ON = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2.5" y="6" width="9" height="6.5"/><path d="M4.5 6V4.2a2.5 2.5 0 015 0V6"/></svg>'
const LOCK_OFF = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2.5" y="6" width="9" height="6.5"/><path d="M4.5 6V4.2a2.5 2.5 0 014.8-1"/></svg>'
const EYE_S = (on) => (on ? EYE_ON : EYE_OFF).replace('width="16" height="16"', 'width="15" height="15"')
// 18a: Effekt-Schalter je Ebene – auf der Karte (Desktop) und im Ebenen-Blatt (Handy). Werte bleiben erhalten
const FX = [
  ["glow", "glow.enabled", "Glow"], ["fur", "fur.enabled", "Fell"], ["wind", "wind.enabled", "Wind"],
  ["deform", "fx.deform", "Verformer", (d) => (d.deform || []).length > 0], ["paint", "fx.paint", "Gemaltes", (d) => !!(d.paint && (d.paint.d || d.paint.v1))],
  ["wuchs", "grow.on", "Wachstum", (d) => !!(d.grow && (d.grow.seeds || []).length)], // 26a
  ["wire", "fx.wire", "Drahtgitter", () => S.hud.wire.shape !== "off" && (S.hud.wire.show !== "scan" || touchHas("scan"))], // 26a3 · 27b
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
  if (S.layers[i].locked) return toast("Ebene ist <b>gesperrt</b>")
  const v = !fxGet(i, path); tick(8)
  if (i === S.layer) setP(path, v)
  else { edit((p) => { const L = p.layers[i]; L.data = L.data || {}; set(L.data, path, v) }); const x = LE[i]; if (x) x.eng.update(flatFor(i)) }
  syncDockOn(); renderStack(); renderMixer(); if (mod) renderPanel()
}
// 26a2: was auf einer Ebene gemalt ist – als lesbare Liste
const PAINT_NAMES = { dens: "Dichte", size: "Größe", color: "Farbe", fur: "Fell", relief: "Relief", comb: "Kämmen" }
function paintWhat(i) { const x = LE[i]; if (!x || !x.eng.paintUsage) return ""; const u = x.eng.paintUsage(); return Object.keys(PAINT_NAMES).filter((k) => u[k]).map((k) => PAINT_NAMES[k]).join(" · ") }
function fxRow(i) {
  const d = fxData(i), el = document.createElement("div"); el.className = "fxrow"
  FX.filter((f) => !f[3] || f[3](d)).forEach(([k, path, name]) => {
    const on = fxGet(i, path), b = document.createElement("button")
    b.className = "fxb sh" + (on ? " on" : ""); b.title = `${name} ${on ? "aus" : "ein"}schalten – Einstellungen bleiben`
    if (k === "paint") { const w = paintWhat(i); b.title = `Gemaltes${w ? ": " + w : ""} – ${on ? "ausblenden" : "einblenden"} (bleibt erhalten). Löschen im Panel Malen` } // 26a2
    b.setAttribute("aria-label", b.title)
    b.innerHTML = fxIcon(k); b.addEventListener("click", (e) => { e.stopPropagation(); fxToggle(i, path) }); el.appendChild(b)
  })
  return el
}
// 18b: Effekte von einer anderen Ebene übernehmen – Gruppen wählbar; Gemaltes und Hülle bleiben (hängen an der Form)
const XFER = [
  ["glow", "Glow", ["glow"]], ["fur", "Fell", ["fur"]], ["wind", "Wind", ["wind"]],
  ["look", "Farbe & Darstellung", ["form.color", "form.grad", "form.pointSize", "form.particle", "form.depth", "form.core", "form.fog", "form.edge", "form.back"]],
  ["deform", "Verformer", ["deform"]], ["grow", "Wachstum", ["grow"]], ["motion", "Animation & Tempo", ["motion"]],
]
function openXfer(i) { if (i !== S.layer) { stackDir = 1; switchLayer(i) } if (isPhone()) toggleMixer(false); mod = "xfer"; renderPanel(true); tick(6) }
function doXfer() {
  const j = S.layers.findIndex((l) => l.id === UIST.xferFrom), X = UIST.xfer || {}
  if (j < 0 || j === S.layer) return toast("Erst eine Ebene wählen, von der übernommen wird")
  const groups = XFER.filter(([k]) => X[k] !== false); if (!groups.length) return toast("Nichts angehakt")
  const src = fxData(j), tempo = S.layers[j].motion
  edit((p) => {
    groups.forEach(([k, , paths]) => paths.forEach((q) => { const v = get(src, q); if (v !== undefined) set(p, q, clone(v)) }))
    if (X.motion !== false) p.layers[p.layer].motion = tempo
  })
  tick(12); renderStack(); renderMixer(); renderPanel()
  toast(`${groups.length > 2 ? groups.length + " Bereiche" : groups.map((g) => g[1]).join(" + ")} von <b>${escX(layerLabel(j))}</b> übernommen`)
}
function syncCard() {
  { const old = $("#cFx"), row = fxRow(S.layer); row.id = "cFx"; if (old) old.replaceWith(row); else $("#lyrTag").after(row) }
  const L = S.layers[S.layer], c = $("#layerCard")
  $("#cEye").innerHTML = EYE_S(L.visible); $("#cEye").classList.toggle("on", !L.visible); $("#cEye").title = $("#cEye").ariaLabel = L.visible ? "Ausblenden" : "Einblenden"
  $("#cLock").innerHTML = L.locked ? LOCK_ON : LOCK_OFF; $("#cLock").classList.toggle("on", L.locked); $("#cLock").title = $("#cLock").ariaLabel = L.locked ? "Entsperren" : "Sperren"
  c.classList.toggle("locked", L.locked)
  $("#cDel").style.display = S.layers.length < 2 ? "none" : ""
  $("#cDup").disabled = S.layers.length >= MAX_LAYERS; $("#cDup").title = S.layers.length >= MAX_LAYERS ? `Höchstens ${MAX_LAYERS} Ebenen` : "Duplizieren"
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
function toggleLock() { tick(8); edit((p) => (p.layers[p.layer].locked = !p.layers[p.layer].locked)); syncCard(); renderMixer(); toast(isLocked() ? "Ebene <b>gesperrt</b>" : "Ebene entsperrt") }
$("#cEye").addEventListener("click", () => { tick(8); edit((p) => (p.layers[p.layer].visible = !p.layers[p.layer].visible)); renderStack(); renderMixer() })
$("#cLock").addEventListener("click", toggleLock)
$("#cDup").addEventListener("click", () => { if (S.layers.length >= MAX_LAYERS) return; tick(8); addLayer("dup") })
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
  $("#lmenuBox [data-a=del]").disabled = S.layers.length < 2 || isLocked(); $("#lmenuBox [data-a=up]").disabled = S.layer >= S.layers.length - 1 || isLocked(); $("#lmenuBox [data-a=down]").disabled = S.layer <= 0 || isLocked(); $("#lmenuBox [data-a=hull]").disabled = S.layers.length < 2 || isLocked(); $("#lmenuBox [data-a=xfer]").disabled = S.layers.length < 2 || isLocked()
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
  $("#mixSub").textContent = n > 1 ? `${n} Ebenen · oben = vorn` : "eine Ebene · + Ebene legt eine weitere an"
  for (let i = n - 1; i >= 0; i--) {
    const L = S.layers[i], act = i === S.layer
    const r = document.createElement("div"); r.className = "mrow sh fr" + (act ? " on" : "") + (L.visible ? "" : " off")
    r.innerHTML = `<div class="mtop"><canvas class="sh fr" width="128" height="96" data-i="${i}"></canvas>
      <div class="mname"><b><button class="lcdot" style="--dc:${lcolOf(L)}" title="Ebenenfarbe" aria-label="Ebenenfarbe"></button>${escX(layerLabel(i))}</b><span>Ebene ${i + 1}${act ? " · <i>aktiv</i>" : " · antippen zum Bearbeiten"}</span></div>
      <div class="mbtns"><button class="eye sh${L.visible ? "" : " off"}" aria-label="${L.visible ? "Ausblenden" : "Einblenden"}" title="${L.visible ? "Ausblenden" : "Einblenden"}">${L.visible ? EYE_ON : EYE_OFF}</button>
      <button class="lock sh${L.locked ? " on" : ""}" aria-label="${L.locked ? "Entsperren" : "Sperren"}" title="${L.locked ? "Entsperren" : "Sperren"}">${L.locked ? LOCK_ON : LOCK_OFF}</button>
      <button class="up sh" aria-label="Nach vorn" title="Nach vorn"${i === n - 1 || L.locked ? " disabled" : ""}>↑</button><button class="dn sh" aria-label="Nach hinten" title="Nach hinten"${i === 0 || L.locked ? " disabled" : ""}>↓</button>
      <button class="del sh" aria-label="Löschen" title="Löschen"${n < 2 || L.locked ? " disabled" : ""}>×</button></div></div>
      <div class="mctl"></div>`
    // Formen der Ebene als Unterzeilen (bei mehr als einer Form) – Auge und ✕ wie auf der Karte
    const LD = act ? S : { ...S, ...L.data }
    if (LD.forms && LD.forms.length) {
      const sub = document.createElement("div"); sub.className = "msub"
      const rows = [{ src: LD.source, hid: !!LD.form.hidden, op: "" }].concat(LD.forms.map((f) => ({ src: f.source, hid: !!f.hidden, op: f.op })))
      sub.innerHTML = rows.map((f, k) => `<div class="frow${f.hid ? " hid" : ""}" data-k="${k}"><span class="op">${k ? OPS[f.op][0] : "●"}</span><span class="fn">${escX(f.src.type === "svg" ? (f.src.name || "SVG").replace(/\.svg$/i, "").toUpperCase() : NAMES[f.src.shape] || "FORM")}</span><span class="ft">${k ? OPS[f.op][1] : "Basis"}</span>` +
        (act ? `<span class="fx"><button class="feye" aria-label="${f.hid ? "Einblenden" : "Ausblenden"}">${(f.hid ? EYE_OFF : EYE_ON).replace(/width="16" height="16"/, 'width="13" height="13"')}</button><button class="fdel" aria-label="Form entfernen"><svg width="9" height="9" viewBox="0 0 10 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2 2l6 6M8 2L2 8"/></svg></button></span>` : "") + `</div>`).join("")
      if (act) $$(".frow", sub).forEach((b) => { const k = +b.dataset.k; $(".feye", b).addEventListener("click", () => toggleFormVis(k)); $(".fdel", b).addEventListener("click", () => removeForm(k)) })
      else sub.title = "Ebene antippen, um ihre Formen zu bearbeiten"
      $(".mtop", r).after(sub)
    }
    const ctl = $(".mctl", r)
    const op = slider({ label: "Deckkraft", path: `layers.${i}.opacity`, min: 0, max: 1, step: 0.01, unit: "%" })
    // 11d: „Tempo“ statt „Bewegung“ – bremst Wind, Böen, Drehen … dieser Ebene, steht aber nie ganz still (min. 5 %)
    const mo = slider({ label: "Tempo", path: `layers.${i}.motion`, min: 0.05, max: 2, step: 0.05, unit: "%", fmt: (v) => Math.round(v * 100) })
    mo.title = "Tempo der Ebene: wirkt auf Wind, Böen, Turbulenz, Drift, Drehen und Fell-Wabern (5–200 %)"
    const bl = document.createElement("div"); bl.className = "mblend"
    bl.innerHTML = `<div class="label">Mischmodus</div><button class="bchip sh${L.blend !== "normal" ? " set" : ""}">${ICN.lblend[L.blend] || ""}${BLEND_NAMES[L.blend]}</button>` +
      (n > 1 ? `<span class="mhull"><span class="label">Hülle</span>${hullChip(L)}</span>` : "") +
      (n > 1 ? `<span class="mhull"><span class="label">Kette</span>${linkChip(i)}</span>` : "")
    $(".bchip", bl).addEventListener("click", (e) => { e.stopPropagation(); openBlend(e.currentTarget, i) })
    if (n > 1) { $$(".mhull .lkc", bl).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); if (b.dataset.a === "align") return linkAlign(); if (L.locked) return toast("Ebene ist <b>gesperrt</b>"); linkToggle(i) })) }
    if (n > 1) $(".mhull .bchip:not(.lkc)", bl).addEventListener("click", (e) => { e.stopPropagation(); if (L.locked) return toast("Ebene ist <b>gesperrt</b>"); openHull(i) })
    const fxw = document.createElement("div"); fxw.className = "mfx"; fxw.innerHTML = '<div class="label">Effekte</div>'; fxw.appendChild(fxRow(i))
    if (n > 1) { const xb = document.createElement("button"); xb.className = "bchip sh xfb"; xb.textContent = "übernehmen …"; xb.title = "Effekte von einer anderen Ebene übernehmen"; xb.addEventListener("click", (e) => { e.stopPropagation(); if (L.locked) return toast("Ebene ist <b>gesperrt</b>"); openXfer(i) }); fxw.appendChild(xb) }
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
    r.innerHTML = `<button class="mstage"><span class="bgPrev${S.background.enabled ? "" : " off"}" style="background:${bgCss(S.background)}"></span><span><b>BÜHNE</b><span>${escX(stageMeta())}</span></span></button>`
    $(".mstage", r).addEventListener("click", () => { tick(8); toggleMixer(false); mod = "hgrund"; renderPanel(true) })
    box.appendChild(r)
  }
  requestAnimationFrame(() => $$(".segx", box).forEach((s) => s._place && s._place()))
  const tot = LE.reduce((a, x) => a + x.eng.count, 0)
  $("#mixBudget").textContent = `${tot.toLocaleString("de-DE")} Partikel gesamt` + (n > 1 ? ` · geteilt nach Größe` : "") + (n >= MAX_LAYERS ? ` · max. ${MAX_LAYERS} Ebenen` : "")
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
      if (S.layers.length < 2) toast("Mischmodus wirkt erst mit einer <b>zweiten Ebene</b> dahinter")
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
const LOOKS = [
  { id: "typo", name: "Typo", tip: "Text mit Fell · wächst aus dem Boden",
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M5 5V4h12v1M11 4v14M8.5 18h5"/></g>',
    set: { source: { type: "text", text: "PHASIK", font: "heavy", weight: "bold", italic: false, tracking: 0.04, leading: 1, width: 1, align: "center", fit: false, caps: true, kern: true },
      form: { extrusion: 0.45, pointSize: 0.85, depth: 0.75 }, fur: { enabled: true, length: 0.14, share: 0.3, waber: 0.45, thickness: 0.8 },
      wind: { strength: 0.25, turbulence: 0.25, trails: 0.4 },
      motion: { introStyle: "grow", spin: 0.08, drift: 0.4 },
      background: { enabled: true, type: "radial", color: "#2A211C", color2: "#0E0C0B", cx: 0.5, cy: 0.45, spread: 1.1 } } },
  { id: "specimen", name: "Specimen", tip: "Scan & HUD-Tracker · Tech-Look",
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 8V4h4M14 4h4v4M18 14v4h-4M8 18H4v-4"/><circle cx="11" cy="11" r="2.6"/><path d="M11 6v2.4M11 13.6V16M6 11h2.4M13.6 11H16" opacity=".6"/></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { fill: "volume", pointSize: 0.85, depth: 0.85, core: 0.35, fog: 0.3 },
      wind: { strength: 0.15, gust: 0.2, trails: 0.3 }, motion: { introStyle: "scan", spin: 0.25, drift: 0.3 },
      interaction: { touch: "scan" }, hud: { style: "tech" },
      background: { enabled: true, type: "radial", color: "#1C2226", color2: "#07090B", cx: 0.5, cy: 0.5, spread: 1.15 } } },
  { id: "pelz", name: "Pelz", tip: "Fell im Wind · hell wie Papier",
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><ellipse cx="11" cy="12" rx="6" ry="4"/><path d="M6 9l-1.5-3M9 8l-.5-3.5M13 8l.5-3.5M16 9l1.5-3M5 14l-2 2M17 14l2 2"/></g>',
    set: { source: { type: "primitive", shape: "torus" }, form: { pointSize: 0.9 }, fur: { enabled: true, mode: "fur", length: 0.55, share: 0.6, waber: 0.55 },
      wind: { strength: 0.35, turbulence: 0.35, trails: 0.4 }, motion: { introStyle: "grow", spin: 0.12 },
      background: { enabled: true, type: "linear", angle: 180, color: "#F3EEE6", color2: "#D8CFC2" } } },
  { id: "glut", name: "Glut", tip: "Glow & Funkenflug · dunkel",
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M11 18c-3.3 0-5-2.2-5-4.6 0-3.4 3.5-4.6 3.5-8.4 2.8 1.6 6.5 4.3 6.5 8.4 0 2.4-1.7 4.6-5 4.6z"/><path d="M15.5 4.5l.8-1.2M18 7.5l1.2-.6M6 4l-.6-1" opacity=".6"/></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { color: "#FF7A3A", fill: "volume", core: 0.4 },
      glow: { enabled: true, outer: 0.6, inner: 0.45, radius: 0.6, color: "#FF6A2A" }, wind: { strength: 0.45, turbulence: 0.3, trails: 0.6, spark: 0.65, sparkLife: 0.6 },
      motion: { introStyle: "cloud", spin: 0.1 }, background: { enabled: true, type: "radial", color: "#3A1A0E", color2: "#080606", cx: 0.5, cy: 0.6, spread: 1 } } },
  { id: "signal", name: "Signal", tip: "SVG & Glitch · hell",
    icon: '<g fill="currentColor"><rect x="3" y="5" width="10" height="2.2"/><rect x="7" y="9.5" width="12" height="2.2"/><rect x="4" y="14" width="9" height="2.2"/><rect x="15" y="5" width="3" height="2.2" opacity=".45"/></g>',
    set: { source: { type: "svg", builtin: "as-logo", name: "AS-Logo", mode: "all" }, form: { extrusion: 0.6, color: "#1A1816", pointSize: 0.9 },
      wind: { strength: 0.2, trails: 0.35 }, motion: { introStyle: "scan", spin: 0 },
      interaction: { touch: "glitch", glitch: { look: "kanal", colorA: "#E8461E", colorB: "#2F7BD8" } },
      background: { enabled: true, type: "color", color: "#ECE6DB" } } },
  { id: "stroemung", name: "Strömung", tip: "Kraftfelder & lange Trails",
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M3 8c4-3 8 3 12 0s3-2 4-2M3 13c4-3 8 3 12 0s3-2 4-2M3 18c4-3 8 3 12 0" /></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { particle: { shape: "line", spin: 0.5, follow: true }, pointSize: 1.1 },
      wind: { strength: 0.6, turbulence: 0.2, trails: 0.85, vortices: [{ type: "swirl", x: 1.2, y: 0.4, z: 0, r: 0.9, s: 0.8, a: [0, 0, 1], len: 4 }, { type: "flow", x: -1.1, y: -0.4, z: 0, r: 0.8, s: 0.7, a: [0, 1, 0], len: 2 }] },
      motion: { introStyle: "swirl", spin: 0.15 }, background: { enabled: true, type: "linear", angle: 160, color: "#13202E", color2: "#05070B" } } },
  // 12b: neu
  { id: "galaxie", name: "Galaxie", tip: "Gestreckte Scheibe · gekippt, leuchtender Kern",
    icon: '<g fill="none" stroke="currentColor" stroke-width="1.3"><ellipse cx="11" cy="11" rx="8.5" ry="3.2" transform="rotate(-18 11 11)"/><circle cx="11" cy="11" r="1.8" fill="currentColor" stroke="none"/><ellipse cx="11" cy="11" rx="5" ry="1.8" transform="rotate(-18 11 11)" opacity=".55"/></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { fill: "volume", pointSize: 0.75, depth: 0.8, core: 0.7, fog: 0.2, color: "#DCE4FF", t: { s: 0.85, sx: 2.1, sy: 2.1, sz: 0.14, rx: 62, rz: -16 } },
      glow: { enabled: true, outer: 0.5, inner: 0.55, radius: 0.55, color: "#8FA6FF" }, wind: { strength: 0.12, gust: 0.15, trails: 0.45, turbulence: 0.2 },
      motion: { introStyle: "swirl", spin: 0, drift: 0.35 }, background: { enabled: true, type: "radial", color: "#141A2E", color2: "#04050A", cx: 0.5, cy: 0.5, spread: 1.2 } } },
  { id: "tusche", name: "Tusche", tip: "Kleckse auf Papier · weicher Hof",
    icon: '<g fill="currentColor"><circle cx="8" cy="9" r="3.4"/><circle cx="13.5" cy="12.5" r="2.4" opacity=".7"/><circle cx="15.5" cy="6.5" r="1.3" opacity=".5"/><circle cx="6" cy="15" r="1.1" opacity=".5"/></g>',
    set: { source: { type: "primitive", shape: "sphere" }, form: { fill: "volume", color: "#1A1816", pointSize: 1.35, core: -0.35, depth: 0.6, particle: { shape: "blob", spin: 0.9, follow: false } },
      glow: { enabled: true, outer: 0.45, inner: 0.25, radius: 0.7, color: "#1A1816", curve: "haze" }, wind: { strength: 0.2, turbulence: 0.45, trails: 0.5 },
      motion: { introStyle: "cloud", spin: 0.05, drift: 0.5 }, background: { enabled: true, type: "color", color: "#F1ECE3" } } },
]
// tief zusammenführen: Look-Werte über die Standardwerte (so ist jeder Look reproduzierbar, egal was vorher eingestellt war)
const deepMerge = (a, b) => { if (!b || typeof b !== "object" || Array.isArray(b)) return b === undefined ? a : clone(b); const o = { ...(a || {}) }; for (const k in b) o[k] = deepMerge(a ? a[k] : undefined, b[k]); return o }
let curLook = null
function applyLook(L) {
  if (isLocked()) return toast("Ebene ist <b>gesperrt</b>")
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
  toast(`Look <b>${L.name}</b> · ${L.tip} – rückgängig mit ⌘Z`, () => undo(-1))
}
function renderLooks() { $$("#looks .lk").forEach((b) => b.classList.toggle("cur", b.dataset.id === curLook)); $$(".lgrid button").forEach((b) => b.classList.toggle("cur", b.dataset.id === curLook)) }
;(() => {
  const box = $("#looks"); box.setAttribute("aria-label", "Looks"); const tip = box.querySelector(".tipx")
  LOOKS.forEach((L) => {
    const b = document.createElement("button"); b.className = "lk sh ready"; b.dataset.id = L.id; b.title = `${L.name} – ${L.tip}`; b.setAttribute("aria-label", `Look ${L.name}`)
    b.innerHTML = `<svg viewBox="0 0 22 22">${L.icon}</svg>`
    b.addEventListener("pointerenter", () => { if (tip) tip.textContent = `${L.name} · ${L.tip}` })
    b.addEventListener("click", () => { tick(8); applyLook(L) })
    box.appendChild(b)
  })
})()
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
      const layerName = top !== el && top.nodeName.toLowerCase() === "g" ? (top.getAttribute("data-name") || top.getAttribute("id") || "Ebene").replace(/_/g, " ") : ""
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
    if (!g.name) g.name = split === "layers" ? x.layer || "Ohne Ebene" : x.name || (!x.fill && stroke === "line" ? "Kontur" : "")
  }
  let list = Array.from(groups.values())
  // zu viele Teile: die größten bleiben, der Rest wird ein Teil „Rest“
  const lim = Math.max(1, Math.min(MAX_LAYERS, an.room || MAX_LAYERS))
  if (list.length > lim) {
    list.sort((a, b) => b.area - a.area)
    const rest = list.slice(lim - 1), keep = list.slice(0, lim - 1)
    const r = { keep: new Set(), area: 0, z: 0, colors: [], stops: null, name: "Rest" }
    rest.forEach((g) => { g.keep.forEach((k) => r.keep.add(k)); r.area += g.area; r.z = Math.max(r.z, g.z); r.colors.push(...g.colors) })
    list = keep.concat([r])
  }
  list.sort((a, b) => a.z - b.z) // Malreihenfolge: hinten zuerst
  list.forEach((g, k) => { g.color = avgHex(g.colors); if (!g.name) g.name = (split === "shapes" ? "Form " : "Fläche ") + (k + 1) })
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
      const h = document.createElement("div"); h.className = "imphead"; h.innerHTML = `<b class="px">SVG AUFTEILEN</b><span>${escX(name)} · ${an.nShapes} Formen${an.nStroke ? ` · ${an.nStroke} ohne Füllung` : ""}</span>`; box.appendChild(h)
      const one = IMP.look === "front"
      box.appendChild(segCtl("Darstellung", null, [["card", IMP_ICN.card, "Pappen – jede Fläche wird eine flache Ebene mit ihren Originalfarben"], ["front", IMP_ICN.front, "Nur Front – Phasik baut das Volumen, Flanken per Verlauf Front ↔ Flanke"]], true, { get: () => IMP.look, pick: (v) => { IMP.look = v; render() } }))
      if (!one) {
        const opts = [["one", IMP_ICN.one, "Als eine Ebene (wie bisher)"], ...(an.nLayers > 1 ? [["layers", IMP_ICN.layers, `Nach Illustrator-Ebenen (${an.nLayers})`]] : []), ["shapes", IMP_ICN.shapes, `Nach Einzelformen (${an.nShapes})`], ["color", IMP_ICN.color, `Nach Farbe (${an.nColors})`]]
        if (IMP.split === "layers" && an.nLayers < 2) IMP.split = "color"
        box.appendChild(segCtl("Aufteilen", null, opts, true, { get: () => IMP.split, pick: (v) => { IMP.split = v; render() } }))
        if (an.nStroke) box.appendChild(segCtl("Kontur ohne Füllung", null, [["line", IMP_ICN.line, "Als Linie"], ["fill", IMP_ICN.fill, "Füllen"], ["ignore", IMP_ICN.ignore, "Ignorieren"]], true, { get: () => IMP.stroke, pick: (v) => { IMP.stroke = v; render() } }))
      }
      let info = ""
      if (one) info = an.front ? `Nur die vorderste Fläche wird importiert, Phasik extrudiert sie. Fläche vorn in Originalfarben, Partikel mit Verlauf <b>Front ↔ Flanke</b>.` : "Keine gefüllte Fläche gefunden."
      else if (IMP.split === "one") info = "Alles in einer Ebene – wie bisher."
      else {
        const { list } = svgGroups({ ...an, room }, IMP.split, IMP.stroke)
        info = `<div class="impparts">${list.map((g) => `<span><i style="background:${g.color}"></i>${escX(g.name)}</span>`).join("")}</div>`
          + (room < 2 ? `Es ist nur noch Platz für <b>eine</b> Ebene – erst Ebenen löschen oder „eine Ebene“ wählen.` : `Wird <b>${list.length} Ebene${list.length > 1 ? "n" : ""}</b> (max. ${room}) und ersetzt die aktuelle. Jede Fläche flach mit Originalfarben – beim Drehen der „Pappen“-Look.`)
      }
      box.appendChild(note(info))
      const row = document.createElement("div"); row.className = "improw"
      row.appendChild(button("Abbrechen", () => close(null)))
      row.appendChild(button("Importieren", () => close({ ...IMP }), "primary"))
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
      p.source = svgSrcOf(ftext, base + " · Front.svg"); p.forms = []; p.form.hidden = false
      p.form.face = faceOn15("front"); p.form.extrusion = Math.max(0.5, p.form.extrusion || 0); p.form.fill = "shell"; p.form.edge = Math.max(0.4, p.form.edge || 0)
      p.form.grad = { on: true, mode: "flank", angle: 0, stops: [{ p: 0, c: fcol }, { p: 1, c: flank }] }
    })
    toast(`<b>${escX(base)}</b>: Front importiert · Verlauf <b>Front ↔ Flanke</b>`); return true
  }
  const room = MAX_LAYERS - S.layers.length + 1
  if (room < 2) { toast(`Kein Platz für weitere Ebenen (max. ${MAX_LAYERS}) – erst Ebenen löschen`); return false }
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
  toast(`<b>${escX(base)}</b> aufgeteilt in <b>${n} Ebenen</b> · Budget je Ebene ≈ <b>${Math.round(engine.count / 100) * 100}</b> Partikel`)
  return true
}
async function loadSvgFile(file) {
  if (!file) return
  if (!/svg/i.test(file.type) && !/\.svg$/i.test(file.name)) return toast("Bitte eine <b>SVG</b>-Datei – Fotos kommen später")
  const text = await file.text()
  if (!/<svg[\s>]/i.test(text)) return toast("Das ist kein lesbares SVG")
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
  if (relink && S.source.link.name !== name) toast(`Neu verknüpft: <b>${name}</b> statt ${S.source.link.name}`)
  else toast(size <= INLINE_MAX ? `<b>${name}</b> eingebettet (${fmtKB(size)})` : `<b>${name}</b> verknüpft (${fmtKB(size)} – zu groß fürs Preset)`)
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
    if (!/<svg[\s>]/i.test(text)) return toast("Das ist kein lesbares SVG")
    const name = file.name, size = new Blob([text]).size
    svgCache[name] = text
    const src = size <= INLINE_MAX ? { type: "svg", name, inline: text, mode: "all" } : { type: "svg", name, link: { name, size, hash: hashStr(text) }, mode: "all" }
    const n = S.forms.length
    edit((p) => p.forms.push({ source: src, op: "union", t: { ...clone(DEFAULT.form.t), x: 0.9 - n * 0.3, y: 0.35 - n * 0.25, s: 0.6 } }))
    selForm = n + 1; setTool("arrange"); toast(`<b>${escX(name)}</b> als Form hinzugefügt`)
    return
  }
  pendingFormSvg = false
  loadSvgFile(file)
})
$("#shapeIn").addEventListener("change", async (e) => {
  const file = e.target.files[0]; e.target.value = ""
  if (!file) return
  const text = await file.text()
  try { const pr = prepCustomShape(text); if (text.length > INLINE_MAX) return toast("Form-SVG zu groß (max. 20 KB) – bitte vereinfachen") ; if (pr.nodes > 400) toast("Sehr detailreiche Form – das Export-SVG wird groß") }
  catch (err) { return toast("Das ist kein lesbares SVG") }
  edit((p) => { p.form.particle.svg = text; p.form.particle.name = file.name.replace(/\.svg$/i, ""); p.form.particle.shape = "custom" })
  await refreshCustomShape(); renderPanel(); toast(`<b>${escX(file.name)}</b> ist jetzt die Partikelform`)
})
let dragDepth = 0
addEventListener("dragenter", (e) => { e.preventDefault(); dragDepth++; $("#drop").classList.add("on") })
addEventListener("dragleave", () => { if (--dragDepth <= 0) { dragDepth = 0; $("#drop").classList.remove("on") } })
addEventListener("dragover", (e) => e.preventDefault())
addEventListener("drop", (e) => { e.preventDefault(); dragDepth = 0; $("#drop").classList.remove("on"); loadSvgFile(e.dataTransfer.files[0]) })

// ---------- Zufall ----------
// 12b: Zufall mischt über alle Effekte – was mitgewürfelt wird, wählen die Häkchen im Looks-Panel; gilt nur für die aktive Ebene
const DICE_CATS = [["form", "Darstellung"], ["farbe", "Farbwelt"], ["glow", "Glow"], ["fell", "Fell"], ["wuchs", "Wachstum"], ["staub", "Staub"], ["move", "Bewegung"], ["bg", "Hintergrund"], ["raum", "Raum"]] // 27c2: fein abhakbar
// ---------- 27c: Würfeln mit Regeln – Grund zuerst, Farbwelten, höchstens zwei Effekte, Rezepte, Lesbarkeit ----------
const WORLDS = [
  { n: "Anthrazit", dark: true, bg: ["#2A211C", "#0E0C0B"], part: ["#ECE6DB", "#E8461E", "#F3D9C4"], acc: ["#E8461E", "#F2C230"] },
  { n: "Nacht", dark: true, bg: ["#141A2E", "#04050A"], part: ["#DCE4FF", "#5FD4FF", "#ECE6DB"], acc: ["#8FA6FF", "#5FD4FF"] },
  { n: "Petrol", dark: true, bg: ["#13262B", "#040A0C"], part: ["#ECE6DB", "#7FE0D2"], acc: ["#5FD4FF", "#ECE6DB"] },
  { n: "Glut", dark: true, bg: ["#3A1A0E", "#080606"], part: ["#FF7A3A", "#F2C230", "#FFD9B0"], acc: ["#FF6A2A", "#F2C230"] },
  { n: "Gold", dark: true, bg: ["#1E1810", "#060505"], part: ["#F2C230", "#ECE6DB"], acc: ["#F2C230", "#FF9A3A"] },
  { n: "Graphit", dark: true, bg: ["#1C2226", "#07090B"], part: ["#ECE6DB", "#9FD2FF"], acc: ["#E8461E", "#9FD2FF"] },
  { n: "Papier", dark: false, bg: ["#F3EEE6", "#D8CFC2"], part: ["#1A1816", "#3A2E26"], acc: ["#E8461E", "#1A1816"] },
  { n: "Signal", dark: false, bg: ["#ECE6DB", "#CFC6B8"], part: ["#E8461E", "#1A1816"], acc: ["#E8461E", "#1A1816"] },
  { n: "Tinte", dark: false, bg: ["#F1ECE3", "#DDD5C8"], part: ["#1F3A8A", "#1A1816"], acc: ["#2F7BD8", "#1F3A8A"] },
]
const relLum = (hex) => { const n = parseInt(String(hex).replace("#", "").slice(0, 6), 16), f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4) }; return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255) }
const contrast = (a, b) => { const x = relLum(a), y = relLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const RECIPES = { klar: [], staub: ["staub"], pelz: ["fell"], glut: ["glow"], netz: ["wuchs"], geflecht: ["wuchs"], blitz: ["wuchs"] } // Rezept → nötige Häkchen
const RECIPE_NAMES = { klar: "Klar", staub: "Staub", pelz: "Pelz", glut: "Glut", netz: "Netz", geflecht: "Geflecht", blitz: "Blitz" }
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
  if (isLocked()) return toast("Ebene ist <b>gesperrt</b>")
  edit((p) => { const keep = {}; OBJ_KEEP.forEach((k) => (keep[k] = clone(p.form[k]))); DICE_KEYS.forEach((k) => e.s[k] !== undefined && (p[k] = clone(e.s[k]))); OBJ_KEEP.forEach((k) => keep[k] !== undefined && (p.form[k] = keep[k])) })
  curLook = e.look; diceCur = e.id; renderLooks(); commitHistory(); renderPanel(); syncDockOn(); tick(8)
  toast(`Zurück zu: <b>${escX(e.label)}</b>`, () => undo(-1))
}
function diceHistCtl() {
  const lid = S.layers[S.layer] && S.layers[S.layer].id, list = diceHist.filter((x) => x.lid === lid)
  if (!list.length) return []
  const el = document.createElement("div"); el.className = "dhist"
  // feste Punktwolke je Kachel (gleich für alle), nur Farbe ändert sich – zeigt Grund, Partikelfarbe und Effekte auf einen Blick
  const dots = (c) => { let s = ""; for (let i = 0; i < 46; i++) { const a = i * 2.39996, rr = 13 * Math.sqrt((i + 0.5) / 46); s += `<circle cx="${(36 + rr * Math.cos(a) * 1.25).toFixed(1)}" cy="${(26 + rr * Math.sin(a)).toFixed(1)}" r="1.4"/>` } return `<svg class="dots" viewBox="0 0 72 52" fill="${c}">${s}</svg>` }
  list.forEach((e, i) => {
    const b = document.createElement("button"); b.className = "sh" + (e.id === diceCur ? " cur" : ""); b.style.background = e.bg; b.title = e.label + " – antippen springt zurück"
    b.innerHTML = dots(e.col) + `<span class="dfx" style="color:${e.ink}">${e.fx.map((k) => svgIcon(k)).join("")}</span><span class="dn" style="color:${e.ink}">${i === 0 ? "neu" : i + 1}</span>`
    b.addEventListener("click", () => restoreDice(e)); el.appendChild(b)
  })
  return [sectionHead("LETZTE WÜRFE"), el]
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
  if (isLocked()) return toast("Ebene ist <b>gesperrt</b>")
  const D = diceCfg(), cats = DICE_CATS.filter(([k]) => D[k])
  if (!cats.length) return toast("Nichts zum Würfeln – im Panel <b>Looks</b> mindestens ein Häkchen setzen")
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
    const sides = [["glow", "Glow"], ["fell", "Fell"], ["staub", "Staub"]].filter(([k]) => D[k] && !RECIPES[recipe].includes(k) && !(k === "glow" && recipe === "blitz"))
    side = sides.length && R() < 0.45 ? pick(sides) : null
    info.push(RECIPE_NAMES[recipe] + (side ? " + " + side[1] : ""))
  }
  let vSide = null
  if (variant) { // Variante: Kern des Looks bleibt, Nebenrolle wechselt
    const vs = [["fell", "kurze Haare", D.fell], ["funkeln", "Funkeln", D.glow && base.glow.enabled], ["wind", "Wind & Trails", D.move], ["staub", "Staub", D.staub], ["gitter", "Drahtgitter", D.form], ["glow", "Glow", D.glow && !base.glow.enabled]].filter((x) => x[2])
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
        info.push("Hintergrund")
      }
      if (D.raum) { p.room.on = R() < 0.6; if (p.room.on) { p.room.style = pick(["raster", "lineal", "koord"]); p.room.color = pick(["auto", acc]); p.room.opacity = r(0.2, 0.5) } info.push(p.room.on ? "Raum" : "ohne Raum") }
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
  const label = variant ? `Variante von ${(LOOKS.find((L) => L.id === curLook) || {}).name || "Look"}${vSide ? " · " + vSide[1] : ""}` : info.join(" · ") || cats.map((c) => c[1]).join(", ")
  pushDiceHist(label) // 27c3
  renderLooks(); commitHistory(); renderPanel(); syncDockOn()
  const what = variant ? `Variante von <b>${(LOOKS.find((L) => L.id === curLook) || {}).name || "Look"}</b>${vSide ? " · " + vSide[1] : ""}` : `<b>${info.join(" · ") || cats.map((c) => c[1]).join(", ")}</b>`
  toast(`Gewürfelt: ${what}`, () => undo(-1))
}

// ---------- Toast ----------
let tt = 0
function toast(html, action, label = "Rückgängig") {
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
  str = str.trim().replace(/^.*#/, "")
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
  if (missingLink) toast(`Verknüpfung fehlt: <b>${missingLink}</b> – links neu verknüpfen`)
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
  s = s.replace(/^\/\/ Phasik – .*$/m, `// Phasik – Partikel-Komponente für Framer (Phasik_03 · Szene „${S.meta.name}“ aus ${APP}, ${today})`)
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
  const s = S.source, src = s.type === "svg" ? (s.builtin ? "AS-Logo" : s.name) : s.type === "text" ? "Text „" + textLines(s.text).join(" ") + "“" : NAMES[s.shape]
  const rows = [
    ["Quelle", src], ["Farbe", resolved(S).particle], ["Wind", S.wind.enabled ? Math.round(S.wind.strength * 100) + " % · " + Math.round(S.wind.direction) + "°" : "aus"],
    ["Touch", { both: "Scan + Glitch", scan: "Scan", glitch: "Glitch", none: "aus" }[S.interaction.touch]], ["Hintergrund", S.background.enabled ? S.background.color : "transparent"],
  ]
  const warn = []
  if (Math.abs(S.wind.gust - DEFAULT.wind.gust) > 0.01 || Math.abs(S.wind.trails - DEFAULT.wind.trails) > 0.01) warn.push("Böen/Trails")
  if (S.motion.direction !== 1) warn.push("Drehrichtung")
  if (S.wind.turbulence > 0) warn.push("Turbulenz")
  if (S.wind.flow > 0) warn.push("Umströmen")
  if (S.wind.vortices.length) warn.push("Wirbelpunkte")
  if (S.background.enabled && S.background.type !== "color") warn.push("Hintergrund-Verlauf (Framer nimmt Farbe 1)")
  if (S.fur.enabled) warn.push("Fell")
  if (S.forms.length || !isIdT(S.form.t)) warn.push("Formen kombinieren")
  if (S.form.particle.shape !== "dot") warn.push("Partikelform")
  if (S.glow.enabled || S.glow.pulse > 0) warn.push("Glow")
  if ((S.floor || DEFAULT.floor).shadow > 0.001) warn.push("Bodenschatten")
  if (S.form.depth !== DEFAULT.form.depth || S.form.core || S.form.fog) warn.push("Volumen")
  const hcol = S.hud.colors; if (hcol.line !== hcol.frame || hcol.mark !== hcol.text) warn.push("HUD-Farben Linien/Zeichen")
  if (S.camera.zoom !== 1 || S.camera.x || S.camera.y) warn.push("Ausschnitt")
  if (Math.abs(aspectOf(S.output) - 16 / 9) > 0.01) warn.push("Format → in Framer die Größe setzen")
  if (S.layers.length > 1) warn.push(`Ebenen (exportiert wird nur die aktive: ${S.layer + 1} von ${S.layers.length})`)
  const wl = webLoad()
  $("#expChips").innerHTML = `<span class="chip sh fr"><span class="amp a${wl.lvl}"></span>Web-Last <b>${wl.name}</b>${wl.why.length ? " · " + wl.why.join(", ") : ""} · ${WEB_TIP[wl.lvl]}</span>` + rows.map(([a, b]) => `<span class="chip sh fr">${a} <b>${b}</b></span>`).join("") +
    (warn.length ? `<span class="chip sh fr warn">Erst ab Phasik_04: <b>${warn.join(", ")}</b></span>` : "")
}
let expTab = "framer"
async function openExport() {
  $("#exp").classList.add("open"); requestAnimationFrame(() => requestAnimationFrame(() => $("#exp").classList.add("vis"))); expChips()
  $("#expSub").textContent = `„${S.meta.name}“ · Schema v1 · Engine ${ENGINE_V}`
  const p = presetForExport(), code = await encode(withoutLinkedSource(p))
  $("#codeBox").textContent = code
  $("#codeLen").textContent = `${code.length.toLocaleString("de-DE")} Zeichen` + (code.length > 2000 ? " · über 2.000 – für den Phone-Link besser SVG verknüpfen" : " · passt in einen Link")
  $("#jsonPre").textContent = JSON.stringify(p, (k, v) => (k === "inline" && v.length > 300 ? v.slice(0, 300) + " … (" + fmtKB(v.length) + ")" : v), 2)
  requestAnimationFrame(() => $("#expTabs")._place())
  if (expTab === "still") enterStill()
  if (expTab === "video") enterVideo()
}
function withoutLinkedSource(p) { return p } // verknüpfte SVGs stehen ohnehin nur als Name + Prüfsumme drin
seg($("#expTabs"), "framer", (v) => { expTab = v; $$(".tabpane").forEach((x) => x.classList.toggle("on", x.dataset.pane === v)); if (v === "still") enterStill(); if (v === "video") enterVideo(); else vidPreviewStop() })
// erst Button + Blase ausspielen lassen (~320 ms), dann blendet der Dialog weich darüber
press($("#exportBtn"), () => setTimeout(openExport, reduce ? 0 : 320))
const closeExp = () => { if (VIDRUN) return toast("Erst das Video <b>abbrechen</b> oder fertig rechnen lassen"); vidPreviewStop(); const x = $("#exp"); x.classList.remove("vis"); clearTimeout(x._t); x._t = setTimeout(() => x.classList.remove("open"), reduce ? 0 : 220) }
press($("#expClose"), closeExp)
$("#exp").addEventListener("pointerdown", (e) => { if (e.target.id === "exp") closeExp() })
;(() => {
  const b = $("#copyComp")
  b.addEventListener("pointerdown", () => {
    b.classList.add("is-pressed"); tick(6); if (b._busy) return; b._busy = true
    glitchBtn(b, async () => {
      const ok = await copyText(framerCode())
      const l = b.querySelector(".lbl"); l.textContent = ok ? "Kopiert" : "Kopieren blockiert – als .tsx sichern"
      if (ok && window.PHASIK_MARK) PHASIK_MARK.breathe()
      if (canVibrate) { try { navigator.vibrate([8, 40, 8]) } catch (e) {} } else tick()
      if (ok) toast("<b>In Zwischenablage</b> · Framer → Code → einfügen")
      setTimeout(() => { l.textContent = "Komponente kopieren"; b._busy = false }, 1400)
    })
  })
  ;["pointerup", "pointercancel", "pointerleave"].forEach((t) => b.addEventListener(t, () => b.classList.remove("is-pressed")))
})()
press($("#saveTsx"), () => {
  const blob = new Blob([framerCode()], { type: "text/plain" }), a = document.createElement("a")
  a.href = URL.createObjectURL(blob); a.download = "Phasik.tsx"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  toast("<b>Phasik.tsx</b> gesichert")
})
press($("#copyPreset"), async () => { const ok = await copyText($("#codeBox").textContent); toast(ok ? "<b>Preset</b> in der Zwischenablage" : "Kopieren blockiert – Code markieren und kopieren") })
press($("#copyLink"), async () => {
  const url = location.href.split("#")[0] + "#" + $("#codeBox").textContent
  const ok = await copyText(url); toast(ok ? "<b>Link</b> kopiert – öffnet diese Szene" : "Kopieren blockiert")
})
press($("#pasteToggle"), () => { const b = $("#pasteBox"); b.style.display = b.style.display === "none" ? "block" : "none"; if (b.style.display === "block") $("#pasteIn").focus() })
$("#pasteIn").addEventListener("keydown", (e) => e.stopPropagation())
press($("#pasteApply"), async () => {
  try { applyPreset(await decode($("#pasteIn").value), "Preset übernommen"); closeExp(); $("#pasteIn").value = "" }
  catch (e) { toast("Das ist kein gültiges Preset") }
})

// =====================================================================
// STANDBILD · anhalten, Einzelbild, Stempel, Vektor-Export
// =====================================================================
function syncTransport() {
  if (!engine) return
  const p = engine.paused, n = engine.stampCount
  document.body.classList.toggle("paused", p)
  const pb = $("#playBtn"); pb.classList.toggle("on", p); pb.setAttribute("aria-label", p ? "Weiterlaufen" : "Anhalten")
  pb.title = p ? "Weiterlaufen (K)" : "Standbild (K)"
  pb.innerHTML = p ? '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M4 2.5v9l7.5-4.5z"/></svg>'
                   : '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="3" y="2.5" width="2.6" height="9"/><rect x="8.4" y="2.5" width="2.6" height="9"/></svg>'
  $("#frameNo").textContent = String(engine.frame).padStart(4, "0")
  const chip = $("#pauseChip"); chip.classList.toggle("on", (p || n > 0) && !document.body.classList.contains("visitor"))
  $("#chipTitle").textContent = p ? "STANDBILD" : "EFFEKTE"
  $("#chipText").textContent = p ? `Tippen setzt · antippen wählt · ✕ löscht · ←/→ Bild` : `${n} Standbild-Effekte ruhen – sie erscheinen wieder, sobald du anhältst (K)`
  requestAnimationFrame(() => { $("#stampSeg")._place && $("#stampSeg")._place(); $("#glAnchorSeg")._place && $("#glAnchorSeg")._place() })
  const cb = $("#clearStamps"); cb.style.display = n ? "" : "none"; cb.querySelector(".lbl").textContent = `Effekte leeren (${n})`
  try { syncStampOff() } catch (e) {} // 26a
}
function togglePause() { if (!engine) return; ALL.setPaused(!engine.paused); tick(8); syncTransport(); if (engine.paused && !sessionStorageGet("still-hint")) { toast("<b>Standbild</b> · oben wählen, was ein Tipp setzt"); sessionStorageSet("still-hint", 1) } }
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
  glitch: { on: () => ["glitch", "both"].includes(S.interaction.touch), set: () => setP("interaction.touch", S.interaction.touch === "scan" ? "both" : "glitch"), name: "Glitch" },
  scan: { on: () => ["scan", "both"].includes(S.interaction.touch), set: () => setP("interaction.touch", S.interaction.touch === "glitch" ? "both" : "scan"), name: "Scan" },
  light: { on: () => !!S.glow.enabled, set: () => setP("glow.enabled", true), name: "Glow" },
}
function ensureStampFx(k) {
  const X = STAMP_FX[k]; if (!X || X.on()) return
  if (S.layers[S.layer].locked) return toast("Ebene ist <b>gesperrt</b> – " + X.name + " ist aus")
  X.set(); syncDockOn(); if (mod) renderPanel(); syncStampOff()
  toast(`<b>${X.name}</b> war aus – jetzt eingeschaltet`)
}
function syncStampOff() { $$("#stampSeg button").forEach((b) => { const X = STAMP_FX[b.dataset.v]; const off = !!X && !X.on(); b.classList.toggle("fxoff", off); b.title = off ? `${X.name} ist aus – antippen schaltet ein` : b.title.replace(/ – antippen schaltet ein$/, "") }) }
$$("#stampSeg button").forEach((b) => b.addEventListener("click", () => ensureStampFx(b.dataset.v)))
syncStampKind()
seg($("#glAnchorSeg"), UIST.glAnchor, (v) => { UIST.glAnchor = v; saveUI(); ALL.setGlitchAnchor(v); tick(8); toast(v === "object" ? "Glitch <b>am Objekt</b> – dreht beim Drehen mit" : "Glitch <b>an der Bildebene</b> – bleibt stehen, die Form dreht darunter") })
seg($("#stampSeg"), UIST.stamp, (v) => { UIST.stamp = v; syncStampKind(); requestAnimationFrame(() => $("#glAnchorSeg")._place && $("#glAnchorSeg")._place()); ALL.setStampMode(v); if (tool !== "rotate") { setTool("rotate"); toast("Werkzeug <b>Drehen</b> – Tippen setzt jetzt Stempel") } tick(8) })
press($("#clearStamps"), () => { engine.clearStamps(); engine.relaxShape(); syncTransport(); toast("Effekte geleert") })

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
}

// ---------- Szene auslesen und aufbereiten ----------
function hex2rgb(h) { const n = parseInt(h.replace("#", "").slice(0, 6), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
function mixHex(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("") }
const keepIdx = (i, d) => d >= 0.999 || ((Math.imul(i + 1, 2654435761) >>> 0) % 10000) / 10000 < d
let still = null // { sc, parts, trails }
// Standbild über alle sichtbaren Ebenen: je Ebene Partikel/Schlieren/Fell aus ihrer Engine, gleiche Kamera, gleiches Bild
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
  if (!layers.length) throw new Error("Alle Ebenen sind ausgeblendet")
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
const shapeKey = () => (SHAPES[S.form.particle.shape] ? S.form.particle.shape : "dot")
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
function stillSVG() {
  const { sc } = still, W = sc.W, H = sc.H, multi = still.layers.length > 1
  const o = [`<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`,
    `<!-- ${COPY} · Phasik ${RELEASE} -->`,
    `<metadata><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:dc="http://purl.org/dc/elements/1.1/"><rdf:Description dc:creator="Phasik ${RELEASE} · Arne Steiger" dc:rights="${COPY}"/></rdf:RDF></metadata>`,
    `<!-- Phasik · ${escX(S.meta.name)} · Bild ${sc.frame} · ${APP} · ${STILL.mode === "flat" ? "geplättet" : "editierbar"}${multi ? " · " + still.layers.length + " Ebenen" : ""} -->`]
  if (STILL.bg && S.background.enabled) o.push(`<g id="Hintergrund">${bgSvg(S.background, W, H)}</g>`)
  if (STILL.bg && S.room.on) o.push(S.room.blend && S.room.blend !== "normal" ? roomSvg(W, H, S.room, Math.max(0.6, H / 1080 * 1.6)).replace('<g id="Raum"', `<g id="Raum" style="mix-blend-mode:${S.room.blend === "add" ? "screen" : BLENDS[S.room.blend]}"`) : roomSvg(W, H, S.room, Math.max(0.6, H / 1080 * 1.6)))
  if (STILL.bg && S.bgEl.on && S.bgEl.svg) o.push(bgElSvg(W, H, S.bgEl))
  if (STILL.shadow && still.shadow) o.push(shadowSvg(still.shadow)) // 21c
  for (const Ls of still.layers) {
    const body = []
    layerSVG(Ls, body, multi ? "Partikelform-" + (Ls.n + 1) : "Partikelform")
    if (multi) body.forEach((l, q) => (body[q] = l.replace(/^<g id="(Glow|Schlieren|Fell|Partikel|Glitch)"/, `<g id="$1-${Ls.n + 1}"`)))
    if (!multi && Ls.blend === "normal" && Ls.opacity >= 0.999) { for (const x of body) o.push(x); continue } // 24c: kein Spread – bei 120.000 Punkten sprengt der den Stack
    // Addieren: Browser kennen plus-lighter, Illustrator nimmt screen (Negativ multiplizieren) als nächstbeste Wahl
    const bm = { normal: "", add: "mix-blend-mode:screen;mix-blend-mode:plus-lighter", screen: "mix-blend-mode:screen", multiply: "mix-blend-mode:multiply", overlay: "mix-blend-mode:overlay", soft: "mix-blend-mode:soft-light", difference: "mix-blend-mode:difference", exclusion: "mix-blend-mode:exclusion" }[Ls.blend] || ""
    o.push(`<g id="Ebene-${Ls.n + 1}" data-name="Ebene ${Ls.n + 1} · ${escX(Ls.name)}"${bm ? ` style="${bm}"` : ""}${Ls.opacity < 0.999 ? ` opacity="${f2(Ls.opacity)}"` : ""}>`); for (const x of body) o.push(x); o.push(`</g>`)
  }
  if (STILL.hud) { const pen = new SvgPen(); still.hudSc.hud(pen, H / still.frameH); if (pen.out.length) o.push(`<g id="HUD">`, ...pen.out, `</g>`) }
  if (STILL.glitch && still.cgl) o.push(...cglSvg(W, H, still.cgl.b, still.cgl.box)) // 9b: Balken als Vektor (Streifenversatz nur im PNG)
  o.push(`</svg>`)
  return o.join("\n")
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
  layer("Partikel", parts.filter((p) => !p.gl && keepIdx(p.i, d)))
  layer("Glitch", parts.filter((p) => p.gl && keepIdx(p.i, d)))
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
  $("#stillInfo").textContent = `Bild ${String(still.sc.frame).padStart(4, "0")} · ${still.sc.W} × ${still.sc.H}${nl > 1 ? ` · ${nl} Ebenen` : ""} · ${n.toLocaleString("de-DE")} Punkte` + (kb ? ` · ≈ ${kb}` : "")
  $("#stillSave .lbl").textContent = svgOut ? "SVG sichern" : `PNG sichern (${still.sc.W * STILL.scale} px)`
  $("#stillCopy").style.display = svgOut ? "" : "none"
  const nh = still.layers.reduce((a, Ls) => a + Ls.hairs.filter((hh) => keepIdx(hh.i, STILL.density)).length, 0)
  if (nh) $("#stillInfo").textContent += ` · ${nh.toLocaleString("de-DE")} Haare`
  const notes = {
    edit: "Editierbar: jedes Partikel und jedes Haar einzeln. " + (STILL.symbols && still.layers.some((l) => !isCircle(l.k)) ? "Formen als Symbol (in Illustrator: Symbolverknüpfung lösen, um sie zu bearbeiten). " : ""),
    flat: "Geplättet: je Farbe und Deckkraft-Stufe ein zusammengesetzter Pfad – bleibt Vektor, Illustrator bleibt schnell. Winzige Partikel fallen weg. ",
    png: "Bild: PNG mit transparentem Grund. ",
  }
  const blends = still.layers.filter((l) => l.blend !== "normal")
  $("#stillNote").innerHTML = notes[STILL.mode] + (still.layers.some((l) => l.sc.glow) && STILL.glow && svgOut ? "Glow liegt als eingebettetes Bild auf einer eigenen Ebene. " : "") +
    (nl > 1 && svgOut ? "Jede Ebene ist eine eigene Gruppe mit ihrer Überblendung. " : "") + (blends.some((l) => l.blend === "add") && svgOut ? "„Addieren“ kennt Illustrator nicht – dort wird es „Negativ multiplizieren“. " : "") + "Glitch und Scan setzt du im Standbild per Klick auf die Form – dafür den Export kurz schließen."
}
let stillCtls = []
function buildStillCtl() {
  const box = $("#stillCtl"); box.innerHTML = ""
  stillCtls = [
    segCtl("Stufe", "still.mode", [["edit", ICN.still.edit, "Editierbar"], ["flat", ICN.still.flat, "Geplättet"], ["png", ICN.still.png, "Bild"]], true),
    slider({ label: "Dichte", path: "still.density", min: 0.1, max: 1, step: 0.05, unit: "%" }),
  ]
  const lp = S.layers.map((_, i) => layerPreset(i)).filter((p, i) => S.layers[i].visible && !S.layers[i].empty)
  // „Im Bild“: alles auf einen Blick – was nicht in der Szene ist, steht ausgegraut da (statt zu verschwinden)
  {
    const items = [["bg", "Hintergrund", S.background.enabled], ["shadow", "Schatten", (S.floor || DEFAULT.floor).shadow > 0.001], ["face", "Fläche", lp.some((p) => p.form.face && p.form.face.on)], ["light", "Licht", lp.some((p) => p.light && p.light.enabled)], ["glow", "Glow", lp.some((p) => p.glow.enabled)], ["fur", "Fell", lp.some((p) => p.fur.enabled)], ["hud", "HUD", true], ["glitch", "Glitch", true], ["trails", "Schlieren", true]]
    const el = document.createElement("div"); el.innerHTML = '<div class="label">Im Bild</div><div class="ichips"></div>'
    const box2 = $(".ichips", el)
    const sync = () => $$("button", box2).forEach((b) => b.classList.toggle("on", !b.disabled && !!STILL[b.dataset.k]))
    items.forEach(([k, n, has]) => {
      const b = document.createElement("button"); b.className = "fchip sh"; b.dataset.k = k; b.textContent = n; b.disabled = !has
      b.title = has ? n + " an/aus – nur für diese Datei" : n + " ist in der Szene aus"
      b.addEventListener("click", () => { tick(8); STILL[k] = !STILL[k]; sync(); stillChanged(k) })
      box2.appendChild(b)
    })
    el._sync = sync; sync(); stillCtls.push(el)
  }
  const kk = (p) => (SHAPES[p.form.particle.shape] ? p.form.particle.shape : "dot")
  if (STILL.mode === "edit" && lp.some((p) => !isCircle(kk(p)) && kk(p) !== "custom")) stillCtls.splice(1, 0, toggle("Formen als Symbol", "still.symbols"))
  if (STILL.mode === "png") stillCtls.splice(1, 0, segCtl("Größe", "still.scale", [["1", "1×"], ["2", "2×"], ["4", "4×"]]))
  stillCtls.forEach((c) => box.appendChild(c))
  requestAnimationFrame(() => $$(".segx", box).forEach((s) => s._place && s._place()))
}
let stillT = 0
function stillChanged(key) {
  stillCtls.forEach((c) => c._sync && c._sync())
  if (key === "mode") buildStillCtl()
  clearTimeout(stillT)
  stillT = setTimeout(() => {
    try { if (["trails", "glitch", "hud", "fur", "glow", "light"].includes(key)) computeStill(); renderStillPreview() } catch (e) { toast(e.message) }
  }, key === "density" ? 60 : 0)
}
function enterStill() {
  if (!engine) return
  if (!engine.paused) { ALL.setPaused(true); syncTransport(); toast("Moment <b>angehalten</b> – Bild " + engine.frame) }
  buildStillCtl()
  try { computeStill(); requestAnimationFrame(renderStillPreview) } catch (e) { $("#stillInfo").textContent = e.message }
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
function vidInfo() {
  const o = vidOpts(), z = vidSize()
  $("#vidInfo").textContent = `${z.w} × ${z.h} · ${o.len} s · ${o.fps} fps${o.loop ? " · nahtlose Schleife" : ""}`
  const est = Math.round(((o.len + (o.loop ? 0.4 : 0)) * o.fps * (z.w * z.h) / (1920 * 1080)) / (isPhone() ? 4 : 12))
  $("#vidNote").innerHTML = (vidCodec() ? `Wird als <b>MP4 (H.264)</b> gerechnet, wo der Browser es kann, sonst WebM. Grob geschätzt: ${est < 60 ? "unter einer Minute" : "etwa " + Math.round(est / 60) + " Minuten"} Rechenzeit – die Seite bleibt bedienbar, „Abbrechen“ geht jederzeit. ` : "Dieser Browser kann noch keine Videos rechnen (WebCodecs fehlt) – Chrome, Edge, Safari ab 16.4 oder Firefox ab 130 nehmen. ") +
    "Live-Eingriffe (Scan, Glitch per Finger) sind nicht im Video; Standbild-Stempel auch nicht. Im Artefakt-Fenster gehen keine Downloads – dafür die Datei im Browser öffnen."
}
function buildVidCtl() {
  const box = $("#vidCtl"); box.innerHTML = ""; vidCtls = []; vidOpts()
  const add = (el) => { box.appendChild(el); vidCtls.push(el); return el }
  add(slider({ label: "Länge", path: "ui.video.len", min: 2, max: 20, step: 1, unit: " s" }))
  add(segCtl("Bilder pro Sekunde", "ui.video.fps", [["30", "30"], ["60", "60"]], true, { get: () => String(UIST.video.fps), pick: (v) => { UIST.video.fps = +v; saveUI(); vidInfo(); vidCtls.forEach((c) => c._sync && c._sync()) } }))
  add(segCtl("Größe", "ui.video.scale", [["1", "100 %"], ["0.5", "50 %"]], true, { get: () => String(UIST.video.scale), pick: (v) => { UIST.video.scale = +v; saveUI(); vidInfo(); vidCtls.forEach((c) => c._sync && c._sync()) } }))
  add(toggle("Ein Loop (nahtlos)", "ui.video.loop", () => vidInfo()))
  if ((S.floor || DEFAULT.floor).shadow > 0.001) add(toggle("Bodenschatten", "ui.video.shadow"))
  add(note("Ein Loop: Das Ende wird weich in den Anfang übergeblendet – der Clip läuft in Schleife ohne Sprung."))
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
  if (typeof VideoEncoder === "undefined") return toast("Dieser Browser kann keine Videos rechnen – Chrome, Edge oder Safari nehmen")
  const o = vidOpts(), z = vidSize(), fps = o.fps, out = Math.round(o.len * fps), ovF = o.loop ? Math.min(24, Math.round(fps * 0.4)) : 0, total = out + ovF
  // Codec wählen: H.264 (MP4) bevorzugt, sonst VP9 (WebM)
  const avc = { codec: z.w * z.h > 1920 * 1088 ? "avc1.640033" : "avc1.640028", width: z.w, height: z.h, bitrate: Math.round(10e6 * (z.w * z.h) / (1920 * 1080)) + 2e6, framerate: fps }
  const vp9 = { codec: "vp09.00.40.08", width: z.w, height: z.h, bitrate: avc.bitrate, framerate: fps }
  let cfg = null, kind = ""
  try { if ((await VideoEncoder.isConfigSupported(avc)).supported) { cfg = avc; kind = "mp4" } } catch (_) {}
  if (!cfg) try { if ((await VideoEncoder.isConfigSupported(vp9)).supported) { cfg = vp9; kind = "webm" } } catch (_) {}
  if (!cfg) return toast("Kein passender Video-Codec in diesem Browser")
  let M
  try { M = await vidMuxer(kind) } catch (e) { return toast("Video-Bibliothek ließ sich nicht laden – Internetverbindung?") }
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
    for (const l of layers) { l.size = l.x.eng.videoBegin({ aspect: z.a, width: z.w, zoom: S.camera.zoom, ox: S.camera.x, oy: S.camera.y }); began.push(l) }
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
    if (run.stop) { toast("Video <b>abgebrochen</b>"); return }
    await enc.flush(); muxer.finalize()
    vidBlob = new Blob([muxer.target.buffer], { type: kind === "mp4" ? "video/mp4" : "video/webm" }); vidBlob.ext = kind
    const vo = $("#vidOut"); if (vo.src) URL.revokeObjectURL(vo.src); vo.src = URL.createObjectURL(vidBlob); vo.play().catch(() => {})
    wrap.classList.add("done"); $("#vidSave").style.display = ""
    toast(`Video fertig – <b>${(vidBlob.size / 1048576).toFixed(1).replace(".", ",")} MB</b>`)
  } catch (e) {
    toast("Video ging schief: " + escX(String(e.message || e)).slice(0, 120))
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
press($("#vidSave"), () => { if (vidBlob) download(`Phasik_${(S.meta.name || "Szene").replace(/[^\wäöüÄÖÜß-]+/g, "-")}_${vidOpts().len}s${vidOpts().loop ? "_Loop" : ""}.${vidBlob.ext || "mp4"}`, vidBlob) })
function download(name, blob) {
  window.PHASIK_MARK && PHASIK_MARK.breathe() // 24g: Export gesichert = ein Atemzug
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 3000)
}
const stillName = (ext) => `Phasik_${(S.meta.name || "Szene").replace(/[^\wäöüÄÖÜß-]+/g, "-")}_Bild${String(still.sc.frame).padStart(4, "0")}${STILL.mode === "flat" ? "_flach" : ""}.${ext}`
press($("#stillSave"), () => {
  if (!still) return
  if (STILL.mode !== "png") { download(stillName("svg"), new Blob([stillSVG()], { type: "image/svg+xml" })); toast("<b>SVG</b> gesichert") }
  else {
    const k = STILL.scale, cv = document.createElement("canvas")
    cv.width = still.sc.W * k; cv.height = still.sc.H * k
    try { drawStill(cv.getContext("2d"), k) } catch (e) { return toast("PNG zu groß für dieses Gerät – kleinere Größe wählen") }
    cv.toBlob((b) => { if (!b) return toast("PNG zu groß für dieses Gerät – kleinere Größe wählen"); download(stillName("png"), b); toast(`<b>PNG</b> gesichert (${cv.width} × ${cv.height})`) }, "image/png")
  }
})
press($("#stillCopy"), async () => { if (!still) return; const ok = await copyText(stillSVG()); toast(ok ? "<b>SVG-Code</b> kopiert – in Illustrator einfügen" : "Kopieren blockiert – SVG sichern") })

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
    if (!e.shiftKey && engine && engine.paused && engine.stampCount) { engine.popStamp(); syncTransport(); toast("Letzten Effekt entfernt"); return }
    undo(e.shiftKey ? 1 : -1); return
  }
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if ((e.key === "Delete" || e.key === "Backspace") && engine && engine.paused && !overStack && engine.deleteSelected()) { e.preventDefault(); return }
  const vis = isVisitor()
  if (e.key === "?" || (e.shiftKey && e.code === "Slash")) { e.preventDefault(); toggleKeys(); return }
  if ($("#keys").classList.contains("open")) { if (e.key === "Escape") toggleKeys(false); return }
  if (e.shiftKey && e.code === "Digit0") { e.preventDefault(); if (!vis) { setCrop({ zoom: 1 }, true); toast("Ausschnitt <b>100 %</b>"); syncVReset() } return }
  if (e.shiftKey && e.code === "Digit1") { e.preventDefault(); if (!vis) { setCrop({ zoom: 1, panX: 0, panY: 0 }, true); toast("Ausschnitt <b>eingepasst</b>"); syncVReset() } return }
  if (vis && "dDvVaAeEbB".includes(e.key)) return // Vorschau: nur ansehen
  if (e.key === "f" || e.key === "F") { cycleFrame(); tick(8) }
  if ((e.key === "g" || e.key === "G") && !vis) { toggleGuides(); return }
  if (e.key === "Escape") { if ($("#exp").classList.contains("open")) closeExp(); else if (document.body.classList.contains("visitor")) setVisitor(false); else if (mod) closePanel() }
  if (e.key === "e" || e.key === "E") openExport()
  if (e.key === "k" || e.key === "K") togglePause()
  if (focusOn && "dDvVaAbB".includes(e.key)) { toast(`<b>Fokus</b> ist an`, () => setFocus(false), "Lösen"); return }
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
    if (n > 30000) why.push("Dichte") // 24c/d: viele Punkte kosten Besucher-Geräte mehr als den eigenen Rechner
    if (p.fur.enabled) { k += 2 * p.fur.share * Math.min(1, (smallDev() ? 12000 : 24000) / n); why.push("Fell") } // Fell ist auf 24k/12k Haare begrenzt
    if (p.glow.enabled) { k *= 1.35; why.push("Glow") }
    if (p.wind.enabled && p.wind.trails > 0.3) { k *= 1.1; why.push("Trails") }
    if (p.wind.enabled && p.wind.spark > 0) { k *= p.glow.enabled ? 1.05 : 1.3; why.push("Funkenflug") }
    if (p.form.particle.shape !== "dot") k *= 1.1
    u += n * k
  })
  const lvl = u <= WEB_LIMIT[0] ? 0 : u <= WEB_LIMIT[1] ? 1 : 2
  return { u: Math.round(u), lvl, name: ["leicht", "mittel", "schwer"][lvl], why: [...new Set(why)] }
}
const WEB_TIP = ["Website-Besucher: läuft auch auf älteren Handys flüssig", "Website-Besucher: Desktop gut, ältere Handys können ruckeln", "Website-Besucher: als Hero zu schwer – Dichte, Fell, Glow oder Ebenen reduzieren. Gilt für die spätere Website, nicht für dieses Gerät (dafür stehen die fps daneben)"]

// ---------- 9b: Canvas-Glitch über alles (21b: feiner, mehr Elemente, nah an der Form) ----------
// Bursts in zufälligen Abständen. Der Zeitplan hängt an der Szenen-Uhr – live, Video und Standbild sehen denselben Burst.
// Abstände: Zeitfenster der Länge (min+max)/2, Start je Fenster zufällig verschoben → Abstand liegt zwischen min und max.
// Glitch trifft nur Form, Schlieren und HUD – der Hintergrund bleibt ruhig.
// style: heute nur „streifen“ (Streifen + Farbzone + Elemente) – weitere Glitch-Arten später.
const fmtS = (v) => String(+(+v).toFixed(1)).replace(".", ",")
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
  const n = live.reduce((a, x) => a + x.eng.count, 0).toLocaleString("de-DE") + " Partikel" + (LE.length > 1 ? ` · ${LE.length} Ebenen${sl ? `, ${sl} pausiert` : ""}` : "")
  const wl = webLoad()
  if (!engine.paused) $("#frameNo").textContent = String(engine.frame).padStart(4, "0")
  $("#lstats").innerHTML = `<span class="amp a${wl.lvl}" title="${WEB_TIP[wl.lvl]}"></span>Web-Last ${wl.name} · ${f} fps<br>${n}${QL < 1 ? `<br><span class="q" title="Bildrate war zu niedrig – die Bühne rechnet mit weniger Pixeln, Export bleibt voll">Auflösung ${Math.round(QL * 100)} %</span>` : ""}`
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
  if (/^#phs[01]\./.test(location.hash)) { try { start = await decode(location.hash.slice(1)); msg = "Szene aus dem <b>Link</b> geladen" } catch (e) {} }
  if (!start) { try { const s = localStorage.getItem(LS); if (s) start = JSON.parse(s) } catch (e) {} }
  const firstVisit = !start
  S = normalize(start || DEFAULT)
  if (firstVisit) { const L = LOOKS[0]; for (const k of ["form", "glow", "wind", "fur", "motion"]) S[k] = deepMerge(clone(DEFAULT[k]), L.set[k] || {}); S.source = clone(L.set.source); S.background = deepMerge(clone(DEFAULT.background), L.set.background); curLook = L.id; renderLooks() }
  if (S.source.type === "svg" && !S.source.builtin) lastSvg = clone(S.source)
  reconcileEngines()
  apply(); ALL.setCamera(fitCam(innerWidth, innerHeight)); layout(); renderPanel(); renderStack(); commitHistory(); syncTransport()
  ALL.setShape({ radius: UIST.shapeRadius, hard: UIST.shapeHard, keep: UIST.shapeKeep }); setTool("rotate", true)
  refreshCustomShape()
  requestAnimationFrame(placeTool); document.fonts && document.fonts.ready.then(placeTool)
  if (missingLink) toast(`Verknüpfung fehlt: <b>${missingLink}</b> – links neu verknüpfen`)
  else if (msg) toast(msg)
  if (firstVisit) welcome(true)
})()
;(() => { const t0 = performance.now(); const tick = () => { if ((LE.length && LE[0].eng.frame > 1) || performance.now() - t0 > 12000) return window.PHASIK_MARK && PHASIK_MARK.ready(); requestAnimationFrame(tick) }; tick() })() // 24g: erstes Bild steht → Ladeanimation setzt sich
