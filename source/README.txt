Java, visualized - AP CS A and OOP study guide
================================================

EVERYDAY USE (works offline, just double-click):
  ../Java-Study-Guide-offline.html     <- one self-contained file

EDITING
  topics/<topic>.html        text of one topic
  js/<topic>.js              its demos and quiz questions
  js/exam.js                 practice exam engine (shared by exams A, B, C)
  js/examA.js                exam A questions
  ../tools/content/*.py      "Master it" sections, extra quizzes, exams B and C

  js/examB.js, js/examC.js, js/extra.js and the <!--more--> blocks in the topic
  pages are GENERATED. Edit them in ../tools/content, not here.

AFTER ANY CHANGE (needs Python and a JDK):
  python tools/build.py      runs the Java checks, then rebuilds dist/index.html
                             and the offline file
  node tools/smoke.mjs       optional: opens the built site in headless Edge

PUBLISHING ON RENDER
  1. Put this whole project folder in a GitHub repository.
  2. On render.com choose New > Blueprint and pick the repository.
     render.yaml tells Render to serve the dist folder as a static site.
  3. After later changes: run tools/build.py, commit, push. Render redeploys.
