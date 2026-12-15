# THAW: one intake, four routes for winter coats

A class-project, climate-adaptive marketplace for winter coats, and the working prototype for the SEASONS platform. One intake sends every coat to its best route: **keep it**, **relocate it** to where cold still matters, **reinvent it** with a THAW maker, or **remember it** as a keepsake. Retailers get a portal to compare surplus-stock routes against a markdown. Fully clickable static site: no backend, no build step.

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

## One-minute demo
1. Home: "one intake, four routes", then **Recover my coat**.
2. Tap demo item **1. 2019 puffer**: Your options shows **Reinvent** recommended, Relocate second.
3. Choose Reinvent, pick the **Quilted skirt**: maker card, $150, ready in 10 days, −250 points.
4. Back on Recover my coat, tap **2. Grandfather's wool coat**: Remember, with the required no-cut consent box.
5. **For retailers**: sign in, use the sample stock file. The 100 wool coats net $9,800 against a $9,000 markdown (+$800).
6. **SEASONS points** (★ in the header): outcome cards and +100 points per completed route.

Demo item **3. Down parka** routes to Relocate ($180–$240 cash or $200–$265 store credit) with Keep it second.

## Demo tips
- Switch seasons with the four icons in the header — colours, particles and featured items change.
- Walk a route to the end: book it, check out, then on **My coats** use **Advance status (demo)**. At **Inspected** you get a revised quote to accept or decline.
- Try a custom remake: footer → **Custom remake** → pick a piece → result → artisan → checkout (any test card, e.g. `4242 4242 4242 4242`, `12/29`, `123`).
- On **My coats**, the maker auto-accepts; use **Shipping label**, **I've dropped it off** and **Advance status (demo)** to walk to delivery, then approve.
- **Artisan studio** works without signing in. New listings show up in Explore immediately.
- Footer → **Reset demo data** clears everything.

## Files
```
index.html … 404.html      17 pages (new: recover.html, retailer.html, account.html)
assets/css/style.css       all styles + season palettes
assets/js/data.js          sample makers, listings, regions, routing inputs, retailer stock, seasons
assets/js/app.js           shared header/footer, storage, routing rules, every page's logic
assets/img/                79 garment & remake images (webp)
assets/fonts/              self-hosted fonts
mockups/landscape.html     similar platforms + wireframes + positioning map
mockups/thaw-mobile.html   six mobile app screens
REQUIREMENTS.md            build approach & requirements
```

## Credits
- Garment photos: [Clothing Dataset](https://github.com/alexeygrigorev/clothing-dataset) by Alexey Grigorev, CC0 — backgrounds removed and remixed.
- Fonts: Climate Crisis, Archivo, Permanent Marker — SIL Open Font License.
- All makers, retailers, regions, prices, listings, reviews and orders are fictional sample data, labelled "Sample" on screen.
- `remade-wool-bag.webp` is composited from the CC0 coat and tote images for the Remember route.
