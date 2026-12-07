# AbdelrahmamAhmed12.github.io

Portfolio of Abdelrahman Ahmed, Senior Laravel Developer — live at **https://abdelrahmamahmed12.github.io**.

Single self-contained page: everything (content, styles and the small script for the timeline, animations and theme toggle) lives in [`index.html`](index.html). Edit it and push to `main`; GitHub Pages republishes automatically.

Run locally: open `index.html` in a browser, or `python3 -m http.server` and visit http://localhost:8000.

## CV and share image

`assets/cv.pdf` and `assets/og-image.png` are generated from `src/cv.html` and `src/og-image.html`. After editing those, run `node src/build.js` (needs Playwright with Chromium) and commit the new files.
