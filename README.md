# Security+ study desk

A free study app for the CompTIA Security+ SY0-801 (V8) exam.

- Tailored study timeline from your exam date, study days per week and time per day
- Practice exams: Focus 20, Quick 10, domain drills, missed review and a 90-question timed mock
- Performance-based question (PBQ) labs, spaced-repetition flashcards, diagrams, glossary and cram sheet

Plain static site with no build step and no login. Progress is saved in each visitor's browser (localStorage).

Files: `index.html` (layout and styles), `data.js` (domains, glossary, labs, diagrams, links), `labs2.js` (interactive PBQs: firewall rules, diagram placement, log review), `questions.js` and `questions2.js` (question bank; append only, since progress is stored by question index), `app.js` (app logic, backup and restore, spaced review), `pwa.js`, `sw.js` and `manifest.webmanifest` (install and offline support; bump VERSION in `sw.js` to force a refresh).
