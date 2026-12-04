// Klicktest: Dock-Module, Würfeln, Export-Reiter und Downloads – sammelt Fehler.
// node tools/clicktest.mjs <datei.html | http://127.0.0.1:PORT/> [--offline]
import { createRequire } from "module"
import path from "path"
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PW || "/opt/npm-tools/node_modules/playwright")
const file = process.argv[2], offline = process.argv.includes("--offline")
const root = path.dirname(new URL(import.meta.url).pathname) + "/.."
const local = {
  "https://unpkg.com/three@0.128.0/build/three.module.js": root + "/node_modules/three/build/three.module.js",
  "https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.mjs": root + "/node_modules/mp4-muxer/build/mp4-muxer.mjs",
  "https://cdn.jsdelivr.net/npm/webm-muxer@5.0.3/build/webm-muxer.mjs": root + "/node_modules/webm-muxer/build/webm-muxer.mjs",
}
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] })
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true })
const page = await ctx.newPage()
const errs = [], downloads = []
page.on("pageerror", (e) => errs.push("pageerror: " + e.message))
page.on("console", (m) => { if (m.type() === "error" && !/ERR_FAILED|net::/.test(m.text())) errs.push("console: " + m.text()) })
page.on("download", async (d) => downloads.push(d.suggestedFilename() + " " + ((await d.createReadStream().then(async (s) => { let n = 0; for await (const c of s) n += c.length; return n }).catch(() => -1)))))
await page.route(/^https?:\/\//, (r) => { const u = r.request().url(); if (u.startsWith("http://127.0.0.1")) return r.continue(); if (!offline && local[u]) return r.fulfill({ path: local[u], contentType: "application/javascript" }); return r.abort() })
await page.goto(file.startsWith("http") ? file : "file://" + path.resolve(file)); await page.waitForTimeout(8000)
const step = async (label, fn) => { const n = errs.length; try { await fn() } catch (e) { errs.push(`[${label}] ${e.message.split("\n")[0]}`) } if (errs.length > n) errs.push(`  ↑ bei ${label}`) }
await step("Start schließen", async () => { await page.evaluate(() => { const b = document.querySelector("#scClose"); b && b.click() }) })
const dockN = await page.locator("#dock button").count()
const jsClick = (sel, i = 0, text) => page.evaluate(([sel, i, text]) => { let els = [...document.querySelectorAll(sel)]; if (text) els = els.filter((e) => new RegExp(text, "i").test(e.textContent)); const e = els[i]; if (!e) throw new Error("nicht gefunden: " + sel + " " + (text || "")); const o = { bubbles: true, pointerId: 1, isPrimary: true, button: 0 }; e.dispatchEvent(new PointerEvent("pointerdown", o)); e.dispatchEvent(new PointerEvent("pointerup", o)); e.click(); return e.textContent.trim().slice(0, 30) }, [sel, i, text])
const titles = [], clicked = []
for (let i = 0; i < dockN; i++) await step("Dock " + i, async () => { titles.push(await page.evaluate((i) => { const b = document.querySelectorAll("#dock button")[i]; b.click(); return b.title || b.getAttribute("aria-label") || "" }, i)); await page.waitForTimeout(400) })
await step("Bühne öffnen", async () => {
  const count = () => page.evaluate(() => { const p = [...document.querySelectorAll("#panel")].find((e) => e.offsetParent); return p ? p.querySelectorAll("button, input").length : 0 })
  await jsClick("#bgCard"); await page.waitForTimeout(600)
  let n = await count()
  if (n < 10) { await jsClick("#bgCard"); await page.waitForTimeout(600); n = await count() } // Kachel schaltet um – war die Bühne schon offen, hat der erste Klick sie geschlossen
  clicked.push("Bühne: " + n + " Bedienelemente")
  if (n < 10) throw new Error("Bühnen-Panel leer (" + n + " Bedienelemente)")
})
for (let i = 0; i < 6; i++) await step("Würfeln " + i, async () => { await jsClick("button", 0, "^(Würfeln|Randomize)$"); await page.waitForTimeout(600) })
await step("Export öffnen", async () => { await jsClick("#exportBtn"); await page.waitForTimeout(600) })
const tabs = await page.locator("#expTabs button").allTextContents()
for (const t of tabs) {
  await step("Tab " + t, async () => {
    await jsClick("#expTabs button", 0, "^" + t + "$"); await page.waitForTimeout(500)
    const names = await page.evaluate(() => [...document.querySelectorAll("#expBox button")].filter((b) => b.offsetParent && b.getClientRects().length).map((b) => b.textContent))
    clicked.push(t + ": " + names.map((s) => s.trim()).join(" / "))
    for (const nm of names) if (/SVG|PNG|herunterladen|Download|Video|Rendern|Speichern|ASE|Sichern/i.test(nm) && !/abbrechen/i.test(nm)) {
      await step(`${t} → ${nm.trim()}`, async () => { await jsClick("#expBox button", 0, nm.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")); if (/Video/i.test(t)) { for (let k = 0; k < 40; k++) { await page.waitForTimeout(2000); const s = await page.evaluate(() => (document.querySelector("#toastBox") || {}).textContent + " | VE=" + typeof VideoEncoder + " | " + (document.querySelector("#expBox") || {}).innerText.slice(-160).replace(/\n/g, " ")); if (/Video fertig|fehl|Fehler|nicht/i.test(s.split(" | ")[0])) { clicked.push("Video-Status: " + s.split(" | ")[0]); break } } } else await page.waitForTimeout(1500) })
    }
  })
}
console.log(JSON.stringify({ dockButtons: dockN, clicked, tabs, downloads, errors: errs }, null, 1))
await browser.close()
