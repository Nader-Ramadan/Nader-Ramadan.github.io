# Portfolio

My portfolio site. Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Files

| File | What it is |
| --- | --- |
| `index.html` | the page |
| `styles.css` | all the styling; the design tokens are in `:root` at the top |
| `script.js` | scroll reveal, progress bar, pointer glow, footer year |
| `space-grotesk.woff2`, `inter.woff2` | the two typefaces, both under the SIL Open Font License |

## Notes

- The colours are Theme Alpha: black ground, warm bone light, and one blood-red accent (`--blood`, `--ember`), sampled from five reference images. There is no blue in the palette.
- The glow, the grid and the grain are pure CSS, so the page has no images to load or break.
- Motion respects `prefers-reduced-motion`; every interactive element has a visible focus ring; the layout is built mobile-first.
- The work cards link to the live demos on GitHub Pages and to the repos behind them.
