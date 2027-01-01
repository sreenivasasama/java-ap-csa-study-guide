# Status

Newest entry first. Add one for every change (see [AGENTS.md](../AGENTS.md)).

## 2027-01-01: Dark palette redesigned

- **Changed:** replaced the brown dark theme with a blue-slate one: brighter topic and code colours, periwinkle accent, matching scrollbars and shadows. The light theme is unchanged. Cache version raised to 14.
- **Files:** `source/css/site.css`, `source/index.html`, `source/js/app.js`, `dist/index.html`, `Java-Study-Guide-offline.html`
- **Checked:** `python tools/build.py` ran 185 Java checks with 0 problems. `node tools/smoke.mjs` reported no errors. Reviewed dark screenshots of the start, memory, quiz, shapes and exam screens. Text and topic colours on cards have contrast of at least 6:1; code comments 5.4:1; line numbers 3.4:1.

## 2027-01-01: Dark mode

- **Changed:** added a light/dark button at the top right. The theme follows the device setting until the button is used, then the choice is saved in the browser (`oop-theme`). Hand-typed colours became CSS variables. On narrow phones the top bar is more compact. Cache version raised to 13.
- **Files:** `source/css/site.css`, `source/index.html`, `source/js/app.js`, `dist/index.html`, `Java-Study-Guide-offline.html`, `docs/spec.md`, `README.md`
- **Checked:** `python tools/build.py` ran 185 Java checks with 0 problems. `node tools/smoke.mjs` reported no errors on `dist/index.html`. A separate headless Edge run checked the button, the saved choice after reload, and widths from 320 to 520 px, with screenshots of a sample of pages in dark mode and the start page in light mode.

## 2026-12-31: README added

- **Changed:** added a public README describing the study guide.
- **Files:** `README.md`
- **Checked:** text only, so no build or smoke test was needed.

## 2026-12-31: Project docs added

- **Changed:** added agent instructions, a specification and this change log.
- **Files:** `AGENTS.md`, `CLAUDE.md`, `docs/spec.md`, `docs/status.md`
- **Checked:** `python tools/build.py` ran 185 Java checks with 0 problems. `node tools/smoke.mjs` reported no errors on both `dist/index.html` and `source/` served locally. No site code changed.

## Baseline

- Commit `af0fc2a`: the study guide as first added to git.
