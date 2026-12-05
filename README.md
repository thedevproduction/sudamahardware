# Sudama Hardware — Official Multi-Page Business Website

A 100% static, multi-page showroom and expandable product catalog website for **Sudama Hardware**, located at **S R Tower, Bajnamath Chowk, Tilwara Road, Medical College Colony, Jabalpur, Madhya Pradesh – 482003**.

Built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — zero backend, zero build steps, and full GitHub Pages compatibility (including repository subdirectories).

---

## Project Structure

```text
sudama-hardware-website/
├── index.html                  # Flagship showroom home (Hero, Featured Categories, Gallery, Advantages)
├── about.html                  # Store story, showroom overview & project supply pillars
├── products.html               # Expandable, searchable multi-category product catalog
├── why-choose-us.html          # Store advantages, sourcing workflow & customer review hub
├── contact.html                # Store location, hours, map & WhatsApp enquiry form
├── css/
│   └── style.css               # 88%-width responsive showroom design system
├── js/
│   ├── catalog-data.js         # Expandable catalog category & subcategory registry
│   └── main.js                 # Navigation, parallax, catalog filtering, lightbox & WhatsApp form
├── assets/
│   ├── icons/
│   │   └── favicon.svg         # Custom vector emblem
│   └── images/                 # Optimized local WebP photography + SVG fallback
├── favicon.ico                 # Multi-size browser favicon
├── robots.txt                  # Search engine crawling rules
├── sitemap.xml                 # Multi-page XML sitemap
└── README.md                   # Deployment & catalog extension guide
```

---

## Adding More Product Categories

The catalog on [`products.html`](./products.html) is powered by [`js/catalog-data.js`](./js/catalog-data.js). To add a new category:

1. Open [`js/catalog-data.js`](./js/catalog-data.js).
2. Add a new object to the `window.SUDAMA_CATALOG` array with `id`, `index`, `kicker`, `title`, `description`, `image`, `alt`, `width`, `height`, and `items` (list of subcategories).
3. Save the file — the category filter tab, search index, subcategory WhatsApp chips, and `"Enquire"` buttons update automatically.
4. Optionally add the new category name to the `<select id="enquiry-category">` list in [`contact.html`](./contact.html).

---

## Deploying to GitHub Pages

1. **Create a GitHub Repository** and push all files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Sudama Hardware multi-page website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Enable GitHub Pages**:
   - Open repository **Settings → Pages**.
   - Under **Source**, choose **Deploy from a branch** → **`main`** → **`/ (root)`** → **Save**.
3. **Update Sitemap / Robots**:
   - Replace `https://your-username.github.io/sudama-hardware-website/` inside [`robots.txt`](./robots.txt) and [`sitemap.xml`](./sitemap.xml) with your live URL.
