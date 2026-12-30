# Typing Sprint — Typing Speed Test

A responsive typing practice website built with HTML5, CSS3 and vanilla JavaScript (ES modules), as specified by the Web Development Project Handbook. No framework or CSS framework is used.

## Features
- 15 / 30 / 60 / 120 second test durations
- Words, punctuation, numbers, programming keywords and quotes modes
- Character-by-character correct/error highlighting and caret
- Live net WPM, accuracy, remaining time and errors
- Results with net/raw WPM, accuracy, correct/incorrect/extra/missed counts, mistake map and per-second consistency graph
- Local attempt history and mode filter; average and best summaries
- Paste blocking, restart control and keyboard-friendly operation
- Responsive layout and light/dark theme

## Tech stack
HTML5, CSS3 (custom properties, Flexbox, responsive media queries), vanilla JavaScript ES modules, localStorage and Canvas.

## Folder structure
```text
typing-speed-test/
├── index.html
├── css/              style.css, responsive.css
├── js/               app.js, storage.js, ui.js, words.js
├── assets/icons/      favicon.svg
├── docs/              proposal.md, wireframes/
├── README.md
├── .gitignore
├── netlify.toml
└── vercel.json
```

## Run locally
1. Open this folder in VS Code.
2. Install/use the Live Server extension.
3. Right-click `index.html` and choose **Open with Live Server**.

## Scoring formulas
- **Net WPM** = (correct characters / 5) / test duration in minutes.
- **Raw WPM** = (all typed characters / 5) / test duration in minutes.
- **Accuracy** = correct characters / typed characters × 100.
- Correct characters are compared at matching character positions. Incorrect and extra characters are not counted as correct.

## Data storage
Attempt records are saved in browser localStorage under `typing:attempts`. They are not synced to other devices and are only stored in the browser in which the site is used.

## API
No external API is used.

## Known limitations
- Anti-paste and right-click restrictions are only practice-app deterrents and are not security features.
- Data remains in local browser storage; clearing browser storage removes attempt history.
- This version does not include user accounts or cloud sync.

## AI tool usage declaration
AI assistance was used to help draft and organize portions of the project code and documentation. The student should review, test, adapt and be prepared to explain the HTML structure, styling, event handling, timer, scoring, localStorage and Canvas chart before submission.

## Deployment
Deploy the repository with Netlify as the primary site and Vercel as the backup. Configure both to publish the repository root (the folder containing `index.html`). Add the actual live URLs here after deployment.

## Screenshots
Add screenshots of the home/test view and results/history here after running the project.
