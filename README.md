# SUSHI OKI’S Bakıxanov — demo website

Static site (HTML, CSS, vanilla JS). No build step.

## Structure
- `index.html` — all pages (hash routing: #home, #menu, #about, #gallery, #contact)
- `css/style.css` — styles
- `js/images.js` — photo list (order matters)
- `js/i18n.js` — AZ / RU / EN texts
- `js/data.js` — menu items and prices (from Wolt)
- `js/app.js` — routing, menu filter/search, gallery lightbox, animations
- `images/` — photos (illustrative, not the restaurant’s own)

## Run
Open `index.html`, or `python3 -m http.server` and visit http://localhost:8000.

## Deploy
GitHub → Settings → Pages → Deploy from branch `main` / root.

## To do
- Replace the placeholder logo with the official one
- Add Hot Rolls, Fast Food, Asian, Drinks, Sauces items to `js/data.js`
