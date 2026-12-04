// Rauchtest: lädt eine Phasik-HTML headless, sammelt Fehler und externe Anfragen, macht Screenshots.
// node tools/smoke.mjs <datei.html | http://127.0.0.1:PORT/> <ausgabeordner> [--offline]  (http-Adresse: schlanke Live-Seite aus tools/site.mjs testen)
import { createRequire } from "module"
import fs from "fs"
import path from "path"
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PW || "/opt/npm-tools/node_modules/playwright")
const [file, out = "smoke-out"] = process.argv.slice(2).filter((a) => !a.startsWith("--"))
const offline = process.argv.includes("--offline")
fs.mkdirSync(out, { recursive: true })
const root = path.dirname(new URL(import.meta.url).pathname) + "/.."
const local = {
  "https://unpkg.com/three@0.128.0/build/three.module.js": root + "/node_modules/three/build/three.module.js",
  "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.mjs": root + "/node_modules/mp4-muxer/build/mp4-muxer.mjs",
  "https://cdn.jsdelivr.net/npm/webm-muxer@5.0.3/build/webm-muxer.mjs": root + "/node_modules/webm-muxer/build/webm-muxer.mjs",
}
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] })
const report = {}
for (const [name, w, h, mobile] of [["desktop", 1440, 900, false], ["ipad", 1024, 1366, true], ["phone", 390, 844, true]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: mobile, isMobile: mobile && w < 600, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  const errs = [], ext = new Set()
  page.on("pageerror", (e) => errs.push("pageerror: " + e.message))
  page.on("console", (m) => { if (m.type() === "error") errs.push("console: " + m.text()) })
  await page.route(/^https?:\/\//, (route) => {
    const u = route.request().url()
    if (u.startsWith("http://127.0.0.1")) return route.continue()
    ext.add(u.split("?")[0])
    if (offline) return route.abort()
    if (local[u]) return route.fulfill({ path: local[u], contentType: "application/javascript", headers: { "access-control-allow-origin": "*" } })
    return route.abort()
  })
  await page.goto(file.startsWith("http") ? file : "file://" + path.resolve(file))
  await page.waitForTimeout(9000)
  const info = await page.evaluate(() => ({ title: document.title, loader: !!document.querySelector("#phLoad:not(.out)"), canvases: document.querySelectorAll("canvas").length, fonts: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family).filter((v, i, a) => a.indexOf(v) === i).slice(0, 8) }))
  await page.screenshot({ path: `${out}/${name}.png` })
  report[name] = { ...info, errors: errs.slice(0, 20), external: [...ext] }
  await ctx.close()
}
await browser.close()
console.log(JSON.stringify(report, null, 1))
