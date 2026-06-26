# FACE TIME — Prayer Guide
### RCCG POR · Young Adults Prayer Night

A beautiful mobile-first prayer guide website built with Next.js + Tailwind CSS,
deployed as a static site on GitHub Pages. Attendees scan a QR code and follow
the entire evening — agenda, prayer stations, scripture declarations, and prayer
partner challenge — from their phones.

---

## File Structure

```
facetime-prayer-guide/
├── app/
│   ├── globals.css          ← Global styles & design tokens
│   ├── layout.tsx           ← HTML head, metadata
│   ├── page.tsx             ← Root page (assembles all sections)
│   └── not-found.tsx        ← 404 fallback
├── components/
│   ├── Hero.tsx             ← Hero section
│   ├── AgendaSection.tsx    ← Timeline agenda
│   ├── CongregationalPrayers.tsx
│   ├── PrayerStations.tsx   ← Accordion station cards
│   ├── DeclarationsSection.tsx ← Reveal-on-click declarations
│   ├── PrayerPartner.tsx
│   ├── Footer.tsx
│   └── StickyNav.tsx        ← Fixed bottom nav
├── data/
│   └── eventContent.ts      ← ⭐ EDIT ALL CONTENT HERE
├── .github/
│   └── workflows/
│       └── deploy.yml       ← Auto-deploy GitHub Action
├── next.config.js           ← GitHub Pages config (set repo name here)
├── tailwind.config.ts
└── package.json
```

---

## Quick Start (Local Dev)

```bash
# 1. Install dependencies
npm install

# 2. Run local dev server
npm run dev

# 3. Open http://localhost:3000/facetime-prayer-guide
```

---

## Editing Content

**All event content lives in one file:**

```
data/eventContent.ts
```

Edit that file to change:
- Church name, event date, time, location
- Key scriptures in the hero
- Agenda timeline items
- Congregational prayers
- Prayer station titles, themes, and prayer points
- Scripture declarations (reference, verse, personal declaration)
- Prayer partner instructions

**No other files need to be touched for content changes.**

---

## Deploying to GitHub Pages

### Step 1 — Set your repo name

Open `next.config.js` and change the repo name to match yours:

```js
// Change this to your exact GitHub repository name
const repoName = "facetime-prayer-guide";
```

For example, if your repo URL is:
`https://github.com/yourusername/rccg-por-prayer`

Then set:
```js
const repoName = "rccg-por-prayer";
```

### Step 2 — Create your GitHub repository

1. Go to [github.com](https://github.com) and create a new repository
2. Name it exactly as you set in `next.config.js`
3. Push your code:

```bash
git init
git add .
git commit -m "Initial commit — FACE TIME prayer guide"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/facetime-prayer-guide.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**
4. Save

### Step 4 — Deploy automatically

The GitHub Action (`.github/workflows/deploy.yml`) runs automatically on every
push to `main`. After your first push:

1. Click the **Actions** tab in your repo
2. Watch the "Deploy to GitHub Pages" workflow run
3. When it finishes (1–2 minutes), your site is live at:

```
https://YOURUSERNAME.github.io/facetime-prayer-guide/
```

### After that — every update is one push

```bash
# Edit content in data/eventContent.ts, then:
git add .
git commit -m "Update prayer content"
git push
# Site auto-rebuilds in ~60 seconds
```

---

## Generating a QR Code

Once deployed, generate a QR code for:
```
https://YOURUSERNAME.github.io/facetime-prayer-guide/
```

Free tools: [qr-code-generator.com](https://www.qr-code-generator.com) or
[qrcode.com](https://www.qrcode.com)

Print it on the event program or display it on screen at the start of the evening.

---

## Works Offline After Load

Once a phone loads the page, all content is available without an internet
connection (standard browser cache behavior for static sites). No API calls,
no database, no authentication required.
