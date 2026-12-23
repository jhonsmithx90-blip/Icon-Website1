# Icon Website — ORIGINAL (Master) Version

This is Mohammad's **original, readable master version** of the Icon Website.
There is **no encoding and no security hiding** in this version — all code
and all icon data are plain and easy to read and edit.

## Keep this private

- Do **not** upload this version to a public place.
- For running the website on GitHub, use the separate **encoded version**
  (`icon-website-github.zip`) in a private repository. That version splits
  the icon data into encoded chunk files so copying is much harder.
- This original version is for backup and for making future updates.

## Files

- `index.html` — the page
- `assets/style.css` — readable stylesheet
- `assets/app.js` — readable, commented JavaScript (all website logic)
- `assets/icons-data.json` — **all 4109 icons in one plain JSON file**
  (name, original name, paths, colors)

## Run it

Serve this folder with any static server, for example:

```
python3 -m http.server
```

then open `http://localhost:8000`. (Opening `index.html` directly as a
file may block loading the JSON in some browsers.)

## Features

- 4109+ icons, modern dark design, search by short or original name
- Sort: Popular first (fixed default), New first, Name A–Z, Name Z–A
- Infinite scroll, single-icon downloads only (XML / SVG / PNG)
- Detail panel: size stepper, color picker with working color change
  and reset, Web / Android / Apple tabs, Android XML + Compose copy
- Icons #4005 onward are LOCKED: PNG download only without the unlock
  code; the code unlocks only the currently open icon and it re-locks
  on close or refresh
