// Dauertest: spielt zufällig an Dock-Modulen, Reglern, Schaltern, Würfeln und Bühne herum.
// Prüft nach jeder Runde, ob das Bühnen-Panel noch Bedienelemente hat, und sammelt alle Fehler.
// node tools/fuzz.mjs <datei.html> [runden=150] [seed=1]
import { createRequire } from "module"
import path from "path"
const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PW || "/opt/npm-tools/node_modules/playwright")
const file = process.argv[2], N = +(process.argv[3] || 150)
let seed = +(process.argv[4] || 1)
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296)
const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] })
const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage()
const errs = [], log = []
page.on("pageerror", (e) => errs.push({ at: log.slice(-6).join(" › "), msg: e.message, stack: (e.stack || "").split("\n").slice(1, 4).join(" | ") }))
await page.route(/^https?:\/\//, (r) => r.abort())
await page.goto("file://" + path.resolve(file)); await page.waitForTimeout(8000)
await page.evaluate(() => { const b = document.querySelector("#scClose"); b && b.click() })
const act = (kind, r1, r2) => page.evaluate(([kind, r1, r2]) => {
  const vis = (s, root = document) => [...root.querySelectorAll(s)].filter((e) => e.offsetParent && !e.disabled)
  const pick = (a) => a[Math.floor(r1 * a.length)]
  const fire = (e) => { const o = { bubbles: true, pointerId: 1, isPrimary: true, button: 0 }; e.dispatchEvent(new PointerEvent("pointerdown", o)); e.dispatchEvent(new PointerEvent("pointerup", o)); e.click() }
  const panel = document.querySelector("#panel")
  if (kind === "dock") { const b = pick(vis("#dock .tile")); if (b) { fire(b); return "dock:" + b.dataset.m } }
  if (kind === "stage") { fire(document.querySelector("#bgCard")); return "bühne" }
  if (kind === "dice") { const b = vis("button").find((x) => /^(Würfeln|Randomize)$/i.test(x.textContent.trim())); if (b) { fire(b); return "würfeln" } }
  if (kind === "btn" && panel) { const b = pick(vis("button", panel).filter((x) => !/schließ|close|×|✕/i.test(x.title + x.textContent))); if (b) { fire(b); return "knopf:" + (b.title || b.textContent.trim()).slice(0, 24) } }
  if (kind === "range" && panel) { const i = pick(vis('input[type="range"]', panel)); if (i) { const lo = +i.min || 0, hi = +i.max || 100; i.value = lo + r2 * (hi - lo); i.dispatchEvent(new Event("input", { bubbles: true })); i.dispatchEvent(new Event("change", { bubbles: true })); return "regler:" + (i.closest("label,.row,div")?.textContent.trim().slice(0, 20) || "?") } }
  if (kind === "undo") { document.dispatchEvent(new KeyboardEvent("keydown", { key: "z", metaKey: true, ctrlKey: true, bubbles: true })); return "undo" }
  return "-"
}, [kind, r1, r2])
const stageOk = async () => { const n = async () => page.evaluate(() => { const p = document.querySelector("#panel"); return p && p.offsetParent ? p.querySelectorAll("button,input").length : 0 })
  await act("stage", 0, 0); await page.waitForTimeout(250); let k = await n(); if (k < 10) { await act("stage", 0, 0); await page.waitForTimeout(250); k = await n() } return k }
const kinds = ["dock", "dock", "btn", "btn", "btn", "range", "range", "range", "dice", "stage", "undo"]
let broken = null
for (let i = 0; i < N; i++) {
  const k = kinds[Math.floor(rnd() * kinds.length)]
  try { log.push(i + " " + (await act(k, rnd(), rnd()))) } catch (e) { log.push(i + " ! " + e.message.split("\n")[0]) }
  await page.waitForTimeout(120)
  if (i % 10 === 9) { const c = await stageOk(); if (c < 10 && !broken) broken = { round: i, controls: c, last: log.slice(-12) } }
}
const seen = new Map(); for (const e of errs) { const key = e.msg; if (!seen.has(key)) seen.set(key, { ...e, n: 0 }); seen.get(key).n++ }
console.log(JSON.stringify({ rounds: N, broken, errors: [...seen.values()] }, null, 1))
await browser.close()
