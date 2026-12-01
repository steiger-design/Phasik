// @ts-nocheck
// Phasik_04 – Framer-Komponente · @@HEAD@@
// Eine Form, viele Zustände. Spielt eine Szene aus der Phasik-Suite ab – mit derselben Engine wie die Suite.
// Ändern: zurück in die Suite, Szene anpassen, Komponente neu kopieren und diese Datei ersetzen.
// Phasik ist Open Source (MIT) und eine Beta: ohne Gewähr. https://github.com/steiger-design/Phasik
// Die Engine (Phasik-Player mit three.js) lädt der Browser einmal von GitHub Pages – feste Version, ändert sich nie.
import * as React from "react"
import { useEffect, useRef } from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

// Szene aus der Suite – in kurze Zeilen geteilt, damit Framers Code-Editor nicht an einer Riesenzeile hängen bleibt
const SCENE: any = JSON.parse([
/*@@SCENE@@*/
].join(""))
const T: any = /*@@TITLES@@*/ {}

// Engine: feste Version auf GitHub Pages (CORS offen). Wird erst im Browser geladen, nie beim Server-Rendern.
// Wer die Engine selbst hosten will, setzt window.PHASIK_PLAYER_URL vor dem Laden der Seite.
const PLAYER_URL = "@@PLAYER_URL@@"
let PH: any = null
function loadPhasik() {
    const url = (typeof window !== "undefined" && (window as any).PHASIK_PLAYER_URL) || PLAYER_URL
    if (!PH) PH = import(/* @vite-ignore */ /* webpackIgnore: true */ url).catch((e) => { PH = null; throw e })
    return PH
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 * @framerIntrinsicWidth @@W@@
 * @framerIntrinsicHeight @@H@@
 */
export default function Phasik(props) {
    const { intro = true, interactive = true, allowScroll = true, hint = true, background = true, hero1, hero2, hero3, style } = props
    // Hero-Bilder kommen aus Framer (Bild-Felder), nicht aus der Szene
    const img = (v) => (typeof v === "string" ? v : (v && v.src) || "")
    const heroImgs = [img(hero1), img(hero2), img(hero3)]
    const heroKey = heroImgs.join("|")
    const ref = useRef(null)
    const onCanvas = RenderTarget.current() === RenderTarget.canvas || RenderTarget.current() === RenderTarget.thumbnail
    useEffect(() => {
        const el = ref.current
        if (!el || !SCENE) return
        let player = null, gone = false
        loadPhasik()
            .then((m) => { if (!gone) player = m.createPlayer(el, SCENE, { intro, interactive, allowScroll, hint, background, canvas: onCanvas, heroImgs }) })
            .catch((e) => console.error("Phasik: Engine konnte nicht geladen werden", e))
        return () => { gone = true; if (player) player.destroy() }
    }, [intro, interactive, allowScroll, hint, background, onCanvas, heroKey])
    // Vor dem Start (und beim Server-Rendern) steht schon der Hintergrund da – keine leere Fläche
    const bg = background && SCENE && SCENE.bgCss ? SCENE.bgCss : "transparent"
    return (
        <div
            ref={ref}
            role="img"
            aria-label={(SCENE && SCENE.name) || "Phasik"}
            style={{ width: "100%", height: "100%", minWidth: 40, minHeight: 40, position: "relative", overflow: "hidden", background: bg, ...style }}
        />
    )
}
Phasik.displayName = "Phasik"

addPropertyControls(Phasik, {
    intro: { type: ControlType.Boolean, title: T.intro || "Intro", defaultValue: true },
    interactive: { type: ControlType.Boolean, title: T.interactive || "Interactive", defaultValue: true },
    allowScroll: { type: ControlType.Boolean, title: T.allowScroll || "Touch scrolls", defaultValue: true, hidden: (p) => !p.interactive },
    hint: { type: ControlType.Boolean, title: T.hint || "Touch hint", defaultValue: true, hidden: (p) => !p.interactive },
    hero1: { type: ControlType.Image, title: (T.hero || "Hero image") + " 1", hidden: () => !(SCENE && SCENE.hero >= 1) },
    hero2: { type: ControlType.Image, title: (T.hero || "Hero image") + " 2", hidden: () => !(SCENE && SCENE.hero >= 2) },
    hero3: { type: ControlType.Image, title: (T.hero || "Hero image") + " 3", hidden: () => !(SCENE && SCENE.hero >= 3) },
    background: { type: ControlType.Boolean, title: T.background || "Background", defaultValue: true, hidden: () => !(SCENE && SCENE.bg && (SCENE.bg.enabled || (SCENE.room && SCENE.room.on) || (SCENE.bgEl && SCENE.bgEl.on))) },
})
