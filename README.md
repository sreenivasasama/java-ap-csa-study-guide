# Java, visualized

An interactive study guide for **AP Computer Science A**, with extra object-oriented programming topics for college preparation. It runs entirely in your browser: no account, no installation.

## What's inside

- **Lessons by AP unit:** variables, methods, classes and objects, Strings, memory, conditions, loops, encapsulation, constructors, arrays, ArrayList, 2D arrays, files and recursion.
- **College prep:** inheritance, polymorphism and abstraction.
- **Visual demos:** step through code and watch memory and algorithms change.
- **Practice:** quizzes, problems with hidden solutions, a question bank for each unit and a free-response lab.
- **Three timed practice exams,** each with 42 multiple-choice and 4 free-response questions.
- **Study tools:** recall mode, progress ticks, tips and a study plan.
- **Light and dark mode:** switch with the button at the top right.

## How to use it

Download [`Java-Study-Guide-offline.html`](Java-Study-Guide-offline.html) (use the download button on its GitHub page) and open it in your browser. It works without an internet connection, using your system fonts.

Your progress is saved only in the browser you use. Nothing is sent to a server.

## For developers

Plain HTML, CSS and JavaScript, built into a single file with Python. The build needs Python 3 and a JDK:

```
python tools/build.py
```

To work on the source files with a local server:

```
python -m http.server 8000 -d source
```

Then open http://localhost:8000.

- [Specification](docs/spec.md): how the project is put together
- [Status](docs/status.md): change history
- [AGENTS.md](AGENTS.md): rules for AI coding agents working on this project

## Disclaimer

This is an independent study resource. AP is a registered trademark of the College Board, which is not affiliated with and does not endorse this project.
