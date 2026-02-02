# DevFolio — Modern Developer Portfolio

A clean, responsive portfolio landing page with light/dark themes and a responsive project/skills layout.

## Features
- Responsive hero, projects, skills, and contact sections
- Light/Dark theme toggle with persistence (uses `localStorage`)
- Mobile-friendly navigation with accessible toggle
- Theme variables in `style.css` for easy palette changes

## Quick preview (local)
From the project root run:

```powershell
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Theme toggle
- The theme toggle in the header sets `data-theme="dark"` on the `<html>` element.
- Preference is saved to `localStorage` under the `theme` key.
- Palette variables are located in `style.css` under `:root` (light) and `html[data-theme="dark"]` (dark).

To change colors, edit those variables (e.g. `--bg-primary`, `--primary`, `--secondary`).

## File structure
- `index.html` — main markup
- `style.css` — main stylesheet (variables, components, responsive rules)
- `script.js` — interactions (menu, theme toggle, animations)
- `assets/` — images & SVGs

## Notes & tips
- The mobile menu uses `aria-expanded` + `aria-hidden` for accessibility.
- If you add large images, use `img[data-src]` and the lazy-loading observer in `script.js`.

## Deploy
This repo can be deployed to GitHub Pages, Netlify, or any static host. Commit and push to your remote, then follow the host-specific deploy steps.

---
If you want, I can:
- Add a small `package.json` and a `start` script for `serve`/`http-server`
- Create a deploy workflow (GitHub Actions) to publish automatically
