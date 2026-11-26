
// 24g · Marke: Wortmarke PHASIK mit Atemzug (Kopf + Ladeanimation). Bewusst ohne Modul, läuft vor allem anderen.
;(function () {
  const NS = "http://www.w3.org/2000/svg", NM = ["P", "H", "A", "S", "I", "K"], N = 5
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const el = (tag, a, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e }
  let uid = 0

  // Eine Wortmarke: jeder Buchstabe hat 5 Zustände (Z1 fest … Z5 flüssig) und schmilzt per Filter von einem zum nächsten
  function Mark(svg, init) {
    const id = "pm" + uid++, defs = el("defs", {}, svg)
    const L = NM.map((nm, li) => {
      const f = el("filter", { id: id + "f" + li, filterUnits: "userSpaceOnUse", x: 0, y: 0, width: 350, height: 139, "color-interpolation-filters": "sRGB" }, defs)
      const blur = el("feGaussianBlur", { in: "SourceGraphic", stdDeviation: 0, result: "b" }, f)
      el("feColorMatrix", { in: "b", type: "matrix", values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -6" }, f)
      const g = el("g", {}, svg), layers = []
      for (let s = 0; s < N; s++) { const u = el("use", { href: "#phm" + s + "_" + nm }, g); u.style.opacity = s === init ? 1 : 0; layers.push(u) }
      return { g, blur, fid: id + "f" + li, layers, cur: init, target: init, busy: false }
    })
    function step(l, to, done) {
      const from = l.cur; l.busy = true
      if (RM) { l.layers[from].style.opacity = 0; l.layers[to].style.opacity = 1; l.cur = to; l.busy = false; return done() }
      const dur = (M.fast ? 300 : 480) + Math.random() * (M.fast ? 90 : 220), peak = 1.6 + Math.random() * 1.0, t0 = performance.now()
      l.g.setAttribute("filter", "url(#" + l.fid + ")")
      const fr = (now) => {
        const t = Math.min(1, (now - t0) / dur), e = ease(t)
        l.layers[from].style.opacity = 1 - e; l.layers[to].style.opacity = e
        l.blur.setAttribute("stdDeviation", (peak * Math.sin(Math.PI * t)).toFixed(3))
        if (t < 1) return requestAnimationFrame(fr)
        l.g.removeAttribute("filter"); l.blur.setAttribute("stdDeviation", 0); l.cur = to; l.busy = false; done()
      }
      requestAnimationFrame(fr)
    }
    function goTo(l, t) { l.target = t; const run = () => { if (l.busy || l.cur === l.target) return; step(l, l.cur + Math.sign(l.target - l.cur), run) }; run() }
    let pend = []
    const M = {
      level: init,
      to(t, mode, gap) { // Welle: Buchstaben nacheinander, nur Nachbarschritte
        M.level = t; pend.forEach(clearTimeout)
        const o = NM.map((_, i) => i); if (mode === "rl") o.reverse()
        pend = o.map((li, k) => setTimeout(() => goTo(L[li], t), k * (gap ?? 80)))
      },
      fast: false,
      L,
      settled: () => L.every((l) => !l.busy && l.cur === M.level),
    }
    return M
  }

  // ---- Kopf: steht in Z1, atmet nur bei echten Phasenwechseln
  const H = { m: null, hold: 0, breathing: false, ready: false, t: null }
  const pick = () => (Math.random() < 0.5 ? "lr" : "rl")
  const API = (window.PHASIK_MARK = {
    breathe() { // einmal durchatmen: Z1 → Z5 → Z1
      if (RM || !H.ready || H.hold || H.breathing) return
      H.breathing = true; H.m.to(4, pick(), 70)
      H.t = setTimeout(() => { H.m.to(0, pick(), 70); H.t = setTimeout(() => (H.breathing = false), 3200) }, 3300)
    },
    hold() { // etwas läuft (Video): nach Z5 und dort bleiben
      H.hold++; clearTimeout(H.t); H.breathing = false
      if (!RM && H.ready) H.m.to(4, "lr", 70)
    },
    release() { H.hold = Math.max(0, H.hold - 1); if (!H.hold && H.ready) H.m.to(0, "rl", 70) },
    ready: () => {},
  })

  function boot() {
    const hs = document.querySelector("#logo .pxm"), ld = document.getElementById("phLoad")
    if (!hs) return
    H.m = Mark(hs, 0)
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) hs.addEventListener("pointerenter", () => API.breathe())
    if (!ld) { H.ready = true; return }

    // ---- Ladeanimation: startet flüssig (Z5), läuft beim Laden zusammen, setzt sich in Z1 und fliegt in den Kopf
    const ls = ld.querySelector("svg"), LM = Mark(ls, RM ? 0 : 4)
    hs.style.visibility = "hidden"
    let done = false, lvl = 4
    const creep = () => { if (done || RM) return; if (lvl > 1) { lvl--; LM.to(lvl, "lr", 90) } setTimeout(creep, 850) }
    setTimeout(creep, 450)
    const finish = () => {
      const a = ls.getBoundingClientRect(), b = hs.getBoundingClientRect()
      ld.classList.add("out")
      let total = 350
      if (b.width > 0 && !RM) {
        // 24h: Buchstaben fliegen einzeln in den Kopf – zufällige Reihenfolge, leicht unterschiedliches Tempo, kleiner Bogen
        const vb = ls.viewBox.baseVal, k = a.width / vb.width, s = b.width / a.width
        const ex = vb.x * (1 - s) + (b.left - a.left) / k, ey = vb.y * (1 - s) + (b.top - a.top) / k
        const ord = NM.map((_, i) => i).sort(() => Math.random() - 0.5)
        const fly = ord.map((li, n) => ({ g: LM.L[li].g, del: n * (28 + Math.random() * 22), dur: 360 + Math.random() * 200, arc: (Math.random() - 0.5) * 34 }))
        total = Math.max(...fly.map((f) => f.del + f.dur)) + 30
        const ef = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), t0 = performance.now()
        const fr = (now) => {
          let run = false
          for (const f of fly) {
            const t = Math.max(0, Math.min(1, (now - t0 - f.del) / f.dur)), e = ef(t), sc = 1 + (s - 1) * e
            if (t < 1) run = true
            f.g.setAttribute("transform", `matrix(${sc} 0 0 ${sc} ${ex * e} ${ey * e + f.arc * Math.sin(Math.PI * t)})`)
          }
          if (run) requestAnimationFrame(fr)
        }
        requestAnimationFrame(fr)
      } else ls.style.opacity = 0
      setTimeout(() => { hs.style.visibility = ""; ld.remove(); H.ready = true }, total)
    }
    API.ready = () => {
      if (done) return; done = true
      LM.fast = true; LM.to(0, "rl", 55)
      const t0 = performance.now()
      const wait = () => (LM.settled() || performance.now() - t0 > 3500 ? setTimeout(finish, RM ? 0 : 260) : setTimeout(wait, 60))
      wait()
    }
    setTimeout(() => API.ready(), 15000) // Sicherheitsnetz, falls die Engine nie meldet
  }
  boot() // steht direkt hinter dem Kopf im HTML: Elemente sind da, bevor 5 MB Schriften und Engine geparst sind
})()
