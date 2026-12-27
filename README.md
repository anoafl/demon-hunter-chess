# Demon Hunter Chess School

A chess learning game for a 4-year-old, with an original demon-hunter theme. One page, no internet needed once loaded.

- `index.html` is the whole game. Open it in any browser.
- `manifest.json`, `sw.js`, `icon-*.png` make it installable on Android as a home-screen app when the folder is served over https.
- `dist/artifact.html` is the copy published as a Claude Artifact (footer and watermark added).
- `node test/engine_test.js` checks the chess rules against known move counts, that each checkmate puzzle has a solution, that the "in danger" boxes are right on known boards, and that 3,000 random boards for each new lesson have the right answer.

## The ten steps

Six steps on how the pieces move, then Treasure Coins (what each piece is worth, and is a swap good?), Stay Safe (which hunter is in danger?), checkmate, and a whole battle. In a battle 💡 shows a move and says why, 🛡️ boxes any hunter that can be caught for a loss, and the coins caught by each side are counted at the top.

## Where the hint's judgement comes from

The hint looks two moves ahead and then follows captures until the board is quiet. Its values for king safety, passed pawns, the bishop pair and open files are averages published by [femito1/chess-ml](https://github.com/femito1/chess-ml) (17.6 million Lichess games, commit `5e813a0`). Only the published numbers are used; none of its code or artwork is here. The demons do not use any of this, so they play as they did before.

Tested by self-play, each opening played once from each side, two moves deep, 95% intervals: following captures scored 85.6% (±3.0, 120 openings) against the old hint; the position values added 4.6 points on top of that (54.6% ±2.0, 640 openings). The study's piece values made no clear difference (51.0% ±3.2, 120 openings), so the simple ones stay.

## On an Android phone

**Saved page:** send `index.html` to the phone (email, Drive, USB), open it with Chrome. It works offline.

**App:** host this folder on any https site (GitHub Pages works), open the address in Chrome on the phone, then menu, "Add to Home screen", "Install". It then opens full screen from its own icon and works offline.
