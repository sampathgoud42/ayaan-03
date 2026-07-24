# Ayaan's Hero Coloring Studio ⚽🕷️

A kid-friendly coloring book web app built for Ayaan (jersey #3) — Cristiano
Ronaldo, Spiderman, dinosaurs, rockets and more.

**Live:** https://ayaan-03.netlify.app

![All 20 coloring pages](coloring-pages-preview.png)

## Features

- **20 coloring pages**, from a Ronaldo-Siuuu × Spiderman mashup to monster
  trucks, a T-rex, a rainbow and a birthday cake.
- **Gallery screen** with live-rendered thumbnails that show your coloring
  progress; pages keep their colors while the app is open.
- **Flood fill (bucket)** with color bleed under the line art, so there are no
  white halos around antialiased edges.
- **Brush** with size slider, **eraser**, 14-step **undo/redo**, and a
  kid-proof **clear** confirmation.
- **Palettes**: Portugal Glory, Spidey Suit, Rainbow Magic, plus a custom
  color wheel.
- **Save**: exports a 1600×2000 PNG, with the iOS share sheet when available.
- Built for **mobile Safari** — pointer events, `100dvh` layout, safe-area
  insets, no page scroll or pinch-zoom while drawing.

## Zero image assets

Every drawing is generated in code. The line art is hand-authored vector paths
rendered to canvas, and the welcome portrait is a hand-built SVG component.
Nothing is fetched at runtime.

## Project layout

```
src/
  App.jsx                     three screens: welcome → gallery → studio
  components/
    WelcomeScreen.jsx         landing page with the Ayaan portrait + CTA
    AyaanPortrait.jsx         Ghibli-style SVG portrait (Portugal #3 kit)
    GalleryScreen.jsx         20-page picker with canvas thumbnails
    ColoringStudio.jsx        tools, palettes, save/clear modals
    CanvasBoard.jsx           paint + line-art canvases, input, undo/redo
  lib/
    artlib.js                 shared vector toolkit (shapes, motifs, render)
    artwork.js                page 1 — Ronaldo & Spidey
    artworks.js               pages 2-20 + the PAGES registry
    floodFill.js              scanline flood fill with under-line bleed
```

Each page is a plain object — `{ id, title, emoji, paths, texts }` — drawn on a
1000 × 1250 logical artboard, so adding a page means appending one entry to
`PAGES`.

## Development

```bash
npm install
npm run dev      # http://localhost:5188
npm run build    # -> dist/
```

Append `?noanim` to the URL to render every animation at its settled state
(used for automated visual testing), or `?studio` to skip straight to the
canvas.

## Deploying

See [DEPLOY.md](DEPLOY.md).

---

Made with ❤️ for Ayaan. SIUUU! 🐐
