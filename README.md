# PingFederate Academy · Rex Edition

A **PingFederate-only** version of the existing offline-first Rex learning app.

## Run
Open `index.html` in a modern browser. For GitHub Pages, upload `index.html` to the repository root and enable Pages hosting (branch root). It does not need a backend for its current features.

## Included
- 12 beginner PingFederate foundation lessons (WHAT / WHY / HOW, comparisons, use cases, pitfalls)
- 24 independently mapped study objectives
- 222 original PingFederate certification practice questions (78 original + 96 advanced + 48 additional)
- Guided study missions, timed 70-question mock exams, active recall, spaced repetition
- PingFederate Mastery Lab, simulated configuration and troubleshooting exercises
- Rex sounds/animations, study motivation, progress backup export/import

## Streamlining
The PingOne, PingAccess, PingDirectory, and DaVinci **certification tracks**, associated foundation lessons, and question banks are removed from the shipped app. These products may still be mentioned briefly in PingFederate lessons as comparisons to explain what PingFederate does and does not do.

The original general identity fundamentals remain as supporting concept/reference material, but primary navigation now starts in the PingFederate-specific foundations.

## Files
- `index.html`: complete working standalone source (all CSS, JS, and image assets embedded).
- `foundation_curriculum_reference.json`: extracted PingFederate curriculum for inspection/reference.
- `question_bank_reference.json`: a snapshot of all 222 original PingFederate practice items for review/reference.

The reference JSON files are **not loaded at runtime**; the working app includes embedded content in `index.html`. Editing a JSON reference alone will **not** change the app.

## Progress and migration
The original `identity-lab-v1` browser storage key and progress-export format were preserved. If opening this new HTML file gives a fresh session, use **Settings > Import Progress** with the JSON file exported from the previous app. Old progress related to removed certification tracks is not shown, and importing an old backup does not automatically delete those records.

Local browser storage is origin-specific. GitHub Pages hosting will create a new origin. Export a JSON backup from the older file and import it into the hosted version.

## Safety/accuracy
All practice questions and explanations are independent learning content, not Ping-authored certification questions, and passing an in-app mock does not guarantee certification. The simulated console does not configure a real PingFederate deployment.

## Next step
Convert this single-service static site to a Progressive Web App (PWA) after deploying it to GitHub Pages. Push notifications will need a push service; Android home-screen widgets will require a native component.
