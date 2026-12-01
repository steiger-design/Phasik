import * as THREE from "three"
import { hx2, stopsAt } from "./gradient.js"

// =====================================================================
// ENGINE · herausgelöst aus Phasik_03.tsx (ohne React/Framer)
// Später: eigenes Modul phasik-engine.js – Framer und Editor teilen denselben Kern.
// =====================================================================
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 241.46 39.71"><g fill="#fff">
<path d="M49.98,39.71V2c0-1.1.9-2,2-2h5.95v15.88h15.88v-7.94h7.94v29.77c0,1.1-.89,2-2,2h-5.94v-15.88h-15.88v15.88H49.98Z"/>
<path d="M95.32,30.77V7.94h7.94V0h15.88v7.94h5.95c1.1,0,2,.9,2,2v29.77h-7.95v-15.88h-15.88v8.94h-5.94C96.21,32.77,95.32,31.87,95.32,30.77ZM103.26,15.88h15.88v-7.62h-15.88V15.88Z"/>
<path d="M190.62,29.8V4.97c0-2.74,2.22-4.97,4.97-4.97h0c1.64,0,2.97,1.33,2.97,2.97v24.83c0,2.74-2.23,4.97-4.97,4.97h0C191.95,32.77,190.62,31.44,190.62,29.8Z"/>
<path d="M209.69,37.71V7.94h7.94v7.94h7.94v7.95h5.95c1.1,0,2,.89,2,2v5.94h7.94v7.94h-7.94v-7.94h-5.95c-1.1,0-2-.9-2-2v-5.94h-7.94v15.88h-5.94C210.59,39.71,209.69,38.81,209.69,37.71ZM225.57,15.88v-7.94h7.95v7.94H225.57ZM233.52,7.94V0h7.94v5.94c0,1.11-.9,2-2,2H233.52Z"/>
<path d="M165.3,29.71c-3.89,0-7.78.15-11.66-.04-1.65-.08-3.57-.03-5.11-.64-1.54-.6-2.91-.67-4.54-.31-2.98.83-4.23,4.65-2.65,7.21,1.64,2.68,5.09,2.62,7.84,2.35,5.37-.5,10.72-.63,16.12-.63,2.1,0,3.81-1.7,3.81-3.81v-.31C169.11,31.42,167.4,29.71,165.3,29.71Z"/>
<path d="M175.17,21.77h-2.25c-2.1,0-3.81-1.7-3.81-3.81v-.8c0-1.84-1.49-3.33-3.34-3.33h-8.73c-2.11,0-3.82-1.71-3.82-3.81v-.32c0-2.11-1.7-3.81-3.81-3.81h-.31c-2.11,0-3.82,1.7-3.82,3.81v1.32c0,1.55,1.26,2.81,2.82,2.81h1.31c2.11,0,3.81,1.71,3.81,3.81h0c0,2.28,1.85,4.13,4.14,4.13h7.94c2.1,0,3.81,1.71,3.81,3.81v.32c0,2.11,1.71,3.81,3.81,3.81h.32c2.1,0,3.81-1.7,3.81-3.81v-2.25C177.05,22.61,176.21,21.77,175.17,21.77Z"/>
<path d="M164.77,1.3h-9.35c-1.21,0-2.2.99-2.2,2.2v.19c0,1.21.99,2.2,2.2,2.2h9.87c.93,0,1.68-.76,1.68-1.69v-.7C166.97,2.29,165.99,1.3,164.77,1.3Z"/>
<path d="M169.34,2.03h0c-.37,0-.68.31-.68.68v1.77c0,.37.31.68.68.68h1.77c.37,0,.68-.31.68-.68h0C171.79,3.13,170.69,2.03,169.34,2.03Z"/>
<path d="M0,34.63V9.18c0-2.11,1.71-3.82,3.81-3.82h16.2c2.11,0,3.82,1.71,3.82,3.82v.31c0,2.11,1.7,3.82,3.81,3.82h.31c2.11,0,3.82,1.7,3.82,3.81v.32c0,2.1-1.71,3.81-3.82,3.81h-.31c-2.11,0-3.81,1.7-3.81,3.81v.32c0,2.1-1.71,3.81-3.82,3.81h-8.26c-2.1,0-3.81,1.71-3.81,3.81v1.63c0,2.1-1.71,3.81-3.81,3.81h-.32C1.71,38.44,0,36.73,0,34.63ZM11.75,21.25h7.95c2.1,0,3.81-1.71,3.81-3.81v-.32c0-2.11-1.71-3.81-3.81-3.81h-7.95c-2.1,0-3.81,1.7-3.81,3.81v.32C7.94,19.54,9.65,21.25,11.75,21.25Z"/>
<circle cx="39.74" cy="17.44" r="3.8"/>
<circle cx="180.85" cy="17.45" r="3.8"/>
<path d="M135.55,21.24h4.44v-4.91c0-1.49-1.21-2.7-2.7-2.7h-4.91v4.44C132.38,19.82,133.8,21.24,135.55,21.24Z"/>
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
    // 28p: „Bewegung reduzieren“ gilt im Export (Besucher). Der Editor zeigt das Werk, wie es ist (OPTS.fullMotion) – sonst stünde dort alles still
    const reduceMotion = !OPTS.fullMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches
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
        // Drahtgitter + Mitte für neue Ebenen: echte Bounding-Box der Form (Form kann außerhalb des Nullpunkts liegen)
        { let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity
          for (let i = 0; i < N; i++) { const x = next[i * 3], y = next[i * 3 + 1], z = next[i * 3 + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z }
          if (N && isFinite(x0)) {
            const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2; let r2 = 0
            for (let i = 0; i < N; i++) { const dx = next[i * 3] - cx, dy = next[i * 3 + 1] - cy, dz = next[i * 3 + 2] - cz, d = dx * dx + dy * dy + dz * dz; if (d > r2) r2 = d }
            shapeBox = { cx, cy, cz, ex: Math.max(0.05, (x1 - x0) / 2), ey: Math.max(0.05, (y1 - y0) / 2), ez: Math.max(0.05, (z1 - z0) / 2), r: Math.max(0.05, Math.sqrt(r2)) }
          } }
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
    // 28q: Bild auf die Rahmenform zugeschnitten – Füllen (Foto) oder Einpassen (Logo), dazu Zoom + Versatz je Bild
    const INSET = { square: 0.9, circle: 0.7, diamond: 0.68, hexagon: 0.84 }
    function heroDraw(it, x, y, s, shape) {
        const im = heroImg(it.hero); if (!im || !hc.drawImage) return
        const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height; if (!iw || !ih) return
        const k0 = it.hero, fit = (P.hudHeroFits || [])[k0] || "fill", z = Math.max(0.2, +((P.hudHeroZooms || [])[k0] ?? 1) || 1)
        const ox = +((P.hudHeroXs || [])[k0] || 0), oy = +((P.hudHeroYs || [])[k0] || 0), sh = shape || "square"
        const q = fit === "fit" ? s * (INSET[sh] || 0.9) : s, k = (fit === "fit" ? Math.min(q / iw, q / ih) : Math.max(q / iw, q / ih)) * z, w = iw * k, h = ih * k
        const cx = x + ox * s * 0.5, cy = y + oy * s * 0.5
        if (hc.clip) { hc.save(); framePath(x, y, s, sh); hc.clip() }
        hc.drawImage(im, cx - w / 2, cy - h / 2, w, h)
        if (hc.clip) hc.restore()
        if (fit === "fill" && P.hudStyle !== "minimal" && P.hudStyle !== "brackets") { framePath(x, y, s, sh); hc.stroke() } // Kontur über dem Bild
    }
    // 19c: Drahtgitter um die Form – Würfelrahmen oder Kugelgitter, dreht mit; hintere Linien schwächer
    const wireOn = () => !!P.hudWire && P.hudWire !== "off" && (P.hudWireShow !== "scan" || scan.amt > 0.01)
    let shapeBox = null // 30.11.: Mitte + Ausdehnung der Form (Objektraum) – Drahtgitter liegt um die Form, nicht um den Nullpunkt
    function drawWire(ctx, cam, w, h, s, live) {
        if (!P.hudWire || P.hudWire === "off") return
        const fade = P.hudWireShow === "scan" ? (live ? scan.amt : 1) : 1; if (fade < 0.01) return
        group.updateMatrixWorld()
        const hr = uniforms.uHullR.value, pad = 1 + Math.max(0, P.hudWireGap ?? 0.06), n = Math.max(1, Math.round(P.hudWireDiv || 4))
        const M = group.matrixWorld, C0 = shapeBox || { cx: 0, cy: 0, cz: 0 }, C = new THREE.Vector3(C0.cx, C0.cy, C0.cz).applyMatrix4(M).project(cam).z
        const SB = shapeBox || { cx: 0, cy: 0, cz: 0, ex: hr.x, ey: hr.y, ez: hr.z, r: Math.max(hr.x, hr.y, hr.z) }
        const pr = (x, y, z) => { vTmp.set(x + SB.cx, y + SB.cy, z + SB.cz).applyMatrix4(M).project(cam); return [(vTmp.x * 0.5 + 0.5) * w, (-vTmp.y * 0.5 + 0.5) * h, vTmp.z] }
        const segs = [] // [x1, y1, x2, y2, hinten]
        const line = (a, b, steps) => { let p0 = pr(a[0], a[1], a[2]); for (let k = 1; k <= steps; k++) { const t = k / steps, p1 = pr(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t); segs.push([p0[0], p0[1], p1[0], p1[1], (p0[2] + p1[2]) / 2 > C]); p0 = p1 } }
        if (P.hudWire === "box") {
            const X = SB.ex * pad, Y = SB.ey * pad, Z = SB.ez * pad
            for (let i = 0; i <= n; i++) {
                const u = -1 + (2 * i) / n
                for (const sg of [-1, 1]) {
                    line([u * X, -Y, sg * Z], [u * X, Y, sg * Z], 2); line([-X, u * Y, sg * Z], [X, u * Y, sg * Z], 2) // vorn/hinten
                    line([sg * X, -Y, u * Z], [sg * X, Y, u * Z], 2); line([sg * X, u * Y, -Z], [sg * X, u * Y, Z], 2) // Seiten
                    line([-X, sg * Y, u * Z], [X, sg * Y, u * Z], 2); line([u * X, sg * Y, -Z], [u * X, sg * Y, Z], 2) // oben/unten
                }
            }
        } else {
            const r = SB.r * pad, SEG = 40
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
            if (isHero(it)) heroDraw(it, x, y, s, shape)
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
        if (n > 3) return { x0, y0, x1, y1 }
        // 30.11. (Arne): Form ohne eigene Partikel (liegt ganz in einer anderen) → Rahmen aus Lage und Größe der Form selbst
        const F = FORMS[fi]; if (!F) return null
        if (!F._lb) {
            if (F.type === "svg") { const pts = formLocalPoints(F, false), b = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (let i = 0; i < pts.length; i += 3) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], pts[i + k]); b[k + 3] = Math.max(b[k + 3], pts[i + k]) } F._lb = b }
            else { const e = F.type === "cube" ? 0.82 : F.type === "torus" ? 1.14 : 1.05; F._lb = [-e, -e, -e, e, e, e] }
        }
        const L = F._lb, R = F.R, sx = F.s * F.kx, sy = F.s * F.ky, sz = F.s * F.kz
        for (let c = 0; c < 8; c++) {
            const lx = (c & 1 ? L[3] : L[0]) * sx, ly = (c & 2 ? L[4] : L[1]) * sy, lz = (c & 4 ? L[5] : L[2]) * sz
            vTmp.set(R[0] * lx + R[3] * ly + R[6] * lz + F.px, R[1] * lx + R[4] * ly + R[7] * lz + F.py, R[2] * lx + R[5] * ly + R[8] * lz + F.pz).applyMatrix4(group.matrixWorld).project(camera)
            if (vTmp.z > 1) continue
            const X = (vTmp.x * 0.5 + 0.5) * W, Y = (-vTmp.y * 0.5 + 0.5) * H
            if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y
        }
        return x1 > x0 ? { x0, y0, x1, y1, inner: true } : null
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
    // Phasik_04: im Framer-Canvas meldet die Sichtbarkeitsprüfung „nicht im Bild“ – dort immer zeichnen (OPTS.alwaysVisible)
    const io = new IntersectionObserver((entries) => {
        visible = !!OPTS.alwaysVisible || entries[0].isIntersecting
        if (visible && !sleeping && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame) }
    })
    io.observe(host)

    // ---------- Loop ----------
    let prev = performance.now()
    function clock() { return T }
    // ein Bild weiterrechnen und zeichnen (Live-Schleife und Video-Export teilen sich das)
    // 30.11. Loop-Modus fürs Video: Frequenzen auf ganze Schwingungen je Videolänge runden → nach genau einer Länge steht alles wie am Anfang
    const TAU = Math.PI * 2
    const loopF = (w) => { const L = rec && rec.loopL; return L ? (Math.round((w * L) / TAU) * TAU) / L : w } // zu langsam für die Länge → steht still
    const loopRate = (w) => { const L = rec && rec.loopL; if (!L) return w; const n = Math.round((w * L) / TAU); return n >= 1 ? (n * TAU) / L : w } // unter einer halben Drehung: bleibt (Überblendung fängt es ab)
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
            if (P.spin > 0 && !reduceMotion && !paused && SH.tool !== "arrange") rotateBody(0, 1, 0, loopRate(P.spin * 1.2) * dt * (P.spinDir || 1))
            // 3) Heimkehren: nach der Wartezeit langsam zurück in die Frontansicht
            if (rec && rec.loopL) { /* Loop: keine Heimkehr während der Aufnahme */ }
            else if (performance.now() - viewAnim < 1400) body.slerp(home, 1 - Math.exp(-dt * 5))
            else if (!paused && P.returnHome && P.spin <= 0 && idle > P.homeDelay && SH.tool !== "arrange") body.slerp(home, 1 - Math.exp(-dt * 0.8))
        }
        // 2) Wabern: sanftes Pendeln, beim Anfassen ausgeblendet
        wobbleAmt += ((dragging || SH.tool === "arrange" ? 0 : 1) - wobbleAmt) * (1 - Math.exp(-dt * 1.5))
        const d = (reduceMotion ? 0 : P.drift) * wobbleAmt
        euler.set(
            Math.sin(t * loopF(0.29) + 2) * 0.1 * d,
            (Math.sin(t * loopF(0.37)) * 0.3 + Math.sin(t * loopF(0.23) + 1) * 0.12) * d,
            Math.sin(t * loopF(0.19)) * 0.04 * d
        )
        wobble.setFromEuler(euler)
        group.quaternion.multiplyQuaternions(body, wobble)
        group.position.y = Math.sin(t * loopF(0.5)) * 0.05 * d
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
        rec = { W, H, PRv, cam: { ...CAM }, paused, T, pr: renderer.getPixelRatio(), loopL: o.loopLen > 0 ? o.loopLen : 0, omega: omega.clone(), body: body.clone(), idle }
        if (rec.loopL) omega.set(0, 0, 0) // 30.11. Loop: kein ausklingender Schwung – der wäre am Ende anders als am Anfang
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
        paused = rec.paused; T = rec.T; omega.copy(rec.omega); body.copy(rec.body); idle = rec.idle; stampUniforms(); clearTrails() // Lage wie vor der Aufnahme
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
                if (isHero(it)) heroDraw(it, x, y, sz, shape)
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
        setTool, setShape, relaxShape, setBrush, hullState, setHull, paintVisible, videoBegin, videoFrame, videoEnd, setSeedPick(fn) { seedPick = fn || null }, stillHas() { return { glitch: uniforms.uGlitch.value > 0.001 || stamps.some((st) => st.glitch), hud: stamps.some((st) => st.hud) || (!!P.hudWire && P.hudWire !== "off") || scan.amt > 0.01 || scan.items.length > 0 } }, shapeCenter() { return shapeBox ? { x: shapeBox.cx, y: shapeBox.cy, z: shapeBox.cz } : null }, get seedPicking() { return !!seedPick }, randomSeeds, growReplay() { growth.restart() }, paintUsage, get growStat() { return growth.stat }, setMirror(on) { mirror = on ? mirror || document.createElement("canvas") : null }, get mirror() { return mirror }, hudCanvas: hud, paintSerialize, paintClear, paintBoxGet: () => (paintBox ? paintBox.slice() : null), formBox, objBox, feed: { down: onDown, move: onMove, up: onUp }, canvas, hud, pinchStart, pinchMove, pinchEnd, pinchWheel, get tool() { return SH.tool }, get shaped() { return SH.frozen || SH.dents.some((d) => d.frozen) },
        popStamp() { const st = stamps.pop(); if (st === selStamp) selStamp = null; if (st === hoverStamp) hoverStamp = null; syncStamps() }, clearStamps() { stamps.length = 0; selStamp = hoverStamp = null; syncStamps() },
        deleteSelected() { return selStamp ? removeStamp(selStamp) : false }, setHandles(b) { handles = !!b; if (!handles) selStamp = hoverStamp = null },
        get glitchCount() { return stamps.filter((s) => s.glitch).length }, get lightCount() { return stamps.filter((s) => s.light).length },
        setFocus(b) { focus = !!b; if (focus) stopScan() }, setStampMode(m) { stampMode = m === "scan" || m === "light" ? m : "glitch" }, get stampMode() { return stampMode }, setGlitchAnchor(a) { glAnchor = a === "object" ? "object" : "image" },
        get stampCount() { return stamps.length }, get paused() { return paused }, get frame() { return Math.round(T * 60) },
        get fps() { return fps }, get count() { return N },
        setQuality(q) { q = Math.max(0.5, Math.min(1, q)); if (Math.abs(q - QUAL) < 0.01) return; QUAL = q; if (rec) return; W = 0; resize() }, get quality() { return QUAL },
        get dragging() { return dragging || !!PSTROKE } }
}

export { THREE, LOGO, SHAPES, SHAPE_ORDER, parseColor, prepCustomShape, createEngine }
