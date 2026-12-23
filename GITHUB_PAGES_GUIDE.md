# GitHub Pages Guide — Krisha Arellano Publico (`KAP.`)

## Live Links
- **GitHub Repository:** https://github.com/kpublico/KrishaPublico
- **Live Portfolio URL:** https://kpublico.github.io/KrishaPublico/
- **Deployment Branch:** `gh-pages` (built from `main` with `base: './'`, HTTPS enforced)

---

## How to Update Your Portfolio Content

All public portfolio data is organized cleanly inside **[src/data/portfolioData.js](src/data/portfolioData.js)**:

1. **Profile Photo:** Replace `public/images/profile.jpg` (keep the same filename) or update `brand.profileImage` in `src/data/portfolioData.js`.
2. **Downloadable CV:** Replace `public/Krisha-Arellano-Publico-CV.pdf` (keep the same filename) or update `brand.cvPath`.
3. **Contact & Social Links:** Edit `contact.emailPlaceholder` and `contact.socials` in `src/data/portfolioData.js`.
4. **Education & Experience:** Edit the `education` and `experience` arrays in `src/data/portfolioData.js`.
5. **Achievements:** Edit the `achievements` array in `src/data/portfolioData.js`.
6. **Certificates:** Save your certificate image inside `public/images/certificates/` (e.g. `cse-cert.jpg`), then set `image: './images/certificates/cse-cert.jpg'` on that entry in `certifications` inside `src/data/portfolioData.js`.
7. **Projects:**
   - **On your live GitHub Pages site (static public fallback):** Add or edit entries in the `projects` array in `src/data/portfolioData.js`, and place thumbnail images in `public/images/projects/`.
   - **On your local full-stack site (`localhost:5173` + MySQL):** Use **Featured Projects → Manage Projects** to upload thumbnails, screenshots, documents, `.ZIP` source code archives, and publish/unpublish projects directly to `kap_portfolio_db`.
8. **Master's Activities:**
   - **On your local full-stack site (`localhost:5173` + MySQL):** Use **Master's Activities → Admin Manage** to upload photos, documents, descriptions, and course records directly to `kap_portfolio_db`.
   - *(Note: GitHub Pages is free static hosting and does not run Node.js or MySQL servers directly.)*

---

## How to Redeploy Changes to GitHub Pages

After editing any file (in `src/`, `public/`, or `index.html`), run these commands in **PowerShell** from the project folder:

```powershell
# 1. Save your source changes to main
git add .
git commit -m "Update portfolio content"
git push origin main

# 2. Rebuild the production website
npm.cmd run build

# 3. Publish the updated dist/ folder to GitHub Pages
New-Item -ItemType File -Force -Path "dist\.nojekyll" | Out-Null
Push-Location dist
git init -b gh-pages
git config user.name "Krisha Publico"
git config user.email "kpublico@users.noreply.github.com"
git add -A
git commit -m "Redeploy KAP. Portfolio to GitHub Pages"
git push -f https://github.com/kpublico/KrishaPublico.git gh-pages
Remove-Item -Recurse -Force .git
Pop-Location
```

Within **30–60 seconds**, your changes will be live at **https://kpublico.github.io/KrishaPublico/**.
*(Tip: Press `Ctrl + F5` in your browser if you see an older cached version.)*

---

## Security Reminder
Never commit `server/.env` or `server/uploads/` containing private passwords. The included `.gitignore` already excludes:
- `server/.env`
- `node_modules/` and `server/node_modules/`
- `dist/`
- `server/uploads/`
