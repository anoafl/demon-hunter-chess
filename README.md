# Demon Hunter Chess School

A chess learning game for a 4-year-old, with an original demon-hunter theme. One page, no internet needed once loaded.

- `index.html` is the whole game. Open it in any browser.
- `manifest.json`, `sw.js`, `icon-*.png` make it installable on Android as a home-screen app when the folder is served over https.
- `dist/artifact.html` is the copy published as a Claude Artifact (footer and watermark added).
- `node test/engine_test.js` checks the chess rules against known move counts and checks that each checkmate puzzle has a solution.

## On an Android phone

**Saved page:** send `index.html` to the phone (email, Drive, USB), open it with Chrome. It works offline.

**App:** host this folder on any https site (GitHub Pages works), open the address in Chrome on the phone, then menu, "Add to Home screen", "Install". It then opens full screen from its own icon and works offline.
