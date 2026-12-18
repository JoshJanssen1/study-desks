# Study desks

Free CompTIA exam prep from Ash & Anchor Digital. One shared engine, one content folder per exam.

- `/` is the exam picker. Each exam lives at `/<id>/` (`/secplus/`, `/netplus/`, `/linuxplus/`, `/cysa/`, `/pentest/`, `/securityx/`, `/cissp/`).
- Live at https://study-desks.vercel.app (Vercel project `study-desks`).
- Lab types: `order`, `match`, `fw` (firewall rules), `place` (diagram placement), `logs` (flag lines), `cmd` (type the command or value).

## Layout

- `engine/app.js`: the app (timeline, exams, labs, flashcards, spaced review, streaks, backup, calendar export). Reads the exam config `EX`.
- `engine/pwa.js`, `engine/sw.template.js`: install and offline support.
- `template.html`: page layout and styles, with `{{PLACEHOLDERS}}` filled per exam.
- `exams/<id>/exam.json`: name, code, colors, mock length and time, script list.
- `exams/<id>/*.js`: content (`D` domains, `G`/`X` glossary and cards, `Q` questions, `P` labs, `DG` diagrams, `L`/`LCAT` links). Question files are append only: progress is stored by question index.
- `exams/<id>/cram.html`, `resources.html`: cram sheet and study-materials intro.

## Adding or changing an exam

1. Edit or add `exams/<id>/`, then add the id to `ORDER` in `build.py`.
2. Run `python3 build.py` (needs Pillow for icons). It writes `<id>/index.html`, manifests, icons, the picker and `sw.js`.
3. Commit everything, including generated files. Vercel serves the repo as a static site.

Progress is saved per exam in each visitor's browser (`<id>-desk-v1` in localStorage).

## Exam config options

`exam.json` may also set `pass` (scaled passing score), `scale` (score range, default `[100, 900]`), `passFail` + `passPct` (pass/fail exams like SecurityX), `org` (exam vendor, default CompTIA) and `noPbq` (exams without performance-based questions, like CISSP).
