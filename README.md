# Abir Hossain — Portfolio

Minimal, multi-page React portfolio (developer + photography). Built with Vite.
The Photography page pulls live from Instagram via a Behold JSON feed, with the
latest posts baked in as a fallback so it always renders.

Only dependency beyond React is `lucide-react` (icons).

---

## Run it locally

You need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install      # first time only
npm run dev      # starts a local server, usually http://localhost:5173
```

Open the URL it prints. Edit files and the page hot-reloads.

To preview the real production build:

```bash
npm run build    # outputs to dist/
npm run preview  # serves the built site locally
```

---

## Publish it (free)

All three hosts below redeploy automatically every time you push to GitHub.
Do this first:

### Step 1 — Put the code on GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/KuroFullStack/abir-portfolio.git
git push -u origin main
```

(Create the empty `abir-portfolio` repo on GitHub first, or use the GitHub
website's "upload files" if you'd rather not use the command line.)

### Step 2 — Connect a host

Pick ONE. Both auto-detect Vite, so you usually don't have to type anything:

**Vercel** (smoothest)
1. Go to vercel.com, sign in with GitHub.
2. "Add New… → Project," import `abir-portfolio`.
3. It detects Vite automatically — Build Command `npm run build`, Output `dist`.
4. Deploy. You get a live `https://abir-portfolio.vercel.app` URL.

**Cloudflare Pages** (unlimited bandwidth, no commercial-use limit)
1. Go to dash.cloudflare.com → Workers & Pages → Create → Pages.
2. Connect GitHub, pick `abir-portfolio`.
3. Framework preset: Vite. Build `npm run build`. Output directory `dist`.
4. Deploy. You get a `https://abir-portfolio.pages.dev` URL.

**GitHub Pages** (no extra account)
1. In `vite.config.js`, uncomment and set `base: '/abir-portfolio/'`.
2. Use the official Vite GitHub Pages guide, or the `gh-pages` package, to
   publish the `dist/` folder. (Vercel/Cloudflare are less fiddly — they need
   no base path.)

### Step 3 — Done

Every `git push` to `main` now redeploys your site within ~1 minute.

---

## Custom domain (optional, later)

Hosting is free, but a domain name (e.g. `abirhossain.dev`) costs ~$10–15/year
from a registrar. Once you own one, add it in your host's dashboard
(Vercel/Cloudflare → project → Domains) — SSL is automatic and free.

---

## Updating content

Everything is in `src/portfolio.jsx`:

- `devProjects` — your project cards (confirm the GitHub repo URLs)
- `SEED_POSTS` / `BEHOLD_FEED_ID` — Instagram feed
- `experience`, `skills`, `socials` — About + Contact
- `LINKEDIN` — set your real LinkedIn URL (currently a guess)

Your résumé lives at `public/AbirHossainResume.pdf` and downloads from the
Résumé buttons. Replace that file to update it (keep the same name).
# Abir-portfolio
