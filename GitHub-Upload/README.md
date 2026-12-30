# Patil Biryani Wala — Website Deployment Package

Zero-build React 18 production website for **Patil Biryani Wala** (Owner: **Prem Patil**), Malegaon, Nashik, Maharashtra, India.

- **Phone / WhatsApp:** `9370338536`
- **Delivery:** Free Home Delivery
- **Location:** [Google Maps](https://maps.app.goo.gl/TTpz14pqDpmkcaYf7)

## Folder Structure
- `index.html` — Main entry file
- `vercel.json` — Vercel static hosting config (no build command required)
- `package.json` — Project metadata (no npm install/build required)
- `.nojekyll` — GitHub Pages static config
- `.gitignore` — Clean Git ignore rules
- `.github/workflows/deploy.yml` — Optional GitHub Actions Pages workflow
- `assets/` — Official logo, owner photograph, and `assets/images/`
- `src/` — Styles (`styles/`), data (`data/`), components (`components/`), app entry (`App.js`), and pre-bundled React 18 + Lucide (`vendor/`)

## Deploy on Vercel (Zero Errors)
1. Upload everything **inside** `GitHub-Upload` to the root of your GitHub repository.
2. In Vercel, import that repository.
3. Vercel reads `vercel.json` automatically:
   - **Framework Preset:** Other
   - **Build Command:** *(empty)*
   - **Output Directory:** `.`
4. Click **Deploy**.

## Deploy on GitHub Pages
1. In GitHub repository **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
2. Click **Save**.
