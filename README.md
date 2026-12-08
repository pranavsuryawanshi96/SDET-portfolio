# Pranav Suryawanshi — SDET Portfolio (V2 Sunset)

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion

## Run it locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Edit your content
All text is in `data/content.ts`. Fill the TODOs there:
- `manualRegressionCut`, `regressionCadence`, `aiTools` (the blanks from your CV)
- project `repo` / `live` links and the certificate link

Your CV is served from `public/CV_SDET_Pranav_Suryawanshi.pdf` (replace the file, or change `profile.resume` in `data/content.ts`).

## Contact form
Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORMSPREE_ID` (free at formspree.io).
Without it, the form opens the visitor's email app instead.

## Deploy
Push to GitHub, then import the repo on vercel.com. Every push redeploys.

## Structure
```
app/            layout, page, globals.css (Sunset colour tokens)
components/     one file per section + ui/ helpers
data/content.ts all site text from the CV
public/         CV PDF + project screenshots
```
