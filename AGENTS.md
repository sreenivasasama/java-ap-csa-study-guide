# AGENTS.md

Static AP Computer Science A study guide (HTML, CSS, plain JavaScript). Python builds it.
Details: [docs/spec.md](docs/spec.md). Change history: [docs/status.md](docs/status.md).

## Rules

1. **After every change to the project, update [docs/status.md](docs/status.md)** in the same piece of work. Add the newest entry at the top: date, what changed, files, how it was checked.
2. Do not hand-edit generated files: `dist/index.html`, `Java-Study-Guide-offline.html`, `source/js/examB.js`, `source/js/examC.js`, `source/js/extra.js`, and the `<!--more-->...<!--/more-->` blocks in `source/topics/`. Edit `tools/content/` and rebuild.
3. After changing `source/` or `tools/`, run the build and the smoke test, then commit the rebuilt files with the change:

   ```
   python tools/build.py
   node tools/smoke.mjs
   ```
4. If the structure, build or conventions change, update [docs/spec.md](docs/spec.md) too.
