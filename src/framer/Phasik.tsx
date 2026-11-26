// Phasik – Partikel-Komponente für Framer (Phasik_03 · Gruppen + Rahmenformen)
// © 2026 Arne Steiger · Phasik 0.10 (Early Access)
// Eine Form, viele Zustände. SVG oder Grundform → animierte 3D-Partikelwolke.
// Läuft komplett im Browser. three.js wird per ES-Modul-Link geladen.

import * as React from "react"
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType } from "framer"
import * as THREE from "https://unpkg.com/three@0.128.0/build/three.module.js"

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

function parseColor(str: any) {
    // Framer liefert Hex, rgb() oder rgba(). Über ein 2D-Canvas normalisieren.
    const ctx: any = document.createElement("canvas").getContext("2d")
    ctx.fillStyle = "#000"
    ctx.fillStyle = str || "#000"
    const s: string = ctx.fillStyle
    if (s[0] === "#") {
        const n = parseInt(s.slice(1), 16)
        return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255, a: 1 }
    }
    const m = s.match(/[\d.]+/g) || ["0", "0", "0", "1"]
    return { r: +m[0] / 255, g: +m[1] / 255, b: +m[2] / 255, a: m[3] !== undefined ? +m[3] : 1 }
}

function easeCPU(t: number) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// ---------------------------------------------------------------------------
// Shader
// ---------------------------------------------------------------------------

const VERT = `
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec4 aRand;
uniform float uTime, uMorph, uExplode, uSize, uPt, uScale, uWind, uWindAngle, uGust, uCue, uCamZ, uGlitch, uRadius, uPass;
uniform vec2 uTouch;
varying float vAlpha;
varying float vBright;
varying float vChan;
varying float vG;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) * 0.5; }
void main() {
  float ti = ease(clamp((uMorph - aRand.x * 0.4) / 0.6, 0.0, 1.0));
  vec3 base = mix(aFrom, aTo, ti);
  vec3 sw = vec3(sin(aRand.y * 40.0 + uTime * 0.9), cos(aRand.z * 40.0 + uTime * 0.7), sin(aRand.w * 40.0 + uTime * 0.8));
  base += sw * sin(ti * 3.14159) * 0.35;

  float ei = smoothstep(aRand.x * 0.35, 0.65 + aRand.x * 0.35, uExplode);
  vec3 dir = normalize(base + (aRand.xyz - 0.5) * 0.4 + vec3(0.0001));
  base += (dir * (0.3 + aRand.y * 0.95) + sw * 0.3) * ei;
  float alpha = 1.0 - ei * 0.5;

  vec3 p = base;
  float g = uGlitch * smoothstep(uRadius, uRadius * 0.2, distance(p.xy, uTouch));
  float tick = floor(uTime * 12.0);
  float band = floor(p.y * 14.0 + h(vec2(tick, 1.0)) * 3.0);
  float rb = h(vec2(band, tick));
  base.x += step(0.55, rb) * (rb - 0.75) * 0.9 * g;
  vec2 blk = floor(p.xy * 5.0);
  float rz = h(blk + tick * 0.37);
  float gdir = h(blk + 3.1) > 0.5 ? 1.0 : -1.0;
  base.z += step(0.6, rz) * (rz - 0.6) * 4.0 * g * gdir;
  float snapOn = step(0.75, h(blk * 1.7 + tick));
  base = mix(base, floor(base * 16.0) / 16.0, snapOn * g);
  float ch = floor(aRand.y * 3.0);
  base += vec3((ch - 1.0) * 0.06, 0.0, (ch - 1.0) * 0.14) * g;

  vec4 wp = modelMatrix * vec4(base, 1.0);
  vec3 wd = vec3(cos(uWindAngle), sin(uWindAngle), 0.0);
  vec3 perp = vec3(-wd.y, wd.x, 0.0);
  float side = smoothstep(-0.5, 1.0, dot(wp.xyz, wd) / 1.2 + (aRand.z - 0.5) * 0.5);
  float share = side * (0.12 + 0.55 * uWind);
  float windy = step(aRand.w, share) * step(0.001, uWind) * (1.0 - ei);
  float ph = fract(uTime * (0.07 + 0.13 * aRand.y) * (0.6 + uWind) + aRand.z * 7.0);
  float travel = ph * ph * 2.8 + ph * 0.5;
  vec3 drift = wd * travel * (0.6 + uWind)
             + perp * sin(ph * 6.0 + aRand.x * 20.0) * (0.06 + 0.3 * uGust) * ph * 2.0
             + vec3(0.0, 0.0, sin(ph * 4.0 + aRand.z * 10.0) * 0.35 * uGust);
  wp.xyz += drift * windy;
  alpha *= mix(1.0, smoothstep(0.0, 0.08, ph) * (1.0 - ph), windy);
  float gustWave = sin(uTime * 0.7 + dot(wp.xyz, wd) * 1.5) * 0.5 + 0.5;
  wp.xyz += perp * sin(uTime * 2.3 + aRand.x * 30.0 + dot(wp.xyz, wd) * 3.0) * 0.014 * uWind * uGust * (0.4 + gustWave);

  float loose = max(windy, ei);
  if (uPass > 1.5) alpha *= loose;
  else if (uPass > 0.5) alpha *= 1.0 - loose;

  vec4 mv = viewMatrix * wp;
  float rel = clamp((uCamZ + mv.z) / 1.2, -1.0, 1.0);
  float f = rel * 0.5 + 0.5;
  float sizeK = mix(1.0, 0.5 + 0.95 * f, uCue);
  vBright = mix(1.0, 0.14 + 0.86 * f, uCue);

  vChan = ch; vG = g; vAlpha = alpha;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = alpha < 0.002 ? 0.0 : max(1.0, uPt * uSize * uScale / -mv.z * sizeK * (1.0 + g * 0.6));
}
`

