# Deploying Your Portfolio Online (Public `https://` Link)

Your repository is at: **https://github.com/kpublico/KrishaPublico**

## Part 1: Deploy Frontend on Vercel (Free, ~2 minutes)

1. Go to **https://vercel.com/** and click **Continue with GitHub** (`kpublico`).
2. Click **Add New → Project** and import **`KrishaPublico`**.
3. Keep the detected defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**.
   - Within ~1 minute, Vercel gives you a **real public link** like `https://krisha-publico.vercel.app` that **anyone** can open on phone or desktop!
   - *(Even before deploying the backend, your portfolio, portrait, education, experience, skills, achievements, contact links, and featured `MannalonApp` & `TreeSure` projects display immediately!)*

## Part 2: Deploy Backend API + MySQL on Railway (Optional, for online uploads)

1. Go to **https://railway.app/** and sign in with GitHub (`kpublico`).
2. Create a **New Project → Provision MySQL**.
3. Add a **New Service → GitHub Repo → `KrishaPublico`**, set **Root Directory** to `server`.
4. Add environment variables in Railway (`server` service):
   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` (from your Railway MySQL service)
   - `JWT_SECRET` (any long random string)
   - `ADMIN_EMAIL` (e.g. `admin@kap-portfolio.local`)
   - `ADMIN_PASSWORD` (your strong admin password)
   - `CLIENT_ORIGIN` (your Vercel URL, e.g. `https://krisha-publico.vercel.app`)
5. Run `database/kap_portfolio_db.sql` and `database/projects_migration.sql` against the Railway MySQL database (you can connect with **MySQL Workbench** using Railway's public host/port), then run `npm run seed`.
6. Copy your Railway backend URL (e.g. `https://your-api.up.railway.app`) and add it in **Vercel → Settings → Environment Variables**:
   - Name: `VITE_API_URL`
   - Value: `https://your-api.up.railway.app`
7. Trigger a **Redeploy** on Vercel. Now **both** Master's Activities and Project Publishing work live 24/7 online!
