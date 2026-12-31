# Status

Newest entry first. Add one for every change (see [AGENTS.md](../AGENTS.md)).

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
