# Specification

## What it is

"Java, visualized" is an interactive study guide for the AP Computer Science A course, plus college object-oriented programming topics. It is a static site: no backend, no framework, no npm packages.

## Features

- Topics grouped by AP Units 1–4, then "College prep" (inheritance, polymorphism, abstraction).
- Each topic has definitions, leveled explanations, worked examples, practice problems and quizzes.
- Step-through memory diagrams and algorithm tracers.
- Question banks for Units 1–4, an FRQ lab, tips and a mixed revision quiz.
- Three timed practice exams (A, B, C), each with 42 multiple-choice and 4 free-response questions.
- Recall mode (blurs definitions) and progress ticks.
- Light and dark themes with a button at the top right. The device setting applies until the button is used.
- Progress and exam answers are saved in the browser's `localStorage` (keys start with `oop-`). Nothing is sent to a server.
- Fonts load from Google Fonts, so offline the page falls back to system fonts.

## Layout

| Path | Contents |
|---|---|
| `source/index.html` | Page shell |
| `source/css/site.css` | All styling |
| `source/js/app.js` | Topic registry (`REG`), navigation, routing, loading |
| `source/js/engine.js` | Code highlighting, stepper, tracer, quiz widgets |
| `source/js/exam.js` | Practice exam engine |
| `source/js/<topic>.js` | Demos and quiz questions for one topic |
| `source/topics/<topic>.html` | Text of one topic |
| `tools/content/*.py` | Extra chapter content, extra quizzes, exams B and C |
| `tools/build.py` | Verifies Java answers and builds the output |
| `tools/jv.py` | Compiles and runs Java snippets |
| `tools/smoke.mjs` | Browser test in headless Edge or Chrome |
| `dist/index.html` | Built single-file site, deployed to hosting |
| `Java-Study-Guide-offline.html` | Same file, for double-click use |
| `render.yaml` | Render static-site blueprint |

## How it is made

The site runs in two modes:

- **Source mode** (`source/`): `app.js` fetches each topic page and script separately, so it needs a web server.
- **Built mode** (`dist/`): everything is inlined into one HTML file (`window.INLINE=true`), so it opens straight from disk.

`python tools/build.py` does the following:

1. Writes the "Master it" blocks into the topic pages from `tools/content/unit12.py` and `unit34.py`.
2. Generates `extra.js`, `examB.js` and `examC.js`.
3. Compiles and runs Java for examples, practice solutions, "What is printed / returned / happens" quizzes, and exams B and C. Any mismatch stops the build before the single-file output is written. The generated files under `source/` may already have been rewritten at that point.
4. Inlines CSS, topics and scripts into `dist/index.html` and `Java-Study-Guide-offline.html`.

The build does **not** check the hand-written answers in `source/` (exam A, the unit question banks, per-topic quizzes). Verify those yourself when you edit them.

## Conventions

- In `tools/content`, the **first** quiz or exam option is the correct one. The build shuffles them.
- Java snippets: class members first, then `// in main:`, then statements. Without the marker, the whole snippet is the body of `main`.
- Colours are CSS variables in `source/css/site.css`, set once for light and again for dark. Use a variable for any new colour. The theme script is in the head of `source/index.html`.
- Java code in HTML goes in `<script type="text/x-java">` tags.
- To add a topic: add an entry to `REG` in `app.js`, then create `source/topics/<id>.html` and, if the entry has `js:1`, `source/js/<id>.js`.
- Cache version: `VER` in `app.js` and the `?v=` values in `source/index.html`. Raise them together if browsers keep serving old files.

## Requirements

- Python 3 (tested with 3.15.3)
- JDK with `javac` and `java` on PATH (tested with 21)
- Node.js with built-in `WebSocket`, only for the smoke test (tested with 26)
- Microsoft Edge or Google Chrome in the default Windows install path, only for the smoke test

## Deployment

Push to GitHub, then in Render choose **New > Blueprint** and select the repository. Render serves `dist/` as is (no build step on the server), so run the build and commit `dist/` before pushing.
