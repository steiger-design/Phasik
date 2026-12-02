// Nur eine Regel: kein Name ohne Definition. Fängt Umbau-Fehler ab (z. B. Funktion verschoben, aber nicht importiert),
// bevor sie im Build landen. Läuft automatisch vor jedem „npm run build“.
import globals from "globals"
export default [
  {
    files: ["src/**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        __PHASIK_VERSION__: "readonly", // setzt tools/build.mjs
        opentype: "readonly", // vendor/opentype.js
        PHASIK_MARK: "readonly", // src/mark.js hängt sich an window
        brushPreview: "readonly", // editor.js hängt sich an window
      },
    },
    linterOptions: { reportUnusedDisableDirectives: "off" },
    rules: { "no-undef": "error" },
  },
]
