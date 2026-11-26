// Sprachen: alle Texte stehen in src/i18n/<sprache>.json (Schlüssel → Text).
// Fehlt ein Text in einer Sprache, gilt Deutsch. Platzhalter: {name}.
// Start in der gespeicherten Sprache, sonst in der Browsersprache (Deutsch → de, alles andere → en).
import de from "../i18n/de.json"
import en from "../i18n/en.json"

const DICT = { de, en }
const STORE = "phasik-lang"
export const LANGS = [["de", "Deutsch"], ["en", "English"]]

export const lang = (() => {
  try { const s = localStorage.getItem(STORE); if (DICT[s]) return s } catch (e) {}
  return /^de\b/i.test(navigator.language || "") ? "de" : "en"
})()

/** Text holen: t("html.modeSeg.vorschau") oder t("toast.look", { name: "Glut" }) */
export function t(key, vars) {
  let s = DICT[lang][key] ?? de[key]
  if (s === undefined) { if (!t.missing.has(key)) { t.missing.add(key); console.warn("[i18n] fehlt:", key) } return key }
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m))
  return s
}
t.missing = new Set()

/** Sprache wechseln: wird gespeichert, die Seite lädt neu (die Szene bleibt über den Autosave erhalten) */
export function setLang(l) { try { localStorage.setItem(STORE, l) } catch (e) {} location.reload() }

// Texte im HTML-Gerüst: data-t (Text), data-t-html (Text mit <b> …), data-t-title, data-t-aria, data-t-ph
const ATTR = [["data-t-title", "title"], ["data-t-aria", "aria-label"], ["data-t-ph", "placeholder"]]
export function applyDom(root = document) {
  root.querySelectorAll("[data-t]").forEach((el) => { const v = t(el.dataset.t); if (el.textContent !== v) el.textContent = v })
  root.querySelectorAll("[data-t-html]").forEach((el) => { const v = t(el.dataset.tHtml); if (el.innerHTML !== v) el.innerHTML = v })
  for (const [d, a] of ATTR) root.querySelectorAll(`[${d}]`).forEach((el) => { const v = t(el.getAttribute(d)); if (el.getAttribute(a) !== v) el.setAttribute(a, v) })
}

document.documentElement.lang = lang
applyDom()
