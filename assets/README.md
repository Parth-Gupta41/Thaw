# THAW — second seasons for winter clothes

A class-project marketplace where people send unworn winter pieces (puffers, parkas, comforters) to artisans who remake them into vests, skirts, totes and wall art. Fully clickable static site — no backend, no build step.

## Put it on GitHub Pages
1. Create a new repository on GitHub (e.g. `thaw`).
2. Upload **everything in this folder** (keep the folder structure: `assets/`, `mockups/`, all `.html` files, `.nojekyll`). Drag-and-drop in the GitHub web UI works.
3. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute your site is live at `https://<your-username>.github.io/thaw/`.

## Run locally
Open `index.html` in a browser, or for best results serve the folder:
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Demo tips
- Switch seasons with the four icons in the header — colours, particles and featured items change.
- Try a full remake: **Remake my piece** → pick a piece → result → artisan → checkout (any test card, e.g. `4242 4242 4242 4242`, `12/29`, `123`).
- On **My remakes**, the artisan auto-accepts; use **Shipping label**, **I've dropped it off** and **Advance status (demo)** to walk to delivery, then approve.
- **Artisan studio** works without signing in. New listings show up in Explore immediately.
- Footer → **Reset demo data** clears everything.

## Files
```
index.html … 404.html      14 pages
assets/css/style.css       all styles + season palettes
assets/js/data.js          sample artisans, listings, outcomes, seasons
assets/js/app.js           shared header/footer, storage, every page's logic
assets/img/                79 garment & remake images (webp)
assets/fonts/              self-hosted fonts
mockups/landscape.html     similar platforms + wireframes + positioning map
mockups/thaw-mobile.html   six mobile app screens
REQUIREMENTS.md            build approach & requirements
```

## Credits
- Garment photos: [Clothing Dataset](https://github.com/alexeygrigorev/clothing-dataset) by Alexey Grigorev, CC0 — backgrounds removed and remixed.
- Fonts: Climate Crisis, Archivo, Permanent Marker — SIL Open Font License.
- All artisans, listings, reviews and orders are fictional sample data.