const FRAG = `
precision mediump float;
uniform vec3 uInk, uGlA, uGlB;
varying float vAlpha;
varying float vBright;
varying float vChan;
varying float vG;
void main() {
  if (vAlpha < 0.002) discard;
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float soft = smoothstep(0.5, 0.2, r);
  vec3 chc = vChan < 0.5 ? uGlA : (vChan < 1.5 ? uInk : uGlB);
  vec3 col = mix(uInk, chc, clamp(vG * 1.3, 0.0, 1.0));
  float a = vAlpha * soft * vBright;
  gl_FragColor = vec4(col * a, a); // vormultipliert → funktioniert auf hellem und dunklem Grund
}
`

const QUAD_VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`

// ---------------------------------------------------------------------------
// Engine
// ---------------------------------------------------------------------------

function createEngine(host: any, initial: any) {
    let P: any = { ...initial }
    const isSmall = Math.min(window.innerWidth, window.innerHeight) < 700 || window.matchMedia("(pointer: coarse)").matches
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const N = isSmall ? 12000 : 24000
    const PR_CAP = isSmall ? 1.5 : 2
    let destroyed = false

    const canvas = document.createElement("canvas")
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;"
    host.appendChild(canvas)

    const renderer: any = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" })
    renderer.autoClear = false
    const FOV = 35
    const camera: any = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100)
    const scene: any = new THREE.Scene()
    const group: any = new THREE.Group()
    scene.add(group)

    const uniforms: any = {
        uTime: { value: 0 }, uMorph: { value: 1 }, uExplode: { value: 0 },
        uSize: { value: 1 }, uPt: { value: 0.0095 }, uScale: { value: 600 },
        uWind: { value: 0.5 }, uWindAngle: { value: 0 }, uGust: { value: 0.4 },
        uCue: { value: 0.7 }, uCamZ: { value: 6 },
        uGlitch: { value: 0 }, uRadius: { value: 0.6 }, uTouch: { value: new THREE.Vector2() },
        uPass: { value: 0 },
        uInk: { value: new THREE.Color(0xebeae4) }, uGlA: { value: new THREE.Color(0xff4a5c) }, uGlB: { value: new THREE.Color(0x5fd4ff) },
    }
    const material: any = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, depthTest: false })
    material.blending = THREE.CustomBlending
    material.blendSrc = THREE.OneFactor
    material.blendDst = THREE.OneMinusSrcAlphaFactor
    material.blendSrcAlpha = THREE.OneFactor
    material.blendDstAlpha = THREE.OneMinusSrcAlphaFactor

    // Trails: Ping-Pong-Puffer (vormultipliert, transparent)
    const quadGeo = new THREE.PlaneGeometry(2, 2)
    const fadeMat: any = new THREE.ShaderMaterial({
        uniforms: { tPrev: { value: null }, uDecay: { value: 0.9 } },
        vertexShader: QUAD_VS,
        fragmentShader: `precision mediump float; uniform sampler2D tPrev; uniform float uDecay; varying vec2 vUv;
          void main(){ vec4 c = texture2D(tPrev, vUv) * uDecay; c = max(c - 1.6 / 255.0, 0.0); gl_FragColor = c; }`,
        depthTest: false, depthWrite: false,
    })
    const showMat: any = new THREE.ShaderMaterial({
        uniforms: { tCur: { value: null }, uBg: { value: new THREE.Vector4(0.043, 0.047, 0.059, 1) } },
        vertexShader: QUAD_VS,
        fragmentShader: `precision mediump float; uniform sampler2D tCur; uniform vec4 uBg; varying vec2 vUv;
          void main(){ vec4 t = texture2D(tCur, vUv); vec4 bg = vec4(uBg.rgb * uBg.a, uBg.a); gl_FragColor = t + bg * (1.0 - t.a); }`,
        depthTest: false, depthWrite: false,
    })
    const fadeScene = new THREE.Scene(); fadeScene.add(new THREE.Mesh(quadGeo, fadeMat))
    const showScene = new THREE.Scene(); showScene.add(new THREE.Mesh(quadGeo, showMat))
    const quadCam = new THREE.Camera()
    let rtA: any = null, rtB: any = null
    function makeTargets() {
        const size = new THREE.Vector2()
        renderer.getDrawingBufferSize(size)
        const opts = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, format: THREE.RGBAFormat, depthBuffer: false, stencilBuffer: false }
        if (rtA) { rtA.dispose(); rtB.dispose() }
        rtA = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), opts)
        rtB = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), opts)
        renderer.setClearColor(0x000000, 0)
        ;[rtA, rtB].forEach((rt: any) => { renderer.setRenderTarget(rt); renderer.clear() })
        renderer.setRenderTarget(null)
    }

    // ---------- Geometrie ----------
    const geo: any = new THREE.BufferGeometry()
    const aFrom = new Float32Array(N * 3), aTo = new Float32Array(N * 3), aRand = new Float32Array(N * 4)
    const seed = new Float32Array(N * 3)
    for (let i = 0; i < N * 4; i++) aRand[i] = Math.random()
    for (let i = 0; i < N * 3; i++) seed[i] = Math.random()
    const perm = new Uint32Array(N)
    for (let i = 0; i < N; i++) perm[i] = i
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = perm[i]; perm[i] = perm[j]; perm[j] = t }
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3))
    geo.setAttribute("aFrom", new THREE.BufferAttribute(aFrom, 3))
    geo.setAttribute("aTo", new THREE.BufferAttribute(aTo, 3))
    geo.setAttribute("aRand", new THREE.BufferAttribute(aRand, 4))
    const points = new THREE.Points(geo, material)
    points.frustumCulled = false
    group.add(points)

    function sphere(volume: boolean) {
        const out = new Float32Array(N * 3), R = 1.05, ga = Math.PI * (3 - Math.sqrt(5))
        for (let i = 0; i < N; i++) {
            const j = perm[i], y = 1 - 2 * (j + 0.5) / N, r = Math.sqrt(1 - y * y), th = j * ga
            const k = volume ? Math.cbrt(seed[i * 3 + 1]) : 1
            out[i * 3] = Math.cos(th) * r * R * k; out[i * 3 + 1] = y * R * k; out[i * 3 + 2] = Math.sin(th) * r * R * k
        }
        return out
    }
    function cube(volume: boolean) {
        const out = new Float32Array(N * 3), s = 0.82
        for (let i = 0; i < N; i++) {
            const a = seed[i * 3], b = seed[i * 3 + 1], c = seed[i * 3 + 2]
            let x = a * 2 - 1, y = b * 2 - 1, z = c * 2 - 1
            if (!volume) {
                const f = Math.floor(((a * 7919) % 1) * 6), sgn = f % 2 ? 1 : -1
                const u = ((b * 104729) % 1) * 2 - 1, v = ((c * 1299709) % 1) * 2 - 1
                if (f < 2) { x = sgn; y = u; z = v } else if (f < 4) { y = sgn; x = u; z = v } else { z = sgn; x = u; y = v }
            }
            out[i * 3] = x * s; out[i * 3 + 1] = y * s; out[i * 3 + 2] = z * s
        }
        return out
    }
    function torus(volume: boolean) {
        const out = new Float32Array(N * 3), R = 0.8, r = 0.34, tilt = 1.05, ct = Math.cos(tilt), st = Math.sin(tilt)
        for (let i = 0; i < N; i++) {
            const u = seed[i * 3] * Math.PI * 2
            let v = seed[i * 3 + 1] * Math.PI * 2
            v = v + (r / R) * Math.sin(v) * 0.9
            const rr = volume ? r * Math.sqrt(seed[i * 3 + 2]) : r
            const x = (R + rr * Math.cos(v)) * Math.cos(u), z = (R + rr * Math.cos(v)) * Math.sin(u), y = rr * Math.sin(v)
            out[i * 3] = x; out[i * 3 + 1] = y * ct - z * st; out[i * 3 + 2] = y * st + z * ct
        }
        return out
    }

    // ---------- SVG rastern ----------
    async function loadImage(src: string) {
        const img = new Image()
        img.src = src
        await img.decode()
        return img
    }
    function prepSvg(svgText: string, layeredAllowed: boolean) {
        const doc = new DOMParser().parseFromString(svgText, "image/svg+xml")
        const svg: any = doc.documentElement
        if (!svg || svg.nodeName.toLowerCase() !== "svg" || doc.querySelector("parsererror")) throw new Error("Kein lesbares SVG.")
        let vw: number, vh: number
        const vb = svg.getAttribute("viewBox")
        if (vb) { const a = vb.trim().split(/[\s,]+/).map(Number); vw = a[2]; vh = a[3] }
        else { vw = parseFloat(svg.getAttribute("width")) || 300; vh = parseFloat(svg.getAttribute("height")) || 300; svg.setAttribute("viewBox", "0 0 " + vw + " " + vh) }
        const H = 640, W = Math.max(8, Math.min(2000, Math.round(H * vw / vh)))
        svg.setAttribute("width", W); svg.setAttribute("height", H)
        const shapes = Array.from(svg.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line,text")) as any[]
        const layered = layeredAllowed && shapes.length > 1 && shapes.length <= 24
        const ser = new XMLSerializer()
        const passes = layered ? shapes.length : 1
        const urls: string[] = []
        for (let i = 0; i < passes; i++) {
            if (layered) shapes.forEach((s: any, j: number) => (j === i ? s.removeAttribute("visibility") : s.setAttribute("visibility", "hidden")))
            urls.push("data:image/svg+xml;charset=utf-8," + encodeURIComponent(ser.serializeToString(svg)))
        }
        return { urls, W, H }
    }
    async function rasterSvg(text: string, mode: string, step: number) {
        const { urls, W, H } = prepSvg(text, mode !== "invert")
        const passes = urls.length
        const cv = document.createElement("canvas"); cv.width = W; cv.height = H
        const ctx: any = cv.getContext("2d", { willReadFrequently: true })
        const gw = Math.ceil(W / step), gh = Math.ceil(H / step), off = Math.floor(step / 2)
        const out: number[] = []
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
                lumA[gy * gw + gx] = a > 0.05 ? lum : 0
            }
            for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
                const i = gy * gw + gx
                if (!mask[i]) continue
                const edge = gx === 0 || gy === 0 || gx === gw - 1 || gy === gh - 1 || !mask[i - 1] || !mask[i + 1] || !mask[i - gw] || !mask[i + gw]
                out.push(gx * step + off, gy * step + off, passes > 1 ? p / (passes - 1) : 0.5, lumA[i], edge ? 1 : 0)
            }
        }
        return { pts: out, passes, step }
    }
    async function analyse(text: string, mode: string) {
        let r = await rasterSvg(text, mode, 3)
        let c = r.pts.length / 5
        if (c === 0) throw new Error("Keine Form gefunden.")
        const want = Math.max(2, Math.ceil(3 * Math.sqrt(c / (N * 0.45)) - 0.15))
        if (want !== 3) { r = await rasterSvg(text, mode, want); c = r.pts.length / 5 }
        const p = r.pts
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity
        const edges: number[] = []
        for (let i = 0; i < c; i++) {
            const x = p[i * 5], y = p[i * 5 + 1]
            if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y
            if (p[i * 5 + 4]) edges.push(i)
        }
        const s = Math.min(2.4 / Math.max(1, maxY - minY), 3.0 / Math.max(1, maxX - minX))
        return { p, c, edges, sp: r.step * s, s, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2 }
    }
    const FRONT = 0.45, BACK = 0.2
    const cat = new Uint8Array(N), rank = new Uint32Array(N), catCount = [0, 0, 0]
    for (let i = 0; i < N; i++) {
        const cc = seed[i * 3 + 2]
        const k = cc < FRONT ? 0 : cc < FRONT + BACK ? 1 : 2
        cat[i] = k; rank[i] = catCount[k]++
    }
    function buildSvg(A: any, volume: boolean, depth: number, relief: number) {
        const out = new Float32Array(N * 3)
        const { p, c, edges, sp, s, cx, cy } = A
        const hasEdges = edges.length > 0
        for (let i = 0; i < N; i++) {
            const a = seed[i * 3], b = seed[i * 3 + 1]
            let k: number, z: number, jit = 0
            if (volume) { k = perm[i] % c; z = (b - 0.5) * depth; jit = 1 }
            else if (cat[i] === 0 || (cat[i] === 2 && !hasEdges)) { k = Math.floor(rank[i] * c / catCount[0]) % c; z = 0.5 * depth }
            else if (cat[i] === 1) { k = Math.floor(rank[i] * c / catCount[1]) % c; z = -0.5 * depth }
            else { k = edges[Math.floor(a * edges.length)]; z = (b - 0.5) * depth }
            const jx = jit ? (((a * 9301) % 1) - 0.5) * sp * 0.6 : 0, jy = jit ? (((b * 4973) % 1) - 0.5) * sp * 0.6 : 0
            out[i * 3] = (p[k * 5] - cx) * s + jx
            out[i * 3 + 1] = -(p[k * 5 + 1] - cy) * s + jy
            out[i * 3 + 2] = (p[k * 5 + 2] - 0.5) * 0.6 + z + (p[k * 5 + 3] - 0.5) * relief
        }
        return out
    }

    // ---------- Ziele & Übergänge ----------
    let morphStart = -1e9
    const MORPH_MS = 1700
    const progress = () => (reduceMotion ? 1 : Math.min(1, (performance.now() - morphStart) / MORPH_MS))
    function setTarget(next: Float32Array, how: string) {
        if (how === "instant") { aFrom.set(next); aTo.set(next) }
        else if (how === "live") { aTo.set(next) }
        else {
            const m = progress()
            for (let i = 0; i < N; i++) {
                const ti = easeCPU(Math.min(1, Math.max(0, (m - aRand[i * 4] * 0.4) / 0.6)))
                for (let k = 0; k < 3; k++) { const j = i * 3 + k; aFrom[j] = aFrom[j] + (aTo[j] - aFrom[j]) * ti }
            }
            aTo.set(next)
            morphStart = performance.now()
        }
        geo.attributes.aFrom.needsUpdate = true
        geo.attributes.aTo.needsUpdate = true
    }

    let analysis: any = null, analysisKey = "", token = 0, firstBuild = true
    async function rebuild(how: string) {
        const my = ++token
        try {
            let next: Float32Array
            const volume = P.fill === "volume"
            if (P.source === "svg") {
                const key = (P.svgFile || "logo") + "|" + P.shapeMode
                if (key !== analysisKey) {
                    let text = LOGO
                    if (P.svgFile) { const res = await fetch(P.svgFile); text = await res.text() }
                    const A = await analyse(text, P.shapeMode || "all")
                    if (my !== token) return
                    analysis = A; analysisKey = key
                }
                next = buildSvg(analysis, volume, P.extrude, P.relief || 0)
            } else {
                next = P.source === "cube" ? cube(volume) : P.source === "torus" ? torus(volume) : sphere(volume)
            }
            if (my !== token || destroyed) return
            setTarget(next, firstBuild ? "instant" : how)
            if (firstBuild) { firstBuild = false; if (P.intro && !reduceMotion) burstStart = performance.now() - 1150 }
        } catch (e) {
            // Fehlerhafte Datei: Form bleibt, wie sie ist
            console.warn("Phasik:", e)
        }
    }

    // Zerfallen/Intro
    let burstStart = -1e9
    function explodeValue(now: number) {
        if (reduceMotion) return 0
        const t = (now - burstStart) / 1000
        if (t < 0) return 0
        if (t < 0.8) return easeCPU(t / 0.8)
        if (t < 1.15) return 1
        if (t < 2.65) return 1 - easeCPU((t - 1.15) / 1.5)
        return 0
    }
    if (P.intro && !reduceMotion) uniforms.uExplode.value = 1 // vor dem ersten Bild nicht die fertige Form zeigen

    // ---------- Größe ----------
    let W = 0, H = 0
    function resize() {
        const w = host.clientWidth, h = host.clientHeight
        if (!w || !h || (w === W && h === H)) return
        W = w; H = h
        const pr = Math.min(window.devicePixelRatio || 1, PR_CAP)
        renderer.setPixelRatio(pr)
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.position.z = Math.max(6.2, 5.6 / camera.aspect)
        camera.updateProjectionMatrix()
        uniforms.uCamZ.value = camera.position.z
        uniforms.uScale.value = (h * pr) / (2 * Math.tan((FOV * Math.PI) / 180 / 2))
        makeTargets()
        resizeHud(w, h)
    }

    // ---------- Drehung: Körper-Orientierung + Wabern ----------
    const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0)
    const home = new THREE.Quaternion().setFromAxisAngle(X, 0.12)
    const body = home.clone()
    const omega = new THREE.Vector3() // Winkelgeschwindigkeit in Weltachsen (rad/s)
    const qTmp = new THREE.Quaternion(), axis = new THREE.Vector3(), wobble = new THREE.Quaternion(), euler = new THREE.Euler()
    function rotateBody(ax: number, ay: number, az: number, angle: number) {
        if (!angle) return
        axis.set(ax, ay, az).normalize()
        qTmp.setFromAxisAngle(axis, angle)
        body.premultiply(qTmp)
    }
    let idle = 0, wobbleAmt = 1

    // ---------- Scan-Modus: HUD-Ebene, solange der Finger drückt ----------
    const hud = document.createElement("canvas")
    hud.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;"
    host.appendChild(hud)
    const hctx: any = hud.getContext("2d")
    let hudPR = 1
    function resizeHud(w: number, h: number) {
        hudPR = Math.min(window.devicePixelRatio || 1, 2)
        hud.width = Math.round(w * hudPR)
        hud.height = Math.round(h * hudPR)
        scan.cleared = false
    }
    const scan: any = { active: false, amt: 0, fx: 0, fy: 0, items: [], lastSwap: 0, cleared: true, serial: 1000 + Math.floor(Math.random() * 9000) }
    let holdTimer: any = 0
    const vTmp = new THREE.Vector3()
    const pTmp: any = { x: 0, y: 0, z: 0 }
    function project(i: number, out: any) {
        vTmp.set(aTo[i * 3], aTo[i * 3 + 1], aTo[i * 3 + 2]).applyMatrix4(group.matrixWorld).project(camera)
        out.x = (vTmp.x * 0.5 + 0.5) * W
        out.y = (-vTmp.y * 0.5 + 0.5) * H
        out.z = vTmp.z
        return out
    }
    function hudWords() {
        const w = String(P.hudWords || "").split(",").map((s: string) => s.trim()).filter(Boolean)
        return w.length ? w : ["SIGNAL"]
    }
    function makeLabel() {
        const r = Math.random()
        if (r < 0.45) { const w = hudWords(); return w[Math.floor(Math.random() * w.length)] }
        if (r < 0.75) return "#" + scan.serial++
        return "[" + Math.floor(Math.random() * 900 + 100) + "," + Math.floor(Math.random() * 900 + 100) + "]"
    }
    function pickNear(count: number, t: number) {
        const R = Math.min(W, H) * 0.28, found: number[] = []
        for (let n = 0; n < 700 && found.length < count; n++) {
            const i = Math.floor(Math.random() * N)
            project(i, pTmp)
            if (pTmp.z > 1) continue
            const d = Math.hypot(pTmp.x - scan.fx, pTmp.y - scan.fy)
            if (d < R && pTmp.x > 8 && pTmp.x < W - 8 && pTmp.y > 8 && pTmp.y < H - 8) found.push(i)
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
    function cross(x: number, y: number, r: number) {
        hctx.beginPath()
        hctx.moveTo(x - r, y); hctx.lineTo(x - r * 0.4, y); hctx.moveTo(x + r * 0.4, y); hctx.lineTo(x + r, y)
        hctx.moveTo(x, y - r); hctx.lineTo(x, y - r * 0.4); hctx.moveTo(x, y + r * 0.4); hctx.lineTo(x, y + r)
        hctx.stroke()
    }
    function brackets(x: number, y: number, s: number) {
        const h = s / 2, l = s * 0.28
        hctx.beginPath()
        ;[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([dx, dy]) => {
            hctx.moveTo(x + dx * h, y + dy * (h - l)); hctx.lineTo(x + dx * h, y + dy * h); hctx.lineTo(x + dx * (h - l), y + dy * h)
        })
        hctx.stroke()
    }
    function framePath(x: number, y: number, s: number, shape: string) {
        const h = s / 2
        hctx.beginPath()
        if (shape === "circle") hctx.arc(x, y, h, 0, Math.PI * 2)
        else if (shape === "hexagon" || shape === "diamond") {
            const n = shape === "hexagon" ? 6 : 4, off = shape === "hexagon" ? Math.PI / 6 : 0
            for (let k = 0; k <= n; k++) {
                const a = off + (k / n) * Math.PI * 2
                k ? hctx.lineTo(x + Math.cos(a) * h, y + Math.sin(a) * h) : hctx.moveTo(x + Math.cos(a) * h, y + Math.sin(a) * h)
            }
        } else hctx.rect(x - h, y - h, s, s)
    }
    function shapeFor(it: any) {
        if (P.hudFrame !== "mix") return P.hudFrame
        const list = ["square", "circle", "hexagon", "diamond"]
        return list[Math.floor(it.v * 997) % 4]
    }
    function dingbat(x: number, y: number, v: number) {
        // Kleine Zeichen als Formen statt Font → sehen überall gleich aus
        const k = Math.floor(v * 100) % 4, r = 3
        if (k === 0) hctx.fillRect(x - r, y - r, r * 2, r * 2)
        else if (k === 1) { hctx.beginPath(); hctx.arc(x, y, r, 0, Math.PI * 2); hctx.fill() }
        else if (k === 2) { hctx.beginPath(); hctx.moveTo(x, y - r - 1); hctx.lineTo(x + r + 1, y); hctx.lineTo(x, y + r + 1); hctx.lineTo(x - r - 1, y); hctx.closePath(); hctx.fill() }
        else { hctx.beginPath(); hctx.moveTo(x - r, y - r); hctx.lineTo(x + r, y + r); hctx.moveTo(x + r, y - r); hctx.lineTo(x - r, y + r); hctx.stroke() }
    }
    function drawHud(t: number, dt: number) {
        scan.amt += ((scan.active ? 1 : 0) - scan.amt) * (1 - Math.exp(-dt * (scan.active ? 9 : 5)))
        const K = Math.max(2, Math.round(P.hudCount))
        if (scan.active) {
            const alive = scan.items.filter((it: any) => it.die < 0)
            if (alive.length < K) scan.items.push(...pickNear(K - alive.length, t))
            if (t - scan.lastSwap > 0.28 && alive.length) {
                // ältestes Ziel abgeben, neues am Finger aufnehmen → der Scan folgt dem Finger
                scan.lastSwap = t
                alive[0].die = t
                scan.items.push(...pickNear(1, t))
            }
        } else {
            scan.items.forEach((it: any) => { if (it.die < 0) it.die = t + Math.random() * 0.25 })
        }
        scan.items = scan.items.filter((it: any) => it.die < 0 || t - it.die < 0.45)
        hctx.setTransform(hudPR, 0, 0, hudPR, 0, 0)
        if (!scan.items.length && scan.amt < 0.01) {
            if (!scan.cleared) { hctx.clearRect(0, 0, W, H); scan.cleared = true }
            return
        }
        scan.cleared = false
        hctx.clearRect(0, 0, W, H)
        const col = P.hudColor, acc = P.hudAccent, fs = P.hudTextSize
        hctx.lineWidth = P.hudStroke
        hctx.font = fs + "px " + P.hudFont
        hctx.textBaseline = "alphabetic"
        group.updateMatrixWorld()
        const pts: any[] = []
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
        hctx.strokeStyle = col
        hctx.globalAlpha = 0.45 * scan.amt
        hctx.beginPath()
        pts.forEach((p, n) => (n ? hctx.lineTo(p.x, p.y) : hctx.moveTo(p.x, p.y)))
        hctx.stroke()
        if (scan.amt > 0.02) {
            hctx.globalAlpha = 0.3 * scan.amt
            hctx.beginPath()
            pts.slice(-3).forEach((p) => { hctx.moveTo(scan.fx, scan.fy); hctx.lineTo(p.x, p.y) })
            hctx.stroke()
        }
        for (const p of pts) {
            const it = p.it, s = it.size * (0.6 + 0.4 * p.k), x = p.x, y = p.y
            hctx.globalAlpha = p.a
            hctx.strokeStyle = col
            const shape = shapeFor(it)
            if (P.hudStyle === "minimal") cross(x, y, 5)
            else if (P.hudStyle === "brackets") {
                if (shape === "square") brackets(x, y, s)
                else { hctx.setLineDash([s * 0.22, s * 0.32]); framePath(x, y, s, shape); hctx.stroke(); hctx.setLineDash([]) }
            } else { framePath(x, y, s, shape); hctx.stroke() }
            if (P.hudStyle !== "minimal" || it.v < 0.35) {
                hctx.fillStyle = acc
                hctx.fillText(it.label, x + s / 2 + 4, y - s / 2 + fs)
                if (P.hudStyle === "tech" && it.v > 0.5) {
                    hctx.fillStyle = col
                    hctx.globalAlpha = p.a * 0.6
                    hctx.fillText((x / W).toFixed(3) + " / " + (y / H).toFixed(3), x + s / 2 + 4, y - s / 2 + fs * 2.2)
                }
            }
            if (P.hudDingbats && it.v > 0.7) {
                hctx.globalAlpha = p.a
                hctx.fillStyle = acc
                hctx.strokeStyle = acc
                dingbat(x - s / 2, y - s / 2, it.v)
            }
        }
        if (scan.amt > 0.02) {
            const r = 16 + 10 * (1 - scan.amt)
            hctx.globalAlpha = scan.amt
            hctx.strokeStyle = acc
            hctx.beginPath(); hctx.arc(scan.fx, scan.fy, r, 0, Math.PI * 2); hctx.stroke()
            cross(scan.fx, scan.fy, r + 8)
            hctx.fillStyle = acc
            hctx.fillText("SCAN " + Math.floor(scan.amt * 100) + "%", scan.fx + r + 10, scan.fy - r)
        }
        hctx.globalAlpha = 1
    }

    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    // ---------- Interaktion ----------
    const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), inv = new THREE.Matrix4(), hit = new THREE.Vector3()
    function glitch(cx: number, cy: number, amp: number) {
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
    function localXY(e: any) {
        const rect = canvas.getBoundingClientRect()
        scan.fx = e.clientX - rect.left
        scan.fy = e.clientY - rect.top
    }
    const onDown = (e: any) => {
        if (!P.interactive) return
        dragging = true; idle = 0
        try { canvas.setPointerCapture(e.pointerId) } catch (_) {}
        lastX = downX = e.clientX; lastY = downY = e.clientY; lastT = performance.now(); wX = wY = 0
        omega.set(0, 0, 0)
        localXY(e)
        if (P.touchEffect === "both" || P.touchEffect === "glitch") glitch(e.clientX, e.clientY, 1)
        if (P.touchEffect === "both" || P.touchEffect === "scan") {
            // Maus: sofort. Finger: erst nach kurzem Halten, damit Wischen die Seite scrollen darf
            if (e.pointerType === "mouse") startScan()
            else holdTimer = setTimeout(startScan, 150)
        }
    }
    const onMove = (e: any) => {
        if (!dragging) return
        localXY(e)
        if (holdTimer && Math.hypot(e.clientX - downX, e.clientY - downY) > 10) { clearTimeout(holdTimer); holdTimer = 0 }
        const now = performance.now()
        const dx = e.clientX - lastX, dy = e.clientY - lastY, dt = Math.max(8, now - lastT) / 1000
        rotateBody(0, 1, 0, dx * 0.007)
        rotateBody(1, 0, 0, dy * 0.007)
        wY = wY * 0.5 + (dx * 0.007 / dt) * 0.5
        wX = wX * 0.5 + (dy * 0.007 / dt) * 0.5
        if (P.touchEffect === "both" || P.touchEffect === "glitch") glitch(e.clientX, e.clientY, Math.min(0.85, (Math.hypot(dx, dy) / (dt * 1000)) * 0.35))
        lastX = e.clientX; lastY = e.clientY; lastT = now
    }
    const onUp = () => {
        stopScan()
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
    let visible = true, raf = 0
    const io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting
        if (visible && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame) }
    })
    io.observe(host)

    // ---------- Loop ----------
    let prev = performance.now()
    const t0 = prev
    function clock() { return (performance.now() - t0) / 1000 }
    function frame(now: number) {
        raf = 0
        if (destroyed) return
        const dt = Math.min(0.05, (now - prev) / 1000)
        prev = now
        const t = (now - t0) / 1000
        uniforms.uTime.value = t
        uniforms.uMorph.value = progress()
        uniforms.uExplode.value = explodeValue(now)
        uniforms.uGlitch.value *= Math.exp(-dt * 3.2)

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
            if (P.spin > 0 && !reduceMotion) rotateBody(0, 1, 0, P.spin * 1.2 * dt)
            // 3) Heimkehren: nach der Wartezeit langsam zurück in die Frontansicht
            if (P.returnHome && P.spin <= 0 && idle > P.homeDelay) body.slerp(home, 1 - Math.exp(-dt * 0.8))
        }
        // 2) Wabern: sanftes Pendeln, beim Anfassen ausgeblendet
        wobbleAmt += ((dragging ? 0 : 1) - wobbleAmt) * (1 - Math.exp(-dt * 1.5))
        const d = (reduceMotion ? 0 : P.drift) * wobbleAmt
        euler.set(
            Math.sin(t * 0.29 + 2) * 0.1 * d,
            (Math.sin(t * 0.37) * 0.3 + Math.sin(t * 0.23 + 1) * 0.12) * d,
            Math.sin(t * 0.19) * 0.04 * d
        )
        wobble.setFromEuler(euler)
        group.quaternion.multiplyQuaternions(body, wobble)
        group.position.y = Math.sin(t * 0.5) * 0.05 * d

        // Rendern: Trails nur für abfliegende Partikel, Form scharf darüber
        const d60 = 0.6 + 0.37 * Math.pow(0.55, 0.6)
        fadeMat.uniforms.uDecay.value = Math.pow(d60, dt * 60)
        fadeMat.uniforms.tPrev.value = rtB.texture
        renderer.setRenderTarget(rtA)
        renderer.render(fadeScene, quadCam)
        uniforms.uPass.value = 2
        renderer.render(scene, camera)
        renderer.setRenderTarget(null)
        renderer.setClearColor(0x000000, 0)
        renderer.clear()
        showMat.uniforms.tCur.value = rtA.texture
        renderer.render(showScene, quadCam)
        uniforms.uPass.value = 1
        renderer.render(scene, camera)
        const tmp = rtA; rtA = rtB; rtB = tmp
        drawHud(t, dt)

        if (visible && !document.hidden) raf = requestAnimationFrame(frame)
    }
    const onVis = () => { if (!document.hidden && visible && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame) } }
    document.addEventListener("visibilitychange", onVis)

    // ---------- Props übernehmen ----------
    function applyLook() {
        const ink = parseColor(P.particleColor), a = parseColor(P.glitchColorA), b = parseColor(P.glitchColorB), bg = parseColor(P.background)
        uniforms.uInk.value.setRGB(ink.r, ink.g, ink.b)
        uniforms.uGlA.value.setRGB(a.r, a.g, a.b)
        uniforms.uGlB.value.setRGB(b.r, b.g, b.b)
        showMat.uniforms.uBg.value.set(bg.r, bg.g, bg.b, bg.a)
        uniforms.uSize.value = P.particleSize
        uniforms.uWind.value = reduceMotion ? 0 : P.wind
        uniforms.uWindAngle.value = (P.windDirection * Math.PI) / 180
    }
    function update(next: any) {
        const prevP = P
        P = { ...next }
        applyLook()
        if (prevP.source !== P.source || prevP.svgFile !== P.svgFile || prevP.shapeMode !== P.shapeMode || prevP.fill !== P.fill) rebuild("morph")
        else if ((prevP.extrude !== P.extrude || prevP.relief !== P.relief) && P.source === "svg") rebuild("live")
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
        geo.dispose(); material.dispose(); fadeMat.dispose(); showMat.dispose(); quadGeo.dispose()
        if (rtA) { rtA.dispose(); rtB.dispose() }
        renderer.dispose()
        canvas.remove()
        hud.remove()
        if (holdTimer) clearTimeout(holdTimer)
    }
    return { update, destroy }
}

// ---------------------------------------------------------------------------
// Komponente
// ---------------------------------------------------------------------------

/**
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 760
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 */
const FLAT_DEFAULTS: any = {
    source: "svg",
    svgFile: "",
    shapeMode: "all",
    fill: "shell",
    extrude: 0.5,
    relief: 0,
    particleColor: "#EBEAE4",
    background: "#0B0C0F",
    glitchColorA: "#FF4A5C",
    glitchColorB: "#5FD4FF",
    particleSize: 1,
    wind: 0.5,
    windDirection: 0,
    intro: true,
    interactive: true,
    settle: 4,
    drift: 0.5,
    returnHome: true,
    homeDelay: 4,
    spin: 0,
    allowScroll: true,
    hudStyle: "tech",
    hudFrame: "square",
    hudColor: "#FFFFFF",
    hudAccent: "#5FD4FF",
    hudFont: "IBM Plex Mono, ui-monospace, Menlo, monospace",
    hudTextSize: 10,
    hudStroke: 1,
    hudCount: 10,
    hudWords: "SIGNAL, PHASE, DRIFT, NODE, TRACE, LOCK, VECTOR, FLUX, STATE",
    hudDingbats: true,
}

// Die Gruppen aus dem Framer-Panel → flache Einstellungen für die Engine
function flatten(p: any) {
    const D: any = FLAT_DEFAULTS
    const v = (o: any, k: string, d: any) => (o && o[k] !== undefined ? o[k] : d)
    const f = p.form, m = p.motion, w = p.wind, g = p.glitch, sc = p.scan
    const windOn = v(w, "enabled", true), glitchOn = v(g, "enabled", true), scanOn = v(sc, "enabled", true)
    return {
        source: p.source ?? D.source,
        svgFile: p.svgFile || "",
        particleColor: p.particleColor ?? D.particleColor,
        background: p.background ?? D.background,
        shapeMode: v(f, "shapeMode", D.shapeMode),
        fill: v(f, "fill", D.fill),
        extrude: v(f, "extrude", D.extrude),
        relief: v(f, "relief", D.relief),
        particleSize: v(f, "particleSize", D.particleSize),
        wind: windOn ? v(w, "strength", D.wind) : 0,
        windDirection: v(w, "direction", D.windDirection),
        intro: v(m, "intro", D.intro),
        interactive: v(m, "interactive", D.interactive),
        settle: v(m, "settle", D.settle),
        drift: v(m, "drift", D.drift),
        returnHome: v(m, "returnHome", D.returnHome),
        homeDelay: v(m, "homeDelay", D.homeDelay),
        spin: v(m, "spin", D.spin),
        allowScroll: v(m, "allowScroll", D.allowScroll),
        glitchColorA: v(g, "colorA", D.glitchColorA),
        glitchColorB: v(g, "colorB", D.glitchColorB),
        touchEffect: glitchOn && scanOn ? "both" : scanOn ? "scan" : glitchOn ? "glitch" : "none",
        hudStyle: v(sc, "style", D.hudStyle),
        hudFrame: v(sc, "frame", D.hudFrame),
        hudColor: v(sc, "color", D.hudColor),
        hudAccent: v(sc, "accent", D.hudAccent),
        hudFont: v(sc, "font", D.hudFont),
        hudTextSize: v(sc, "textSize", D.hudTextSize),
        hudStroke: v(sc, "stroke", D.hudStroke),
        hudCount: v(sc, "count", D.hudCount),
        hudWords: v(sc, "words", D.hudWords),
        hudDingbats: v(sc, "dingbats", D.hudDingbats),
    }
}

export default function Phasik(props: any) {
    const hostRef = useRef<any>(null)
    const engineRef = useRef<any>(null)
    const flat = flatten(props)

    useEffect(() => {
        const engine = createEngine(hostRef.current, flat)
        engineRef.current = engine
        return () => { engine.destroy(); engineRef.current = null }
    }, [])

    useEffect(() => {
        if (engineRef.current) engineRef.current.update(flat)
    })

    return (
        <div
            ref={hostRef}
            style={{
                ...props.style,
                position: "relative",
                width: "100%",
                height: "100%",
                overflow: "hidden",
                touchAction: flat.allowScroll ? "pan-y" : "none",
                cursor: flat.interactive ? "grab" : "default",
            }}
        />
    )
}


Phasik.defaultProps = {
    source: "svg",
    particleColor: "#EBEAE4",
    background: "#0B0C0F",
}

addPropertyControls(Phasik, {
    source: {
        type: ControlType.Enum,
        title: "Quelle",
        options: ["svg", "sphere", "cube", "torus"],
        optionTitles: ["SVG", "Kugel", "Würfel", "Torus"],
        defaultValue: "svg",
    },
    svgFile: {
        type: ControlType.File,
        title: "SVG-Datei",
        allowedFileTypes: ["svg"],
        hidden: (p: any) => p.source !== "svg",
    },
    particleColor: { type: ControlType.Color, title: "Partikel", defaultValue: "#EBEAE4" },
    background: { type: ControlType.Color, title: "Hintergrund", defaultValue: "#0B0C0F" },
    form: {
        type: ControlType.Object,
        title: "Form",
        controls: {
            shapeMode: { type: ControlType.Enum, title: "Form ist", options: ["all", "nowhite", "invert"], optionTitles: ["Alles", "Ohne Weiß", "Umkehren"], defaultValue: "all" },
            fill: { type: ControlType.Enum, title: "Füllung", options: ["shell", "volume"], optionTitles: ["Hülle", "Volumen"], displaySegmentedControl: true, defaultValue: "shell" },
            extrude: { type: ControlType.Number, title: "Extrusion", min: 0, max: 1.5, step: 0.05, defaultValue: 0.5 },
            relief: { type: ControlType.Number, title: "Hell → Tiefe", min: 0, max: 1.5, step: 0.05, defaultValue: 0 },
            particleSize: { type: ControlType.Number, title: "Partikelgröße", min: 0.4, max: 2.5, step: 0.05, defaultValue: 1 },
        },
    },
    wind: {
        type: ControlType.Object,
        title: "Wind",
        controls: {
            enabled: { type: ControlType.Boolean, title: "Aktiv", defaultValue: true },
            strength: { type: ControlType.Number, title: "Stärke", min: 0, max: 1, step: 0.05, defaultValue: 0.5 },
            direction: { type: ControlType.Number, title: "Richtung", min: 0, max: 355, step: 5, unit: "°", defaultValue: 0 },
        },
    },
    motion: {
        type: ControlType.Object,
        title: "Bewegung",
        controls: {
            intro: { type: ControlType.Boolean, title: "Intro", defaultValue: true },
            interactive: { type: ControlType.Boolean, title: "Interaktiv", defaultValue: true },
            settle: { type: ControlType.Number, title: "Auslaufen", min: 1, max: 10, step: 0.5, unit: "s", defaultValue: 4 },
            drift: { type: ControlType.Number, title: "Wabern", min: 0, max: 1, step: 0.05, defaultValue: 0.5 },
            returnHome: { type: ControlType.Boolean, title: "Heimkehren", defaultValue: true },
            homeDelay: { type: ControlType.Number, title: "Heimkehr nach", min: 1, max: 15, step: 0.5, unit: "s", defaultValue: 4 },
            spin: { type: ControlType.Number, title: "Dauerdrehung", min: 0, max: 1, step: 0.05, defaultValue: 0 },
            allowScroll: { type: ControlType.Boolean, title: "Touch scrollt", defaultValue: true },
        },
    },
    glitch: {
        type: ControlType.Object,
        title: "Glitch",
        controls: {
            enabled: { type: ControlType.Boolean, title: "Aktiv", defaultValue: true },
            colorA: { type: ControlType.Color, title: "Farbe 1", defaultValue: "#FF4A5C" },
            colorB: { type: ControlType.Color, title: "Farbe 2", defaultValue: "#5FD4FF" },
        },
    },
    scan: {
        type: ControlType.Object,
        title: "Scan",
        controls: {
            enabled: { type: ControlType.Boolean, title: "Aktiv", defaultValue: true },
            style: { type: ControlType.Enum, title: "Stil", options: ["tech", "brackets", "minimal"], optionTitles: ["Tech", "Klammern", "Minimal"], defaultValue: "tech" },
            frame: { type: ControlType.Enum, title: "Rahmen", options: ["square", "circle", "hexagon", "diamond", "mix"], optionTitles: ["Quadrat", "Kreis", "Hexagon", "Raute", "Mix"], defaultValue: "square" },
            color: { type: ControlType.Color, title: "Linien", defaultValue: "#FFFFFF" },
            accent: { type: ControlType.Color, title: "Akzent", defaultValue: "#5FD4FF" },
            font: { type: ControlType.String, title: "Schrift", defaultValue: "IBM Plex Mono, ui-monospace, Menlo, monospace" },
            textSize: { type: ControlType.Number, title: "Textgröße", min: 7, max: 20, step: 1, unit: "px", defaultValue: 10 },
            stroke: { type: ControlType.Number, title: "Strichstärke", min: 0.5, max: 3, step: 0.25, defaultValue: 1 },
            count: { type: ControlType.Number, title: "Ziele", min: 3, max: 24, step: 1, defaultValue: 10 },
            words: { type: ControlType.String, title: "Wörter", defaultValue: "SIGNAL, PHASE, DRIFT, NODE, TRACE, LOCK, VECTOR, FLUX, STATE" },
            dingbats: { type: ControlType.Boolean, title: "Dingbats", defaultValue: true },
        },
    },
})
